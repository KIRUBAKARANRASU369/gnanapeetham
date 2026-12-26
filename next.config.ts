
import type { NextConfig } from 'next';

const isGitHubPages = process.env.PRODUCTION_KEY === 'true';
const repoName = 'gnanapeetham';

const nextConfig: NextConfig = {
  ...(isGitHubPages ? { output: 'export' as const } : {}),

  basePath: isGitHubPages ? `/${repoName}` : '',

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
