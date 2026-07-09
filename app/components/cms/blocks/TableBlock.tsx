import React from 'react';

type TableBlockProps = {
  title: string;
  headers: string[];
  rows: string[][];
};

export default function TableBlock({ title, headers, rows }: TableBlockProps) {
  return (
    <div className="mb-10">
      {title && (
        <h2 className="text-2xl font-bold text-blue-700 mb-4">{title}</h2>
      )}
      <div className="overflow-x-auto rounded-lg shadow-sm border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#1a2b5c] text-white">
              {headers.map((header, index) => (
                <th key={index} className="p-4 text-sm font-semibold border-b border-r border-[#2a3c75] last:border-r-0">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-slate-50 transition-colors">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="p-4 text-sm text-slate-800 border-b border-r border-gray-200 last:border-r-0">
                    <span dangerouslySetInnerHTML={{ __html: cell }} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
