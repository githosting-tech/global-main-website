import crypto from "node:crypto";
import pool from "@/lib/db";

function safeParseJson(value, fallback) {
  if (value === null || value === undefined) return fallback;
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function slugify(value, fallbackPrefix = "item") {
  const s = String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || `${fallbackPrefix}-${crypto.randomBytes(3).toString("hex")}`;
}

export function parseSeatCount(intakeStr) {
  if (!intakeStr) return 0;
  const match = String(intakeStr).match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function makeArray(val) {
  if (Array.isArray(val)) return val;
  if (typeof val === "string") {
    return val
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function formatDateOnly(value) {
  if (!value) return "";
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const y = value.getFullYear();
    const m = String(value.getMonth() + 1).padStart(2, "0");
    const d = String(value.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  const str = String(value);
  return /^\d{4}-\d{2}-\d{2}/.test(str) ? str.slice(0, 10) : str;
}

function getResumeDisplayName(raw) {
  if (!raw) return "";
  const parsed = safeParseJson(raw, null);
  if (parsed && typeof parsed === "object") {
    return parsed.filename || parsed.pathname || "Attached Resume";
  }
  return String(raw).split("/").pop() || String(raw);
}

function sanitizeObj(obj) {
  const clean = {};
  for (const [k, v] of Object.entries(obj || {})) {
    if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
    clean[k] = v;
  }
  return clean;
}

// ---------------- Activity Logs ----------------

export async function logActivity({ action, module, summary, actor }) {
  try {
    await pool.execute(
      `INSERT INTO activity_logs (action, module, summary, actor)
       VALUES (?, ?, ?, ?)`,
      [
        String(action || "Update").slice(0, 50),
        String(module || "System").slice(0, 100),
        String(summary || ""),
        String(actor || "Administrator").slice(0, 150),
      ]
    );
  } catch (err) {
    console.error("[ActivityLog DB Error]", err?.message || err);
  }
}

export async function getActivityLogs(limit = 50) {
  const safeLimit = Math.max(1, Math.min(200, Number(limit) || 50));
  const [rows] = await pool.query(
    `SELECT id, action, module, summary, actor, created_at AS createdAt
     FROM activity_logs
     ORDER BY created_at DESC
     LIMIT ${safeLimit}`
  );
  return rows.map((r) => ({ ...r, id: String(r.id) }));
}

// ---------------- Admin Users ----------------

export async function getAdminUsersFromDb() {
  const [rows] = await pool.execute(
    `SELECT id, name, username, email, role, is_active, created_at, last_login_at
     FROM admin_users
     ORDER BY id ASC`
  );
  return rows.map((r) => ({
    id: String(r.id),
    name: r.name,
    username: r.username,
    email: r.email,
    role: r.role,
    active: Boolean(r.is_active),
    createdAt: r.created_at,
    lastLoginAt: r.last_login_at || null,
  }));
}

// ---------------- Collection Readers ----------------

async function readDepartments() {
  const [rows] = await pool.execute(
    "SELECT * FROM departmentsdata ORDER BY name ASC"
  );
  return rows.map((d) => {
    const hod = safeParseJson(d.hod, {});
    const faculty = safeParseJson(d.faculty, []);
    const labs = safeParseJson(d.laboratories, []);
    return {
      id: d.id,
      name: d.name,
      shortName: d.shortName || "",
      tagline: d.tagline || "",
      iconName: d.iconName || "Laptop",
      hodName: hod?.name || "",
      hodDesignation: hod?.designation || "",
      hodEmail: hod?.email || "",
      hodExperience: hod?.experience || "",
      vision: d.vision || "",
      mission: safeParseJson(d.mission, []),
      facultyCount: Array.isArray(faculty) ? faculty.length : 0,
      labsCount: Array.isArray(labs) ? labs.length : 0,
      laboratories: labs,
      programsOffered: safeParseJson(d.programsOffered, []),
      keyStats: safeParseJson(d.keyStats, []),
      createdAt: d.created_at,
      updatedAt: d.updated_at,
    };
  });
}

async function readCourses() {
  const [rows] = await pool.execute(
    "SELECT * FROM programsdata ORDER BY level ASC, name ASC"
  );
  return rows.map((p) => ({
    id: p.id,
    slug: p.slug,
    level: p.level || "",
    category: p.category || "",
    name: p.name,
    shortName: p.shortName || "",
    department: p.department || "",
    duration: p.duration || "",
    intake: p.intake || "",
    affiliation: p.affiliation || "",
    eligibility: p.eligibility || "",
    overview: p.overview || "",
    highlights: safeParseJson(p.highlights, []),
    careers: safeParseJson(p.careers, []),
    createdAt: p.created_at,
    updatedAt: p.updated_at,
  }));
}

async function readFaculty() {
  const [depts] = await pool.execute(
    "SELECT id, name, shortName, hod, faculty FROM departmentsdata ORDER BY name ASC"
  );
  const [team] = await pool.execute(
    "SELECT * FROM teammembersdata ORDER BY id ASC"
  );

  const list = [];

  for (const d of depts) {
    const hod = safeParseJson(d.hod, {});
    const faculty = safeParseJson(d.faculty, []);
    (Array.isArray(faculty) ? faculty : []).forEach((f, idx) => {
      list.push({
        id: f.id || `${d.id}::fac::${idx}`,
        name: f.name || "",
        role: f.role || "",
        specialization: f.spec || f.specialization || "",
        experience: f.exp || f.experience || "",
        departmentId: d.id,
        departmentName: d.shortName || d.name,
        email: f.email || (f.name === hod?.name ? hod?.email || "" : ""),
        phone: f.phone || "",
        photo: f.photo || "",
        type: "Academic Faculty",
      });
    });
  }

  for (const m of team) {
    list.push({
      id: `tpo::${m.id}`,
      dbId: m.id,
      name: m.name || "",
      role: m.role || "",
      specialization: m.dept || m.qualification || "",
      qualification: m.qualification || "",
      certification: m.certification || "",
      experience: m.experience || "",
      departmentId: "placement-cell",
      departmentName: "Training & Placement Cell",
      email: m.email || "",
      phone: m.contact || "",
      photo: m.photo || "",
      type: "Placement & Training Team",
    });
  }

  return list;
}

async function readEvents() {
  const [rows] = await pool.execute(
    "SELECT * FROM eventsdata ORDER BY created_at DESC"
  );
  return rows.map((e) => ({
    id: e.id,
    slug: e.slug,
    title: e.title,
    subtitle: e.subtitle || "",
    category: e.category || "",
    featured: Boolean(e.featured),
    footfall: e.footfall || "",
    date: e.date || "",
    image: e.image || "",
    description: e.description || "",
    highlights: safeParseJson(e.highlights, []),
    createdAt: e.created_at,
    updatedAt: e.updated_at,
  }));
}

async function readFacilities() {
  const [rows] = await pool.execute(
    "SELECT * FROM facilitiesdata ORDER BY created_at DESC"
  );
  return rows.map((f) => ({
    id: f.id,
    title: f.title,
    tagline: f.tagline || "",
    slug: f.slug,
    icon: f.icon || "Building2",
    image: f.image || "",
    description: f.description || "",
    features: safeParseJson(f.features, []),
    timings: f.timings || "",
    createdAt: f.created_at,
    updatedAt: f.updated_at,
  }));
}

async function readGallery() {
  const [rows] = await pool.execute(
    "SELECT id, title, category, image, caption, categories, created_at, updated_at FROM gallerydata ORDER BY id ASC"
  );
  return rows.map((g) => ({
    id: g.id,
    title: g.title,
    category: g.category || "Campus",
    image: g.image || "",
    caption: g.caption || "",
    createdAt: g.created_at,
    updatedAt: g.updated_at,
  }));
}

export async function readGalleryCategories() {
  const [rows] = await pool.execute(
    "SELECT categories FROM gallerydata ORDER BY id ASC LIMIT 1"
  );
  const parsed = safeParseJson(rows[0]?.categories, null);
  return Array.isArray(parsed) && parsed.length > 0
    ? parsed
    : ["All", "Campus", "Academics", "Events", "Placements", "NCC", "Sports"];
}

async function ensureGalleryCategory(categoryName) {
  const cat = String(categoryName || "").trim();
  if (!cat) return;
  const [rows] = await pool.execute(
    "SELECT id, categories FROM gallerydata ORDER BY id ASC LIMIT 1"
  );
  if (rows.length === 0) return;
  const current = safeParseJson(rows[0].categories, ["All"]);
  const list = Array.isArray(current) ? [...current] : ["All"];
  if (!list.includes("All")) list.unshift("All");
  if (!list.includes(cat)) {
    list.push(cat);
    await pool.execute("UPDATE gallerydata SET categories = ? WHERE id = ?", [
      JSON.stringify(list),
      rows[0].id,
    ]);
  }
}

async function readNewsRow() {
  const [rows] = await pool.execute(
    "SELECT id, newsData, noticesData FROM newsdata WHERE id = 1 LIMIT 1"
  );
  if (rows.length === 0) {
    return { newsData: [], noticesData: [] };
  }
  return {
    newsData: safeParseJson(rows[0].newsData, []),
    noticesData: safeParseJson(rows[0].noticesData, []),
  };
}

async function readPlacementsRow() {
  const [rows] = await pool.execute(
    "SELECT * FROM placementsdata WHERE id = 1 LIMIT 1"
  );
  if (rows.length === 0) {
    return {
      overview: {},
      highlights: [],
      packageBands: [],
      topRecruiters: [],
      crtModules: [],
    };
  }
  const r = rows[0];
  return {
    overview: safeParseJson(r.overview, {}),
    highlights: safeParseJson(r.highlights, []),
    packageBands: safeParseJson(r.packageBands, []),
    topRecruiters: safeParseJson(r.topRecruiters, []),
    crtModules: safeParseJson(r.crtModules, []),
  };
}

function attachStableIds(list, prefix) {
  return (Array.isArray(list) ? list : []).map((item, idx) => ({
    ...item,
    id: item?.id ? String(item.id) : `${prefix}-${idx + 1}`,
  }));
}

async function readFeeSchedule() {
  const courses = await readCourses();
  return courses.map((p) => ({
    id: p.id,
    course: p.name,
    shortName: p.shortName,
    level: p.level,
    duration: p.duration,
    intake: p.intake,
    tuitionNorm: "As per AFRC MP norms",
    scholarshipEligible: "Yes (MP Post-Matric / MPTAAS / AICTE)",
  }));
}

async function readScholarships() {
  const [rows] = await pool.execute(
    "SELECT id, name, authority, benefit, portal, status, created_at, updated_at FROM scholarships ORDER BY created_at DESC"
  );
  return rows.map((s) => ({
    id: s.id,
    name: s.name,
    authority: s.authority,
    benefit: s.benefit,
    portal: s.portal || "",
    status: s.status || "Active",
    createdAt: s.created_at,
    updatedAt: s.updated_at,
  }));
}

async function readAdmissions() {
  const [rows] = await pool.execute(
    `SELECT id, application_no, full_name, father_name, phone, email, category,
            qualifying_exam, percentage, jee_score, preferred_branch, city, state,
            message, status, created_at, updated_at
     FROM admissions
     ORDER BY created_at DESC`
  );
  return rows.map((a) => ({
    id: String(a.id),
    applicationNo: a.application_no,
    applicantName: a.full_name,
    fatherName: a.father_name,
    phone: a.phone,
    email: a.email,
    category: a.category,
    qualifyingExam: a.qualifying_exam,
    percentage: a.percentage,
    jeeScore: a.jee_score || "",
    course: a.preferred_branch,
    city: a.city,
    state: a.state || "Madhya Pradesh",
    message: a.message || "",
    status: a.status || "New",
    createdAt: a.created_at,
    updatedAt: a.updated_at,
  }));
}

function buildPrivateDocMeta(raw, source, rowId, docKey, index = null) {
  if (!raw) return null;
  if (raw === "N/A") return null;

  const parsedObj =
    typeof raw === "object"
      ? raw
      : typeof raw === "string" && raw.trim().startsWith("{")
      ? safeParseJson(raw, null)
      : null;

  const indexQuery = index !== null ? `&index=${encodeURIComponent(index)}` : "";

  if (parsedObj && typeof parsedObj === "object" && parsedObj.pathname) {
    const filename =
      parsedObj.filename ||
      String(parsedObj.pathname || "").split("/").pop() ||
      "Document";
    const contentType = parsedObj.contentType || "";
    const pathname = String(parsedObj.pathname || "");
    const folder = pathname.includes("/")
      ? pathname.split("/").slice(0, -1).join("/")
      : source;
    return {
      key: index !== null ? `${docKey}-${index}` : docKey,
      filename,
      contentType,
      size: Number(parsedObj.size) || 0,
      pathname,
      folder,
      isBlob: true,
      isImage:
        contentType.startsWith("image/") ||
        /\.(png|jpe?g|webp|gif)$/i.test(filename),
      isPdf: contentType === "application/pdf" || /\.pdf$/i.test(filename),
      previewUrl: `/api/admin/private-document?source=${encodeURIComponent(source)}&id=${encodeURIComponent(rowId)}&doc=${encodeURIComponent(docKey)}${indexQuery}`,
      downloadUrl: `/api/admin/private-document?source=${encodeURIComponent(source)}&id=${encodeURIComponent(rowId)}&doc=${encodeURIComponent(docKey)}${indexQuery}&download=1`,
    };
  }

  const str = String(raw || "").trim();
  if (!str || str === "[]" || str === "{}") return null;
  const filename = str.split("/").pop() || "Document";
  return {
    key: index !== null ? `${docKey}-${index}` : docKey,
    filename,
    contentType: /\.pdf$/i.test(filename) ? "application/pdf" : "",
    size: 0,
    pathname: str,
    folder: str.includes("/") ? str.split("/").slice(0, -1).join("/") : "uploads",
    isBlob: false,
    isImage: /\.(png|jpe?g|webp|gif)$/i.test(filename),
    isPdf: /\.pdf$/i.test(filename),
    previewUrl: str,
    downloadUrl: str.includes("/api/media/file/") ? `${str}?download=1` : str,
  };
}

function buildPrivateDocList(raw, source, rowId, docKey) {
  if (!raw) return [];
  const parsed = typeof raw === "string" ? safeParseJson(raw, []) : raw;
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((entry, idx) => buildPrivateDocMeta(entry, source, rowId, docKey, idx))
    .filter(Boolean);
}

async function readStudentVerifications() {
  const [rows] = await pool.execute(
    `SELECT id, agency_name, agency_contact_number, agency_email, office_address,
            agency_other_details, candidate_name, degree_type, course_name,
            study_tenure, passing_year, enroll_no, grade_obtained, backlog,
            study_mode, contact_email, contact_number, degree_certificate,
            final_marksheet, other_documents, email_status, email_error, created_at
     FROM student_verification
     ORDER BY created_at DESC`
  );
  return rows.map((r) => ({
    id: String(r.id),
    agencyName: r.agency_name || "",
    agencyContactNumber: r.agency_contact_number || "",
    agencyEmail: r.agency_email || "",
    officeAddress: r.office_address || "",
    agencyOtherDetails: r.agency_other_details || "",
    candidateName: r.candidate_name || "",
    degreeType: r.degree_type || "",
    courseName: r.course_name || "",
    studyTenure: r.study_tenure || "",
    passingYear: r.passing_year ? String(r.passing_year) : "",
    enrollNo: r.enroll_no || "",
    gradeObtained: r.grade_obtained || "",
    backlog: r.backlog || "",
    studyMode: r.study_mode || "",
    contactEmail: r.contact_email || "",
    contactNumber: r.contact_number || "",
    degreeCertificate: r.degree_certificate || "",
    finalMarksheet: r.final_marksheet || "",
    otherDocuments: r.other_documents || "",
    degreeMeta: buildPrivateDocMeta(
      r.degree_certificate,
      "studentVerification",
      r.id,
      "degree"
    ),
    marksheetMeta: buildPrivateDocMeta(
      r.final_marksheet,
      "studentVerification",
      r.id,
      "marksheet"
    ),
    otherDocsMeta: buildPrivateDocList(
      r.other_documents,
      "studentVerification",
      r.id,
      "other"
    ),
    emailStatus: r.email_status || "pending",
    emailError: r.email_error || "",
    createdAt: r.created_at,
  }));
}

async function readEnquiries() {
  const [rows] = await pool.execute(
    `SELECT id, name, phone, email, subject, message, created_at
     FROM enquiries
     ORDER BY created_at DESC`
  );
  return rows.map((e) => ({
    id: String(e.id),
    name: e.name || "",
    phone: e.phone || "",
    email: e.email || "",
    subject: e.subject || "",
    message: e.message || "",
    createdAt: e.created_at,
  }));
}

async function readBlogs() {
  const [rows] = await pool.execute(
    `SELECT id, slug, title, category, date, author, image, bannerImage, excerpt,
            paragraphs, created_at, updated_at
     FROM blogsdata
     ORDER BY id DESC`
  );
  return rows.map((b) => ({
    id: String(b.id),
    slug: b.slug || "",
    title: b.title || "",
    category: b.category || "",
    date: b.date || "",
    author: b.author || "",
    image: b.image || "",
    bannerImage: b.bannerImage || "",
    excerpt: b.excerpt || "",
    paragraphs: safeParseJson(b.paragraphs, []),
    createdAt: b.created_at,
    updatedAt: b.updated_at,
  }));
}

async function readAlumniRow() {
  const [rows] = await pool.execute(
    `SELECT id, association_name, short_name, portal_url, overview, meet_info,
            aim, objectives, meet_gallery, pride_alumni, mechanical_showcase,
            created_at, updated_at
     FROM alumni_data
     ORDER BY id ASC
     LIMIT 1`
  );
  if (rows.length === 0) return null;
  const r = rows[0];
  return {
    ...r,
    objectivesParsed: safeParseJson(r.objectives, []),
    meetGalleryParsed: safeParseJson(r.meet_gallery, []),
    prideAlumniParsed: safeParseJson(r.pride_alumni, []),
  };
}

async function readAlumniRecords() {
  const [rows] = await pool.execute(
    `SELECT id, association_name, short_name, portal_url, overview, meet_info,
            aim, objectives, mechanical_showcase, created_at, updated_at
     FROM alumni_data
     ORDER BY id ASC`
  );
  return rows.map((r) => ({
    id: String(r.id),
    associationName: r.association_name || "",
    shortName: r.short_name || "",
    portalUrl: r.portal_url || "",
    overview: r.overview || "",
    meetInfo: r.meet_info || "",
    aim: r.aim || "",
    objectives: safeParseJson(r.objectives, []),
    mechanicalShowcase: r.mechanical_showcase || "",
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

async function readPrideAlumni() {
  const row = await readAlumniRow();
  if (!row) return [];
  return attachStableIds(row.prideAlumniParsed, "pa").map((a) => ({
    id: String(a.id),
    name: a.name || "",
    branch: a.branch || "",
    batch: a.batch || "",
    company: a.company || "",
    role: a.role || "",
    photo: a.photo || "",
  }));
}

async function readAlumniGallery() {
  const row = await readAlumniRow();
  if (!row) return [];
  return attachStableIds(row.meetGalleryParsed, "ag").map((g) => ({
    id: String(g.id),
    src: g.src || "",
    caption: g.caption || "",
  }));
}

export async function getPublicBlogsFromDb() {
  const [rows] = await pool.execute(
    `SELECT id, slug, title, category, date, author, image, bannerImage, excerpt, paragraphs
     FROM blogsdata
     ORDER BY id DESC`
  );
  return rows.map((b) => ({
    slug: b.slug || String(b.id),
    title: b.title || "",
    category: b.category || "Academics",
    date: b.date || "",
    author: b.author || "BGIEM Editorial",
    image: b.image || "/images/college-image.png",
    bannerImage: b.bannerImage || b.image || "/images/college-image.png",
    excerpt: b.excerpt || "",
    paragraphs: safeParseJson(b.paragraphs, []),
  }));
}

export async function getPublicAlumniFromDb() {
  const row = await readAlumniRow();
  if (!row) return null;
  return {
    associationName: row.association_name || "",
    shortName: row.short_name || "",
    portalUrl: row.portal_url || "",
    overview: row.overview || "",
    meetInfo: row.meet_info || "",
    aim: row.aim || "",
    objectives: Array.isArray(row.objectivesParsed) ? row.objectivesParsed : [],
    meetGallery: Array.isArray(row.meetGalleryParsed)
      ? row.meetGalleryParsed.map((g) => ({
          src: g?.src || "",
          caption: g?.caption || "",
        }))
      : [],
    prideAlumni: Array.isArray(row.prideAlumniParsed)
      ? row.prideAlumniParsed.map((a) => ({
          name: a?.name || "",
          branch: a?.branch || "",
          batch: a?.batch || "",
          company: a?.company || "",
          role: a?.role || "",
          ...(a?.photo ? { photo: a.photo } : {}),
        }))
      : [],
    mechanicalShowcase: row.mechanical_showcase || "/images/alumni/me1.jpg",
  };
}

async function readCareerOpenings() {
  const [rows] = await pool.execute(
    `SELECT id, slug, title, department, vacancies, experience, qualification,
            employment_type, salary, benefits, location, summary, responsibilities,
            status, sort_order, created_at, updated_at
     FROM career_openings
     ORDER BY sort_order ASC, id DESC`
  );
  return rows.map((r) => ({
    id: String(r.id),
    slug: r.slug || "",
    title: r.title || "",
    department: r.department || "",
    vacancies: r.vacancies || "Open",
    experience: r.experience || "",
    qualification: r.qualification || "",
    employmentType: r.employment_type || "",
    salary: r.salary || "",
    benefits: r.benefits || "",
    location: r.location || "",
    summary: r.summary || "",
    responsibilities: safeParseJson(r.responsibilities, []),
    status: r.status || "draft",
    sortOrder: r.sort_order ?? 0,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

export async function getPublishedCareerOpenings() {
  const [rows] = await pool.execute(
    `SELECT id, slug, title, department, vacancies, experience, qualification,
            employment_type, salary, benefits, location, summary, responsibilities
     FROM career_openings
     WHERE status = 'published'
     ORDER BY sort_order ASC, id DESC`
  );
  return rows.map((r) => ({
    id: r.slug || String(r.id),
    title: r.title || "",
    department: r.department || "",
    vacancies: r.vacancies || "Open",
    experience: r.experience || "",
    qualification: r.qualification || "",
    employmentType: r.employment_type || "",
    salary: r.salary || "",
    benefits: r.benefits || "",
    location: r.location || "",
    summary: r.summary || "",
    responsibilities: safeParseJson(r.responsibilities, []),
  }));
}

function parseDocMeta(raw, rowId, docKey) {
  if (!raw) return null;
  if (typeof raw === "string" && raw.trim().startsWith("{")) {
    const parsed = safeParseJson(raw, null);
    if (parsed && typeof parsed === "object") {
      const filename = parsed.filename || String(parsed.pathname || "").split("/").pop() || "Document";
      const contentType = parsed.contentType || "";
      const pathname = parsed.pathname || "";
      const folder = pathname.includes("/") ? pathname.split("/").slice(0, -1).join("/") : "tcs-invigilators";
      return {
        key: docKey,
        filename,
        contentType,
        size: Number(parsed.size) || 0,
        pathname,
        folder,
        isBlob: true,
        isImage: contentType.startsWith("image/") || /\.(png|jpe?g|webp|gif)$/i.test(filename),
        isPdf: contentType === "application/pdf" || /\.pdf$/i.test(filename),
        previewUrl: `/api/admin/tcs-invigilators/document?id=${encodeURIComponent(rowId)}&doc=${encodeURIComponent(docKey)}`,
        downloadUrl: `/api/admin/tcs-invigilators/document?id=${encodeURIComponent(rowId)}&doc=${encodeURIComponent(docKey)}&download=1`,
      };
    }
  }
  const str = String(raw);
  const filename = str.split("/").pop() || "Document";
  return {
    key: docKey,
    filename,
    contentType: /\.pdf$/i.test(filename) ? "application/pdf" : "",
    size: 0,
    pathname: str,
    folder: str.includes("/") ? str.split("/").slice(0, -1).join("/") : "uploads",
    isBlob: false,
    isImage: /\.(png|jpe?g|webp|gif)$/i.test(filename),
    isPdf: /\.pdf$/i.test(filename),
    previewUrl: str,
    downloadUrl: str.includes("/api/media/file/") ? `${str}?download=1` : str,
  };
}

async function readTcsInvigilators() {
  const [rows] = await pool.execute(
    `SELECT id, reference_id, name, dob, phone, address, qualification,
            current_employment, gender, marital_status, has_experience,
            experience_months, pan_document, aadhaar_document,
            bank_statement_document, email_status, email_error,
            created_at, updated_at
     FROM tcs_invigilators
     ORDER BY created_at DESC`
  );
  return rows.map((r) => ({
    id: String(r.id),
    referenceId: r.reference_id || "",
    name: r.name || "",
    dob: formatDateOnly(r.dob),
    phone: r.phone || "",
    address: r.address || "",
    qualification: r.qualification || "",
    currentEmployment: r.current_employment || "",
    gender: r.gender || "",
    maritalStatus: r.marital_status || "",
    hasExperience: r.has_experience || "No",
    experienceMonths: r.experience_months ?? "",
    panDocument: r.pan_document || "",
    aadhaarDocument: r.aadhaar_document || "",
    bankStatementDocument: r.bank_statement_document || "",
    panMeta: parseDocMeta(r.pan_document, r.id, "pan"),
    aadhaarMeta: parseDocMeta(r.aadhaar_document, r.id, "aadhaar"),
    bankMeta: parseDocMeta(r.bank_statement_document, r.id, "bank"),
    emailStatus: r.email_status || "pending",
    emailError: r.email_error || "",
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

async function readCareerApplications() {
  const [rows] = await pool.execute(
    `SELECT id, name, dob, contact, address, qualification, current_employment,
            experience_months, position_applied, resume, email_status, email_error,
            created_at, updated_at
     FROM career_applications
     ORDER BY created_at DESC`
  );
  return rows.map((r) => ({
    id: String(r.id),
    name: r.name || "",
    dob: formatDateOnly(r.dob),
    contact: r.contact || "",
    address: r.address || "",
    qualification: r.qualification || "",
    currentEmployment: r.current_employment || "",
    experienceMonths: r.experience_months ?? 0,
    positionApplied: r.position_applied || "",
    resume: r.resume || "",
    resumeName: getResumeDisplayName(r.resume),
    resumeMeta: buildPrivateDocMeta(
      r.resume,
      "careerApplications",
      r.id,
      "resume"
    ),
    emailStatus: r.email_status || "pending",
    emailError: r.email_error || "",
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

// ---------------- Public Collection Getter ----------------

export async function getCollectionItems(collection) {
  switch (collection) {
    case "departments":
      return readDepartments();
    case "courses":
      return readCourses();
    case "faculty":
      return readFaculty();
    case "events":
      return readEvents();
    case "facilities":
      return readFacilities();
    case "gallery":
      return readGallery();
    case "news":
      return attachStableIds((await readNewsRow()).newsData, "news");
    case "notices":
      return attachStableIds((await readNewsRow()).noticesData, "notice");
    case "recruiters":
      return attachStableIds((await readPlacementsRow()).topRecruiters, "rec");
    case "packageBands":
      return attachStableIds((await readPlacementsRow()).packageBands, "pb");
    case "crtModules":
      return attachStableIds((await readPlacementsRow()).crtModules, "crt");
    case "feeSchedule":
      return readFeeSchedule();
    case "scholarships":
      return readScholarships();
    case "admissions":
      return readAdmissions();
    case "studentVerification":
      return readStudentVerifications();
    case "enquiries":
    case "admissionEnquiries":
    case "contactMessages":
      return readEnquiries();
    case "careerOpenings":
      return readCareerOpenings();
    case "careerApplications":
      return readCareerApplications();
    case "tcsInvigilators":
      return readTcsInvigilators();
    case "blogs":
      return readBlogs();
    case "alumniRecords":
      return readAlumniRecords();
    case "prideAlumni":
      return readPrideAlumni();
    case "alumniGallery":
      return readAlumniGallery();
    default:
      throw new Error(`Unknown collection: ${collection}`);
  }
}

// ---------------- Website Content (collegedata + mandatory + ncc) ----------------

export async function getWebsiteContentFromDb() {
  const [[collegeRows], [mandatoryRows], [nccRows]] = await Promise.all([
    pool.execute("SELECT * FROM collegedata LIMIT 1"),
    pool.execute("SELECT institutionDetails, downloadsList FROM mandatorydata WHERE id = 1 LIMIT 1"),
    pool.execute("SELECT overview FROM nccdata WHERE id = 1 LIMIT 1"),
  ]);

  const c = collegeRows[0] || {};
  const m = mandatoryRows[0] || {};
  const n = nccRows[0] || {};

  return {
    name: c.name || "",
    shortName: c.shortName || "",
    abbreviation: c.abbreviation || "",
    trust: c.trust || "",
    group: c.group_name || "",
    tagline: c.tagline || "",
    established: c.established || 2009,
    campusSize: c.campusSize || "",
    vision: c.vision || "",
    visionSubtext: c.visionSubtext || "",
    leadership: safeParseJson(c.leadership, {}),
    contact: safeParseJson(c.contact, {}),
    approvals: safeParseJson(c.approvals, []),
    stats: safeParseJson(c.stats, []),
    mission: safeParseJson(c.mission, []),
    coreValues: safeParseJson(c.coreValues, []),
    qualityPolicy: safeParseJson(c.qualityPolicy, {}),
    institutionDetails: safeParseJson(m.institutionDetails, {}),
    downloadsList: safeParseJson(m.downloadsList, []),
    nccUnit: safeParseJson(n.overview, {}),
  };
}

export async function updateWebsiteContentInDb(body) {
  const [rows] = await pool.execute("SELECT * FROM collegedata LIMIT 1");
  if (rows.length === 0) {
    throw new Error("College data record not found in database.");
  }
  const current = rows[0];
  const curLeadership = safeParseJson(current.leadership, {});
  const curContact = safeParseJson(current.contact, {});

  const nextLeadership = body.leadership
    ? {
        ...curLeadership,
        ...(body.leadership.chairman
          ? { chairman: { ...curLeadership.chairman, ...sanitizeObj(body.leadership.chairman) } }
          : {}),
        ...(body.leadership.director
          ? { director: { ...curLeadership.director, ...sanitizeObj(body.leadership.director) } }
          : {}),
        ...(body.leadership.founderDirector
          ? {
              founderDirector: {
                ...curLeadership.founderDirector,
                ...sanitizeObj(body.leadership.founderDirector),
              },
            }
          : {}),
      }
    : curLeadership;

  const nextContact = body.contact
    ? {
        ...curContact,
        ...(typeof body.contact.counselingHelpline === "string"
          ? { counselingHelpline: body.contact.counselingHelpline.trim() }
          : {}),
        ...(typeof body.contact.workingHours === "string"
          ? { workingHours: body.contact.workingHours.trim() }
          : {}),
        emails: body.contact.emails
          ? { ...curContact.emails, ...sanitizeObj(body.contact.emails) }
          : curContact.emails,
        phones: Array.isArray(body.contact.phones)
          ? body.contact.phones
          : curContact.phones,
      }
    : curContact;

  await pool.execute(
    `UPDATE collegedata
     SET name = ?, shortName = ?, tagline = ?, campusSize = ?, vision = ?,
         leadership = ?, contact = ?
     WHERE id = ?`,
    [
      typeof body.name === "string" && body.name.trim() ? body.name.trim() : current.name,
      typeof body.shortName === "string" ? body.shortName.trim() : current.shortName,
      typeof body.tagline === "string" ? body.tagline.trim() : current.tagline,
      typeof body.campusSize === "string" ? body.campusSize.trim() : current.campusSize,
      typeof body.vision === "string" ? body.vision.trim() : current.vision,
      JSON.stringify(nextLeadership),
      JSON.stringify(nextContact),
      current.id,
    ]
  );

  return getWebsiteContentFromDb();
}

// ---------------- Collection CRUD Operations ----------------

export async function createCollectionItem(collection, rawBody) {
  const body = sanitizeObj(rawBody);

  switch (collection) {
    case "departments": {
      const id = body.id ? slugify(body.id, "dept") : slugify(body.shortName || body.name, "dept");
      const hod = {
        name: body.hodName || "",
        designation: body.hodDesignation || "",
        email: body.hodEmail || "",
        experience: body.hodExperience || "",
      };
      await pool.execute(
        `INSERT INTO departmentsdata
          (id, name, shortName, tagline, iconName, hod, vision, mission, faculty, laboratories, programsOffered, keyStats)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          String(body.name).trim(),
          String(body.shortName).trim(),
          String(body.tagline || "").trim(),
          String(body.iconName || "Laptop").trim(),
          JSON.stringify(hod),
          String(body.vision || "").trim(),
          JSON.stringify(makeArray(body.mission)),
          JSON.stringify(Array.isArray(body.faculty) ? body.faculty : []),
          JSON.stringify(Array.isArray(body.laboratories) ? body.laboratories : []),
          JSON.stringify(makeArray(body.programsOffered)),
          JSON.stringify(Array.isArray(body.keyStats) ? body.keyStats : []),
        ]
      );
      const list = await readDepartments();
      return list.find((d) => d.id === id) || list[0];
    }

    case "courses": {
      const slug = body.slug ? slugify(body.slug, "prog") : slugify(body.shortName || body.name, "prog");
      const id = body.id ? slugify(body.id, "prog") : slug;
      await pool.execute(
        `INSERT INTO programsdata
          (id, slug, level, category, name, shortName, department, duration, intake, affiliation, eligibility, overview, highlights, careers)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          slug,
          String(body.level).trim(),
          String(body.category || "").trim(),
          String(body.name).trim(),
          String(body.shortName).trim(),
          String(body.department || "").trim(),
          String(body.duration || "").trim(),
          String(body.intake || "").trim(),
          String(body.affiliation || "").trim(),
          String(body.eligibility || "").trim(),
          String(body.overview || "").trim(),
          JSON.stringify(makeArray(body.highlights)),
          JSON.stringify(makeArray(body.careers)),
        ]
      );
      const list = await readCourses();
      return list.find((c) => c.id === id) || list[0];
    }

    case "faculty": {
      const isTpo =
        body.type === "Placement & Training Team" ||
        body.departmentId === "placement-cell";
      if (isTpo) {
        const [result] = await pool.execute(
          `INSERT INTO teammembersdata
            (name, photo, role, dept, qualification, certification, experience, contact, email)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            String(body.name).trim(),
            String(body.photo || "/images/placement-team/default.jpg").trim(),
            String(body.role).trim(),
            String(body.specialization || body.dept || "").trim(),
            String(body.qualification || body.specialization || "").trim(),
            String(body.certification || "").trim() || null,
            String(body.experience || "").trim(),
            String(body.phone || body.contact || "").trim(),
            String(body.email || "").trim(),
          ]
        );
        return {
          id: `tpo::${result.insertId}`,
          dbId: result.insertId,
          name: String(body.name).trim(),
          role: String(body.role).trim(),
          specialization: String(body.specialization || body.dept || "").trim(),
          experience: String(body.experience || "").trim(),
          departmentId: "placement-cell",
          departmentName: "Training & Placement Cell",
          email: String(body.email || "").trim(),
          phone: String(body.phone || body.contact || "").trim(),
          photo: String(body.photo || "/images/placement-team/default.jpg").trim(),
          type: "Placement & Training Team",
        };
      }

      // Academic faculty stored inside target department's JSON array
      const deptId = String(body.departmentId || "").trim();
      const [depts] = deptId
        ? await pool.execute("SELECT id, name, shortName, faculty FROM departmentsdata WHERE id = ? LIMIT 1", [deptId])
        : await pool.execute("SELECT id, name, shortName, faculty FROM departmentsdata ORDER BY name ASC LIMIT 1");
      if (depts.length === 0) {
        throw new Error("Target department not found.");
      }
      const dept = depts[0];
      const faculty = safeParseJson(dept.faculty, []);
      const facId = `${dept.id}-fac-${crypto.randomBytes(3).toString("hex")}`;
      const record = {
        id: facId,
        name: String(body.name).trim(),
        role: String(body.role).trim(),
        spec: String(body.specialization || "").trim(),
        exp: String(body.experience || "").trim(),
        email: String(body.email || "").trim(),
        phone: String(body.phone || "").trim(),
      };
      faculty.push(record);
      await pool.execute("UPDATE departmentsdata SET faculty = ? WHERE id = ?", [
        JSON.stringify(faculty),
        dept.id,
      ]);
      return {
        id: facId,
        name: record.name,
        role: record.role,
        specialization: record.spec,
        experience: record.exp,
        departmentId: dept.id,
        departmentName: dept.shortName || dept.name,
        email: record.email,
        phone: record.phone,
        type: "Academic Faculty",
      };
    }

    case "events": {
      const slug = body.slug ? slugify(body.slug, "event") : slugify(body.title, "event");
      const id = body.id ? slugify(body.id, "event") : slug;
      await pool.execute(
        `INSERT INTO eventsdata
          (id, slug, title, subtitle, category, featured, footfall, date, image, description, highlights)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          slug,
          String(body.title).trim(),
          String(body.subtitle || "").trim(),
          String(body.category).trim(),
          body.featured ? 1 : 0,
          String(body.footfall || "").trim(),
          String(body.date || "").trim(),
          String(body.image || "").trim(),
          String(body.description || "").trim(),
          JSON.stringify(makeArray(body.highlights)),
        ]
      );
      const list = await readEvents();
      return list.find((e) => e.id === id) || list[0];
    }

    case "facilities": {
      const slug = body.slug ? slugify(body.slug, "fac") : slugify(body.title, "fac");
      const id = body.id ? slugify(body.id, "fac") : slug;
      await pool.execute(
        `INSERT INTO facilitiesdata
          (id, title, tagline, slug, icon, image, description, features, timings)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          String(body.title).trim(),
          String(body.tagline || "").trim(),
          slug,
          String(body.icon || "Building2").trim(),
          String(body.image || "").trim(),
          String(body.description || "").trim(),
          JSON.stringify(makeArray(body.features)),
          String(body.timings || "").trim(),
        ]
      );
      const list = await readFacilities();
      return list.find((f) => f.id === id) || list[0];
    }

    case "gallery": {
      const [maxRows] = await pool.execute(
        "SELECT COALESCE(MAX(id), 0) AS maxId FROM gallerydata"
      );
      const nextId = Number(maxRows[0]?.maxId || 0) + 1;
      const category = String(body.category || "Campus").trim();
      const categoriesJson =
        nextId === 1
          ? JSON.stringify(["All", "Campus", "Academics", "Events", "Placements", "NCC", "Sports"])
          : null;

      await pool.execute(
        `INSERT INTO gallerydata (id, title, category, image, caption, categories)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          nextId,
          String(body.title).trim(),
          category,
          String(body.image).trim(),
          String(body.caption || "").trim(),
          categoriesJson,
        ]
      );
      await ensureGalleryCategory(category);
      const [created] = await pool.execute(
        "SELECT id, title, category, image, caption, created_at, updated_at FROM gallerydata WHERE id = ?",
        [nextId]
      );
      return created[0];
    }

    case "news":
    case "notices": {
      const row = await readNewsRow();
      const col = collection === "news" ? "newsData" : "noticesData";
      const list = Array.isArray(row[col]) ? [...row[col]] : [];
      const newItem = {
        ...body,
        id: `${collection === "news" ? "news" : "notice"}-${crypto.randomBytes(4).toString("hex")}`,
      };
      list.unshift(newItem);
      await pool.execute(`UPDATE newsdata SET ${col} = ? WHERE id = 1`, [
        JSON.stringify(list),
      ]);
      return newItem;
    }

    case "recruiters":
    case "packageBands":
    case "crtModules": {
      const colMap = {
        recruiters: { col: "topRecruiters", prefix: "rec" },
        packageBands: { col: "packageBands", prefix: "pb" },
        crtModules: { col: "crtModules", prefix: "crt" },
      };
      const { col, prefix } = colMap[collection];
      const row = await readPlacementsRow();
      const list = attachStableIds(row[col], prefix);
      const newItem = {
        ...body,
        id: `${prefix}-${crypto.randomBytes(4).toString("hex")}`,
      };
      list.unshift(newItem);
      await pool.execute(`UPDATE placementsdata SET ${col} = ? WHERE id = 1`, [
        JSON.stringify(list),
      ]);
      return newItem;
    }

    case "scholarships": {
      const id = body.id ? slugify(body.id, "sch") : `sch-${crypto.randomBytes(4).toString("hex")}`;
      await pool.execute(
        `INSERT INTO scholarships (id, name, authority, benefit, portal, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          id,
          String(body.name).trim(),
          String(body.authority).trim(),
          String(body.benefit || "").trim(),
          String(body.portal || "").trim(),
          String(body.status || "Active").trim(),
        ]
      );
      const list = await readScholarships();
      return list.find((s) => s.id === id) || list[0];
    }

    case "admissions": {
      const applicationNo = `BGIEM-2026-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const [result] = await pool.execute(
        `INSERT INTO admissions
          (application_no, full_name, father_name, phone, email, category, qualifying_exam, percentage, jee_score, preferred_branch, city, state, message, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          applicationNo,
          String(body.applicantName || body.fullName || "").trim(),
          String(body.fatherName || "").trim(),
          String(body.phone || "").trim(),
          String(body.email || "").trim(),
          String(body.category || "General (UR)").trim(),
          String(body.qualifyingExam || "Class 12th (PCM)").trim(),
          String(body.percentage || "").trim(),
          String(body.jeeScore || "").trim() || null,
          String(body.course || body.preferredBranch || "").trim(),
          String(body.city || "").trim(),
          String(body.state || "Madhya Pradesh").trim(),
          String(body.message || "").trim() || null,
          String(body.status || "New").trim(),
        ]
      );
      const list = await readAdmissions();
      return list.find((a) => a.id === String(result.insertId)) || list[0];
    }

    case "studentVerification": {
      const passingYear = Number(body.passingYear) || new Date().getFullYear();
      const [result] = await pool.execute(
        `INSERT INTO student_verification
          (agency_name, agency_contact_number, agency_email, office_address, agency_other_details,
           candidate_name, degree_type, course_name, study_tenure, passing_year, enroll_no,
           grade_obtained, backlog, study_mode, contact_email, contact_number,
           degree_certificate, final_marksheet, other_documents, email_status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          String(body.agencyName || "").trim(),
          String(body.agencyContactNumber || "").trim(),
          String(body.agencyEmail || "").trim(),
          String(body.officeAddress || "").trim(),
          String(body.agencyOtherDetails || "").trim() || null,
          String(body.candidateName || "").trim(),
          String(body.degreeType || "").trim(),
          String(body.courseName || "").trim(),
          String(body.studyTenure || "").trim(),
          passingYear,
          String(body.enrollNo || "").trim(),
          String(body.gradeObtained || "").trim(),
          String(body.backlog || "No").trim(),
          String(body.studyMode || "Regular").trim(),
          String(body.contactEmail || "").trim(),
          String(body.contactNumber || "").trim(),
          String(body.degreeCertificate || "N/A").trim(),
          String(body.finalMarksheet || "N/A").trim(),
          String(body.otherDocuments || "").trim() || null,
          ["pending", "sent", "failed"].includes(body.emailStatus)
            ? body.emailStatus
            : "pending",
        ]
      );
      const list = await readStudentVerifications();
      return list.find((v) => v.id === String(result.insertId)) || list[0];
    }

    case "enquiries":
    case "admissionEnquiries":
    case "contactMessages": {
      const [result] = await pool.execute(
        `INSERT INTO enquiries (name, phone, email, subject, message)
         VALUES (?, ?, ?, ?, ?)`,
        [
          String(body.name || "").trim().slice(0, 150),
          String(body.phone || "").trim().slice(0, 20),
          String(body.email || "").trim().slice(0, 150) || null,
          String(body.subject || body.course || "General Enquiry").trim().slice(0, 150),
          String(body.message || "").trim(),
        ]
      );
      const list = await readEnquiries();
      return list.find((e) => e.id === String(result.insertId)) || list[0];
    }

    case "careerOpenings": {
      const slug = body.slug
        ? slugify(body.slug, "opening")
        : slugify(body.title, "opening");
      const status = ["draft", "published", "closed"].includes(body.status)
        ? body.status
        : "draft";
      const [result] = await pool.execute(
        `INSERT INTO career_openings
          (slug, title, department, vacancies, experience, qualification, employment_type,
           salary, benefits, location, summary, responsibilities, status, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          slug,
          String(body.title || "").trim(),
          String(body.department || "").trim(),
          String(body.vacancies || "Open").trim(),
          String(body.experience || "").trim(),
          String(body.qualification || "").trim(),
          String(body.employmentType || "Full-time, Regular / Permanent").trim(),
          String(body.salary || "").trim() || null,
          String(body.benefits || "").trim() || null,
          String(body.location || "BGIEM Campus, Patan Bypass, Jabalpur (M.P.)").trim(),
          String(body.summary || "").trim(),
          JSON.stringify(makeArray(body.responsibilities)),
          status,
          Number.isFinite(Number(body.sortOrder)) ? Number(body.sortOrder) : 0,
        ]
      );
      const list = await readCareerOpenings();
      return list.find((o) => o.id === String(result.insertId)) || list[0];
    }

    case "careerApplications": {
      const emailStatus = ["pending", "sent", "failed"].includes(body.emailStatus)
        ? body.emailStatus
        : "pending";
      const [result] = await pool.execute(
        `INSERT INTO career_applications
          (name, dob, contact, address, qualification, current_employment,
           experience_months, position_applied, resume, email_status, email_error)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          String(body.name || "").trim(),
          formatDateOnly(body.dob) || formatDateOnly(new Date()),
          String(body.contact || "").trim(),
          String(body.address || "").trim(),
          String(body.qualification || "").trim(),
          String(body.currentEmployment || "").trim() || null,
          Math.max(0, Number(body.experienceMonths) || 0),
          String(body.positionApplied || "").trim(),
          String(body.resume || "").trim(),
          emailStatus,
          String(body.emailError || "").trim() || null,
        ]
      );
      const list = await readCareerApplications();
      return list.find((a) => a.id === String(result.insertId)) || list[0];
    }

    case "tcsInvigilators": {
      const refId = String(body.referenceId || "").trim() ||
        `TCS-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
      const gender = body.gender === "Female" ? "Female" : "Male";
      const maritalStatus = body.maritalStatus === "Unmarried" ? "Unmarried" : "Married";
      const hasExperience = body.hasExperience === "Yes" ? "Yes" : "No";
      const expMonths =
        hasExperience === "Yes" && body.experienceMonths !== "" && body.experienceMonths !== null && body.experienceMonths !== undefined
          ? Math.max(0, Number(body.experienceMonths) || 0)
          : null;
      const emailStatus = ["pending", "sent", "failed"].includes(body.emailStatus)
        ? body.emailStatus
        : "pending";
      const [result] = await pool.execute(
        `INSERT INTO tcs_invigilators
          (reference_id, name, dob, phone, address, qualification, current_employment,
           gender, marital_status, has_experience, experience_months,
           pan_document, aadhaar_document, bank_statement_document,
           email_status, email_error)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          refId,
          String(body.name || "").trim(),
          formatDateOnly(body.dob) || formatDateOnly(new Date()),
          String(body.phone || "").trim(),
          String(body.address || "").trim(),
          String(body.qualification || "").trim(),
          String(body.currentEmployment || "").trim(),
          gender,
          maritalStatus,
          hasExperience,
          expMonths,
          String(body.panDocument || "").trim(),
          String(body.aadhaarDocument || "").trim(),
          String(body.bankStatementDocument || "").trim(),
          emailStatus,
          String(body.emailError || "").trim() || null,
        ]
      );
      const list = await readTcsInvigilators();
      return list.find((item) => item.id === String(result.insertId)) || list[0];
    }

    case "blogs": {
      const slug = body.slug
        ? slugify(body.slug, "blog")
        : slugify(body.title, "blog");
      const [result] = await pool.execute(
        `INSERT INTO blogsdata
          (slug, title, category, date, author, image, bannerImage, excerpt, paragraphs)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          slug,
          String(body.title || "").trim(),
          String(body.category || "").trim() || null,
          String(body.date || "").trim() || null,
          String(body.author || "").trim() || null,
          String(body.image || "").trim() || null,
          String(body.bannerImage || "").trim() || null,
          String(body.excerpt || "").trim() || null,
          JSON.stringify(makeArray(body.paragraphs)),
        ]
      );
      const list = await readBlogs();
      return list.find((b) => b.id === String(result.insertId)) || list[0];
    }

    case "alumniRecords": {
      const [result] = await pool.execute(
        `INSERT INTO alumni_data
          (association_name, short_name, portal_url, overview, meet_info, aim,
           objectives, meet_gallery, pride_alumni, mechanical_showcase)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          String(body.associationName || "").trim(),
          String(body.shortName || "").trim() || null,
          String(body.portalUrl || "").trim() || null,
          String(body.overview || "").trim() || null,
          String(body.meetInfo || "").trim() || null,
          String(body.aim || "").trim() || null,
          JSON.stringify(makeArray(body.objectives)),
          JSON.stringify([]),
          JSON.stringify([]),
          String(body.mechanicalShowcase || "").trim() || null,
        ]
      );
      const list = await readAlumniRecords();
      return list.find((a) => a.id === String(result.insertId)) || list[0];
    }

    case "prideAlumni": {
      const row = await readAlumniRow();
      if (!row) throw new Error("No alumni_data record found. Create Association Info first.");
      const list = attachStableIds(row.prideAlumniParsed, "pa");
      const newItem = {
        id: `pa-${crypto.randomBytes(4).toString("hex")}`,
        name: String(body.name || "").trim(),
        branch: String(body.branch || "").trim(),
        batch: String(body.batch || "").trim(),
        company: String(body.company || "").trim(),
        role: String(body.role || "").trim(),
        photo: String(body.photo || "").trim(),
      };
      list.unshift(newItem);
      await pool.execute("UPDATE alumni_data SET pride_alumni = ? WHERE id = ?", [
        JSON.stringify(list),
        row.id,
      ]);
      return newItem;
    }

    case "alumniGallery": {
      const row = await readAlumniRow();
      if (!row) throw new Error("No alumni_data record found. Create Association Info first.");
      const list = attachStableIds(row.meetGalleryParsed, "ag");
      const newItem = {
        id: `ag-${crypto.randomBytes(4).toString("hex")}`,
        src: String(body.src || "").trim(),
        caption: String(body.caption || "").trim(),
      };
      list.unshift(newItem);
      await pool.execute("UPDATE alumni_data SET meet_gallery = ? WHERE id = ?", [
        JSON.stringify(list),
        row.id,
      ]);
      return newItem;
    }

    case "feeSchedule": {
      const courseName = String(body.course || body.name || "").trim();
      const shortName = String(body.shortName || courseName).trim();
      const slug = body.slug ? slugify(body.slug, "prog") : slugify(shortName || courseName, "prog");
      const id = body.id ? slugify(body.id, "prog") : slug;
      await pool.execute(
        `INSERT INTO programsdata
          (id, slug, level, category, name, shortName, department, duration, intake, affiliation, eligibility, overview, highlights, careers)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          slug,
          String(body.level || "Undergraduate (B.Tech)").trim(),
          String(body.category || "").trim(),
          courseName,
          shortName,
          String(body.department || "").trim(),
          String(body.duration || "").trim(),
          String(body.intake || "").trim(),
          String(body.affiliation || "").trim(),
          String(body.eligibility || "").trim(),
          String(body.overview || "").trim(),
          JSON.stringify([]),
          JSON.stringify([]),
        ]
      );
      const list = await readFeeSchedule();
      return list.find((f) => String(f.id) === String(id)) || list[0];
    }

    default:
      throw new Error(`Unknown collection: ${collection}`);
  }
}

export async function updateCollectionItem(collection, rawBody) {
  const body = sanitizeObj(rawBody);
  const id = body.id;
  if (id === undefined || id === null || String(id).trim() === "") {
    throw new Error("Record id is required.");
  }

  switch (collection) {
    case "departments": {
      const [rows] = await pool.execute("SELECT * FROM departmentsdata WHERE id = ? LIMIT 1", [id]);
      if (rows.length === 0) return null;
      const cur = rows[0];
      const curHod = safeParseJson(cur.hod, {});
      const nextHod = {
        ...curHod,
        name: body.hodName ?? curHod.name ?? "",
        designation: body.hodDesignation ?? curHod.designation ?? "",
        email: body.hodEmail ?? curHod.email ?? "",
        experience: body.hodExperience ?? curHod.experience ?? "",
      };
      await pool.execute(
        `UPDATE departmentsdata
         SET name = ?, shortName = ?, tagline = ?, iconName = ?, hod = ?, vision = ?,
             mission = ?, programsOffered = ?
         WHERE id = ?`,
        [
          String(body.name ?? cur.name).trim(),
          String(body.shortName ?? cur.shortName).trim(),
          String(body.tagline ?? cur.tagline ?? "").trim(),
          String(body.iconName ?? cur.iconName ?? "Laptop").trim(),
          JSON.stringify(nextHod),
          String(body.vision ?? cur.vision ?? "").trim(),
          body.mission !== undefined ? JSON.stringify(makeArray(body.mission)) : cur.mission,
          body.programsOffered !== undefined
            ? JSON.stringify(makeArray(body.programsOffered))
            : cur.programsOffered,
          id,
        ]
      );
      const list = await readDepartments();
      return list.find((d) => String(d.id) === String(id)) || null;
    }

    case "courses": {
      const [rows] = await pool.execute("SELECT * FROM programsdata WHERE id = ? LIMIT 1", [id]);
      if (rows.length === 0) return null;
      const cur = rows[0];
      await pool.execute(
        `UPDATE programsdata
         SET slug = ?, level = ?, category = ?, name = ?, shortName = ?, department = ?,
             duration = ?, intake = ?, affiliation = ?, eligibility = ?, overview = ?,
             highlights = ?, careers = ?
         WHERE id = ?`,
        [
          String(body.slug ?? cur.slug).trim(),
          String(body.level ?? cur.level).trim(),
          String(body.category ?? cur.category ?? "").trim(),
          String(body.name ?? cur.name).trim(),
          String(body.shortName ?? cur.shortName ?? "").trim(),
          String(body.department ?? cur.department ?? "").trim(),
          String(body.duration ?? cur.duration ?? "").trim(),
          String(body.intake ?? cur.intake ?? "").trim(),
          String(body.affiliation ?? cur.affiliation ?? "").trim(),
          String(body.eligibility ?? cur.eligibility ?? "").trim(),
          String(body.overview ?? cur.overview ?? "").trim(),
          body.highlights !== undefined ? JSON.stringify(makeArray(body.highlights)) : cur.highlights,
          body.careers !== undefined ? JSON.stringify(makeArray(body.careers)) : cur.careers,
          id,
        ]
      );
      const list = await readCourses();
      return list.find((c) => String(c.id) === String(id)) || null;
    }

    case "faculty": {
      const idStr = String(id);
      if (idStr.startsWith("tpo::")) {
        const dbId = Number(idStr.replace("tpo::", ""));
        const [rows] = await pool.execute("SELECT * FROM teammembersdata WHERE id = ? LIMIT 1", [dbId]);
        if (rows.length === 0) return null;
        const cur = rows[0];
        await pool.execute(
          `UPDATE teammembersdata
           SET name = ?, role = ?, dept = ?, qualification = ?, certification = ?,
               experience = ?, contact = ?, email = ?, photo = ?
           WHERE id = ?`,
          [
            String(body.name ?? cur.name).trim(),
            String(body.role ?? cur.role).trim(),
            String(body.specialization ?? body.dept ?? cur.dept ?? "").trim(),
            String(body.qualification ?? cur.qualification ?? "").trim(),
            body.certification !== undefined ? String(body.certification || "").trim() || null : cur.certification,
            String(body.experience ?? cur.experience ?? "").trim(),
            String(body.phone ?? body.contact ?? cur.contact ?? "").trim(),
            String(body.email ?? cur.email ?? "").trim(),
            String(body.photo ?? cur.photo ?? "").trim(),
            dbId,
          ]
        );
        const list = await readFaculty();
        return list.find((f) => String(f.id) === idStr) || null;
      }

      // Academic faculty stored inside departmentsdata.faculty JSON
      const [depts] = await pool.execute("SELECT id, name, shortName, faculty FROM departmentsdata");
      for (const d of depts) {
        const faculty = safeParseJson(d.faculty, []);
        const idx = faculty.findIndex(
          (f, i) => String(f.id || `${d.id}::fac::${i}`) === idStr
        );
        if (idx !== -1) {
          const cur = faculty[idx];
          faculty[idx] = {
            ...cur,
            id: cur.id || idStr,
            name: String(body.name ?? cur.name).trim(),
            role: String(body.role ?? cur.role).trim(),
            spec: String(body.specialization ?? cur.spec ?? "").trim(),
            exp: String(body.experience ?? cur.exp ?? "").trim(),
            email: String(body.email ?? cur.email ?? "").trim(),
            phone: String(body.phone ?? cur.phone ?? "").trim(),
          };
          await pool.execute("UPDATE departmentsdata SET faculty = ? WHERE id = ?", [
            JSON.stringify(faculty),
            d.id,
          ]);
          return {
            id: faculty[idx].id,
            name: faculty[idx].name,
            role: faculty[idx].role,
            specialization: faculty[idx].spec,
            experience: faculty[idx].exp,
            departmentId: d.id,
            departmentName: d.shortName || d.name,
            email: faculty[idx].email,
            phone: faculty[idx].phone,
            type: "Academic Faculty",
          };
        }
      }
      return null;
    }

    case "events": {
      const [rows] = await pool.execute("SELECT * FROM eventsdata WHERE id = ? LIMIT 1", [id]);
      if (rows.length === 0) return null;
      const cur = rows[0];
      await pool.execute(
        `UPDATE eventsdata
         SET slug = ?, title = ?, subtitle = ?, category = ?, featured = ?,
             footfall = ?, date = ?, image = ?, description = ?, highlights = ?
         WHERE id = ?`,
        [
          String(body.slug ?? cur.slug).trim(),
          String(body.title ?? cur.title).trim(),
          String(body.subtitle ?? cur.subtitle ?? "").trim(),
          String(body.category ?? cur.category ?? "").trim(),
          body.featured !== undefined ? (body.featured ? 1 : 0) : cur.featured,
          String(body.footfall ?? cur.footfall ?? "").trim(),
          String(body.date ?? cur.date ?? "").trim(),
          String(body.image ?? cur.image ?? "").trim(),
          String(body.description ?? cur.description ?? "").trim(),
          body.highlights !== undefined ? JSON.stringify(makeArray(body.highlights)) : cur.highlights,
          id,
        ]
      );
      const list = await readEvents();
      return list.find((e) => String(e.id) === String(id)) || null;
    }

    case "facilities": {
      const [rows] = await pool.execute("SELECT * FROM facilitiesdata WHERE id = ? LIMIT 1", [id]);
      if (rows.length === 0) return null;
      const cur = rows[0];
      await pool.execute(
        `UPDATE facilitiesdata
         SET title = ?, tagline = ?, slug = ?, icon = ?, image = ?, description = ?, features = ?, timings = ?
         WHERE id = ?`,
        [
          String(body.title ?? cur.title).trim(),
          String(body.tagline ?? cur.tagline ?? "").trim(),
          String(body.slug ?? cur.slug).trim(),
          String(body.icon ?? cur.icon ?? "Building2").trim(),
          String(body.image ?? cur.image ?? "").trim(),
          String(body.description ?? cur.description ?? "").trim(),
          body.features !== undefined ? JSON.stringify(makeArray(body.features)) : cur.features,
          String(body.timings ?? cur.timings ?? "").trim(),
          id,
        ]
      );
      const list = await readFacilities();
      return list.find((f) => String(f.id) === String(id)) || null;
    }

    case "gallery": {
      const numId = Number(id);
      const [rows] = await pool.execute("SELECT * FROM gallerydata WHERE id = ? LIMIT 1", [numId]);
      if (rows.length === 0) return null;
      const cur = rows[0];
      const nextCategory = String(body.category ?? cur.category ?? "Campus").trim();
      await pool.execute(
        `UPDATE gallerydata
         SET title = ?, category = ?, image = ?, caption = ?
         WHERE id = ?`,
        [
          String(body.title ?? cur.title).trim(),
          nextCategory,
          String(body.image ?? cur.image ?? "").trim(),
          String(body.caption ?? cur.caption ?? "").trim(),
          numId,
        ]
      );
      await ensureGalleryCategory(nextCategory);
      const [updated] = await pool.execute(
        "SELECT id, title, category, image, caption, created_at, updated_at FROM gallerydata WHERE id = ?",
        [numId]
      );
      return updated[0] || null;
    }

    case "news":
    case "notices": {
      const row = await readNewsRow();
      const col = collection === "news" ? "newsData" : "noticesData";
      const list = attachStableIds(row[col], collection === "news" ? "news" : "notice");
      const idx = list.findIndex((item) => String(item.id) === String(id));
      if (idx === -1) return null;
      const updated = { ...list[idx], ...body, id: list[idx].id };
      list[idx] = updated;
      await pool.execute(`UPDATE newsdata SET ${col} = ? WHERE id = 1`, [
        JSON.stringify(list),
      ]);
      return updated;
    }

    case "recruiters":
    case "packageBands":
    case "crtModules": {
      const colMap = {
        recruiters: { col: "topRecruiters", prefix: "rec" },
        packageBands: { col: "packageBands", prefix: "pb" },
        crtModules: { col: "crtModules", prefix: "crt" },
      };
      const { col, prefix } = colMap[collection];
      const row = await readPlacementsRow();
      const list = attachStableIds(row[col], prefix);
      const idx = list.findIndex((item) => String(item.id) === String(id));
      if (idx === -1) return null;
      const updated = { ...list[idx], ...body, id: list[idx].id };
      list[idx] = updated;
      await pool.execute(`UPDATE placementsdata SET ${col} = ? WHERE id = 1`, [
        JSON.stringify(list),
      ]);
      return updated;
    }

    case "scholarships": {
      const [rows] = await pool.execute("SELECT * FROM scholarships WHERE id = ? LIMIT 1", [id]);
      if (rows.length === 0) return null;
      const cur = rows[0];
      await pool.execute(
        `UPDATE scholarships
         SET name = ?, authority = ?, benefit = ?, portal = ?, status = ?
         WHERE id = ?`,
        [
          String(body.name ?? cur.name).trim(),
          String(body.authority ?? cur.authority).trim(),
          String(body.benefit ?? cur.benefit ?? "").trim(),
          String(body.portal ?? cur.portal ?? "").trim(),
          String(body.status ?? cur.status ?? "Active").trim(),
          id,
        ]
      );
      const list = await readScholarships();
      return list.find((s) => String(s.id) === String(id)) || null;
    }

    case "feeSchedule": {
      // Fee schedule rows map directly to programsdata IDs
      const [rows] = await pool.execute("SELECT * FROM programsdata WHERE id = ? LIMIT 1", [id]);
      if (rows.length === 0) return null;
      const cur = rows[0];
      await pool.execute(
        `UPDATE programsdata
         SET name = ?, shortName = ?, level = ?, duration = ?, intake = ?
         WHERE id = ?`,
        [
          String(body.course ?? body.name ?? cur.name).trim(),
          String(body.shortName ?? cur.shortName ?? "").trim(),
          String(body.level ?? cur.level ?? "").trim(),
          String(body.duration ?? cur.duration).trim(),
          String(body.intake ?? cur.intake).trim(),
          id,
        ]
      );
      const list = await readFeeSchedule();
      return list.find((f) => String(f.id) === String(id)) || null;
    }

    case "admissions": {
      const numId = Number(id);
      const [rows] = await pool.execute("SELECT * FROM admissions WHERE id = ? LIMIT 1", [numId]);
      if (rows.length === 0) return null;
      const cur = rows[0];
      await pool.execute(
        `UPDATE admissions
         SET full_name = ?, phone = ?, email = ?, category = ?, preferred_branch = ?,
             city = ?, percentage = ?, status = ?, message = ?
         WHERE id = ?`,
        [
          String(body.applicantName ?? cur.full_name).trim(),
          String(body.phone ?? cur.phone).trim(),
          String(body.email ?? cur.email).trim(),
          String(body.category ?? cur.category).trim(),
          String(body.course ?? cur.preferred_branch).trim(),
          String(body.city ?? cur.city).trim(),
          String(body.percentage ?? cur.percentage).trim(),
          String(body.status ?? cur.status ?? "New").trim(),
          String(body.message ?? cur.message ?? "").trim() || null,
          numId,
        ]
      );
      const list = await readAdmissions();
      return list.find((a) => a.id === String(numId)) || null;
    }

    case "studentVerification": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT * FROM student_verification WHERE id = ? LIMIT 1",
        [numId]
      );
      if (rows.length === 0) return null;
      const cur = rows[0];
      await pool.execute(
        `UPDATE student_verification
         SET agency_name = ?, agency_contact_number = ?, agency_email = ?, office_address = ?,
             agency_other_details = ?, candidate_name = ?, degree_type = ?, course_name = ?,
             study_tenure = ?, passing_year = ?, enroll_no = ?, grade_obtained = ?, backlog = ?,
             study_mode = ?, contact_email = ?, contact_number = ?, email_status = ?, email_error = ?
         WHERE id = ?`,
        [
          String(body.agencyName ?? cur.agency_name).trim(),
          String(body.agencyContactNumber ?? cur.agency_contact_number).trim(),
          String(body.agencyEmail ?? cur.agency_email).trim(),
          String(body.officeAddress ?? cur.office_address).trim(),
          body.agencyOtherDetails !== undefined
            ? String(body.agencyOtherDetails || "").trim() || null
            : cur.agency_other_details,
          String(body.candidateName ?? cur.candidate_name).trim(),
          String(body.degreeType ?? cur.degree_type).trim(),
          String(body.courseName ?? cur.course_name).trim(),
          String(body.studyTenure ?? cur.study_tenure).trim(),
          Number(body.passingYear) || cur.passing_year,
          String(body.enrollNo ?? cur.enroll_no).trim(),
          String(body.gradeObtained ?? cur.grade_obtained).trim(),
          String(body.backlog ?? cur.backlog).trim(),
          String(body.studyMode ?? cur.study_mode).trim(),
          String(body.contactEmail ?? cur.contact_email).trim(),
          String(body.contactNumber ?? cur.contact_number).trim(),
          ["pending", "sent", "failed"].includes(body.emailStatus)
            ? body.emailStatus
            : cur.email_status,
          body.emailError !== undefined
            ? String(body.emailError || "").trim() || null
            : cur.email_error,
          numId,
        ]
      );
      const list = await readStudentVerifications();
      return list.find((v) => v.id === String(numId)) || null;
    }

    case "enquiries":
    case "admissionEnquiries":
    case "contactMessages": {
      const numId = Number(id);
      const [rows] = await pool.execute("SELECT * FROM enquiries WHERE id = ? LIMIT 1", [numId]);
      if (rows.length === 0) return null;
      const cur = rows[0];
      await pool.execute(
        `UPDATE enquiries
         SET name = ?, phone = ?, email = ?, subject = ?, message = ?
         WHERE id = ?`,
        [
          String(body.name ?? cur.name).trim().slice(0, 150),
          String(body.phone ?? cur.phone).trim().slice(0, 20),
          body.email !== undefined
            ? String(body.email || "").trim().slice(0, 150) || null
            : cur.email,
          String(body.subject ?? cur.subject).trim().slice(0, 150),
          String(body.message ?? cur.message).trim(),
          numId,
        ]
      );
      const list = await readEnquiries();
      return list.find((e) => e.id === String(numId)) || null;
    }

    case "careerOpenings": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT * FROM career_openings WHERE id = ? LIMIT 1",
        [numId]
      );
      if (rows.length === 0) return null;
      const cur = rows[0];
      const nextSlug =
        body.slug !== undefined && String(body.slug).trim()
          ? slugify(body.slug, "opening")
          : cur.slug;
      const nextStatus = ["draft", "published", "closed"].includes(body.status)
        ? body.status
        : cur.status;
      await pool.execute(
        `UPDATE career_openings
         SET slug = ?, title = ?, department = ?, vacancies = ?, experience = ?,
             qualification = ?, employment_type = ?, salary = ?, benefits = ?,
             location = ?, summary = ?, responsibilities = ?, status = ?, sort_order = ?
         WHERE id = ?`,
        [
          nextSlug,
          String(body.title ?? cur.title).trim(),
          String(body.department ?? cur.department).trim(),
          String(body.vacancies ?? cur.vacancies).trim(),
          String(body.experience ?? cur.experience).trim(),
          String(body.qualification ?? cur.qualification).trim(),
          String(body.employmentType ?? cur.employment_type).trim(),
          body.salary !== undefined ? String(body.salary || "").trim() || null : cur.salary,
          body.benefits !== undefined ? String(body.benefits || "").trim() || null : cur.benefits,
          String(body.location ?? cur.location).trim(),
          String(body.summary ?? cur.summary).trim(),
          body.responsibilities !== undefined
            ? JSON.stringify(makeArray(body.responsibilities))
            : cur.responsibilities,
          nextStatus,
          body.sortOrder !== undefined && Number.isFinite(Number(body.sortOrder))
            ? Number(body.sortOrder)
            : cur.sort_order,
          numId,
        ]
      );
      const list = await readCareerOpenings();
      return list.find((o) => o.id === String(numId)) || null;
    }

    case "careerApplications": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT * FROM career_applications WHERE id = ? LIMIT 1",
        [numId]
      );
      if (rows.length === 0) return null;
      const cur = rows[0];
      const nextResume =
        body.resume !== undefined && String(body.resume).trim()
          ? String(body.resume).trim()
          : cur.resume;
      const nextEmailStatus = ["pending", "sent", "failed"].includes(body.emailStatus)
        ? body.emailStatus
        : cur.email_status;
      await pool.execute(
        `UPDATE career_applications
         SET name = ?, dob = ?, contact = ?, address = ?, qualification = ?,
             current_employment = ?, experience_months = ?, position_applied = ?,
             resume = ?, email_status = ?, email_error = ?
         WHERE id = ?`,
        [
          String(body.name ?? cur.name).trim(),
          body.dob ? formatDateOnly(body.dob) : formatDateOnly(cur.dob),
          String(body.contact ?? cur.contact).trim(),
          String(body.address ?? cur.address).trim(),
          String(body.qualification ?? cur.qualification).trim(),
          body.currentEmployment !== undefined
            ? String(body.currentEmployment || "").trim() || null
            : cur.current_employment,
          body.experienceMonths !== undefined
            ? Math.max(0, Number(body.experienceMonths) || 0)
            : cur.experience_months,
          String(body.positionApplied ?? cur.position_applied).trim(),
          nextResume,
          nextEmailStatus,
          body.emailError !== undefined
            ? String(body.emailError || "").trim() || null
            : cur.email_error,
          numId,
        ]
      );
      const list = await readCareerApplications();
      return list.find((a) => a.id === String(numId)) || null;
    }

    case "tcsInvigilators": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT * FROM tcs_invigilators WHERE id = ? LIMIT 1",
        [numId]
      );
      if (rows.length === 0) return null;
      const cur = rows[0];
      const nextGender = ["Male", "Female"].includes(body.gender) ? body.gender : cur.gender;
      const nextMarital = ["Married", "Unmarried"].includes(body.maritalStatus)
        ? body.maritalStatus
        : cur.marital_status;
      const nextHasExp = ["Yes", "No"].includes(body.hasExperience)
        ? body.hasExperience
        : cur.has_experience;
      const nextExpMonths =
        nextHasExp === "Yes"
          ? body.experienceMonths !== undefined && body.experienceMonths !== "" && body.experienceMonths !== null
            ? Math.max(0, Number(body.experienceMonths) || 0)
            : cur.experience_months
          : null;
      const nextEmailStatus = ["pending", "sent", "failed"].includes(body.emailStatus)
        ? body.emailStatus
        : cur.email_status;
      await pool.execute(
        `UPDATE tcs_invigilators
         SET reference_id = ?, name = ?, dob = ?, phone = ?, address = ?,
             qualification = ?, current_employment = ?, gender = ?, marital_status = ?,
             has_experience = ?, experience_months = ?,
             pan_document = ?, aadhaar_document = ?, bank_statement_document = ?,
             email_status = ?, email_error = ?
         WHERE id = ?`,
        [
          String(body.referenceId ?? cur.reference_id).trim(),
          String(body.name ?? cur.name).trim(),
          body.dob ? formatDateOnly(body.dob) : formatDateOnly(cur.dob),
          String(body.phone ?? cur.phone).trim(),
          String(body.address ?? cur.address).trim(),
          String(body.qualification ?? cur.qualification).trim(),
          String(body.currentEmployment ?? cur.current_employment).trim(),
          nextGender,
          nextMarital,
          nextHasExp,
          nextExpMonths,
          body.panDocument !== undefined && String(body.panDocument).trim()
            ? String(body.panDocument).trim()
            : cur.pan_document,
          body.aadhaarDocument !== undefined && String(body.aadhaarDocument).trim()
            ? String(body.aadhaarDocument).trim()
            : cur.aadhaar_document,
          body.bankStatementDocument !== undefined && String(body.bankStatementDocument).trim()
            ? String(body.bankStatementDocument).trim()
            : cur.bank_statement_document,
          nextEmailStatus,
          body.emailError !== undefined
            ? String(body.emailError || "").trim() || null
            : cur.email_error,
          numId,
        ]
      );
      const list = await readTcsInvigilators();
      return list.find((item) => item.id === String(numId)) || null;
    }

    case "blogs": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT * FROM blogsdata WHERE id = ? LIMIT 1",
        [numId]
      );
      if (rows.length === 0) return null;
      const cur = rows[0];
      const nextSlug =
        body.slug !== undefined && String(body.slug).trim()
          ? slugify(body.slug, "blog")
          : cur.slug;
      await pool.execute(
        `UPDATE blogsdata
         SET slug = ?, title = ?, category = ?, date = ?, author = ?,
             image = ?, bannerImage = ?, excerpt = ?, paragraphs = ?
         WHERE id = ?`,
        [
          nextSlug,
          String(body.title ?? cur.title).trim(),
          body.category !== undefined ? String(body.category || "").trim() || null : cur.category,
          body.date !== undefined ? String(body.date || "").trim() || null : cur.date,
          body.author !== undefined ? String(body.author || "").trim() || null : cur.author,
          body.image !== undefined ? String(body.image || "").trim() || null : cur.image,
          body.bannerImage !== undefined ? String(body.bannerImage || "").trim() || null : cur.bannerImage,
          body.excerpt !== undefined ? String(body.excerpt || "").trim() || null : cur.excerpt,
          body.paragraphs !== undefined
            ? JSON.stringify(makeArray(body.paragraphs))
            : cur.paragraphs,
          numId,
        ]
      );
      const list = await readBlogs();
      return list.find((b) => b.id === String(numId)) || null;
    }

    case "alumniRecords": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT * FROM alumni_data WHERE id = ? LIMIT 1",
        [numId]
      );
      if (rows.length === 0) return null;
      const cur = rows[0];
      await pool.execute(
        `UPDATE alumni_data
         SET association_name = ?, short_name = ?, portal_url = ?, overview = ?,
             meet_info = ?, aim = ?, objectives = ?, mechanical_showcase = ?
         WHERE id = ?`,
        [
          String(body.associationName ?? cur.association_name).trim(),
          body.shortName !== undefined ? String(body.shortName || "").trim() || null : cur.short_name,
          body.portalUrl !== undefined ? String(body.portalUrl || "").trim() || null : cur.portal_url,
          body.overview !== undefined ? String(body.overview || "").trim() || null : cur.overview,
          body.meetInfo !== undefined ? String(body.meetInfo || "").trim() || null : cur.meet_info,
          body.aim !== undefined ? String(body.aim || "").trim() || null : cur.aim,
          body.objectives !== undefined
            ? JSON.stringify(makeArray(body.objectives))
            : cur.objectives,
          body.mechanicalShowcase !== undefined
            ? String(body.mechanicalShowcase || "").trim() || null
            : cur.mechanical_showcase,
          numId,
        ]
      );
      const list = await readAlumniRecords();
      return list.find((a) => a.id === String(numId)) || null;
    }

    case "prideAlumni": {
      const row = await readAlumniRow();
      if (!row) return null;
      const list = attachStableIds(row.prideAlumniParsed, "pa");
      const idx = list.findIndex((item) => String(item.id) === String(id));
      if (idx === -1) return null;
      const cur = list[idx];
      const updated = {
        ...cur,
        id: cur.id,
        name: String(body.name ?? cur.name ?? "").trim(),
        branch: String(body.branch ?? cur.branch ?? "").trim(),
        batch: String(body.batch ?? cur.batch ?? "").trim(),
        company: String(body.company ?? cur.company ?? "").trim(),
        role: String(body.role ?? cur.role ?? "").trim(),
        photo: String(body.photo ?? cur.photo ?? "").trim(),
      };
      list[idx] = updated;
      await pool.execute("UPDATE alumni_data SET pride_alumni = ? WHERE id = ?", [
        JSON.stringify(list),
        row.id,
      ]);
      return updated;
    }

    case "alumniGallery": {
      const row = await readAlumniRow();
      if (!row) return null;
      const list = attachStableIds(row.meetGalleryParsed, "ag");
      const idx = list.findIndex((item) => String(item.id) === String(id));
      if (idx === -1) return null;
      const cur = list[idx];
      const updated = {
        ...cur,
        id: cur.id,
        src: String(body.src ?? cur.src ?? "").trim(),
        caption: String(body.caption ?? cur.caption ?? "").trim(),
      };
      list[idx] = updated;
      await pool.execute("UPDATE alumni_data SET meet_gallery = ? WHERE id = ?", [
        JSON.stringify(list),
        row.id,
      ]);
      return updated;
    }

    default:
      throw new Error(`Unknown collection: ${collection}`);
  }
}

export async function deleteCollectionItem(collection, targetId) {
  const id = String(targetId);

  switch (collection) {
    case "departments": {
      const [rows] = await pool.execute("SELECT id, name FROM departmentsdata WHERE id = ?", [id]);
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM departmentsdata WHERE id = ?", [id]);
      return rows[0].name;
    }

    case "courses": {
      const [rows] = await pool.execute("SELECT id, name FROM programsdata WHERE id = ?", [id]);
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM programsdata WHERE id = ?", [id]);
      return rows[0].name;
    }

    case "faculty": {
      if (id.startsWith("tpo::")) {
        const dbId = Number(id.replace("tpo::", ""));
        const [rows] = await pool.execute("SELECT id, name FROM teammembersdata WHERE id = ?", [dbId]);
        if (rows.length === 0) return null;
        await pool.execute("DELETE FROM teammembersdata WHERE id = ?", [dbId]);
        return rows[0].name;
      }

      const [depts] = await pool.execute("SELECT id, faculty FROM departmentsdata");
      for (const d of depts) {
        const faculty = safeParseJson(d.faculty, []);
        const idx = faculty.findIndex(
          (f, i) => String(f.id || `${d.id}::fac::${i}`) === id
        );
        if (idx !== -1) {
          const removedName = faculty[idx].name || id;
          faculty.splice(idx, 1);
          await pool.execute("UPDATE departmentsdata SET faculty = ? WHERE id = ?", [
            JSON.stringify(faculty),
            d.id,
          ]);
          return removedName;
        }
      }
      return null;
    }

    case "events": {
      const [rows] = await pool.execute("SELECT id, title FROM eventsdata WHERE id = ?", [id]);
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM eventsdata WHERE id = ?", [id]);
      return rows[0].title;
    }

    case "facilities": {
      const [rows] = await pool.execute("SELECT id, title FROM facilitiesdata WHERE id = ?", [id]);
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM facilitiesdata WHERE id = ?", [id]);
      return rows[0].title;
    }

    case "gallery": {
      const numId = Number(id);
      const [allRows] = await pool.execute(
        "SELECT id, title, categories FROM gallerydata ORDER BY id ASC"
      );
      const target = allRows.find((r) => r.id === numId);
      if (!target) return null;

      // Preserve categories JSON if deleting the first row
      if (allRows[0]?.id === numId && allRows.length > 1 && target.categories) {
        await pool.execute("UPDATE gallerydata SET categories = ? WHERE id = ?", [
          typeof target.categories === "string"
            ? target.categories
            : JSON.stringify(target.categories),
          allRows[1].id,
        ]);
      }

      await pool.execute("DELETE FROM gallerydata WHERE id = ?", [numId]);
      return target.title;
    }

    case "news":
    case "notices": {
      const row = await readNewsRow();
      const col = collection === "news" ? "newsData" : "noticesData";
      const list = attachStableIds(row[col], collection === "news" ? "news" : "notice");
      const target = list.find((item) => String(item.id) === id);
      if (!target) return null;
      const filtered = list.filter((item) => String(item.id) !== id);
      await pool.execute(`UPDATE newsdata SET ${col} = ? WHERE id = 1`, [
        JSON.stringify(filtered),
      ]);
      return target.title || id;
    }

    case "recruiters":
    case "packageBands":
    case "crtModules": {
      const colMap = {
        recruiters: { col: "topRecruiters", prefix: "rec" },
        packageBands: { col: "packageBands", prefix: "pb" },
        crtModules: { col: "crtModules", prefix: "crt" },
      };
      const { col, prefix } = colMap[collection];
      const row = await readPlacementsRow();
      const list = attachStableIds(row[col], prefix);
      const target = list.find((item) => String(item.id) === id);
      if (!target) return null;
      const filtered = list.filter((item) => String(item.id) !== id);
      await pool.execute(`UPDATE placementsdata SET ${col} = ? WHERE id = 1`, [
        JSON.stringify(filtered),
      ]);
      return target.name || target.title || target.range || id;
    }

    case "scholarships": {
      const [rows] = await pool.execute("SELECT id, name FROM scholarships WHERE id = ?", [id]);
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM scholarships WHERE id = ?", [id]);
      return rows[0].name;
    }

    case "admissions": {
      const numId = Number(id);
      const [rows] = await pool.execute("SELECT id, full_name FROM admissions WHERE id = ?", [numId]);
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM admissions WHERE id = ?", [numId]);
      return rows[0].full_name;
    }

    case "studentVerification": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT id, candidate_name FROM student_verification WHERE id = ?",
        [numId]
      );
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM student_verification WHERE id = ?", [numId]);
      return rows[0].candidate_name;
    }

    case "enquiries":
    case "admissionEnquiries":
    case "contactMessages": {
      const numId = Number(id);
      const [rows] = await pool.execute("SELECT id, name FROM enquiries WHERE id = ?", [numId]);
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM enquiries WHERE id = ?", [numId]);
      return rows[0].name;
    }

    case "careerOpenings": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT id, title FROM career_openings WHERE id = ?",
        [numId]
      );
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM career_openings WHERE id = ?", [numId]);
      return rows[0].title;
    }

    case "careerApplications": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT id, name FROM career_applications WHERE id = ?",
        [numId]
      );
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM career_applications WHERE id = ?", [numId]);
      return rows[0].name;
    }

    case "tcsInvigilators": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT id, name FROM tcs_invigilators WHERE id = ?",
        [numId]
      );
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM tcs_invigilators WHERE id = ?", [numId]);
      return rows[0].name;
    }

    case "blogs": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT id, title FROM blogsdata WHERE id = ?",
        [numId]
      );
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM blogsdata WHERE id = ?", [numId]);
      return rows[0].title;
    }

    case "alumniRecords": {
      const numId = Number(id);
      const [rows] = await pool.execute(
        "SELECT id, association_name FROM alumni_data WHERE id = ?",
        [numId]
      );
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM alumni_data WHERE id = ?", [numId]);
      return rows[0].association_name;
    }

    case "prideAlumni": {
      const row = await readAlumniRow();
      if (!row) return null;
      const list = attachStableIds(row.prideAlumniParsed, "pa");
      const target = list.find((item) => String(item.id) === id);
      if (!target) return null;
      const filtered = list.filter((item) => String(item.id) !== id);
      await pool.execute("UPDATE alumni_data SET pride_alumni = ? WHERE id = ?", [
        JSON.stringify(filtered),
        row.id,
      ]);
      return target.name || id;
    }

    case "alumniGallery": {
      const row = await readAlumniRow();
      if (!row) return null;
      const list = attachStableIds(row.meetGalleryParsed, "ag");
      const target = list.find((item) => String(item.id) === id);
      if (!target) return null;
      const filtered = list.filter((item) => String(item.id) !== id);
      await pool.execute("UPDATE alumni_data SET meet_gallery = ? WHERE id = ?", [
        JSON.stringify(filtered),
        row.id,
      ]);
      return target.caption || id;
    }

    case "feeSchedule": {
      const [rows] = await pool.execute("SELECT id, name FROM programsdata WHERE id = ?", [id]);
      if (rows.length === 0) return null;
      await pool.execute("DELETE FROM programsdata WHERE id = ?", [id]);
      return rows[0].name;
    }

    default:
      throw new Error(`Unknown collection: ${collection}`);
  }
}

// ---------------- Live MySQL Dashboard Snapshot ----------------

export async function getDashboardSnapshotFromDb() {
  const [
    departments,
    courses,
    faculty,
    events,
    facilities,
    gallery,
    newsRow,
    placementsRow,
    admissions,
    studentVerifications,
    enquiries,
    recentActivity,
  ] = await Promise.all([
    readDepartments(),
    readCourses(),
    readFaculty(),
    readEvents(),
    readFacilities(),
    readGallery(),
    readNewsRow(),
    readPlacementsRow(),
    readAdmissions(),
    readStudentVerifications(),
    readEnquiries(),
    getActivityLogs(8),
  ]);

  const totalLabs = departments.reduce((sum, d) => sum + (d.labsCount || 0), 0);
  const totalIntakeSeats = courses.reduce((sum, c) => sum + parseSeatCount(c.intake), 0);

  const levelMap = new Map();
  courses.forEach((c) => {
    const key = c.level || "Other";
    const prev = levelMap.get(key) || { label: key, courses: 0, seats: 0 };
    prev.courses += 1;
    prev.seats += parseSeatCount(c.intake);
    levelMap.set(key, prev);
  });

  const departmentMetrics = departments.map((d) => ({
    name: d.shortName || d.name,
    fullName: d.name,
    faculty: faculty.filter((f) => f.departmentId === d.id).length || d.facultyCount || 0,
    labs: d.labsCount || 0,
    programs: (d.programsOffered || []).length,
  }));

  const galleryMap = new Map();
  gallery.forEach((g) => {
    const cat = g.category || "General";
    galleryMap.set(cat, (galleryMap.get(cat) || 0) + 1);
  });
  const galleryBreakdown = Array.from(galleryMap.entries()).map(([category, count]) => ({
    category,
    count,
  }));

  return {
    stats: {
      totalDepartments: departments.length,
      totalCourses: courses.length,
      totalFaculty: faculty.length,
      totalLabs,
      totalEvents: events.length,
      totalGallery: gallery.length,
      totalNotices:
        (newsRow.noticesData?.length || 0) + (newsRow.newsData?.length || 0),
      totalRecruiters: placementsRow.topRecruiters?.length || 0,
      totalFacilities: facilities.length,
      totalIntakeSeats,
      totalAdmissions: admissions.length,
      totalStudentVerifications: studentVerifications.length,
      totalEnquiries: enquiries.length,
    },
    placementHighlights: attachStableIds(placementsRow.highlights, "ph"),
    packageBands: attachStableIds(placementsRow.packageBands, "pb"),
    intakeByLevel: Array.from(levelMap.values()),
    departmentMetrics,
    galleryBreakdown,
    recentEvents: events.slice(0, 5),
    recentNotices: attachStableIds(newsRow.noticesData, "notice").slice(0, 5),
    recentStudentVerifications: studentVerifications.slice(0, 5),
    recentEnquiries: enquiries.slice(0, 5),
    recentActivity,
  };
}
