"use client";
import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface Option {
  label: string;
  value: string;
}

interface CustomSelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  icon?: React.ReactNode;
}

export default function CustomSelect({ options, value, onChange, placeholder, icon }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        className={`w-full pl-9 pr-4 py-2 bg-white border ${
          isOpen ? "border-naranga ring-1 ring-naranga" : "border-slate-200"
        } rounded-md text-sm text-slate-700 cursor-pointer flex items-center justify-between transition-all`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* Left Icon Container */}
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {icon}
        </div>
        
        {/* Selected Value */}
        <span className={selectedOption ? "text-slate-800 font-medium" : "text-slate-500"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        {/* Right Caret */}
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-md shadow-xl max-h-60 overflow-y-auto custom-scrollbar">
          <div className="py-1">
            <div className="px-3 py-2 text-xs font-semibold text-slate-400 bg-slate-50 border-b border-slate-100">
              {placeholder}
            </div>
            {options.map((opt) => (
              <div
                key={opt.value}
                className={`px-3 py-2 text-sm cursor-pointer transition-colors ${
                  value === opt.value
                    ? "bg-[#1877f2] text-white" // Using a nice professional blue for selected
                    : "text-slate-700 hover:bg-slate-100"
                }`}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
              >
                {opt.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
