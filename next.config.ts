import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/tools/days-alive',
        destination: '/days-alive/',
        permanent: true,
      },
      {
        source: '/tools/days-alive/',
        destination: '/days-alive/',
        permanent: true,
      },
      {
        source: '/es/tools/days-alive',
        destination: '/es/dias-de-vida/',
        permanent: true,
      },
      {
        source: '/es/tools/days-alive/',
        destination: '/es/dias-de-vida/',
        permanent: true,
      },
      {
        source: '/pt/tools/days-alive',
        destination: '/pt/dias-de-vida/',
        permanent: true,
      },
      {
        source: '/pt/tools/days-alive/',
        destination: '/pt/dias-de-vida/',
        permanent: true,
      },
      {
        source: '/tools/age-on-a-date',
        destination: '/age-on-a-date/',
        permanent: true,
      },
      {
        source: '/tools/age-on-a-date/',
        destination: '/age-on-a-date/',
        permanent: true,
      },
      {
        source: '/es/tools/age-on-a-date',
        destination: '/es/edad-en-una-fecha/',
        permanent: true,
      },
      {
        source: '/es/tools/age-on-a-date/',
        destination: '/es/edad-en-una-fecha/',
        permanent: true,
      },
      {
        source: '/pt/tools/age-on-a-date',
        destination: '/pt/idade-em-uma-data/',
        permanent: true,
      },
      {
        source: '/pt/tools/age-on-a-date/',
        destination: '/pt/idade-em-uma-data/',
        permanent: true,
      },
      {
        source: '/es/days-alive/',
        destination: '/es/dias-de-vida/',
        permanent: true,
      },
      {
        source: '/pt/days-alive/',
        destination: '/pt/dias-de-vida/',
        permanent: true,
      },
      {
        source: '/es/age-on-a-date/',
        destination: '/es/edad-en-una-fecha/',
        permanent: true,
      },
      {
        source: '/pt/age-on-a-date/',
        destination: '/pt/idade-em-uma-data/',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
