/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['*.replit.dev', '*.riker.replit.dev', '*.repl.co'],
  // GitHub Pages: set NEXT_PUBLIC_BASE_PATH env var to your repo name
  // e.g. NEXT_PUBLIC_BASE_PATH=/my-repo  (leave unset for custom domains like atakan.dev)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || '',
};

export default nextConfig;
