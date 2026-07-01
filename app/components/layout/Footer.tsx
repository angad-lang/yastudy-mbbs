"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer: React.FC = () => {
  const socialLinks = [
    {
      href: "https://www.instagram.com/yastudy01",
      label: <i className="fab fa-instagram fa-lg"></i>,
    },
    {
      href: "https://www.linkedin.com/company/europass-immigration/",
      label: <i className="fab fa-linkedin fa-lg"></i>,
    },
    {
      href: "https://www.youtube.com/@Yastudy01",
      label: <i className="fab fa-youtube fa-lg"></i>,
    },
  ];

  const quickLinks = [
    { name: "About Us", link: "/about" },
    { name: "Contact Us", link: "/contactus" },
    { name: "Blogs", link: "/blogs" },
    { name: "Privacy Policy", link: "/privacypolicy" },
    { name: "Terms & Conditions", link: "/tnc" },
  ];

  const destinationLinks = [
    { name: "MBBS in Russia", link: "#" },
    { name: "MBBS in Georgia", link: "#" },
    { name: "MBBS in Kazakhstan", link: "#" },
    { name: "MBBS in Uzbekistan", link: "#" },
    { name: "MBBS in Kyrgyzstan", link: "#" },
  ];

  const serviceLinks = [
    { name: "Admission Guidance", link: "#" },
    { name: "Visa Assistance", link: "#" },
    { name: "Forex Support", link: "#" },
    { name: "Travel Desk", link: "#" },
  ];

  const resources = [
    { name: "Fee Structure", link: "#" },
    { name: "Eligibility Criteria", link: "#" },
    { name: "Scholarships", link: "#" },
  ];

  return (
    <footer className="bg-white">
      <div className="bg-deepblue text-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8">
          
          {/* Logo Text & About */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2 text-left">
            <h3 className="text-2xl font-semibold mb-2">Yastudy</h3>
            <p className="text-sm text-gray-300 hover:text-white transition">
              India&apos;s #1 Medical Admission Platform. Find your dream MBBS college abroad.
            </p>
            
            <div className="mt-5">
              <h4 className="text-base font-medium mb-2">Contact Us</h4>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>
                  Email:{" "}
                  <a href="mailto:admission@yastudy.com" className="hover:text-white underline break-all">
                    admission@yastudy.com
                  </a>
                </li>
                <li>Phone: +91 76678 96481</li>
              </ul>
              
              <div className="flex justify-start gap-4 mt-5">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-naranga hover:bg-orange-600 transition text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="text-lg font-medium mb-4 text-naranga">Top Destinations</h3>
            <ul className="space-y-2 text-sm sm:text-base text-gray-300">
              {destinationLinks.map((item, index) => (
                <li key={index}>
                  <Link href={item.link} className="hover:text-white transition">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-medium mb-4 text-naranga">Our Services</h3>
            <ul className="space-y-2 text-sm sm:text-base text-gray-300">
              {serviceLinks.map((item, index) => (
                <li key={index}>
                  <Link href={item.link} className="hover:text-white transition">
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link href="/services" className="font-medium text-white hover:text-naranga transition">
                  All Services &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-medium mb-4 text-naranga">Resources</h3>
            <ul className="space-y-2 text-sm sm:text-base text-gray-300">
              {resources.map((item, index) => (
                <li key={index}>
                  <Link href={item.link} className="hover:text-white transition">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-medium mb-4 text-naranga">Quick Links</h3>
            <ul className="space-y-2 text-sm sm:text-base text-gray-300">
              {quickLinks.map((item, index) => (
                <li key={index}>
                  <Link href={item.link} className="hover:text-white transition">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom line */}
        <div className="border-t border-gray-700 mt-10 pt-6 px-4">
          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 text-sm text-gray-400">
            <span>© {new Date().getFullYear()} Yastudy. All rights reserved.</span>
            <span className="hidden sm:block h-4 w-px bg-gray-600" />
            <Link href="/privacypolicy" className="hover:text-white transition">Privacy Policy</Link>
            <span className="hidden sm:block h-4 w-px bg-gray-600" />
            <Link href="/tnc" className="hover:text-white transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
