import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import AboutSection from "@/components/home/AboutSection";
import ProgramsSection from "@/components/home/ProgramsSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import DepartmentsShowcase from "@/components/home/DepartmentsShowcase";
import CampusInfrastructureSection from "@/components/home/CampusInfrastructureSection";
import PlacementsSection from "@/components/home/PlacementsSection";
import FacultyLeadershipSection from "@/components/home/FacultyLeadershipSection";
import EventsShowcaseSection from "@/components/home/EventsShowcaseSection";
import StudentAchievementsSection from "@/components/home/StudentAchievementsSection";
import NewsNoticesSection from "@/components/home/NewsNoticesSection";
import AdmissionCtaSection from "@/components/home/AdmissionCtaSection";
import ContactMapSection from "@/components/home/ContactMapSection";
import JsonLd from "@/components/seo/JsonLd";
import { getPageSeo } from "@/lib/seo/pageMetadata";
import { INSTITUTION_NAME, SITE_NAME, SITE_URL } from "@/lib/seo/siteConfig";
import { collegeData } from "@/lib/data/collegeData";

import AlumniPopup from "@/components/home/AlumniPopup";

export const metadata = getPageSeo("/");

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["CollegeOrUniversity", "EducationalOrganization"],
  name: INSTITUTION_NAME,
  alternateName: ["Global Engineering College", "BGIEM", "GEC Jabalpur"],
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo1.png`,
  image: `${SITE_URL}/images/about/building(1).webp`,
  description:
    "AICTE-approved and RGPV/RDVV-affiliated Engineering & Management institute in Jabalpur offering B.Tech, M.Tech, MBA, and Polytechnic Diploma programs.",
  foundingDate: String(collegeData.established),
  telephone: collegeData.contact.phones[0],
  email: collegeData.contact.emails.admissions,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: collegeData.contact.address.campus,
    addressLocality: collegeData.contact.address.city,
    addressRegion: collegeData.contact.address.state,
    postalCode: collegeData.contact.address.pincode,
    addressCountry: "IN",
  },
  sameAs: Object.values(collegeData.contact.socialLinks),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "BGIEM Jabalpur",
  url: SITE_URL,
  inLanguage: "en-IN",
};

export default function HomePage() {
  return (
    <>

    <AlumniPopup />
    
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      {/* Section 3: Hero section */}
      <HeroSection />

      {/* Section 4: Institutional achievements */}
      <StatsSection />

      {/* Section 5: About the institution */}
      <AboutSection />

      {/* Section 6: Academic programmes */}
      <ProgramsSection />

      {/* Section 7: Why choose this institution? */}
      <WhyChooseSection />

      {/* Section 8: Departments */}
      <DepartmentsShowcase />

      {/* Section 9: Campus and infrastructure */}
      {/* <CampusInfrastructureSection /> */}

      {/* Section 10: Placements and career opportunities */}
      <PlacementsSection />

      {/* Section 11: Faculty and academic leadership */}
      <FacultyLeadershipSection />

      {/* Section 12: Events and campus life */}
      <EventsShowcaseSection />

      {/* Section 13: Student achievements */}
      {/* <StudentAchievementsSection /> */}

      {/* Section 14: Latest news and announcements */}
      {/* <NewsNoticesSection /> */}

      {/* Section 15: Admission CTA */}
      <AdmissionCtaSection />

      {/* Section 16: Contact section with Google Maps & Enquiry Form */}
      <ContactMapSection />
    </>
  );
}
