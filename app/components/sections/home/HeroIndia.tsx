import React from "react";
import dynamic from 'next/dynamic';

const LeadGenForm = dynamic(() => import('./LeadForm'));

export default function HeroIndia() {
  return (
    <section className="relative bg-gradient-to-r from-orange-50 to-orange-100 py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Side: Text and Stats */}
        <div className="space-y-4 lg:space-y-5 lg:col-span-7 text-center lg:text-left">
          <div className="inline-block bg-white px-3 py-1 md:px-4 md:py-1 rounded-full text-xs md:text-sm font-semibold text-naranga shadow-sm border border-orange-200">
            India #1 College Admission Platform
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-deepblue leading-tight md:leading-tight lg:leading-tight">
            Find your <span className="text-naranga">Dream College</span> in India
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0">
            Explore thousands of colleges, prepare for top exams, and discover scholarships all in one place.
          </p>

          {/* Stats */}
          <div className="flex justify-center lg:justify-start gap-4 sm:gap-6 pt-5 border-t border-orange-200/50">
            <div className="text-center lg:text-left">
              <p className="text-xl sm:text-2xl md:text-3xl font-bold text-deepblue">8,500+</p>
              <p className="text-xs sm:text-sm text-slate-500">Colleges</p>
            </div>
            <div className="w-px bg-orange-200" />
            <div className="text-center lg:text-left">
              <p className="text-xl sm:text-2xl md:text-3xl font-bold text-deepblue">200+</p>
              <p className="text-xs sm:text-sm text-slate-500 whitespace-nowrap">Exams Covered</p>
            </div>
            <div className="w-px bg-orange-200" />
            <div className="text-center lg:text-left">
              <p className="text-xl sm:text-2xl md:text-3xl font-bold text-deepblue whitespace-nowrap">₹ 50 Cr+</p>
              <p className="text-xs sm:text-sm text-slate-500">Scholarship</p>
            </div>
          </div>
        </div>

        {/* Right Side: Lead Gen Form */}
        <div className="bg-white rounded-xl shadow-lg p-5 md:p-6 border border-slate-100 relative z-10 lg:col-span-5">
          <LeadGenForm />
        </div>
      </div>
    </section>
  );
}
