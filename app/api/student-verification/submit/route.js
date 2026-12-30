
import { NextResponse } from "next/server";
import { put, del } from "@vercel/blob";
import nodemailer from "nodemailer";
import pool from "@/lib/db";
import { submissionLimit } from "@/lib/rateLimit";
import { randomUUID, createHmac, timingSafeEqual } from "crypto";

export const runtime = "nodejs";

const MAX_TOTAL_SIZE = 4 * 1024 * 1024;
const MAX_FILE_SIZE = 4 * 1024 * 1024;
const EDIT_TOKEN_TTL = 24 * 60 * 60 * 1000;

const ALLOWED_HOSTNAMES = [
  "globalengineeringcollege.com",
  "www.globalengineeringcollege.com",
  "localhost",
  "127.0.0.1",
  "10.10.34.68",
];

const ALLOWED_TYPES = {
  "application/pdf": [".pdf"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
};

const FIELD_LIMITS = {
  agencyName: 255,
  agencyContactNumber: 30,
  agencyEmail: 255,
  officeAddress: 2000,
  candidateName: 255,
  degreeType: 100,
  courseName: 255,
  studyTenure: 100,
  passingYear: 4,
  enrollNo: 100,
  gradeObtained: 100,
  backlog: 50,
  studyMode: 100,
  contactEmail: 255,
  contactNumber: 30,
  agencyOtherDetails: 5000,
};

// --------------------------------------------------
// EDIT TOKEN
// Token format: timestamp.signature
// Valid for 24 hours
// --------------------------------------------------

function generateEditToken(recordId) {
  const secret = process.env.STUDENT_VERIFICATION_EDIT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("Edit token secret is missing or too short.");
  }

  const issuedAt = Date.now();

  const signature = createHmac("sha256", secret)
    .update(`${recordId}:${issuedAt}`)
    .digest("hex");

  return `${issuedAt}.${signature}`;
}

function verifyEditToken(recordId, token) {
  const secret = process.env.STUDENT_VERIFICATION_EDIT_SECRET;

  if (!secret || secret.length < 32) return false;
  if (typeof token !== "string") return false;

  const parts = token.split(".");

  if (parts.length !== 2) return false;

  const [timestampString, suppliedSignature] = parts;

  if (!/^\d{13}$/.test(timestampString)) return false;
  if (!/^[a-f0-9]{64}$/i.test(suppliedSignature)) return false;

  const issuedAt = Number(timestampString);
  const now = Date.now();

  if (!Number.isSafeInteger(issuedAt)) return false;

  // Reject expired tokens and timestamps too far in the future
  if (issuedAt > now + 60_000) return false;
  if (now - issuedAt > EDIT_TOKEN_TTL) return false;

  const expectedSignature = createHmac("sha256", secret)
    .update(`${recordId}:${issuedAt}`)
    .digest();

  const suppliedBuffer = Buffer.from(suppliedSignature, "hex");

  return (
    expectedSignature.length === suppliedBuffer.length &&
    timingSafeEqual(expectedSignature, suppliedBuffer)
  );
}

// --------------------------------------------------
// DOCUMENT METADATA
// --------------------------------------------------

function parseDocumentMetadata(value) {
  if (!value) return [];

  try {
    const parsed =
      typeof value === "string" ? JSON.parse(value) : value;

    if (Array.isArray(parsed)) return parsed;

    return parsed ? [parsed] : [];
  } catch {
    return [];
  }
}

// --------------------------------------------------
// FILE VALIDATION
// Validate extension, MIME type AND file signature
// --------------------------------------------------

async function validateFile(file) {
  if (!(file instanceof File) || file.size === 0) {
    return null;
  }

  if (file.size > MAX_FILE_SIZE) {
    return null;
  }

  const extension = file.name
    .toLowerCase()
    .slice(file.name.lastIndexOf("."));

  if (!ALLOWED_TYPES[file.type]) return null;

  if (!ALLOWED_TYPES[file.type].includes(extension)) {
    return null;
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  if (buffer.length !== file.size) return null;

  let signatureValid = false;

  if (file.type === "application/pdf") {
    signatureValid = buffer.subarray(0, 5).toString() === "%PDF-";
  }

  if (file.type === "image/jpeg") {
    signatureValid =
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff;
  }

  if (file.type === "image/png") {
    signatureValid = buffer
      .subarray(0, 8)
      .equals(
        Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
      );
  }

  if (!signatureValid) return null;

  return {
    file,
    buffer,
    filename: file.name,
    contentType: file.type,
    size: file.size,
  };
}

// --------------------------------------------------
// IP ADDRESS
// --------------------------------------------------

function getClientIp(request) {
  // Prefer the platform-provided real IP header.
  const realIp = request.headers.get("x-real-ip");

  if (realIp) {
    return realIp.trim();
  }

  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    const addresses = forwardedFor
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);

    // In production, use the final address added by the trusted proxy.
    if (process.env.NODE_ENV === "production") {
      return addresses.at(-1) || null;
    }

    return addresses[0] || null;
  }

  return null;
}

