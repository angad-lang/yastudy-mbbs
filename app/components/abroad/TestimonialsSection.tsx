"use client";
import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: "Bhoomi",
    location: "Rohtak, Haryana",
    university: "Siberian State Medical University\nTomsk, Russia",
    text: "I had a great experience with YaStudy MBBS. Their counselling for MBBS abroad was very helpful and supportive. With their guidance, I got the opportunity to study at Siberian State Medical University.",
    intake: "2025",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 2,
    name: "Prasanna Maithili",
    location: "Puttur, Karnataka",
    university: "North-Western State Medical University\nSaint Petersburg, Russia",
    text: "My experience with YaStudy MBBS has been excellent. They provided great support for MBBS abroad, and through them, I got admission to North-Western State Medical University where I am enjoying my studies.",
    intake: "2025",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 3,
    name: "Krish Gupta",
    location: "Gautam Budh Nagar, UP",
    university: "Northern State Medical University\nArkhangelsk, Russia",
    text: "I had a wonderful experience with YaStudy MBBS. Their team guided me properly, and I am thankful to be studying at Northern State Medical University.",
    intake: "2025",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 4,
    name: "Samarjeet Singh",
    location: "Sonbhadra, Uttar Pradesh",
    university: "Altai State Medical University\nBarnaul, Altai Krai, Russia",
    text: "My journey with YaStudy MBBS has been very smooth and helpful. They guided me well for MBBS abroad, and now I am studying at Altai State Medical University with a great experience.",
    intake: "2025",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-left max-w-3xl mb-12">
          <h2 className="text-2xl md:text-3xl font-medium text-deepblue mb-4">What Our Students Say</h2>
          <p className="text-gray-500 font-light text-base md:text-lg leading-relaxed">
            Our students' success stories reflect the trust and excellence of YaStudy MBBS. With expert counselling, transparent guidance, and complete admission support, we help students achieve their dream of studying abroad and pursuing MBBS at top international universities across the globe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pt-4">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-b from-[#f2fafb] to-white rounded-3xl p-6 shadow-sm border border-teal-50/50 hover:shadow-lg hover:-translate-y-1 transition-all relative flex flex-col h-full"
            >
              {/* Center Top Intake Tag */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#ffb700] text-black text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm z-10 whitespace-nowrap">
                Intake- {testimonial.intake}
              </div>

              {/* Profile Image */}
              <div className="flex flex-col items-center mt-3 mb-4">
                <div className="w-20 h-20 rounded-full p-1 border-2 border-orange-500 overflow-hidden mb-3 shadow-md bg-white">
                  <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover rounded-full" />
                </div>
                <h3 className="font-bold text-base text-gray-900">{testimonial.name}</h3>
                <p className="text-[11px] text-gray-500 font-medium">{testimonial.location}</p>
              </div>

              {/* University Tag */}
              <div className="bg-[#eef4f9] rounded-xl p-2.5 text-center mb-5 mt-auto">
                <p className="text-[11px] font-semibold text-deepblue whitespace-pre-line leading-relaxed">{testimonial.university}</p>
              </div>

              {/* Review Text */}
              <div className="relative pb-2">
                <span className="absolute -top-3 -left-1 text-4xl text-teal-200 font-serif leading-none">"</span>
                <p className="text-[13px] text-gray-600 relative z-10 italic pl-3 leading-relaxed font-light">{testimonial.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
