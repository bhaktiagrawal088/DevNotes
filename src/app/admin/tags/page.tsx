'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import { Tag as TagIcon } from 'lucide-react';
import { Note, InterviewQuestion } from '@/types';

export default function AdminTagsPage() {
  const [tagMap, setTagMap] = useState<Record<string, number>>({});

  useEffect(() => {
    async function loadTags() {
      try {
        const [notesRes, questionsRes] = await Promise.all([
          fetch('/api/notes?status=all'),
          fetch('/api/questions?status=all')
        ]);
        const notes: Note[] = await notesRes.json();
        const questions: InterviewQuestion[] = await questionsRes.json();

        const counts: Record<string, number> = {};

        if (Array.isArray(notes)) {
          notes.forEach(n => {
            (n.tags || []).forEach(t => {
              const lower = t.toLowerCase();
              counts[lower] = (counts[lower] || 0) + 1;
            });
          });
        }

        if (Array.isArray(questions)) {
          questions.forEach(q => {
            (q.tags || []).forEach(t => {
              const lower = t.toLowerCase();
              counts[lower] = (counts[lower] || 0) + 1;
            });
          });
        }

        setTagMap(counts);
      } catch (e) {
        console.error(e);
      }
    }

    loadTags();
  }, []);

  const tagsList = Object.entries(tagMap).sort((a, b) => b[1] - a[1]);

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-gray-100 transition-colors duration-200">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader title="Content Tags Manager" />

        <main className="p-6 space-y-6 overflow-y-auto">
          
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-3 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <TagIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" /> Active System Tags ({tagsList.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-gray-400">Tags used across developer notes and interview questions for indexing and quick search.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {tagsList.map(([tag, count]) => (
              <div key={tag} className="p-3 rounded-lg border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] flex items-center justify-between font-mono shadow-sm">
                <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold truncate">#{tag}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-400">{count}</span>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
