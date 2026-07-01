"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Yastudy?",
    answer: "Yastudy is a leading college admission platform that helps students discover top colleges, prepare for entrance exams, and secure scholarships across India."
  },
  {
    question: "How can college admission counselors help me?",
    answer: "Our expert counselors guide you through the entire admission process, from selecting the right course and college to application filling, interview prep, and securing your seat."
  },
  {
    question: "Which stream is best for my career?",
    answer: "The best stream depends on your interests and strengths. Our counselors provide personalized career guidance to help you choose between Engineering, Medical, Commerce, Management, and other fields."
  },
  {
    question: "Do I need to take entrance exams for all colleges?",
    answer: "While top colleges require exams like JEE, NEET, or CUET, many excellent institutions also offer direct admissions based on your 12th-grade marks. We help you explore all options."
  },
  {
    question: "What are the scholarships available for Indian students?",
    answer: "There are numerous Central, State, and Private scholarships available. Yastudy helps you identify and apply for scholarships that can cover a significant portion of your tuition fees."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-deepblue mb-10 text-left">
          Frequently{" "}
          <span className="relative inline-block">
            Asked
            <span className="absolute bottom-1 left-0 w-full h-1 bg-naranga rounded-full"></span>
          </span>{" "}
          Questions
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left Side: Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm">
              <Image 
                src="/assets/images/faq1.webp" 
                alt="Yastudy Seminar" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm">
              <Image 
                src="/assets/images/faq2.webp" 
                alt="Yastudy Event" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800" 
                alt="Indian College Students" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm">
              <Image 
                src="/assets/images/faq4.webp" 
                alt="Yastudy Students" 
                fill 
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Side: Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div 
                  key={idx} 
                  className={`border border-slate-200 rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'shadow-md border-orange-200 ring-1 ring-orange-100' : 'hover:border-slate-300'}`}
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full flex items-center justify-between p-4 md:p-5 text-left bg-white focus:outline-none"
                  >
                    <span className={`font-semibold text-sm md:text-base ${isOpen ? 'text-naranga' : 'text-slate-800'}`}>
                      {faq.question}
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 text-slate-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-naranga' : ''}`} 
                    />
                  </button>
                  
                  <div 
                    className={`transition-all duration-300 ease-in-out bg-orange-50/30 ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <div className="p-4 md:p-5 pt-0 text-sm md:text-base text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
