"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('');

  const countries = [
    { value: 'russia', label: 'Russia', code: 'RU' },
    { value: 'georgia', label: 'Georgia', code: 'GE' },
    { value: 'uzbekistan', label: 'Uzbekistan', code: 'UZ' },
    { value: 'kazakhstan', label: 'Kazakhstan', code: 'KZ' },
    { value: 'kyrgyzstan', label: 'Kyrgyzstan', code: 'KG' }
  ];

  return (
    <section className="relative w-full bg-gradient-to-br from-[#fffcf5] via-white to-blue-50 flex items-center pt-20 pb-10 lg:pt-24 lg:pb-12 overflow-hidden">
      {/* Subtle decorative elements for a premium feel */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] rounded-full bg-orange-100/50 blur-[80px]"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] rounded-full bg-blue-100/50 blur-[80px]"></div>

      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 space-y-8">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold text-deepblue leading-snug tracking-normal mb-4"
            >
              Discover Top Universities to <span className="text-naranga">Study MBBS Abroad</span> for a Successful Medical Career
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-lg font-light text-gray-600 max-w-2xl leading-relaxed"
            >
              Pursue your dream of becoming a doctor with globally recognized medical programs. Gain international exposure, world-class education, and excellent clinical practice at top medical universities.
            </motion.p>

            <motion.ul 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4"
            >
              {[
                "Direct MBBS Admission After 12th",
                "NMC & WHO Recognized Universities",
                "Affordable & Low-Cost Education",
                "Global Career Opportunities for Doctors"
              ].map((item, index) => (
                <li key={index} className="flex items-center space-x-3 text-gray-700 font-medium text-sm md:text-base">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-naranga" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <button className="bg-naranga hover:bg-orange-600 text-white text-sm md:text-base font-medium py-3 px-8 rounded-full shadow-lg shadow-orange-200 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center space-x-2">
                <span>Explore Now</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
            </motion.div>
          </div>

          {/* Right Form Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full lg:w-[45%]"
          >
            <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 relative">
               {/* Decorative tag */}
              <div className="absolute -top-4 -right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg transform rotate-12">
                Apply Now!
              </div>

              <div className="text-center mb-6">
                <h3 className="text-2xl md:text-[1.75rem] font-medium text-deepblue mb-1">Get Free Counselling</h3>
                <p className="text-sm text-gray-500 font-light">Fill in your details below to get started.</p>
              </div>
              
              <form className="space-y-4 relative">
                {/* Name Input */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5 ml-1">Full Name</label>
                  <div className="relative flex items-center border border-gray-200 rounded-xl px-3 py-2.5 hover:border-orange-300 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-colors bg-white">
                    <svg className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                    <input type="text" placeholder="Enter your full name" className="w-full bg-transparent outline-none text-sm font-light text-gray-700 placeholder-gray-400" required />
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5 ml-1">Email Address</label>
                  <div className="relative flex items-center border border-gray-200 rounded-xl px-3 py-2.5 hover:border-orange-300 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-colors bg-white">
                    <svg className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                    <input type="email" placeholder="Enter your email" className="w-full bg-transparent outline-none text-sm font-light text-gray-700 placeholder-gray-400" required />
                  </div>
                </div>

                {/* Mobile Input */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5 ml-1">Mobile Number</label>
                  <div className="relative flex items-center border border-gray-200 rounded-xl px-3 py-2.5 hover:border-orange-300 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-colors bg-white">
                    <svg className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                    <input type="tel" placeholder="Enter your mobile number" className="w-full bg-transparent outline-none text-sm font-light text-gray-700 placeholder-gray-400" required />
                  </div>
                </div>

                {/* Custom Country Select */}
                <div className="relative">
                  <label className="block text-xs font-medium text-gray-500 mb-1.5 ml-1">Select Country</label>
                  <div 
                    className={`relative flex items-center border rounded-xl px-3 py-2.5 transition-colors bg-white cursor-pointer ${isCountryOpen ? 'border-orange-400 ring-2 ring-orange-100' : 'border-gray-200 hover:border-orange-300'}`}
                    onClick={() => setIsCountryOpen(!isCountryOpen)}
                  >
                    <svg className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <div className={`flex-1 flex items-center text-sm font-light ${selectedCountry ? 'text-gray-700' : 'text-gray-400'}`}>
                      {selectedCountry ? (
                        <>
                          <img src={`https://flagsapi.com/${countries.find(c => c.value === selectedCountry)?.code}/flat/64.png`} alt="flag" className="w-5 h-5 mr-2 object-contain" />
                          {countries.find(c => c.value === selectedCountry)?.label}
                        </>
                      ) : 'Select preferred country'}
                    </div>
                    <svg className={`w-4 h-4 text-gray-400 transition-transform ${isCountryOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                  
                  {/* Dropdown Options */}
                  {isCountryOpen && (
                    <div className="absolute z-50 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden py-1">
                      {countries.map((country) => (
                        <div 
                          key={country.value}
                          className="px-4 py-3 text-sm font-light text-gray-600 hover:bg-orange-50 hover:text-orange-600 cursor-pointer transition-colors flex items-center"
                          onClick={() => {
                            setSelectedCountry(country.value);
                            setIsCountryOpen(false);
                          }}
                        >
                          <img src={`https://flagsapi.com/${country.code}/flat/64.png`} alt={country.label} className="w-5 h-5 mr-2 object-contain" />
                          {country.label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <button type="submit" className="w-full bg-[#f97316] hover:bg-orange-600 text-white text-base font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-orange-200 hover:shadow-xl hover:-translate-y-0.5 transition-all mt-6">
                  Book Free Counselling
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
