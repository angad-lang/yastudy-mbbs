"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardEdit, FileSignature, MailOpen, SearchCheck, Mail, PlaneTakeoff, Stamp } from 'lucide-react';

const steps = [
  { id: '01', title: 'Registration', desc: 'Fill the form. Get matched to best universities. 1-on-1 expert session', icon: <ClipboardEdit className="w-8 h-8 text-orange-500" />, color: 'border-orange-500' },
  { id: '02', title: 'Admission Application', desc: 'Submit documents. YaStudy MBBS applies on your behalf. Application fee paid', icon: <FileSignature className="w-8 h-8 text-teal-500" />, color: 'border-teal-500' },
  { id: '03', title: 'Offer Letter', desc: 'University issues official offer. Seat booked. Pay registration fee', icon: <MailOpen className="w-8 h-8 text-yellow-500" />, color: 'border-yellow-500' },
  { id: '04', title: 'Document Verification', desc: 'Attestation. Apostille. Medical certificate. Police clearance (PCC)', icon: <SearchCheck className="w-8 h-8 text-green-500" />, color: 'border-green-500' },
  { id: '05', title: 'Letter of Invitation', desc: 'University sends official LOI. Required for visa application at embassy', icon: <Mail className="w-8 h-8 text-emerald-500" />, color: 'border-emerald-500' },
  { id: '06', title: 'Ticketing & Travel Prep', desc: 'Book flights. Confirm hostel. Pre-departure briefing. Forex guidance', icon: <PlaneTakeoff className="w-8 h-8 text-blue-500" />, color: 'border-blue-500' },
  { id: '07', title: 'Visa Stamped & Departure', desc: 'Embassy visa stamping. Fly to your university. Your MBBS journey begins!', icon: <Stamp className="w-8 h-8 text-purple-500" />, color: 'border-purple-500' },
];

const AdmissionProcess = () => {
  return (
    <section className="py-20 bg-gray-50/50">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="mb-10 text-left">
          <h2 className="text-2xl md:text-3xl font-medium text-deepblue mb-3">Study MBBS Abroad Admission Process</h2>
          <p className="text-gray-500 font-light text-base">The admission process for studying MBBS abroad includes the following steps.</p>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <div className="flex flex-col md:flex-row flex-wrap justify-between items-start gap-y-12 relative">
            
            {/* Desktop connecting lines */}
            <div className="hidden md:block absolute top-[40%] left-[5%] right-[5%] h-[1px] bg-gray-200 -z-10"></div>

            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col items-center w-full md:w-[13%] relative z-10 ${index % 2 === 0 ? 'md:-mt-4' : 'md:mt-16'}`}
              >
                <div className="relative">
                  {/* Step Number outside circle (top left) */}
                  <div className="absolute -left-2 -top-2 bg-white text-[11px] font-bold text-gray-900 z-20 px-1">
                    {step.id}
                  </div>
                  
                  {/* Circle Icon */}
                  <div className={`w-20 h-20 bg-white rounded-full border-[3px] ${step.color} shadow-sm flex items-center justify-center relative`}>
                    {step.icon}
                  </div>
                </div>
                
                <div className="text-center mt-5">
                  <h4 className={`font-semibold text-[13px] mb-2 ${step.color.replace('border-', 'text-')}`}>{step.title}</h4>
                  <p className="text-[11px] font-light text-gray-500 leading-relaxed px-1">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionProcess;
