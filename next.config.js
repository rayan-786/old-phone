/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.PORT ? `.next-${process.env.PORT}` : (process.env.NEXT_DIST_DIR || ".next"),
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

module.exports = nextConfig;