/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["level", "classic-level"],
  },
};

export default nextConfig;
