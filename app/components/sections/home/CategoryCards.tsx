import React from "react";
import { GraduationCap, BookOpen, Landmark, PenTool, Award } from "lucide-react";

const categories = [
  {
    title: "UG",
    desc: "JEE, NEET, CUET",
    icon: GraduationCap,
  },
  {
    title: "PG",
    desc: "CAT, GATE, MBA, MTech",
    icon: BookOpen,
  },
  {
    title: "Colleges Compare",
    desc: "Rank + Review",
    icon: Landmark,
  },
  {
    title: "Exam Prep",
    desc: "Mock Test, Study Material",
    icon: PenTool,
  },
  {
    title: "Scholarship",
    desc: "Central, Pvt, State",
    icon: Award,
  },
];

export default function CategoryCards() {
  return (
    <section className="py-10 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl lg:text-3xl font-semibold text-deepblue text-left mb-6 lg:mb-10">
          Explore Your Options
        </h2>
        
        {/* Horizontal scroll on mobile, Grid on desktop */}
        <div className="flex overflow-x-auto lg:grid lg:grid-cols-5 gap-4 lg:gap-6 pb-4 lg:pb-0 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-1">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div 
                key={idx} 
                className="shrink-0 w-[140px] sm:w-[180px] lg:w-auto snap-center flex flex-col items-center text-center p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group hover:-translate-y-1 transition-all bg-white"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center rounded-full bg-orange-50 text-naranga mb-3 sm:mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-deepblue mb-1 sm:mb-1.5">{cat.title}</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-tight">{cat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
