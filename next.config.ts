import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['next-mdx-remote'],
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
