import React from 'react';

type AuthorBlockProps = {
  name: string;
  date: string;
  avatar: string;
};

export default function AuthorBlock({ name, date, avatar }: AuthorBlockProps) {
  return (
    <div className="flex items-center gap-4 mb-8">
      {avatar ? (
        <img 
          src={avatar} 
          alt={name} 
          className="w-12 h-12 rounded-full object-cover border-2 border-gray-100 shadow-sm" 
        />
      ) : (
        <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-lg border-2 border-gray-100 shadow-sm">
          {name ? name.charAt(0).toUpperCase() : 'A'}
        </div>
      )}
      <div className="flex flex-col">
        <p className="text-sm text-slate-600">
          By <span className="font-bold text-blue-700">{name}</span>
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <span>Content Writer</span>
          <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
}
