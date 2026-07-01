import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Allow all crawlers on public content
        userAgent: "*",
        allow: "/",
        disallow: [
          // Next.js internals — no SEO value
          "/_next/",
          "/_next/image",
          "/_next/static",

          // Static assets — images/fonts don't need indexing
          "/assets/",

          // Private / auth-gated areas
          "/dashboard/",
          "/admin/",
          "/invoice/",
          "/delete-data/",

          // Cart & payment flows — not indexable
          "/cart/",
          "/payment/",
          "/payment_successful/",

          // API routes
          "/api/",

          // Query-param variants — crawlers should use clean city/course slug URLs
          "/*?city=",
          "/*?course=",
          "/*?price=",
          "/*?tab=",
          "/*?ref=",
          "/testprep/slot?",
        ],
      }
    ],
    sitemap: "https://yastudy.com/sitemap.xml",
  };
}
