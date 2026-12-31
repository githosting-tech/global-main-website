import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import {
  createCollectionItem,
  deleteCollectionItem,
  getCollectionItems,
  logActivity,
  updateCollectionItem,
} from "@/lib/admin/dbStore";
import { invalidateSiteCache } from "@/lib/admin/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COLLECTION_META = {
  departments: { label: "Departments", required: ["name", "shortName"] },
  courses: { label: "Courses & Programs", required: ["name", "shortName", "level"] },
  faculty: { label: "Faculty", required: ["name", "role"] },
  events: { label: "Events", required: ["title", "category"] },
  facilities: { label: "Campus Facilities", required: ["title"] },
  gallery: { label: "Photo Gallery", required: ["title", "category", "image"] },
  news: { label: "News & Bulletins", required: ["title", "category"] },
  notices: { label: "Notices", required: ["title", "date"] },
  recruiters: { label: "Recruiters", required: ["name"] },
  packageBands: { label: "Package Bands", required: ["range", "count"] },
  crtModules: { label: "Training Modules", required: ["title", "duration"] },
  feeSchedule: { label: "Fee Schedule", required: ["course", "duration"] },
  scholarships: { label: "Scholarships", required: ["name", "authority"] },
  admissions: { label: "Admissions", required: ["applicantName", "course"] },
  studentVerification: {
    label: "Student Verification",
    required: ["candidateName", "enrollNo", "agencyName"],
  },
  enquiries: {
    label: "Enquiries",
    required: ["name", "phone", "subject", "message"],
  },
  admissionEnquiries: {
    label: "Admission Enquiries",
    required: ["name", "phone", "subject", "message"],
  },
  contactMessages: {
    label: "Contact Messages",
    required: ["name", "phone", "subject", "message"],
  },
  careerOpenings: {
    label: "Career Openings",
    required: ["title", "department", "qualification", "experience"],
  },
  careerApplications: {
    label: "Career Applications",
    required: ["name", "contact", "positionApplied"],
  },
  tcsInvigilators: {
    label: "TCS iON Invigilators",
    required: ["name", "phone"],
  },
  blogs: {
    label: "Blogs",
    required: ["title"],
  },
  alumniRecords: {
    label: "Alumni Association",
    required: ["associationName"],
  },
  prideAlumni: {
    label: "Pride Alumni",
    required: ["name"],
  },
  alumniGallery: {
    label: "Alumni Meet Gallery",
    required: ["src"],
  },
};

function getPermissionFor(collection) {
  return collection === "enquiries" ||
    collection === "admissionEnquiries" ||
    collection === "contactMessages" ||
    collection === "studentVerification" ||
    collection === "careerApplications" ||
    collection === "tcsInvigilators"
    ? "enquiries:manage"
    : "content:manage";
}

function labelFor(item) {
  return (
    item?.title ||
    item?.name ||
    item?.candidateName ||
    item?.course ||
    item?.applicantName ||
    item?.range ||
    item?.id ||
    "record"
  );
}

export async function GET(request, { params }) {
  try {
    const { errorResponse } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    const { collection } = await params;
    if (!COLLECTION_META[collection]) {
      return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
    }

    const items = await getCollectionItems(collection);
    return NextResponse.json(
      { collection, items },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("[Admin Collection GET Error]", error);
    return NextResponse.json(
      { error: "Unable to fetch records from database." },
      { status: 500 }
    );
  }
}

export async function POST(request, { params }) {
  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    const { collection } = await params;
    const meta = COLLECTION_META[collection];
    if (!meta) {
      return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
    }

    if (!hasPermission(session.role, getPermissionFor(collection))) {
      return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    for (const field of meta.required) {
      if (!String(body[field] ?? "").trim()) {
        return NextResponse.json(
          { error: `Field "${field}" is required.` },
          { status: 400 }
        );
      }
    }

    const newItem = await createCollectionItem(collection, body);

    await logActivity({
      action: "Create",
      module: meta.label,
      summary: `Added "${labelFor(newItem)}"`,
      actor: session.name,
    });

    invalidateSiteCache(collection);
    return NextResponse.json({ item: newItem }, { status: 201 });
  } catch (error) {
    console.error("[Admin Collection POST Error]", error);
    if (error?.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { error: "A record with this unique identifier or name already exists." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: error?.message || "Failed to create record in database." },
      { status: 500 }
    );
  }
}

async function handleUpdate(request, { params }) {
  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    const { collection } = await params;
    const meta = COLLECTION_META[collection];
    if (!meta) {
      return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
    }

    if (!hasPermission(session.role, getPermissionFor(collection))) {
      return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || body.id === undefined || body.id === null) {
      return NextResponse.json({ error: "Record id is required." }, { status: 400 });
    }

    const updated = await updateCollectionItem(collection, body);
    if (!updated) {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }

    await logActivity({
      action: "Update",
      module: meta.label,
      summary: `Updated "${labelFor(updated)}"`,
      actor: session.name,
    });

    invalidateSiteCache(collection);
    return NextResponse.json({ item: updated });
  } catch (error) {
    console.error("[Admin Collection UPDATE Error]", error);
    if (error?.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { error: "Duplicate value conflicts with an existing record." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: error?.message || "Failed to update record in database." },
      { status: 500 }
    );
  }
}

export const PATCH = handleUpdate;
export const PUT = handleUpdate;

export async function DELETE(request, { params }) {
  try {
    const { errorResponse, session } = await requireAdminApiSession();
    if (errorResponse) return errorResponse;

    const { collection } = await params;
    const meta = COLLECTION_META[collection];
    if (!meta) {
      return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
    }

    if (!hasPermission(session.role, getPermissionFor(collection))) {
      return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
    }

    const url = new URL(request.url);
    let targetId = url.searchParams.get("id");
    if (!targetId) {
      const body = await request.json().catch(() => ({}));
      targetId = body?.id;
    }

    if (targetId === undefined || targetId === null || String(targetId).trim() === "") {
      return NextResponse.json({ error: "Record id is required." }, { status: 400 });
    }

    const deletedName = await deleteCollectionItem(collection, targetId);
    if (!deletedName) {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }

    await logActivity({
      action: "Delete",
      module: meta.label,
      summary: `Deleted "${deletedName}"`,
      actor: session.name,
    });

    invalidateSiteCache(collection);
    return NextResponse.json({ success: true, deletedId: targetId });
  } catch (error) {
    console.error("[Admin Collection DELETE Error]", error);
    return NextResponse.json(
      { error: error?.message || "Failed to delete record from database." },
      { status: 500 }
    );
  }
}
