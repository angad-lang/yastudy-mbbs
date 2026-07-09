import React from 'react';

type RichTextBlockProps = {
  content: string;
};

export default function RichTextBlock({ content }: RichTextBlockProps) {
  return (
    <div 
      className="prose prose-slate max-w-none mb-8 text-sm md:text-base leading-relaxed text-gray-800"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
