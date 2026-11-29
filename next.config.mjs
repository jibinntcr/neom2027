/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir:
    process.env.NEXT_BUILD_DIR ||
    (process.env.NODE_ENV === 'development' ? '.next.nosync' : '.next'),
  reactStrictMode: true,
  optimizeFonts: false,
  staticPageGenerationTimeout: 60,
  images: {
    unoptimized: true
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
        source: '/leadership',
        destination: '/about#leadership',
        permanent: true
      },
      {
        source: '/team',
        destination: '/about#leadership',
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
        source: '/blog',
        destination: '/materials-intelligence',
        permanent: true
      },
      {
        source: '/resources',
        destination: '/materials-intelligence',
        permanent: true
      },
      {
        source: '/sustainability',
        destination: '/about',
        permanent: true
      },
      {
        source: '/responsibility',
        destination: '/about',
        permanent: true
      }
    ];
  }
};

export default nextConfig;
