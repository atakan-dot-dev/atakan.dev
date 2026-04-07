/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['*.replit.dev', '*.riker.replit.dev', '*.repl.co'],
};

export default nextConfig;
