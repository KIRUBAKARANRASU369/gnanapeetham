
import type { NextConfig } from 'next';

const isGitHubPages = process.env.PRODUCTION_KEY === 'true';

const nextConfig: NextConfig = {
  ...(isGitHubPages ? { output: 'export' as const } : {}),

  // Custom domain: https://www.rkmvjp.in
  basePath: '',

  trailingSlash: true,

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },

  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },

  poweredByHeader: false,
};

export default nextConfig;
