import { NextResponse } from "next/server";
import { put, del } from "@vercel/blob";
import nodemailer from "nodemailer";
import { randomBytes, randomUUID, createHash, timingSafeEqual } from "node:crypto";
import pool from "@/lib/db";
import { submissionLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_HOSTNAMES = (
  process.env.TURNSTILE_ALLOWED_HOSTNAMES ||
  "globalengineeringcollege.com,www.globalengineeringcollege.com,localhost,127.0.0.1,10.10.34.68"
)
  .split(",")
  .map((host) => host.trim().toLowerCase())
  .filter(Boolean);

const FIELD_LIMITS = {
  name: 150,
  phone: 20,
  address: 3000,
  qualification: 150,
  currentEmployment: 255,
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
  return result.success === true &&
    typeof result.hostname === "string" &&
    ALLOWED_HOSTNAMES.includes(result.hostname.toLowerCase());
}

function readText(formData, field, required = true) {
  const value = formData.get(field);
  if (typeof value !== "string") return required ? null : "";
  const cleaned = value.trim();
  if (required && !cleaned) return null;
  if (cleaned.length > (FIELD_LIMITS[field] || 600)) return null;
  return cleaned;
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value &&
    value <= new Date().toISOString().slice(0, 10);
}

async function validateDocument(file) {
  if (!(file instanceof File) || file.size === 0 || file.size > MAX_FILE_SIZE) {
    return null;
  }

  const originalName = file.name.trim();
  const dot = originalName.lastIndexOf(".");
  const extension = dot >= 0 ? originalName.slice(dot).toLowerCase() : "";

  const allowed = {
    ".pdf": "application/pdf",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
  };
  const expectedMime = allowed[extension];
  if (!expectedMime || file.type !== expectedMime) return null;

  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.length !== file.size) return null;

  let signatureValid = false;
  if (extension === ".pdf") {
    signatureValid = buffer.subarray(0, 5).toString() === "%PDF-";
  } else if (extension === ".jpg" || extension === ".jpeg") {
    signatureValid =
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff;
  } else if (extension === ".png") {
    signatureValid = buffer.subarray(0, 8).equals(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
    );
  }

  if (!signatureValid) return null;

  const safeName = originalName
    .replace(/[\\/]/g, "_")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(-160);

  return {
    buffer,
    filename: safeName || `document${extension}`,
    contentType: expectedMime,
    size: file.size,
  };
}

async function uploadPrivateDocument(file, blobToken) {
  const blob = await put(
    `tcs-invigilators/${randomUUID()}/${file.filename}`,
    file.buffer,
    {
      access: "private",
      token: blobToken,
      addRandomSuffix: true,
      contentType: file.contentType,
    }
  );

  return {
    pathname: blob.pathname,
    filename: file.filename,
    contentType: file.contentType,
    size: file.size,
  };
}