// --------------------------------------------------
// TURNSTILE CAPTCHA
// --------------------------------------------------

async function verifyCaptcha(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    throw new Error("Turnstile secret key is missing.");
  }

  const body = new URLSearchParams();

  body.append("secret", secret);
  body.append("response", token);

  if (ip) {
    body.append("remoteip", ip);
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    }
  );

  if (!response.ok) {
    throw new Error("CAPTCHA service unavailable.");
  }

  const result = await response.json();

  return (
    result.success === true &&
    ALLOWED_HOSTNAMES.includes(result.hostname)
  );
}

// --------------------------------------------------
// PRIVATE BLOB UPLOAD
// --------------------------------------------------

async function uploadDocument(document, category, uploadedBlobs, blobToken) {
  const pathname =
    `student-verification/${randomUUID()}/${category}-${randomUUID()}-${document.filename}`;

  const blob = await put(
    pathname,
    document.buffer,
    {
      access: "private",
      token: blobToken,
      addRandomSuffix: true,
      contentType: document.contentType,
    }
  );

  uploadedBlobs.push(blob.pathname);

  return {
    pathname: blob.pathname,
    filename: document.filename,
    contentType: document.contentType,
    size: document.size,
  };
}

// --------------------------------------------------
// DELETE OLD DOCUMENTS
// --------------------------------------------------

async function cleanupOldDocuments(oldDocuments, newPathnames, blobToken) {
  const newPaths = new Set(newPathnames);

  const oldPathnames = [
    ...new Set(
      oldDocuments
        .map((document) => document?.pathname)
        .filter(
          (pathname) =>
            typeof pathname === "string" &&
            pathname.length > 0 &&
            !newPaths.has(pathname)
        )
    ),
  ];

  for (const pathname of oldPathnames) {
    try {
      await del(pathname, { token: blobToken });
    } catch (error) {
      // Do not fail the already-saved submission because of cleanup.
      console.error("Old document cleanup error:", error);
    }
  }
}

// --------------------------------------------------
// MAIN SUBMISSION ROUTE
// --------------------------------------------------

