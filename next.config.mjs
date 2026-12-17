
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },

  allowedDevOrigins: ["192.168.2.9"],

  experimental: {
    cpus: 1,
  },

// SEO: Permanent URL Redirects
  async redirects() {
    return [
      // Old Doctor listing URL
      {
        source: "/course_offered",
        destination: "/academics/courses",
        permanent: true,
      },
      {
        source: "/admission-fee-structure",
        destination: "/admissions",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/placementcell",
        destination: "placements",
        permanent: true,
      },
      {
        source: "/master-of-department",
        destination: "/departments/mba",
        permanent: true,
      },
      {
        source: "/department-details/computer-science-engineering-department",
        destination: "/departments/computer-science",
        permanent: true,
      },
      {
        source: "/affiliation-association",
        destination: "/about/affiliations",
        permanent: true,
      },
      {
        source: "/admission-procedure",
        destination: "/admissions",
        permanent: true,
      },
      {
        source: "/r-d-cell",
        destination: "/mandatory-disclosures",
        permanent: true,
      },
{
        source: "/feedback",
        destination: "/contact",
        permanent: true,
      },
      
    ];
  },
};

export default nextConfig;