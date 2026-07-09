"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes, faUser, faCartShopping, faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";

const navData = [
  {
    label: "MBBS India",
    href: "/mbbs-india",
    megaMenu: {
      sections: [
        {
          title: "STATE-WISE",
          items: [
            { label: "Uttar Pradesh", href: "#" },
            { label: "Uttarakhand", href: "#" },
            { label: "Bihar", href: "#" },
            { label: "Madhya Pradesh", href: "#" },
            { label: "Maharashtra", href: "#" },
            { label: "Delhi", href: "#" }
          ]
        },
        {
          title: "ADMISSION",
          items: [
            { label: "Government colleges", href: "#" },
            { label: "Private colleges", href: "#" },
            { label: "Deemed universities", href: "#" },
            { label: "AIIMS", href: "#" },
            { label: "JIPMER", href: "#" }
          ]
        },
        {
          title: "TOOLS",
          items: [
            { label: "College predictor", href: "#" },
            { label: "Rank predictor", href: "#" },
            { label: "Fee calculator", href: "#" }
          ]
        },
        {
          title: "COUNSELLING",
          items: [
            { label: "Cut-off", href: "#" },
            { label: "Seat matrix", href: "#" },
            { label: "Fees", href: "#" },
            { label: "Reservation", href: "#" }
          ]
        },
        {
          title: "LATEST UPDATES",
          items: [
            { label: "News", href: "#" },
            { label: "Blog", href: "#" }
          ]
        }
      ]
    }
  },
  {
    label: "MBBS Abroad",
    href: "/mbbs-abroad",
    megaMenu: {
      sections: [
        {
          title: "POPULAR COUNTRIES",
          items: [
            { label: "Russia", href: "#" },
            { label: "Georgia", href: "#" },
            { label: "Uzbekistan", href: "#" }
          ]
        },
        {
          title: "UNIVERSITIES",
          items: [
            { label: "Russia", href: "#" },
            { label: "Georgia", href: "#" },
            { label: "Uzbekistan", href: "#" }
          ]
        },
        {
          title: "ADMISSION",
          items: [
            { label: "Eligibility", href: "#" }, { label: "Documents", href: "#" }, { label: "VISA", href: "#" },
            { label: "Scholarships", href: "#" }, { label: "Education system", href: "#" }, { label: "Living cost", href: "#" },
            { label: "NEET requirement", href: "#" }, { label: "PMGE / FMGE", href: "#" }
          ]
        },
        {
          title: "TOOLS",
          items: [
            { label: "Country comparison", href: "#" },
            { label: "Budget calculator", href: "#" },
            { label: "University finder", href: "#" }
          ]
        },
        {
          title: "LATEST UPDATES",
          items: [
            { label: "News", href: "#" },
            { label: "Blog", href: "#" }
          ]
        }
      ]
    }
  },
  {
    label: "NEET",
    href: "/neet",
    megaMenu: {
      sections: [
        {
          title: "EXAM ESSENTIALS",
          items: [
            { label: "Eligibility", href: "#" }, { label: "Syllabus", href: "#" },
            { label: "Exam pattern", href: "#" }, { label: "Preparation", href: "#" }
          ]
        },
        {
          title: "MATERIALS",
          items: [
            { label: "Previous papers", href: "#" },
            { label: "Books", href: "#" }
          ]
        },
        {
          title: "RESULTS & CUTOFFS",
          items: [
            { label: "Result", href: "#" }, { label: "Answer key", href: "#" },
            { label: "Marks vs rank", href: "#" }, { label: "Cut offs", href: "#" }
          ]
        },
        {
          title: "NEXT STEPS",
          items: [
            { label: "Admission", href: "#" },
            { label: "Latest updates", href: "#" }
          ]
        }
      ]
    }
  },
  {
    label: "About",
    href: "/about",
    megaMenu: {
      sections: [
        {
          title: "ABOUT",
          items: [
            { label: "Team", href: "#" }, { label: "Mission", href: "#" }, { label: "Editorial policy", href: "#" }
          ]
        }
      ]
    }
  },
  {
    label: "Contact",
    href: "/contact",
    megaMenu: {
      sections: [
        {
          title: "CONTACT",
          items: [
            { label: "Query form", href: "#" }, { label: "Support email", href: "#" }
          ]
        }
      ]
    }
  }
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);

  const toggleMobileMenu = (label: string) => {
    if (expandedMobileMenu === label) {
      setExpandedMobileMenu(null);
    } else {
      setExpandedMobileMenu(label);
    }
  };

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

        {/* Center: Nav Items (Desktop) */}
        <div className="hidden lg:flex flex-none justify-center items-center gap-6">
          {navData.map((item) => (
            <div key={item.label} className="group relative py-4">
              <Link
                href={item.href}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-naranga antialiased ${pathname.startsWith(item.href) ? "text-naranga" : "text-deepblue"
                  }`}
              >
                {item.label}
                {item.megaMenu && (
                  <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 opacity-60 transition-transform group-hover:rotate-180" />
                )}
              </Link>

              {/* Mega Menu Dropdown */}
              {item.megaMenu && (
                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-xl border border-gray-100 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] opacity-0 invisible translate-y-3 transition-all duration-300 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 overflow-hidden z-50 ${item.megaMenu.sections.length > 4 ? 'w-[1050px] max-w-[95vw]' : item.megaMenu.sections.length > 1 ? 'w-[850px] max-w-[90vw]' : 'w-[280px]'
                    }`}
                >
                  <div className="p-8">
                    <div className={`grid gap-8 ${item.megaMenu.sections.length > 4 ? 'grid-cols-5' : item.megaMenu.sections.length > 1 ? 'grid-cols-4' : 'grid-cols-1'
                      }`}>
                      {item.megaMenu.sections.map((section, idx) => (
                        <div key={idx} className="flex flex-col gap-1">
                          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3 antialiased">{section.title}</h4>
                          <ul className="flex flex-col gap-0.5">
                            {section.items.map((link, linkIdx) => (
                              <li key={linkIdx}>
                                <Link
                                  href={link.href}
                                  className="block px-3 py-2 -mx-3 rounded-lg text-sm text-slate-600 hover:text-naranga hover:bg-orange-50/80 transition-all font-normal antialiased"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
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
        <div className="lg:hidden bg-white border-t overflow-y-auto max-h-[calc(100vh-70px)]">
          <div className="flex flex-col">
            {navData.map((item) => (
              <div key={item.label} className="border-b border-gray-100 last:border-b-0">
                <div
                  className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50"
                  onClick={() => toggleMobileMenu(item.label)}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      if (item.megaMenu) {
                        e.preventDefault();
                        toggleMobileMenu(item.label);
                      } else {
                        setMobileOpen(false);
                      }
                    }}
                    className={`text-base font-semibold ${pathname.startsWith(item.href) ? "text-naranga" : "text-deepblue"
                      }`}
                  >
                    {item.label}
                  </Link>
                  {item.megaMenu && (
                    <button className="p-2 text-gray-500">
                      <FontAwesomeIcon
                        icon={expandedMobileMenu === item.label ? faChevronUp : faChevronDown}
                        className="w-4 h-4"
                      />
                    </button>
                  )}
                </div>

                {/* Mobile Submenu Accordion */}
                {item.megaMenu && expandedMobileMenu === item.label && (
                  <div className="bg-gray-50 px-4 py-2 flex flex-col gap-4">
                    {item.megaMenu.sections.map((section, idx) => (
                      <div key={idx} className="flex flex-col gap-2">
                        <h4 className="text-xs font-bold text-gray-500 uppercase">{section.title}</h4>
                        <ul className="flex flex-col gap-2 pl-2 border-l-2 border-gray-200">
                          {section.items.map((link, linkIdx) => (
                            <li key={linkIdx}>
                              <Link
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="text-sm text-gray-700 block py-1"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
