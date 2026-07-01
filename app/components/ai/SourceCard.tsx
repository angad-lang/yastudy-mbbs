import React from 'react';
import { BookOpen } from 'lucide-react';

interface SourceCardProps {
  document: string;
  page: number;
}

export const SourceCard: React.FC<SourceCardProps> = ({ document, page }) => {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 mt-2 mr-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md text-xs text-gray-700 dark:text-gray-300">
      <BookOpen className="w-3.5 h-3.5 text-blue-500" />
      <span className="font-medium truncate max-w-[150px]" title={document}>
        {document}
      </span>
      {page > 0 && (
        <>
          <span className="text-gray-400">|</span>
          <span>p. {page}</span>
        </>
      )}
    </div>
  );
};
