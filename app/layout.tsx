// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

import Script from "next/script";
import { Poppins } from "next/font/google";
import ClientLayout from "./ClientLayout";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});
import SchemaRenderer from "./components/seo/SchemaRenderer";
import { globalSchema } from "./schemas/global";
import { ChatWidget } from "./components/ai/ChatWidget";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Yastudy – Study Abroad, IELTS, German Courses & Visa Support",
    template: "%s | Yastudy",
  },
  description:
    "Yastudy provides expert study abroad counselling, IELTS preparation, German language courses, SOP writing, visa assistance & more.",
  openGraph: {
    type: "website",
    url: "https://yastudy.com",
    title: "Yastudy – Study Abroad Consultants",
    description:
      "Yastudy provides study abroad guidance, IELTS coaching, SOP writing & visa support.",
    images: ["/assets/logos/yastudy_logo.webp"],
  },
  icons: {
    icon: "/assets/logos/favicon-96x96.png",
    shortcut: "/assets/logos/favicon.ico",
    apple: "/assets/logos/apple-touch-icon.png",
  },
  verification: {
    google: "egSjIenbFr2NEtF_60pNMJ4oepvBNANKg2vSuu30ezk",
    other: {
      "facebook-domain-verification": "l3gfxp0iwx4iapkp3q06q4o2ol87yq",
      "msvalidate.01": "A4D48AF34C6C4CEBDF634EC74E32C0B9",
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable}`}>
      <body className="font-sans font-poppins" suppressHydrationWarning>
        <SchemaRenderer data={globalSchema} />

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TCWB5CJ2"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="gtm-noscript"
          />
        </noscript>

        <ClientLayout>{children}</ClientLayout>

       <Script
  id="meta-pixel"
  strategy="lazyOnload"
  dangerouslySetInnerHTML={{
    __html: `
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
t=b.createElement(e);t.async=!0;t.src=v;
s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');

if ('${process.env.NEXT_PUBLIC_META_PIXEL_ID}') {
  fbq('init', '${process.env.NEXT_PUBLIC_META_PIXEL_ID}');
}
`,
  }}
/>

        {/* Google Tag Manager - Lazy Loaded to prevent blocking */}
        <Script id="gtm-head" strategy="lazyOnload">
          {`
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TCWB5CJ2');
          `}
        </Script>
        
        <ChatWidget />
      </body>
    </html>
  );
}
