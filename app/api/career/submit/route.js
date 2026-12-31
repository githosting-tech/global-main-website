import { NextResponse } from "next/server";
import { put, del } from "@vercel/blob";
import nodemailer from "nodemailer";
import { randomUUID } from "node:crypto";
import pool from "@/lib/db";
import { submissionLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_RESUME_SIZE = 5 * 1024 * 1024;
const ALLOWED_HOSTNAMES = (
  process.env.TURNSTILE_ALLOWED_HOSTNAMES ||
  "globalengineeringcollege.com,www.globalengineeringcollege.com,localhost,127.0.0.1,10.10.34.68"
)
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

const FIELD_LIMITS = {
  name: 150,
  contact: 20,
  address: 3000,
  qualification: 255,
  currentEmployment: 255,
  positionApplied: 255,
};

function getClientIp(request) {
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (!forwardedFor) return null;

  const addresses = forwardedFor.split(",").map((value) => value.trim()).filter(Boolean);
  return process.env.NODE_ENV === "production"
    ? addresses.at(-1) || null
    : addresses[0] || null;
}

async function verifyCaptcha(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) throw new Error("Turnstile secret key is missing.");

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.append("remoteip", ip);

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    }
  );

  if (!response.ok) throw new Error("CAPTCHA service unavailable.");
  const result = await response.json();
  return result.success === true && ALLOWED_HOSTNAMES.includes(result.hostname);
}

async function validateResume(file) {
  if (!(file instanceof File) || file.size === 0 || file.size > MAX_RESUME_SIZE) {
    return null;
  }

  const originalName = file.name.trim();
  const extension = originalName.toLowerCase().slice(originalName.lastIndexOf("."));
  const allowed = {
    ".pdf": "application/pdf",
    ".doc": "application/msword",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  };

  if (!allowed[extension] || file.type !== allowed[extension]) return null;

  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.length !== file.size) return null;

  let signatureValid = false;
  if (extension === ".pdf") {
    signatureValid = buffer.subarray(0, 5).toString() === "%PDF-";
  } else if (extension === ".doc") {
    signatureValid = buffer.subarray(0, 8).equals(
      Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])
    );
  } else if (extension === ".docx") {
    signatureValid = buffer[0] === 0x50 && buffer[1] === 0x4b;
  }

  if (!signatureValid) return null;

  const safeName = originalName
    .replace(/[\\/]/g, "_")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(-180);

  return {
    buffer,
    filename: safeName || `resume${extension}`,
    contentType: file.type,
    size: file.size,
  };
}

function readText(formData, field, required = true) {
  const value = formData.get(field);
  if (typeof value !== "string") return required ? null : "";
  const cleaned = value.trim();
  if (required && !cleaned) return null;
  if (cleaned.length > (FIELD_LIMITS[field] || 600)) return null;
  return cleaned;
}

