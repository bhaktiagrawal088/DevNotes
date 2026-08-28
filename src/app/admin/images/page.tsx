'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import { ImageAsset } from '@/types';
import { Upload, Copy, Check, ExternalLink } from 'lucide-react';

export default function AdminImagesPage() {
  const [images, setImages] = useState<ImageAsset[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Architecture');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchImages = async () => {
    try {
      const res = await fetch('/api/upload');
      const data = await res.json();
      setImages(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      alert('Please select an image or diagram file to upload');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', title || file.name);
      formData.append('category', category);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        setTitle('');
        setFile(null);
        fetchImages();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setUploading(false);
    }
  };

  const copyMarkdown = (img: ImageAsset) => {
    const syntax = `![${img.title}](${img.url})`;
    navigator.clipboard.writeText(syntax);
    setCopiedId(img.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-gray-100 transition-colors duration-200">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader title="Images & Architecture Diagrams Manager" />

        <main className="p-6 space-y-8 overflow-y-auto">
          
          {/* Upload Box */}
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Upload className="h-4 w-4 text-amber-600 dark:text-amber-400" /> Upload Technical Diagram
            </h3>

            <form onSubmit={handleUpload} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Diagram Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Microservices Gateway Flow"
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none font-mono"
                  >
                    <option value="Docker">Docker</option>
                    <option value="Redis">Redis</option>
                    <option value="Next.js">Next.js</option>
                    <option value="System Design">System Design</option>
                    <option value="Architecture">Architecture</option>
                    <option value="Database">Database</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Select File (SVG, PNG, JPG)</label>
                  <input
                    type="file"
                    accept="image/*,.svg"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2 text-xs text-slate-600 dark:text-gray-400 file:bg-blue-600 file:text-white file:border-0 file:rounded file:px-2 file:py-1 file:text-xs file:font-bold"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={uploading || !file}
                className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white font-bold text-xs shadow-md"
              >
                {uploading ? 'Uploading Asset...' : 'Upload Image Asset'}
              </button>
            </form>
          </div>

          {/* Diagram Library Grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Asset Library ({images.length})</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map(img => (
                <div key={img.id} className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] overflow-hidden space-y-3 p-4 flex flex-col justify-between shadow-sm">
                  <div className="space-y-3">
                    <div className="h-40 bg-slate-100 dark:bg-[#0b0f19] rounded-lg p-2 border border-slate-200 dark:border-gray-800 flex items-center justify-center overflow-hidden">
                      <img src={img.url} alt={img.alt} className="max-h-full max-w-full object-contain" />
                    </div>

                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">{img.title}</div>
                      <div className="text-[10px] font-mono text-slate-500 dark:text-gray-400 flex items-center justify-between mt-1">
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-gray-800 text-amber-600 dark:text-amber-400 uppercase font-bold">{img.category}</span>
                        <span>{img.uploadedAt}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200 dark:border-gray-800 flex items-center justify-between gap-2">
                    <button
                      onClick={() => copyMarkdown(img)}
                      className="flex-1 py-1.5 px-3 rounded-lg bg-slate-100 dark:bg-gray-900 hover:bg-slate-200 dark:hover:bg-gray-800 border border-slate-200 dark:border-gray-800 text-xs font-semibold text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                    >
                      {copiedId === img.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">Copied Markdown</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                          <span>Copy Markdown</span>
                        </>
                      )}
                    </button>

                    <a
                      href={img.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-gray-900 hover:bg-slate-200 dark:hover:bg-gray-800 border border-slate-200 dark:border-gray-800 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
                      title="Open Image Link"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
