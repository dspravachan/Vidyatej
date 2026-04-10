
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
  // allowedDevOrigins is now recognized as a top-level or specific experimental flag depending on version
  // If the server logs complained about it being in experimental, we move it to the top level
  allowedDevOrigins: [
    '6000-firebase-studio-1765990701685.cluster-yylgzpipxrar4v4a72liastuqy.cloudworkstations.dev'
  ]
};

export default nextConfig;
