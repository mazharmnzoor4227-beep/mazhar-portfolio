import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  images: { formats: ['image/avif', 'image/webp'], unoptimized: true },
  reactStrictMode: true,
  output: 'export',
};
export default nextConfig;
