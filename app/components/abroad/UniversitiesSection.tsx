"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, CircleDollarSign, Building, Globe } from 'lucide-react';

const UniversitiesSection = () => {
  const [activeCountry, setActiveCountry] = useState('Russia');

  const countries = [
    { name: 'Russia', code: 'RU' },
    { name: 'Georgia', code: 'GE' },
    { name: 'Uzbekistan', code: 'UZ' },
    { name: 'Kazakhstan', code: 'KZ' },
    { name: 'Kyrgyzstan', code: 'KG' },
  ];

  const universities = [
    {
      id: 1,
      name: "Siberian State Medical University",
      location: "Tomsk, Russia",
      rank: 3,
      tuition: "4,10,000 RUB / yr",
      established: 1878,
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800",
      country: 'Russia'
    },
    {
      id: 2,
      name: "Voronezh State Medical University",
      location: "Voronezh, Russia",
      rank: 15,
      tuition: "4,65,000 RUB / yr",
      established: 1918,
      image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&q=80&w=800",
      country: 'Russia'
    },
    {
      id: 3,
      name: "Bashkir State Medical University",
      location: "Ufa, Russia",
      rank: 9,
      tuition: "4,05,000 RUB / yr",
      established: 1814,
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800",
      country: 'Russia'
    },
    {
      id: 4,
      name: "Kemerovo State Medical University",
      location: "Kemerovo, Russia",
      rank: 22,
      tuition: "3,35,000 RUB / yr",
      established: 1955,
      image: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&q=80&w=800",
      country: 'Russia'
    }
  ];

  const filteredUniversities = universities.filter(u => u.country === activeCountry);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <h2 className="text-2xl md:text-3xl font-medium text-deepblue mb-8">Our Exclusive Study MBBS Abroad Partners</h2>
        
        {/* Country Filter */}
        <div className="flex flex-wrap gap-4 mb-12">
          {countries.map((country) => (
            <button
              key={country.name}
              onClick={() => setActiveCountry(country.name)}
              className={`flex items-center space-x-2.5 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCountry === country.name 
                  ? 'bg-deepblue text-white shadow-md transform scale-[1.02]' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <img src={`https://flagsapi.com/${country.code}/flat/64.png`} alt={country.name} className="w-5 h-5 object-contain" />
              <span className="text-sm">{country.name}</span>
            </button>
          ))}
        </div>

        {/* University Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredUniversities.map((uni, index) => (
            <motion.div
              key={uni.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow border border-gray-100 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={uni.image} 
                  alt={uni.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold text-deepblue flex items-center space-x-1.5 shadow-sm">
                  <Globe className="w-3.5 h-3.5 text-blue-500" />
                  <span>Rank: {uni.rank}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-semibold text-lg text-deepblue mb-2 line-clamp-2 h-14">{uni.name}</h3>
                
                <div className="flex items-center text-sm font-light text-gray-500 mb-5">
                  <MapPin className="w-4 h-4 mr-1.5 text-gray-400" />
                  {uni.location}
                </div>
                
                <div className="space-y-2.5 mb-6 text-sm font-light">
                  <div className="flex items-center text-gray-600">
                    <CircleDollarSign className="w-4 h-4 mr-2.5 text-naranga" />
                    <span className="font-medium text-gray-700">Tuition:</span> <span className="ml-1">{uni.tuition}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Building className="w-4 h-4 mr-2.5 text-blue-400" />
                    <span className="font-medium text-gray-700">Established:</span> <span className="ml-1">{uni.established}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button className="flex-1 bg-naranga hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg shadow-md shadow-orange-500/20 transition-colors text-sm">
                    Apply Now
                  </button>
                  <button className="flex-1 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 font-medium py-2 px-4 rounded-lg transition-colors text-sm">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UniversitiesSection;
