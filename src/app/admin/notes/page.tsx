'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import Link from 'next/link';
import { Note, Topic } from '@/types';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/markdown-utils';

export default function AdminNotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const [notesRes, topicsRes] = await Promise.all([
        fetch(`/api/notes?status=all&topic=${selectedTopic}&search=${encodeURIComponent(search)}`),
        fetch('/api/topics')
      ]);
      const notesData = await notesRes.json();
      const topicsData = await topicsRes.json();
      setNotes(Array.isArray(notesData) ? notesData : []);
      setTopics(Array.isArray(topicsData) ? topicsData : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [selectedTopic, search]);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete note "${title}"?`)) return;
    try {
      const res = await fetch(`/api/notes/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setNotes(notes.filter(n => n.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const toggleStatus = async (note: Note) => {
    const newStatus = note.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetch(`/api/notes/${note.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setNotes(notes.map(n => n.id === note.id ? { ...n, status: newStatus } : n));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-gray-100 transition-colors duration-200">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader title="Manage Technical Notes" />

        <main className="p-6 space-y-6 overflow-y-auto">
          
          {/* Controls Header */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-[#111827] p-4 rounded-xl border border-slate-200 dark:border-gray-800 shadow-sm">
            
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400 dark:text-gray-500" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search notes..."
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none"
                />
              </div>

              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg py-2 px-3 text-xs text-slate-700 dark:text-gray-300 font-mono focus:outline-none"
              >
                <option value="all">All Topics</option>
                {topics.map(t => (
                  <option key={t.id} value={t.slug}>{t.name}</option>
                ))}
              </select>
            </div>

            <Link
              href="/admin/notes/create"
              className="w-full md:w-auto px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
            >
              <Plus className="h-4 w-4" /> Create New Note
            </Link>
          </div>

          {/* Notes Data Table */}
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] overflow-hidden shadow-sm">
            {loading ? (
              <div className="p-12 text-center text-xs text-slate-500 dark:text-gray-400 animate-pulse">
                Loading notes library...
              </div>
            ) : notes.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700 dark:text-gray-300">
                  <thead className="bg-slate-100 dark:bg-gray-900/80 text-slate-500 dark:text-gray-400 uppercase font-mono border-b border-slate-200 dark:border-gray-800">
                    <tr>
                      <th className="py-3.5 px-4">Title</th>
                      <th className="py-3.5 px-4">Topic</th>
                      <th className="py-3.5 px-4">Read Time</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Updated At</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-gray-800/80">
                    {notes.map((n) => (
                      <tr key={n.id} className="hover:bg-slate-50 dark:hover:bg-gray-900/40 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white max-w-sm">
                          <div className="line-clamp-1">{n.title}</div>
                          <div className="text-[10px] text-slate-500 dark:text-gray-500 line-clamp-1">{n.excerpt}</div>
                        </td>
                        <td className="py-3.5 px-4 font-mono">
                          <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 uppercase font-bold text-[10px]">
                            {n.topicSlug}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-500 dark:text-gray-400">
                          {n.readTimeMinutes} min
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => toggleStatus(n)}
                            className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border cursor-pointer transition-colors ${
                              n.status === 'published'
                                ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60 hover:bg-emerald-100 dark:hover:bg-emerald-900'
                                : 'bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-900'
                            }`}
                            title="Click to toggle publish status"
                          >
                            {n.status}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-500 dark:text-gray-400">
                          {formatDate(n.updatedAt)}
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-1.5">
                          <Link
                            href={`/notes/${n.topicSlug}/${n.slug}`}
                            target="_blank"
                            className="inline-flex p-1.5 rounded bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white"
                            title="View Public Note"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </Link>
                          <Link
                            href={`/admin/notes/edit/${n.id}`}
                            className="inline-flex p-1.5 rounded bg-blue-50 dark:bg-blue-900/40 hover:bg-blue-100 dark:hover:bg-blue-800 text-blue-600 dark:text-blue-300"
                            title="Edit Note"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDelete(n.id, n.title)}
                            className="inline-flex p-1.5 rounded bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400"
                            title="Delete Note"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center text-xs text-slate-500 dark:text-gray-500">
                No notes found matching your filters.
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  );
}
