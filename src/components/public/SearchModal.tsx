'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, BookOpen, HelpCircle, ArrowRight } from 'lucide-react';
import { Note, InterviewQuestion } from '@/types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [loading, setLoading] = useState(false);

  // Keyboard hotkey listener (Cmd+K / Ctrl+K)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Live search fetch
  useEffect(() => {
    if (!query.trim()) {
      setNotes([]);
      setQuestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const [notesRes, questionsRes] = await Promise.all([
          fetch(`/api/notes?search=${encodeURIComponent(query)}`),
          fetch(`/api/questions?search=${encodeURIComponent(query)}`)
        ]);
        const notesData = await notesRes.json();
        const questionsData = await questionsRes.json();
        setNotes(Array.isArray(notesData) ? notesData : []);
        setQuestions(Array.isArray(questionsData) ? questionsData : []);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div 
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Field */}
        <div className="flex items-center border-b border-slate-200 dark:border-gray-800 px-4 py-3 bg-slate-50 dark:bg-[#0d131f]">
          <Search className="h-5 w-5 text-slate-400 dark:text-gray-400 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, topics, code, interview questions..."
            className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none text-base font-medium"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-slate-400 dark:text-gray-400 hover:text-slate-700 dark:hover:text-white mr-2">
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-1 text-xs text-slate-500 dark:text-gray-400 bg-slate-200 dark:bg-gray-800 hover:bg-slate-300 dark:hover:bg-gray-700 rounded border border-slate-300 dark:border-gray-700"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {loading && (
            <div className="py-8 text-center text-sm text-slate-500 dark:text-gray-400 animate-pulse">
              Searching technical knowledge base...
            </div>
          )}

          {!loading && !query && (
            <div className="py-8 text-center text-slate-500 dark:text-gray-500 text-sm">
              Type keywords like <span className="text-blue-600 dark:text-blue-400 font-mono">React</span>, <span className="text-blue-600 dark:text-blue-400 font-mono">Docker</span>, <span className="text-blue-600 dark:text-blue-400 font-mono">Redis</span>, or <span className="text-blue-600 dark:text-blue-400 font-mono">System Design</span> to search.
            </div>
          )}

          {!loading && query && notes.length === 0 && questions.length === 0 && (
            <div className="py-8 text-center text-slate-600 dark:text-gray-400 text-sm">
              No matching notes or interview questions found for &quot;<span className="text-slate-900 dark:text-white font-medium">{query}</span>&quot;.
            </div>
          )}

          {/* Notes Results */}
          {notes.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                Technical Notes ({notes.length})
              </h3>
              <div className="space-y-1.5">
                {notes.slice(0, 5).map((note) => (
                  <Link
                    key={note.id}
                    href={`/notes/${note.topicSlug}/${note.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-gray-900/60 hover:bg-blue-50 dark:hover:bg-blue-600/10 border border-slate-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-500/30 group transition-all"
                  >
                    <div>
                      <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center gap-2">
                        {note.title}
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-gray-800 text-slate-700 dark:text-gray-300 font-mono uppercase">
                          {note.topicSlug}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-gray-400 line-clamp-1 mt-0.5">{note.excerpt}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 dark:text-gray-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 shrink-0 ml-2" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Interview Questions Results */}
          {questions.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <HelpCircle className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Interview Questions ({questions.length})
              </h3>
              <div className="space-y-1.5">
                {questions.slice(0, 5).map((q) => (
                  <Link
                    key={q.id}
                    href={`/interview-prep?topic=${q.topicSlug}`}
                    onClick={onClose}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-gray-900/60 hover:bg-emerald-50 dark:hover:bg-emerald-600/10 border border-slate-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-500/30 group transition-all"
                  >
                    <div>
                      <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 flex items-center gap-2">
                        {q.question}
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono uppercase ${
                          q.difficulty === 'Easy' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400' :
                          q.difficulty === 'Medium' ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400' : 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400'
                        }`}>
                          {q.difficulty}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-gray-400 line-clamp-1 mt-0.5">{q.answer.replace(/[*#`]/g, '')}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 dark:text-gray-600 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 shrink-0 ml-2" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
