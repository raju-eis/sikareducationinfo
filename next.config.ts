import type { NextConfig } from "next";

const legacy = [
  ["blog1", "/blog/best-cbse-schools-in-sikar"],
  ["blog2", "/blog/sikar-school-admissions-faq"],
  ["blog3", "/blog/student-health-in-sikar-schools"],
] as const;

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...legacy.flatMap(([page, destination]) => [
        { source: `/${page}.html`, destination, permanent: true },
        { source: `/${page}`, destination, permanent: true },
      ]),
    ];
  },
};

export default nextConfig;
