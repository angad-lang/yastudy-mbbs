"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes, faUser, faCartShopping } from "@fortawesome/free-solid-svg-icons";

const navOptions = [
  { href: "/destinations", label: "Destinations" },
  { href: "/universities", label: "Universities" },
  { href: "/services", label: "Services" },
  { href: "/blogs", label: "Blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm border-b">
      
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex-1 flex justify-start">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/assets/logos/yastudy_logo.webp"
              alt="Yastudy"
              width={120}
              height={40}
              className="w-auto h-8 md:h-10"
            />
          </Link>
        </div>

        {/* Center: Nav Items */}
        <div className="hidden lg:flex flex-1 justify-center items-center gap-8">
          {navOptions.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-naranga ${
                pathname === item.href ? "text-naranga" : "text-deepblue"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right: Actions & Mobile Toggle */}
        <div className="flex flex-1 justify-end items-center gap-4 lg:gap-6">
          {/* Sign Up Button */}
          <Link
            href="/free-counselling"
            className="flex items-center whitespace-nowrap gap-1.5 lg:gap-2 bg-naranga text-white px-3 py-1.5 lg:px-5 lg:py-2.5 rounded-md font-medium text-xs lg:text-sm hover:bg-orange-600 transition-colors shadow-sm"
          >
            <FontAwesomeIcon icon={faUser} className="w-3 h-3 lg:w-4 lg:h-4" />
            Free Counselling
          </Link>

          {/* Cart Icon */}
          <Link href="/cart" className="text-deepblue hover:text-naranga transition-colors relative">
            <FontAwesomeIcon icon={faCartShopping} className="w-5 h-5 lg:w-5 lg:h-5" />
          </Link>
          
          {/* Mobile toggle */}
          <button
            className="lg:hidden p-1 text-deepblue ml-1"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <FontAwesomeIcon icon={mobileOpen ? faTimes : faBars} className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t p-4 flex flex-col gap-4">
          {navOptions.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-deepblue hover:text-naranga"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
