import { randomBytes } from "crypto";
import pool from "@/lib/db";

export const runtime = "nodejs";

const ALLOWED_BRANCHES = [
  "B.Tech Computer Science & Engineering",
  "B.Tech CSE (AI & Machine Learning)",
  "B.Tech CSE (IoT & Cyber Security including Blockchain)",
  "B.Tech CSE (Data Science)",
  "B.Tech Civil Engineering",
  "B.Tech Mechanical Engineering",
  "B.Tech Electronics & Communication Engineering",
  "MBA (Dual Specialization: Mkt, Fin, HR)",
  "MBA (Hospital Administration)",
  "M.Tech Computer Science & Engineering",
  "M.Tech Structural Engineering",
  "M.Tech Embedded Systems",
  "M.Tech Data Sciences",
  "Polytechnic Diploma in Computer Science",
  "Polytechnic Diploma in Mechanical Engineering",
];

const ALLOWED_CATEGORIES = [
  "Academic & Evaluation Concern",
  "Library & Laboratory Amenities",
  "Bus Transit / Transportation Issue",
  "Canteen & Food Quality",
  "Hostel / Accommodation Matter",
  "Anti-Ragging / Discipline Concern",
  "General Administrative Query",
];

const cleanText = (value) =>
  typeof value === "string" ? value.trim() : "";

function generateReferenceId() {
  const year = new Date().getFullYear();
  const suffix = randomBytes(4).toString("hex").toUpperCase();
  return `GRV-${year}-${suffix}`;
}

export async function POST(request) {
  try {
    let body;

    try {
      body = await request.json();
    } catch {
      return Response.json(
        { success: false, message: "Invalid request body." },
        { status: 400 }
      );
    }

    const studentName = cleanText(body.studentName);
    const enrollmentNo = cleanText(body.enrollmentNo);
    const branch = cleanText(body.branch);
    const semester = cleanText(body.semester);
    const category = cleanText(body.category);
    const description = cleanText(body.description);
    const contactNumber = cleanText(body.contactNumber);

    const errors = {};

    if (studentName.length < 2 || studentName.length > 150) {
      errors.studentName = "Student name must be between 2 and 150 characters.";
    }

    if (enrollmentNo.length < 2 || enrollmentNo.length > 50) {
      errors.enrollmentNo = "Enter a valid enrollment or roll number.";
    }

    if (!ALLOWED_BRANCHES.includes(branch)) {
      errors.branch = "Select a valid department or branch.";
    }

    if (semester.length > 30) {
      errors.semester = "Semester value is invalid.";
    }

    if (!ALLOWED_CATEGORIES.includes(category)) {
      errors.category = "Select a valid grievance category.";
    }

    if (description.length < 10 || description.length > 10000) {
      errors.description = "Grievance description must be between 10 and 10,000 characters.";
    }

    // Accept Indian mobile numbers with an optional +91 prefix and common separators.
    const normalizedPhone = contactNumber.replace(/[\s()-]/g, "");
    if (!/^(?:\+91)?[6-9]\d{9}$/.test(normalizedPhone)) {
      errors.contactNumber = "Enter a valid 10-digit Indian mobile number.";
    }

    if (Object.keys(errors).length > 0) {
      return Response.json(
        {
          success: false,
          message: Object.values(errors).join(" "),
          errors,
        },
        { status: 422 }
      );
    }

    const referenceId = generateReferenceId();

    await pool.execute(
      `INSERT INTO student_grievances
        (reference_id, student_name, enrollment_no, branch, semester, category, description, contact_number)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        referenceId,
        studentName,
        enrollmentNo,
        branch,
        semester || null,
        category,
        description,
        normalizedPhone,
      ]
    );

    return Response.json(
      {
        success: true,
        message: "Grievance registered successfully.",
        referenceId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Student grievance submission failed:", error);

    return Response.json(
      {
        success: false,
        message: "Unable to submit your grievance right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
