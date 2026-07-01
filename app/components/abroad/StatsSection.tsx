"use client";
import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Plane, Award, History, Globe2, Users } from 'lucide-react';

const StatsSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { value: 650, suffix: '+', label: 'University Tie-ups', icon: <GraduationCap className="w-6 h-6 text-naranga mb-3 opacity-80" /> },
    { value: 4000, suffix: '+', label: 'Visas Stamped', icon: <Plane className="w-6 h-6 text-naranga mb-3 opacity-80" /> },
    { value: 99, suffix: '%', label: 'Success Rate', icon: <Award className="w-6 h-6 text-naranga mb-3 opacity-80" /> },
    { value: 12, suffix: '+', label: 'Years Experience', icon: <History className="w-6 h-6 text-naranga mb-3 opacity-80" /> },
    { value: 25, suffix: '+', label: 'Destinations', icon: <Globe2 className="w-6 h-6 text-naranga mb-3 opacity-80" /> },
    { value: 3000, suffix: '+', label: 'Happy Students', icon: <Users className="w-6 h-6 text-naranga mb-3 opacity-80" /> },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#fffcf5] to-white" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-stretch">
          
          {/* Left Text (Centered Vertically) */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-medium text-deepblue leading-tight mb-2">
              India's Most Trusted <span className="text-naranga">MBBS Abroad</span> Consultants
            </h2>
            <div className="w-20 h-1.5 bg-naranga rounded-full mb-6"></div>
            
            <div className="text-gray-600 font-light space-y-5 leading-relaxed text-lg">
              <p>
                <strong className="text-deepblue font-medium">YaStudy MBBS</strong> is a premier study abroad consultancy helping Indian students achieve their dream of becoming globally recognized doctors. With expert guidance and personalized counseling, we simplify the process of securing seats in top medical universities abroad.
              </p>
              <p>
                From university selection to visa assistance and travel arrangements, we ensure a smooth and transparent journey. Our strong global partnerships and student-first approach make <strong className="text-deepblue font-medium">YaStudy MBBS</strong> the most reliable choice for pursuing your MBBS abroad with complete peace of mind.
              </p>
            </div>
            
            <div className="pt-4">
              <button className="bg-naranga hover:bg-orange-600 text-white text-sm md:text-base font-medium py-3.5 px-8 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                Learn More About Us
              </button>
            </div>
          </div>

          {/* Right Stats Grid (Equal Height) */}
          <div className="w-full lg:w-1/2 flex">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5 w-full h-full">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 hover:border-orange-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 h-full"
                >
                  {stat.icon}
                  <div className="text-3xl lg:text-4xl font-bold text-deepblue mb-2 tracking-tight">
                    {inView ? (
                      <CountUp end={stat.value} duration={2.5} separator="," />
                    ) : (
                      "0"
                    )}
                    <span className="text-naranga">{stat.suffix}</span>
                  </div>
                  <div className="text-xs lg:text-sm font-medium text-gray-500 uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StatsSection;
