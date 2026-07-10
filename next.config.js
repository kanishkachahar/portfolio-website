/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kanishkachahar.lovable.app",
      },
    ],
  },
};

module.exports = nextConfig;
