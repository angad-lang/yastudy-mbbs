"use client";

import { useEffect, useState } from "react";
import dynamic from 'next/dynamic';

const Loader = dynamic(() => import("./components/ui/Loader"));
const ContactUsModal = dynamic(() => import("./components/modals/ContactUsModal"), { ssr: false });
const Navbar = dynamic(() => import("./components/layout/Navbar"));
const WhatsAppIcon = dynamic(() => import("./components/ui/WhatsappIcon"), { ssr: false });
const Footer = dynamic(() => import("./components/layout/Footer"));
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function DynamicRobotsMeta() {
  const searchParams = useSearchParams();
  
  useEffect(() => {
    if (searchParams?.has("city") || searchParams?.has("slot")) {
      let meta = document.querySelector('meta[name="robots"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'robots');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', 'noindex, nofollow');
    }
  }, [searchParams]);

  return null;
}

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCloseModal = () => setIsModalOpen(false);
  const handleSubmitPhoneNumber = () => {};

  return (
    <>
      {/* ⭐ Google Tag Manager (NoScript) */}
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-TCWB5CJ2"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>

      <Navbar />

      <main>
        {children}
      </main>

      <WhatsAppIcon />
      <Footer />

      <ContactUsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitPhoneNumber}
        flag="FREE COUNSELLING"
      />

      <Suspense fallback={null}>
        <DynamicRobotsMeta />
      </Suspense>
    </>
  );
}
