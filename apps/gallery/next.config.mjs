/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/gallery',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  transpilePackages: ['@oing/shared-creds'],
};

export default nextConfig;
