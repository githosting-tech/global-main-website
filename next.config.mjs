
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
    ];
  },
};

export default nextConfig;