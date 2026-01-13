import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'logo.clearbit.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
  experimental: {
    // Other experimental features can go here if needed.
  },
  // This is required to allow the Next.js dev server to accept requests from the
  // Firebase Studio preview environment.
  allowedDevOrigins: [
    'https://6000-firebase-studio-1765990701685.cluster-yylgzpipxrar4v4a72liastuqy.cloudworkstations.dev',
  ],
};

export default nextConfig;
