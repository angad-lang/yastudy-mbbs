import React from 'react';

type HeroBlockProps = {
  title: string;
  image: string;
};

export default function HeroBlock({ title, image }: HeroBlockProps) {
  return (
    <div className="w-full rounded-2xl overflow-hidden mb-8 border border-gray-100 shadow-sm">
      {image ? (
        <img 
          src={image} 
          alt={title || "Banner"} 
          className="w-full h-auto object-cover" 
        />
      ) : (
        <div className="w-full h-64 bg-slate-200 flex items-center justify-center">
          <span className="text-slate-500 font-medium">Hero Image Placeholder</span>
        </div>
      )}
    </div>
  );
}
