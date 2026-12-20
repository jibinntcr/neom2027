/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir:
    process.env.NEXT_BUILD_DIR ||
    (process.env.NODE_ENV === 'development' ? '.next.nosync' : '.next'),
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  staticPageGenerationTimeout: 60,
  images: {
    unoptimized: true
  },
  async headers() {
    const isPreviewEnv =
      process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production';
    const baseHeaders = [
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ];
    if (isPreviewEnv) {
      baseHeaders.push({
        source: '/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow'
          }
        ]
      });
    }
    return baseHeaders;
  },
  async redirects() {
    return [
      {
        source: '/applications',
        destination: '/industries',
        permanent: true
      },
      {
        source: '/enquiry',
        destination: '/contact',
        permanent: true
      },
      {
        source: '/partners',
        destination: '/partnerships',
        permanent: true
      },
      {
        source: '/growth-vision',
        destination: '/partnerships#growth-roadmap',
        permanent: true
      },
      {
        source: '/team',
        destination: '/leadership',
        permanent: true
      },
      {
        source: '/governance',
        destination: '/about#governance',
        permanent: true
      },
      {
        source: '/manufacturing',
        destination: '/about#manufacturing',
        permanent: true
      },
      {
        source: '/brands',
        destination: '/products',
        permanent: true
      },
      {
        source: '/brands/starwoods',
        destination: '/products#starwood',
        permanent: true
      },
      {
        source: '/brands/neom-packing-plywood',
        destination: '/products#neom-packing-grade-plywood',
        permanent: true
      },
      {
        source: '/brands/neom-architectural',
        destination: '/products',
        permanent: true
      },
      {
        source: '/products/decorative-surfaces',
        destination: '/products#future-portfolio',
        permanent: true
      },
      {
        source: '/resources',
        destination: '/materials-intelligence',
        permanent: true
      },
      {
        source: '/responsibility',
        destination: '/sustainability',
        permanent: true
      }
    ];
  }
};

export default nextConfig;
