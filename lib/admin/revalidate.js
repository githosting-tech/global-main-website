import { revalidatePath } from "next/cache";
import { clearApiCache } from "@/services/contentService";

const COLLECTION_PATHS = {
  departments: [
    "/",
    "/academics",
    "/faculty",
    "/campus/laboratories",
    "/departments/computer-science",
    "/departments/civil-engineering",
    "/departments/mechanical-engineering",
    "/departments/electronics-communication",
    "/departments/mba",
    "/departments/applied-science",
    "/admin/departments",
    "/admin",
  ],
  courses: [
    "/",
    "/academics",
    "/academics/courses",
    "/admissions/eligibility",
    "/departments/aiml",
    "/departments/cyber-security",
    "/departments/data-science",
    "/departments/mba-hospital-admin",
    "/departments/polytechnic",
    "/admin/courses",
    "/admin/fees",
    "/admin",
  ],
  faculty: [
    "/",
    "/faculty",
    "/placements/team",
    "/departments/computer-science",
    "/departments/civil-engineering",
    "/departments/mechanical-engineering",
    "/departments/electronics-communication",
    "/departments/mba",
    "/departments/applied-science",
    "/admin/faculty",
    "/admin",
  ],
  events: [
    "/",
    "/events",
    "/events/global-garba",
    "/events/umang-fest",
    "/admin/events",
    "/admin",
  ],
  facilities: ["/", "/campus", "/admin/campus", "/admin"],
  gallery: ["/gallery", "/admin/gallery", "/admin"],
  news: ["/", "/downloads", "/admin/notices", "/admin"],
  notices: ["/", "/downloads", "/admin/notices", "/admin"],
  recruiters: ["/", "/placements", "/placements/recruiters", "/admin/placements", "/admin"],
  packageBands: ["/", "/placements", "/placements/statistics", "/admin/placements", "/admin"],
  crtModules: ["/", "/placements", "/placements/training", "/admin/placements", "/admin"],
  feeSchedule: ["/admissions/fees", "/academics/courses", "/admin/fees", "/admin"],
  scholarships: ["/admissions/fees", "/admin/fees", "/admin"],
  websiteContent: [
    "/",
    "/about/leadership",
    "/about/vision-mission",
    "/admissions",
    "/admissions/faqs",
    "/admissions/apply",
    "/campus/hostel",
    "/campus/ncc",
    "/contact",
    "/mandatory-disclosures",
    "/downloads",
    "/placements/team",
    "/admin/website",
    "/admin",
  ],
  admissions: ["/admin/admissions", "/admin"],
  studentVerification: ["/admin/student-verification", "/admin/enquiries", "/admin"],
  enquiries: ["/admin/enquiries", "/admin"],
  admissionEnquiries: ["/admin/enquiries", "/admin"],
  contactMessages: ["/admin/enquiries", "/admin"],
  careerOpenings: ["/career", "/admin/careers", "/admin"],
  careerApplications: ["/admin/careers", "/admin"],
  tcsInvigilators: ["/admin/tcs-invigilators", "/admin"],
  blogs: ["/blogs", "/admin/blogs", "/admin"],
  alumniRecords: ["/alumni", "/admin/alumni", "/admin"],
  prideAlumni: ["/alumni", "/admin/alumni", "/admin"],
  alumniGallery: ["/alumni", "/admin/alumni", "/admin"],
  adminUsers: ["/admin/users", "/admin/settings", "/admin"],
};

export function invalidateSiteCache(collectionKey) {
  try {
    clearApiCache();
  } catch {
    // Ignore cache clear failures
  }

  const paths = COLLECTION_PATHS[collectionKey] || ["/", "/admin"];
  for (const p of paths) {
    try {
      revalidatePath(p);
    } catch {
      // Safe outside Next.js request context
    }
  }
}