function makeReferenceId() {
  return `TCS-${Date.now()}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

function hashEditToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

function safeTokenMatch(token, storedHash) {
  if (typeof token !== "string" || !token || typeof storedHash !== "string") return false;
  const incoming = Buffer.from(hashEditToken(token), "hex");
  const stored = Buffer.from(storedHash, "hex");
  return incoming.length === stored.length && timingSafeEqual(incoming, stored);
}

function parseDocument(value) {
  if (!value) return null;
  if (typeof value === "object") return value;
  try { return JSON.parse(value); } catch { return null; }
}

export async function POST(request) {
  const uploadedPathnames = [];
  let blobToken = null;
  let databaseSaved = false;
  let oldPathnamesToDelete = [];

  try {
    const ip = getClientIp(request);
    if (!ip) {
      return NextResponse.json({ success: false, message: "Unable to identify request. Please try again." }, { status: 400 });
    }
    const rate = await submissionLimit.limit(ip);
    if (!rate.success) {
      return NextResponse.json({ success: false, message: "Submission limit reached. Please try again later." }, { status: 429 });
    }

    const formData = await request.formData();
    const token = formData.get("token");
    if (typeof token !== "string" || !token || token.length > 2048) {
      return NextResponse.json({ success: false, message: "Security verification is required." }, { status: 400 });
    }
    if (!(await verifyCaptcha(token, ip))) {
      return NextResponse.json({ success: false, message: "Security verification failed. Please try again." }, { status: 403 });
    }

    const data = {
      name: readText(formData, "name"),
      dob: readText(formData, "dob"),
      phone: readText(formData, "phone"),
      address: readText(formData, "address"),
      qualification: readText(formData, "qualification"),
      currentEmployment: readText(formData, "currentEmployment"),
      gender: readText(formData, "gender"),
      maritalStatus: readText(formData, "maritalStatus"),
      hasExperience: readText(formData, "hasExperience"),
    };
    for (const [field, value] of Object.entries(data)) {
      if (value === null) return NextResponse.json({ success: false, message: `Please provide a valid ${field}.` }, { status: 400 });
    }
    if (!isValidDate(data.dob)) return NextResponse.json({ success: false, message: "Please enter a valid Date of Birth." }, { status: 400 });
    if (!/^[0-9+\-\s]{10,15}$/.test(data.phone)) return NextResponse.json({ success: false, message: "Please enter a valid contact number." }, { status: 400 });
    if (!["Male", "Female"].includes(data.gender)) return NextResponse.json({ success: false, message: "Please select a valid gender." }, { status: 400 });
    if (!["Married", "Unmarried"].includes(data.maritalStatus)) return NextResponse.json({ success: false, message: "Please select a valid marital status." }, { status: 400 });
    if (!["Yes", "No"].includes(data.hasExperience)) return NextResponse.json({ success: false, message: "Please select a valid experience option." }, { status: 400 });

    const monthsRaw = formData.get("experienceMonths");
    let experienceMonths = null;
    if (data.hasExperience === "Yes") {
      if (typeof monthsRaw !== "string" || !/^\d{1,3}$/.test(monthsRaw) || Number(monthsRaw) > 600) {
        return NextResponse.json({ success: false, message: "Please enter experience in months (0–600)." }, { status: 400 });
      }
      experienceMonths = Number(monthsRaw);
    }

    const recordIdRaw = formData.get("recordId");
    const referenceIdRaw = formData.get("referenceId");
    const editTokenRaw = formData.get("editToken");
    const isEdit = typeof recordIdRaw === "string" && recordIdRaw.trim() !== "";
    let existing = null;
    let recordId = null;
    let referenceId = null;
    let editToken = null;

    if (isEdit) {
      if (!/^\d+$/.test(recordIdRaw) || typeof referenceIdRaw !== "string" || typeof editTokenRaw !== "string") {
        return NextResponse.json({ success: false, message: "Invalid edit request. Please reopen your application and try again." }, { status: 400 });
      }
      const [rows] = await pool.execute(
        `SELECT id, reference_id, pan_document, aadhaar_document, bank_statement_document, edit_token_hash
         FROM tcs_invigilators WHERE id = ? AND reference_id = ? LIMIT 1`,
        [Number(recordIdRaw), referenceIdRaw]
      );
      existing = rows[0];
      if (!existing || !safeTokenMatch(editTokenRaw, existing.edit_token_hash)) {
        return NextResponse.json({ success: false, message: "This edit session is invalid or expired. Please contact the Examination Cell." }, { status: 403 });
      }
      recordId = existing.id;
      referenceId = existing.reference_id;
      editToken = editTokenRaw;
    }

    const incomingFiles = {
      pan: formData.get("panFile"),
      aadhaar: formData.get("aadharFile"),
      bank: formData.get("bankStatementFile"),
    };
    const oldDocuments = isEdit ? {
      pan: parseDocument(existing.pan_document),
      aadhaar: parseDocument(existing.aadhaar_document),
      bank: parseDocument(existing.bank_statement_document),
    } : { pan: null, aadhaar: null, bank: null };

    const newFiles = {};
    for (const [key, fieldName] of [["pan", "PAN Card"], ["aadhaar", "Aadhaar Card"], ["bank", "Bank Statement"]]) {
      const incoming = incomingFiles[key];
      if (incoming instanceof File && incoming.size > 0) {
        newFiles[key] = await validateDocument(incoming);
        if (!newFiles[key]) return NextResponse.json({ success: false, message: `${fieldName} file is invalid. Upload PDF/JPG/PNG up to 5 MB.` }, { status: 400 });
      } else {
        newFiles[key] = null;
        if (!oldDocuments[key]) {
          return NextResponse.json({ success: false, message: `Please upload ${fieldName}.` }, { status: 400 });
        }
      }
    }

    blobToken = process.env.PRIVATE_BLOB_READ_WRITE_TOKEN;
    if (!blobToken) throw new Error("Private Blob token is missing.");

    const nextDocuments = { ...oldDocuments };
    for (const key of ["pan", "aadhaar", "bank"]) {
      if (newFiles[key]) {
        const metadata = await uploadPrivateDocument(newFiles[key], blobToken);
        uploadedPathnames.push(metadata.pathname);
        nextDocuments[key] = metadata;
        if (oldDocuments[key]?.pathname) oldPathnamesToDelete.push(oldDocuments[key].pathname);
      }
    }

    if (isEdit) {
      const [updateResult] = await pool.execute(
        `UPDATE tcs_invigilators SET
          name = ?, dob = ?, phone = ?, address = ?, qualification = ?, current_employment = ?,
          gender = ?, marital_status = ?, has_experience = ?, experience_months = ?,
          pan_document = ?, aadhaar_document = ?, bank_statement_document = ?,
          edit_token_hash = NULL,
          email_status = 'pending', email_error = NULL
         WHERE id = ? AND reference_id = ? AND edit_token_hash = ?`,
        [data.name, data.dob, data.phone, data.address, data.qualification, data.currentEmployment,
          data.gender, data.maritalStatus, data.hasExperience, experienceMonths,
          JSON.stringify(nextDocuments.pan), JSON.stringify(nextDocuments.aadhaar), JSON.stringify(nextDocuments.bank),
          recordId, referenceId, hashEditToken(editTokenRaw)]
      );
      if (updateResult.affectedRows !== 1) {
        for (const pathname of uploadedPathnames) {
          try { await del(pathname, { token: blobToken }); }
          catch (cleanupError) { console.error("TCS rejected-edit Blob cleanup error:", cleanupError); }
        }
        uploadedPathnames.length = 0;
        return NextResponse.json({
          success: false,
          message: "The one-time edit option has already been used. Your application cannot be edited again.",
        }, { status: 409 });
      }
      databaseSaved = true;
      // The edit credential is consumed permanently after this successful update.
      editToken = null;
    } else {
      referenceId = makeReferenceId();
      editToken = randomUUID();
      const [insertResult] = await pool.execute(
        `INSERT INTO tcs_invigilators (
          reference_id, name, dob, phone, address, qualification, current_employment,
          gender, marital_status, has_experience, experience_months,
          pan_document, aadhaar_document, bank_statement_document, edit_token_hash,
          email_status, email_error
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', NULL)`,
        [referenceId, data.name, data.dob, data.phone, data.address, data.qualification,
          data.currentEmployment, data.gender, data.maritalStatus, data.hasExperience, experienceMonths,
          JSON.stringify(nextDocuments.pan), JSON.stringify(nextDocuments.aadhaar), JSON.stringify(nextDocuments.bank),
          hashEditToken(editToken)]
      );
      recordId = insertResult.insertId;
      databaseSaved = true;
    }

    // Remove replaced files only after the DB update has committed.
    for (const pathname of oldPathnamesToDelete) {
      try { await del(pathname, { token: blobToken }); }
      catch (cleanupError) { console.error("TCS old Blob cleanup error:", cleanupError); }
    }

    let emailStatus = "sent";
    let emailError = null;
    try {
      const smtpPort = Number(process.env.SMTP_PORT || 587);
      if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD || !process.env.MAIL_FROM) {
        throw new Error("SMTP configuration is incomplete.");
      }
      const recipients = (process.env.MAIL_TO || "").split(",").map((email) => email.trim()).filter(Boolean);
      if (!recipients.length) throw new Error("MAIL_TO is not configured.");
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST, port: smtpPort, secure: smtpPort === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
      });
      await transporter.sendMail({
        from: process.env.MAIL_FROM,
        to: recipients,
        subject: `${isEdit ? "Updated" : "New"} TCS iON Invigilator Application - ${referenceId}`,
        text: [
          `${isEdit ? "Updated" : "New"} TCS iON Invigilator Application`, "",
          `Reference ID: ${referenceId}`, `Candidate Name: ${data.name}`,
          `Mobile: ${data.phone}`, `Qualification: ${data.qualification}`,
          `Current Employment: ${data.currentEmployment}`,
          `Experience: ${data.hasExperience === "Yes" ? `${experienceMonths} months` : "No"}`,
          "", "Documents are stored in private Vercel Blob storage.",
        ].join("\n"),
      });
    } catch (mailError) {
      emailStatus = "failed";
      emailError = "Email notification could not be sent.";
      console.error("TCS invigilator email error:", mailError);
    }
    try {
      await pool.execute("UPDATE tcs_invigilators SET email_status = ?, email_error = ? WHERE id = ?", [emailStatus, emailError, recordId]);
    } catch (statusUpdateError) {
      console.error("TCS email status update error:", statusUpdateError);
      emailStatus = "failed";
    }

    return NextResponse.json({
      success: true,
      message: isEdit ? "Your TCS iON Invigilator application has been updated successfully." : "Your TCS iON Invigilator application has been submitted successfully.",
      recordId, referenceId, editToken, emailStatus,
      documents: {
        pan: { filename: nextDocuments.pan.filename },
        aadhaar: { filename: nextDocuments.aadhaar.filename },
        bank: { filename: nextDocuments.bank.filename },
      },
      isUpdate: isEdit,
    }, { status: isEdit ? 200 : 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("TCS invigilator submission API error:", error);
    if (!databaseSaved && blobToken) {
      for (const pathname of uploadedPathnames) {
        try { await del(pathname, { token: blobToken }); }
        catch (cleanupError) { console.error("TCS Blob cleanup error:", cleanupError); }
      }
    }
    return NextResponse.json({ success: false, message: "Unable to submit your application. Please try again." }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
}
