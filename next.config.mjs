// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost', 'api.zealdrivensolutions.ai'],
  },
  env: {
    NEXT_PUBLIC_API_URL: 'https://api.zealdrivensolutions.ai/api',
  },
};

export default nextConfig;