export async function POST(request) {
  const uploadedBlobs = [];

  let databaseSaved = false;
  let oldDocuments = [];
  let blobToken = null;

  try {
    // 1. Get client IP and apply rate limit

    const ip = getClientIp(request);

    if (!ip) {
      return NextResponse.json(
        {
          success: false,
          message: "Unable to identify request.",
        },
        { status: 400 }
      );
    }

    const limit = await submissionLimit.limit(ip);

    if (!limit.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Submission limit reached. Please try again later.",
        },
        { status: 429 }
      );
    }

    // 2. Read form data

    const formData = await request.formData();

    // 3. Verify Turnstile CAPTCHA

    const token = formData.get("token");

    if (
      typeof token !== "string" ||
      !token ||
      token.length > 2048
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "CAPTCHA token is required.",
        },
        { status: 400 }
      );
    }

    const captchaValid = await verifyCaptcha(token, ip);

    if (!captchaValid) {
      return NextResponse.json(
        {
          success: false,
          message: "CAPTCHA verification failed. Please verify again.",
        },
        { status: 403 }
      );
    }

    // 4. Validate text fields

    const fields = Object.keys(FIELD_LIMITS).filter(
      (field) => field !== "agencyOtherDetails"
    );

    const data = {};

    for (const field of fields) {
      const value = formData.get(field);

      if (typeof value !== "string" || !value.trim()) {
        return NextResponse.json(
          {
            success: false,
            message: `Required field missing: ${field}`,
          },
          { status: 400 }
        );
      }

      const cleanValue = value.trim();

      if (cleanValue.length > FIELD_LIMITS[field]) {
        return NextResponse.json(
          {
            success: false,
            message: `Invalid length for field: ${field}`,
          },
          { status: 400 }
        );
      }

      data[field] = cleanValue;
    }

    data.agencyOtherDetails =
      String(formData.get("agencyOtherDetails") || "").trim();

    if (
      data.agencyOtherDetails.length >
      FIELD_LIMITS.agencyOtherDetails
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Agency other details are too long.",
        },
        { status: 400 }
      );
    }

    // 5. Validate email addresses

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !emailRegex.test(data.agencyEmail) ||
      !emailRegex.test(data.contactEmail)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email address.",
        },
        { status: 400 }
      );
    }

    // 6. Validate passing year

    const passingYear = Number(data.passingYear);

    if (
      !Number.isInteger(passingYear) ||
      passingYear < 1901 ||
      passingYear > 2155
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid passing year.",
        },
        { status: 400 }
      );
    }

    // 7. Check edit authorization BEFORE uploading documents

    const existingRecordId = formData.get("recordId");
    const editToken = formData.get("editToken");

    let recordId = null;

    if (existingRecordId) {
      if (!/^\d+$/.test(String(existingRecordId))) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid record reference.",
          },
          { status: 400 }
        );
      }

      if (!verifyEditToken(existingRecordId, editToken)) {
        return NextResponse.json(
          {
            success: false,
            message: "Edit authorization failed or expired. Please submit a new request.",
          },
          { status: 403 }
        );
      }

      recordId = Number(existingRecordId);

      const [existingRows] = await pool.execute(
        `SELECT id, degree_certificate, final_marksheet, other_documents
         FROM student_verification
         WHERE id = ?
         LIMIT 1`,
        [recordId]
      );

      if (!existingRows.length) {
        return NextResponse.json(
          {
            success: false,
            message: "Verification record not found.",
          },
          { status: 404 }
        );
      }

      oldDocuments = [
        ...parseDocumentMetadata(existingRows[0].degree_certificate),
        ...parseDocumentMetadata(existingRows[0].final_marksheet),
        ...parseDocumentMetadata(existingRows[0].other_documents),
      ];
    }

    // 8. Validate required documents

    const degreeCertificate = formData.get("degreeCertificate");
    const finalMarksheet = formData.get("finalMarksheet");
    const otherDocuments = formData.getAll("otherDocuments");

    const validatedDegree = await validateFile(degreeCertificate);
    const validatedMarksheet = await validateFile(finalMarksheet);

    if (!validatedDegree || !validatedMarksheet) {
      return NextResponse.json(
        {
          success: false,
          message: "Please upload valid Degree Certificate and Marksheet files.",
        },
        { status: 400 }
      );
    }

    if (otherDocuments.length > 10) {
      return NextResponse.json(
        {
          success: false,
          message: "Maximum 10 additional documents are allowed.",
        },
        { status: 400 }
      );
    }

    const validatedOthers = [];

    for (const file of otherDocuments) {
      const validated = await validateFile(file);

      if (!validated) {
        return NextResponse.json(
          {
            success: false,
            message: "One or more additional documents are invalid.",
          },
          { status: 400 }
        );
      }

      validatedOthers.push(validated);
    }

    const allValidatedFiles = [
      validatedDegree,
      validatedMarksheet,
      ...validatedOthers,
    ];

    const totalSize = allValidatedFiles.reduce(
      (total, document) => total + document.size,
      0
    );

    if (totalSize > MAX_TOTAL_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "Total document size must not exceed 4 MB.",
        },
        { status: 413 }
      );
    }

    // 9. Upload documents to PRIVATE Vercel Blob

    blobToken = process.env.PRIVATE_BLOB_READ_WRITE_TOKEN;

    if (!blobToken) {
      throw new Error("Private Blob token is missing.");
    }

    const degreeBlob = await uploadDocument(
      validatedDegree,
      "degree-certificate",
      uploadedBlobs,
      blobToken
    );

    const marksheetBlob = await uploadDocument(
      validatedMarksheet,
      "final-marksheet",
      uploadedBlobs,
      blobToken
    );

    const otherBlobs = [];

    for (const document of validatedOthers) {
      otherBlobs.push(
        await uploadDocument(
          document,
          "other-document",
          uploadedBlobs,
          blobToken
        )
      );
    }

    // 10. Prepare database values

    const values = [
      data.agencyName,
      data.agencyContactNumber,
      data.agencyEmail,
      data.officeAddress,
      data.agencyOtherDetails || null,
      data.candidateName,
      data.degreeType,
      data.courseName,
      data.studyTenure,
      passingYear,
      data.enrollNo,
      data.gradeObtained,
      data.backlog,
      data.studyMode,
      data.contactEmail,
      data.contactNumber,
      JSON.stringify(degreeBlob),
      JSON.stringify(marksheetBlob),
      JSON.stringify(otherBlobs),
    ];

    // 11. Update existing record OR insert new record

    if (existingRecordId) {
      await pool.execute(
        `UPDATE student_verification SET
          agency_name = ?,
          agency_contact_number = ?,
          agency_email = ?,
          office_address = ?,
          agency_other_details = ?,
          candidate_name = ?,
          degree_type = ?,
          course_name = ?,
          study_tenure = ?,
          passing_year = ?,
          enroll_no = ?,
          grade_obtained = ?,
          backlog = ?,
          study_mode = ?,
          contact_email = ?,
          contact_number = ?,
          degree_certificate = ?,
          final_marksheet = ?,
          other_documents = ?,
          email_status = 'pending',
          email_error = NULL
        WHERE id = ?`,
        [...values, recordId]
      );
    } else {
      const [insertResult] = await pool.execute(
        `INSERT INTO student_verification (
          agency_name,
          agency_contact_number,
          agency_email,
          office_address,
          agency_other_details,
          candidate_name,
          degree_type,
          course_name,
          study_tenure,
          passing_year,
          enroll_no,
          grade_obtained,
          backlog,
          study_mode,
          contact_email,
          contact_number,
          degree_certificate,
          final_marksheet,
          other_documents,
          email_status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
        values
      );

      recordId = insertResult.insertId;
    }

    // Mark database save completed immediately.
    // Never delete new blobs after this point.
    databaseSaved = true;

    // Generate fresh 24-hour edit token
    const editTokenForResponse = generateEditToken(recordId);

    // 12. Send email notification

    let emailStatus = "sent";

    try {
      const smtpPort = Number(process.env.SMTP_PORT || 587);

      if (
        !process.env.SMTP_HOST ||
        !process.env.SMTP_USER ||
        !process.env.SMTP_PASSWORD ||
        !process.env.MAIL_FROM
      ) {
        throw new Error("SMTP configuration is incomplete.");
      }

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      });

      // const recipients = (process.env.MAIL_TO || "")
      //   .split(",")
      //   .map((email) => email.trim())
      //   .filter(Boolean);

      const recipients = [
  "registrar@global.org.in",
  "examcell@global.org.in",
  "pradeep.tech@global.org.in",
];

      if (!recipients.length) {
        throw new Error("MAIL_TO is not configured.");
      }


      const emailText = `
      Student Document Verification Request

      AGENCY INFORMATION

      Company / Agency Name: ${data.agencyName}
      Contact Number: ${data.agencyContactNumber}
      Email Address: ${data.agencyEmail}
      Office Address: ${data.officeAddress}
      Other Details: ${data.agencyOtherDetails || "N/A"}


      STUDENT INFORMATION

      Candidate Name: ${data.candidateName}
      Degree / Diploma: ${data.degreeType}
      Course Name: ${data.courseName}
      Tenure of Study: ${data.studyTenure}
      Year of Passing: ${passingYear}
      Enrollment Number: ${data.enrollNo}
      Grade Obtained: ${data.gradeObtained}
      Backlog: ${data.backlog}
      Study Mode: ${data.studyMode}


      CANDIDATE CONTACT INFORMATION

      Email Address: ${data.contactEmail}
      Contact Number: ${data.contactNumber}


      UPLOADED DOCUMENTS

      Degree Certificate: ${degreeBlob.filename}
      Final Marksheet: ${marksheetBlob.filename}
      Other Academic Documents: ${
        otherBlobs.map((file) => file.filename).join(", ") || "None"
      }


      Reference ID: ${recordId}
      Request Type: ${existingRecordId ? "Updated" : "New"}

      Submitted On: ${new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
      })}

      This is an automated email generated from the Student Verification Portal.
      `;

      await transporter.sendMail({
        from: process.env.MAIL_FROM,
        to: recipients,
        cc: [
          "chairman@global.org.in",
          "surya.tech@global.org.in",
          "prakhar.tech@global.org.in"
        ],
        subject: "Enquiry Submitted Successfully",
        text: emailText,
      });

    } catch (emailError) {
      emailStatus = "failed";

      console.error(
        "Student verification email error:",
        emailError
      );
    }

    // 13. Update email status

    await pool.execute(
      `UPDATE student_verification
       SET email_status = ?, email_error = ?
       WHERE id = ?`,
      [
        emailStatus,
        emailStatus === "failed"
          ? "Email notification could not be sent."
          : null,
        recordId,
      ]
    );

    // 14. Delete old documents after successful database update

    if (existingRecordId && oldDocuments.length > 0) {
      await cleanupOldDocuments(
        oldDocuments,
        uploadedBlobs,
        blobToken
      );
    }

    // 15. Return success response

    return NextResponse.json(
      {
        success: true,
        message:
          emailStatus === "sent"
            ? "Verification request saved successfully."
            : "Request saved, but email notification failed.",
        recordId,
        editToken: editTokenForResponse,
        emailStatus,
      },
      { status: existingRecordId ? 200 : 201 }
    );

  } catch (error) {
    console.error(
      "Student verification submission error:",
      error
    );

    // Delete newly uploaded files ONLY if DB save did not complete.
    if (!databaseSaved && blobToken) {
      for (const pathname of uploadedBlobs) {
        try {
          await del(pathname, { token: blobToken });
        } catch (cleanupError) {
          console.error("New Blob cleanup error:", cleanupError);
        }
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit verification request. Please try again.",
      },
      { status: 500 }
    );
  }
}
