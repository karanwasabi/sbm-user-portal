import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: '/renewal',
        destination: '/renew',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
