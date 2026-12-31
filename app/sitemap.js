import { SITE_URL } from "@/lib/seo/siteConfig";
import { blogsData } from "@/lib/data/extraPagesData";

export default function sitemap() {
  const staticLastModified = "2026-12-07T00:00:00.000Z";

  const routes = [
    "",
    "/about",
    "/about/vision-mission",
    "/about/leadership",
    "/about/governing-body",
    "/about/affiliations",
    "/about/achievements",
    "/academics",
    "/academics/courses",
    "/departments/computer-science",
    "/departments/aiml",
    "/departments/cyber-security",
    "/departments/data-science",
    "/departments/civil-engineering",
    "/departments/mechanical-engineering",
    "/departments/electronics-communication",
    "/departments/mba",
    "/departments/mba-hospital-admin",
    "/departments/polytechnic",
    "/departments/applied-science",
    "/faculty",
    "/admissions",
    "/admissions/eligibility",
    "/admissions/fees",
    "/admissions/apply",
    "/admissions/education-loan",
    "/admissions/faqs",
    "/placements",
    "/placements/statistics",
    "/placements/recruiters",
    "/placements/team",
    "/placements/training",
    "/campus",
    "/campus/library",
    "/campus/laboratories",
    "/campus/ncc",
    "/campus/sports",
    "/campus/cafeteria",
    "/campus/transport",
    "/campus/hostel",
    "/events",
    "/events/global-garba",
    "/events/umang-fest",
    "/gallery",
    "/mandatory-disclosures",
    "/student-support/grievance",
    "/downloads",
    "/contact",
    "/career",
    "/digital-payment",
    "/tcs-invigilator",
    "/student-achievements",
    "/alumni",
    "/blogs",
    "/naac",
    "/student-verification",
    "/admin"
  ];

  const staticEntries = routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: staticLastModified,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority:
      route === ""
        ? 1.0
        : route.startsWith("/admissions") || route.startsWith("/departments")
        ? 0.85
        : 0.75,
  }));

  const blogEntries = blogsData.map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: staticLastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
