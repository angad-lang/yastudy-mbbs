import withPWA from "next-pwa";

/** @type {import('next').NextConfig} */
const nextConfig = {

  // ===============================
  // SEO Redirects for Old URLs
  // ===============================
  async redirects() {
    return [
      // Root domain redirect (www to non-www)
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.yastudy.com",
          },
        ],
        destination: "https://yastudy.com/:path*",
        permanent: true,
      },

      // Services redirects
      {
        source: "/services/accommodation-search",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/admission-support-india",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/lor-preparation",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/visa-support",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/sop-preparation",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/passport-support",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/cv-preparation",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/university-shortlisting",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/lom-preparation",
        destination: "/services",
        permanent: true,
      },

      // Testprep redirects
      {
        source: "/testprep/spoken_english",
        destination: "/testprep",
        permanent: true,
      },
      {
        source: "/testprep/ielts_course",
        destination: "/testprep",
        permanent: true,
      },
      {
        source: "/testprep/german_language_course",
        destination: "/testprep",
        permanent: true,
      },

      // Blog redirect
      {
        source: "/blogs/europass.in",
        destination: "/blogs",
        permanent: true,
      },

      // Contact redirect
      {
        source: "/contact-us",
        destination: "/",
        permanent: true,
      },
    ];
  },

  // ===============================
  // IMAGE LOADING OPTIMIZATION
  // ===============================
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.logo.dev",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "yastudy-public.s3.ap-southeast-2.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "yastudy-private.s3.ap-southeast-2.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

// ===============================
// PWA CONFIGURATION
// ===============================
// Wrap nextConfig with PWA options
export default withPWA({
  dest: "public",
  // Disable PWA only in development (recommended)
  disable: process.env.NODE_ENV === "development",
  runtimeCaching: [
    {
      urlPattern: /^https:\/\/example\.com\/.*\.(png|jpg|jpeg|svg|gif|webp)$/i,
      handler: "CacheFirst",
      options: {
        cacheName: "image-cache",
        expiration: {
          maxEntries: 10,
          maxAgeSeconds: 60 * 60 * 24 * 7, // 7 days
        },
      },
    },
  ],
})(nextConfig);
