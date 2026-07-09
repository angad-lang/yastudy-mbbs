'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreatePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    parentPath: '',
    pageType: 'LandingPage',
    seoTitle: '',
    seoDescription: '',
    isPublished: true,
  });

  const [blocks, setBlocks] = useState<any[]>([]);

  const fullPath = `${formData.parentPath}/${formData.slug}`.replace(/\/+/g, '/').replace(/\/$/, '') || '/';

  const addBlock = (type: string) => {
    let newBlock: any = { type };
    if (type === 'HeroBanner') newBlock = { type, title: '', image: '' };
    if (type === 'RichText') newBlock = { type, content: '' };
    if (type === 'DataTable') newBlock = { type, title: '', headers: ['Column 1', 'Column 2'], rows: [['', '']] };
    if (type === 'AuthorInfo') newBlock = { type, name: '', date: '', avatar: '' };
    setBlocks([...blocks, newBlock]);
  };

  const removeBlock = (index: number) => {
    setBlocks(blocks.filter((_, i) => i !== index));
  };

  const updateBlock = (index: number, key: string, value: any) => {
    const newBlocks = [...blocks];
    newBlocks[index][key] = value;
    setBlocks(newBlocks);
  };

  const updateTableData = (blockIndex: number, isHeader: boolean, rowIndex: number, colIndex: number, value: string) => {
    const newBlocks = [...blocks];
    if (isHeader) {
      newBlocks[blockIndex].headers[colIndex] = value;
    } else {
      newBlocks[blockIndex].rows[rowIndex][colIndex] = value;
    }
    setBlocks(newBlocks);
  };

  const addTableRow = (blockIndex: number) => {
    const newBlocks = [...blocks];
    const colCount = newBlocks[blockIndex].headers.length;
    newBlocks[blockIndex].rows.push(Array(colCount).fill(''));
    setBlocks(newBlocks);
  };

  const addTableColumn = (blockIndex: number) => {
    const newBlocks = [...blocks];
    newBlocks[blockIndex].headers.push(`Column ${newBlocks[blockIndex].headers.length + 1}`);
    newBlocks[blockIndex].rows = newBlocks[blockIndex].rows.map((row: string[]) => [...row, '']);
    setBlocks(newBlocks);
  };

  const removeTableRow = (blockIndex: number, rowIndex: number) => {
    const newBlocks = [...blocks];
    newBlocks[blockIndex].rows = newBlocks[blockIndex].rows.filter((_: any, i: number) => i !== rowIndex);
    setBlocks(newBlocks);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = { ...formData, fullPath, contentBlocks: blocks };

      const res = await fetch('/api/admin/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to create page');
      }

      router.push('/admin/pages');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/pages" className="text-slate-500 hover:text-slate-900 transition-colors">
          &larr; Back
        </Link>
        <h1 className="text-3xl font-bold text-slate-900">Create New Page</h1>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Page Title</label>
            <input
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-naranga outline-none"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Page Type</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-naranga outline-none"
              value={formData.pageType}
              onChange={(e) => setFormData({ ...formData, pageType: e.target.value })}
            >
              <option value="LandingPage">Landing Page</option>
              <option value="StatePage">State Page</option>
              <option value="CollegePage">Main College Page</option>
              <option value="CollegeSubPage">College Sub-Page (Fees/Cut-off)</option>
              <option value="BlogPage">Blog / News</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Parent Path</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 font-mono text-sm focus:ring-2 focus:ring-naranga outline-none"
              value={formData.parentPath}
              onChange={(e) => setFormData({ ...formData, parentPath: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">URL Slug</label>
            <input
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 font-mono text-sm focus:ring-2 focus:ring-naranga outline-none"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            />
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-center">
          <div>
            <p className="text-sm font-semibold text-slate-700">Generated Full Path</p>
            <p className="text-sm text-slate-500 font-mono mt-1">{fullPath}</p>
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm font-semibold text-slate-700">Published</label>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, isPublished: !formData.isPublished })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${formData.isPublished ? 'bg-green-500' : 'bg-gray-300'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.isPublished ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className="space-y-6 pt-6 border-t border-gray-100">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900">Visual Block Builder</h3>
            <div className="flex gap-2">
              <button type="button" onClick={() => addBlock('HeroBanner')} className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded border border-blue-200 text-sm font-medium hover:bg-blue-100">+ Hero</button>
              <button type="button" onClick={() => addBlock('RichText')} className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded border border-blue-200 text-sm font-medium hover:bg-blue-100">+ Rich Text</button>
              <button type="button" onClick={() => addBlock('DataTable')} className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded border border-blue-200 text-sm font-medium hover:bg-blue-100">+ Table</button>
              <button type="button" onClick={() => addBlock('AuthorInfo')} className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded border border-blue-200 text-sm font-medium hover:bg-blue-100">+ Author</button>
            </div>
          </div>

          <div className="space-y-6">
            {blocks.map((block, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-slate-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
                  <span className="font-semibold text-slate-700">{block.type}</span>
                  <button type="button" onClick={() => removeBlock(index)} className="text-red-500 hover:text-red-700 text-sm font-medium">Remove</button>
                </div>
                <div className="p-4 bg-white space-y-4">
                  {block.type === 'HeroBanner' && (
                    <>
                      <input type="text" placeholder="Banner Title" className="w-full border rounded p-2 text-sm" value={block.title} onChange={(e) => updateBlock(index, 'title', e.target.value)} />
                      <input type="text" placeholder="Image URL" className="w-full border rounded p-2 text-sm" value={block.image} onChange={(e) => updateBlock(index, 'image', e.target.value)} />
                    </>
                  )}
                  {block.type === 'RichText' && (
                    <textarea rows={4} placeholder="HTML or Markdown content..." className="w-full border rounded p-2 text-sm resize-y" value={block.content} onChange={(e) => updateBlock(index, 'content', e.target.value)} />
                  )}
                  {block.type === 'AuthorInfo' && (
                    <div className="grid grid-cols-3 gap-4">
                      <input type="text" placeholder="Name" className="w-full border rounded p-2 text-sm" value={block.name} onChange={(e) => updateBlock(index, 'name', e.target.value)} />
                      <input type="text" placeholder="Date (e.g. Jul 03, 2026)" className="w-full border rounded p-2 text-sm" value={block.date} onChange={(e) => updateBlock(index, 'date', e.target.value)} />
                      <input type="text" placeholder="Avatar URL" className="w-full border rounded p-2 text-sm" value={block.avatar} onChange={(e) => updateBlock(index, 'avatar', e.target.value)} />
                    </div>
                  )}
                  {block.type === 'DataTable' && (
                    <div className="space-y-4">
                      <input type="text" placeholder="Table Title" className="w-full border rounded p-2 text-sm" value={block.title} onChange={(e) => updateBlock(index, 'title', e.target.value)} />
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr>
                              {block.headers.map((h: string, cIdx: number) => (
                                <th key={cIdx} className="p-2 border">
                                  <input type="text" className="w-full outline-none text-sm font-semibold bg-transparent" value={h} onChange={(e) => updateTableData(index, true, 0, cIdx, e.target.value)} />
                                </th>
                              ))}
                              <th className="p-2 border w-10"></th>
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row: string[], rIdx: number) => (
                              <tr key={rIdx}>
                                {row.map((cell: string, cIdx: number) => (
                                  <td key={cIdx} className="p-2 border">
                                    <input type="text" className="w-full outline-none text-sm bg-transparent" value={cell} onChange={(e) => updateTableData(index, false, rIdx, cIdx, e.target.value)} />
                                  </td>
                                ))}
                                <td className="p-2 border text-center">
                                  <button type="button" onClick={() => removeTableRow(index, rIdx)} className="text-red-500 hover:text-red-700 text-xl leading-none">&times;</button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="flex gap-4">
                        <button type="button" onClick={() => addTableRow(index)} className="text-blue-600 text-sm font-medium hover:underline">+ Add Row</button>
                        <button type="button" onClick={() => addTableColumn(index)} className="text-blue-600 text-sm font-medium hover:underline">+ Add Column</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {blocks.length === 0 && (
              <div className="text-center py-12 bg-slate-50 rounded-lg border-2 border-dashed border-gray-200">
                <p className="text-slate-500 font-medium">No blocks added yet.</p>
                <p className="text-sm text-slate-400 mt-1">Use the buttons above to build your page visually.</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end pt-6 border-t border-gray-100">
          <button type="submit" disabled={loading} className="bg-naranga hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-bold transition-all">
            {loading ? 'Creating...' : 'Save Page'}
          </button>
        </div>
      </form>
    </div>
  );
}