export async function POST(request) {
  const uploadedPathnames = [];
  let databaseSaved = false;
  let blobToken = null;

  try {
    // 1. Rate limit by visitor IP.
    const ip = getClientIp(request);
    if (!ip) {
      return NextResponse.json(
        { success: false, message: "Unable to identify request. Please try again." },
        { status: 400 }
      );
    }

    const limit = await submissionLimit.limit(ip);
    if (!limit.success) {
      return NextResponse.json(
        { success: false, message: "Submission limit reached. Please try again later." },
        { status: 429 }
      );
    }

    // 2. Read multipart form and validate Turnstile.
    const formData = await request.formData();
    const token = formData.get("token");
    if (typeof token !== "string" || !token || token.length > 2048) {
      return NextResponse.json(
        { success: false, message: "Security verification is required." },
        { status: 400 }
      );
    }

    const captchaValid = await verifyCaptcha(token, ip);
    if (!captchaValid) {
      return NextResponse.json(
        { success: false, message: "Security verification failed. Please try again." },
        { status: 403 }
      );
    }

    // 3. Validate all form fields on the server.
    const data = {
      name: readText(formData, "name"),
      dob: readText(formData, "dob"),
      contact: readText(formData, "contact"),
      address: readText(formData, "address"),
      qualification: readText(formData, "qualification"),
      currentEmployment: readText(formData, "currentEmployment", false),
      positionApplied: readText(formData, "positionApplied"),
    };

    for (const [field, value] of Object.entries(data)) {
      if (value === null) {
        return NextResponse.json(
          { success: false, message: `Please provide a valid ${field.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)}.` },
          { status: 400 }
        );
      }
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.dob)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid Date of Birth." },
        { status: 400 }
      );
    }
    const dobDate = new Date(`${data.dob}T00:00:00.000Z`);
    if (Number.isNaN(dobDate.getTime()) || dobDate.toISOString().slice(0, 10) !== data.dob || data.dob > new Date().toISOString().slice(0, 10)) {
      return NextResponse.json(
        { success: false, message: "Date of Birth cannot be in the future." },
        { status: 400 }
      );
    }

    if (!/^[0-9+\-\s]{10,15}$/.test(data.contact)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid contact number." },
        { status: 400 }
      );
    }

    const experienceMonthsRaw = formData.get("experienceMonths");
    const experienceMonths = Number(experienceMonthsRaw === "" ? 0 : experienceMonthsRaw);
    if (!Number.isInteger(experienceMonths) || experienceMonths < 0 || experienceMonths > 600) {
      return NextResponse.json(
        { success: false, message: "Experience must be between 0 and 600 months." },
        { status: 400 }
      );
    }

    // Only accept currently published openings or the existing Faculty option.
    if (data.positionApplied !== "Faculty / Academic Position") {
      const [matchingJobs] = await pool.execute(
        "SELECT id FROM career_openings WHERE title = ? AND status = 'published' LIMIT 1",
        [data.positionApplied]
      );
      if (!matchingJobs.length) {
        return NextResponse.json(
          { success: false, message: "The selected position is no longer available. Please refresh the page." },
          { status: 400 }
        );
      }
    }

    // 4. Validate resume type, size and file signature.
    const validatedResume = await validateResume(formData.get("resume"));
    if (!validatedResume) {
      return NextResponse.json(
        { success: false, message: "Upload a valid PDF, DOC or DOCX resume (maximum 5 MB)." },
        { status: 400 }
      );
    }

    // 5. Upload resume to private Vercel Blob storage.
    blobToken = process.env.PRIVATE_BLOB_READ_WRITE_TOKEN;
    if (!blobToken) throw new Error("Private Blob token is missing.");

    const blob = await put(
      `career-applications/${randomUUID()}/${validatedResume.filename}`,
      validatedResume.buffer,
      {
        access: "private",
        token: blobToken,
        addRandomSuffix: true,
        contentType: validatedResume.contentType,
      }
    );
    uploadedPathnames.push(blob.pathname);

    const resumeMetadata = {
      pathname: blob.pathname,
      filename: validatedResume.filename,
      contentType: validatedResume.contentType,
      size: validatedResume.size,
    };

    // 6. Save application in MySQL.
    const [insertResult] = await pool.execute(
      `INSERT INTO career_applications (
        name,
        dob,
        contact,
        address,
        qualification,
        current_employment,
        experience_months,
        position_applied,
        resume,
        email_status,
        email_error
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', NULL)`,
      [
        data.name,
        data.dob,
        data.contact,
        data.address,
        data.qualification,
        data.currentEmployment || null,
        experienceMonths,
        data.positionApplied,
        JSON.stringify(resumeMetadata),
      ]
    );

    const recordId = insertResult.insertId;
    databaseSaved = true;

    // 7. Send HR notification. A mail failure does not undo the saved application.
    let emailStatus = "sent";
    let emailError = null;

    try {
      const smtpPort = Number(process.env.SMTP_PORT || 587);
      if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD || !process.env.MAIL_FROM) {
        throw new Error("SMTP configuration is incomplete.");
      }

      // const recipients = (process.env.MAIL_TO || "")
      //   .split(",")
      //   .map((email) => email.trim())
      //   .filter(Boolean);
      const recipients = ["no-reply@global.org.in"];


      if (!recipients.length) throw new Error("MAIL_TO is not configured.");

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
      });

      await transporter.sendMail({
        from: process.env.MAIL_FROM,
        to: recipients,
        subject: `New Career Application #${recordId} - ${data.positionApplied}`,
        text: `New Career Application\n\nReference ID: ${recordId}\nPosition Applied: ${data.positionApplied}\nName: ${data.name}\nDate of Birth: ${data.dob}\nContact: ${data.contact}\nAddress: ${data.address}\nHighest Qualification: ${data.qualification}\nCurrent Employment: ${data.currentEmployment || "N/A"}\nExperience (Months): ${experienceMonths}\nResume: ${validatedResume.filename}\n\nResume is stored in private Vercel Blob storage.`,
      });
    } catch (mailError) {
      emailStatus = "failed";
      emailError = "Email notification could not be sent.";
      console.error("Career application email error:", mailError);
    }

    await pool.execute(
      "UPDATE career_applications SET email_status = ?, email_error = ? WHERE id = ?",
      [emailStatus, emailError, recordId]
    );

    return NextResponse.json(
      {
        success: true,
        message: emailStatus === "sent"
          ? "Your career application has been submitted successfully."
          : "Your application was saved, but the HR notification email could not be sent.",
        recordId,
        emailStatus,
      },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Career application submission API error:", error);

    if (!databaseSaved && blobToken) {
      for (const pathname of uploadedPathnames) {
        try {
          await del(pathname, { token: blobToken });
        } catch (cleanupError) {
          console.error("Career resume Blob cleanup error:", cleanupError);
        }
      }
    }

    return NextResponse.json(
      { success: false, message: "Unable to submit your application. Please try again." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
