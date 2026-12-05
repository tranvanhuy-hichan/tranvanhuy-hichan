/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // static site -> GitHub Pages
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  reactStrictMode: true,
  images: { unoptimized: true },
};
export default nextConfig;
