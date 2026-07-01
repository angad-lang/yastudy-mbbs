"use client";
import React from "react";
import Button from "./Button";

const WhatsAppIcon: React.FC = () => {
  const phoneNumber = "917667896481"; 
  const message = "Hi, I want to know more about your services!";

  const openWhatsApp = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message,
    )}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed bottom-1 right-4 z-50">
      <Button
        as="button"
        onClick={openWhatsApp}
        className="
          !bg-transparent
          !shadow-none
          !ring-0
          !border-0
          p-0
          w-16 h-16
          flex items-center justify-center
          hover:scale-105 transition-transform duration-200
        "
      >
        <img
          src="/assets/logos/whatsapp_logo.webp"
          alt="WhatsApp Logo"
          width={56}
          height={56}
          style={{ width: "56px", height: "56px", objectFit: "contain" }}
        />
      </Button>
    </div>
  );
};

export default WhatsAppIcon;
