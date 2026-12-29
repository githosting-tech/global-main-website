import "./globals.css";
import PublicShell from "@/components/admin/PublicShell";
import { getInitialSiteData } from "@/services/contentService";
import {
  DEFAULT_OG_IMAGE,
  INSTITUTION_NAME,
  SHORT_BRAND,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/siteConfig";

export const dynamic = "force-dynamic";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}, Jabalpur | ${SHORT_BRAND}`,
    template: `%s | ${SHORT_BRAND}`,
  },
  description:
    "Baderia Global Institute of Engineering & Management, Jabalpur. AICTE approved & RGPV/RDVV affiliated for B.Tech, M.Tech, MBA & Polytechnic admissions.",
  keywords: [
    "Global Engineering College Jabalpur",
    "Baderia Global Institute of Engineering and Management",
    "BGIEM Jabalpur",
    "Engineering Colleges in Jabalpur",
    "Best B.Tech College in Madhya Pradesh",
    "RGPV Affiliated College Jabalpur",
    "MBA College in Jabalpur",
    "Polytechnic Diploma Jabalpur",
  ],
  authors: [{ name: INSTITUTION_NAME }],
  creator: INSTITUTION_NAME,
  publisher: INSTITUTION_NAME,
  category: "education",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: `${SITE_NAME}, Jabalpur | ${SHORT_BRAND}`,
    description:
      "Premier AICTE approved Engineering & Management Institute in Jabalpur offering B.Tech, M.Tech, MBA & Polytechnic with top MNC placements.",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${INSTITUTION_NAME} Campus, Jabalpur`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME}, Jabalpur | ${SHORT_BRAND}`,
    description:
      "AICTE approved & RGPV/RDVV affiliated Engineering & Management college in Jabalpur with ₹46.71 LPA highest CTC and 1,200+ offers.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function RootLayout({ children }) {
  const {
    collegeData: initialCollegeData,
    collegeIsLive,
    navigation: initialNavigation,
    navigationIsLive,
  } = await getInitialSiteData();

  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#FAF8F8] text-[#242126] antialiased">
        <PublicShell
          initialCollegeData={initialCollegeData}
          initialNavigation={initialNavigation}
          collegeIsLive={collegeIsLive}
          navigationIsLive={navigationIsLive}
        >
          {children}
        </PublicShell>
      </body>
    </html>
  );
}
