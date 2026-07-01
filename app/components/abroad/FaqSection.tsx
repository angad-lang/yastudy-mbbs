"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Is NEET required to study MBBS abroad?",
    answer: "Yes, clearing the NEET-UG exam is mandatory for Indian students who wish to study MBBS abroad and later practice in India. Your NEET scorecard is valid for 3 years for foreign medical admissions."
  },
  {
    question: "Are medical degrees from abroad valid in India?",
    answer: "Absolutely. Degrees from universities recognized by the NMC (National Medical Commission) and WHO are fully valid in India. Graduates simply need to pass the FMGE / NEXT exam to obtain their license to practice."
  },
  {
    question: "What is the total cost of studying MBBS abroad?",
    answer: "The total package varies depending on the country and university, but it generally ranges from ₹15 Lakhs to ₹40 Lakhs for the entire 6-year duration. This typically includes tuition fees and hostel accommodation."
  },
  {
    question: "What is the medium of instruction?",
    answer: "All our partner universities in top destinations like Russia, Georgia, and Kazakhstan offer the entire MBBS curriculum in 100% English medium specifically for international students."
  },
  {
    question: "Is it safe for Indian students, especially girls?",
    answer: "Yes, these destinations are globally recognized for being highly safe with very low crime rates. Universities provide secure, guarded campus hostels equipped with CCTV cameras and strict entry protocols."
  }
];

const images = [
  "/assets/images/MBBS.png",
  "/assets/images/uni.jpg",
  "/assets/images/Russia_destination.webp",
  "/assets/images/universitybg.png"
];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-medium text-deepblue">
            Frequently <span className="underline decoration-naranga decoration-4 underline-offset-4">Asked</span> Questions
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left Side: Images Grid */}
          <div className="w-full lg:w-5/12">
            <div className="grid grid-cols-2 gap-4">
              {images.map((img, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="rounded-2xl overflow-hidden h-40 md:h-56 shadow-sm hover:shadow-md transition-shadow"
                >
                  <img src={img} alt={`University life ${index + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Accordion */}
          <div className="w-full lg:w-7/12 space-y-4">
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;
              return (
                <div 
                  key={index} 
                  className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                    isActive 
                      ? 'border-naranga shadow-[0_4px_20px_rgb(249,115,22,0.1)] bg-[#fffbf7]' 
                      : 'border-gray-200 bg-white hover:border-orange-300'
                  }`}
                >
                  <button 
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex justify-between items-center text-left outline-none"
                  >
                    <span className={`font-medium pr-4 ${isActive ? 'text-naranga' : 'text-gray-700'}`}>
                      {faq.question}
                    </span>
                    {isActive ? (
                      <ChevronUp className="w-5 h-5 text-naranga flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-5 text-gray-600 font-light text-sm md:text-base leading-relaxed border-t border-orange-100/50 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FaqSection;
