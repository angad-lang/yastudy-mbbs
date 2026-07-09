import React from 'react';
import HeroBlock from './blocks/HeroBlock';
import AuthorBlock from './blocks/AuthorBlock';
import RichTextBlock from './blocks/RichTextBlock';
import TableBlock from './blocks/TableBlock';

type DynamicPageBuilderProps = {
  blocks: any[];
};

export default function DynamicPageBuilder({ blocks }: DynamicPageBuilderProps) {
  if (!blocks || blocks.length === 0) {
    return null;
  }

  return (
    <div className="dynamic-page-content">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'HeroBanner':
            return <HeroBlock key={index} title={block.title} image={block.image} />;
          
          case 'AuthorInfo':
            return <AuthorBlock key={index} name={block.name} date={block.date} avatar={block.avatar} />;
          
          case 'RichText':
            return <RichTextBlock key={index} content={block.content} />;
          
          case 'DataTable':
            return <TableBlock key={index} title={block.title} headers={block.headers} rows={block.rows} />;
          
          default:
            return null;
        }
      })}
    </div>
  );
}
