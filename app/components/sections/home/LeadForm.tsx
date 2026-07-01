"use client";
import React, { useState } from "react";
import { GraduationCap, BookOpen, Wallet, MapPin, Compass, TrendingDown, Home, Target } from "lucide-react";
import CustomSelect from "../../ui/CustomSelect";

export default function LeadForm() {
  const [formData, setFormData] = useState({
    emotion: "",
    applyFor: "",
    stream: "",
    budget: "",
    location: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.emotion || !formData.applyFor || !formData.stream || !formData.budget || !formData.location) {
      alert("Please fill all the options to proceed.");
      return;
    }
    console.log("Form Submitted:", formData);
    alert("Thanks for submitting! We will contact you shortly.");
    setFormData({ emotion: "", applyFor: "", stream: "", budget: "", location: "" });
  };

  const levelOptions = [
    { label: "UG", value: "UG" },
    { label: "PG", value: "PG" },
    { label: "Diploma", value: "Diploma" },
    { label: "MBA / PGDM", value: "MBA" }
  ];

  const streamOptions = [
    { label: "Engineering", value: "Engineering" },
    { label: "Medical", value: "Medical" },
    { label: "Commerce", value: "Commerce" },
    { label: "Law", value: "Law" },
    { label: "Arts", value: "Arts" },
    { label: "Science", value: "Science" },
    { label: "Management", value: "Management" },
    { label: "Design", value: "Design" }
  ];

  const budgetOptions = [
    { label: "Under 1 Lakh/Year", value: "Under 1L" },
    { label: "1 - 3 Lakhs/Year", value: "1-3L" },
    { label: "3 - 5 Lakhs/Year", value: "3-5L" },
    { label: "Above 5 Lakhs/Year", value: "Above 5L" }
  ];

  const locationOptions = [
    { label: "Delhi NCR", value: "Delhi NCR" },
    { label: "Maharashtra", value: "Maharashtra" },
    { label: "Karnataka", value: "Karnataka" },
    { label: "Tamil Nadu", value: "Tamil Nadu" },
    { label: "Uttar Pradesh", value: "Uttar Pradesh" },
    { label: "Any India", value: "Any India" }
  ];

  return (
    <div className="w-full">
      <div className="mb-3 text-center">
        <h3 className="text-xl font-bold text-slate-800 mb-1">Find your right college</h3>
        <p className="text-xs text-slate-500">
          Tell us what you're looking for to get started.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Emotion Selector */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            I am looking as a...
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { id: "exploring", title: "Still Exploring", desc: "Not sure yet", icon: Compass, color: "text-orange-500", bg: "bg-orange-50" },
              { id: "constrained", title: "Score Constrained", desc: "Rank didn't go as planned", icon: TrendingDown, color: "text-indigo-500", bg: "bg-indigo-50" },
              { id: "family", title: "Family Aspirations", desc: "Fulfil a bigger dream", icon: Home, color: "text-pink-500", bg: "bg-pink-50" },
              { id: "passion", title: "Passion Driven", desc: "Know what I want", icon: Target, color: "text-emerald-500", bg: "bg-emerald-50" }
            ].map((em) => {
              const Icon = em.icon;
              const isSelected = formData.emotion === em.id;
              return (
                <button
                  type="button"
                  key={em.id}
                  onClick={() => setFormData({ ...formData, emotion: em.id })}
                  className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? "border-naranga bg-orange-50/30 shadow-sm ring-1 ring-orange-100"
                      : "border-slate-100 hover:border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className={`w-8 h-8 shrink-0 flex items-center justify-center rounded-[10px] ${em.bg} ${em.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-700 leading-tight mb-0.5">
                      {em.title}
                    </div>
                    <div className="text-[10px] text-slate-400 leading-tight">
                      {em.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {/* Field 1 */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Course Level
            </label>
            <CustomSelect
              placeholder="Select Level"
              options={levelOptions}
              value={formData.applyFor}
              onChange={(val) => setFormData((prev) => ({ ...prev, applyFor: val }))}
              icon={<GraduationCap className="text-naranga w-3.5 h-3.5" />}
            />
          </div>

          {/* Field 2 */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Stream
            </label>
            <CustomSelect
              placeholder="Select Stream"
              options={streamOptions}
              value={formData.stream}
              onChange={(val) => setFormData((prev) => ({ ...prev, stream: val }))}
              icon={<BookOpen className="text-naranga w-3.5 h-3.5" />}
            />
          </div>

          {/* Field 3 */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Budget
            </label>
            <CustomSelect
              placeholder="Select Budget"
              options={budgetOptions}
              value={formData.budget}
              onChange={(val) => setFormData((prev) => ({ ...prev, budget: val }))}
              icon={<Wallet className="text-naranga w-3.5 h-3.5" />}
            />
          </div>

          {/* Field 4 */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Location
            </label>
            <CustomSelect
              placeholder="Select Location"
              options={locationOptions}
              value={formData.location}
              onChange={(val) => setFormData((prev) => ({ ...prev, location: val }))}
              icon={<MapPin className="text-naranga w-3.5 h-3.5" />}
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full bg-naranga text-white font-medium text-sm py-2.5 rounded-md hover:bg-orange-600 transition-colors"
          >
            Get Expert Guidance
          </button>
        </div>
      </form>
    </div>
  );
}
