'use client';

import { useState, useEffect } from 'react';
import NoteCard from '@/components/public/NoteCard';
import QuestionCard from '@/components/public/QuestionCard';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { Note, InterviewQuestion } from '@/types';
import { Bookmark, BookOpen, HelpCircle } from 'lucide-react';

export default function BookmarksPage() {
  const [bookmarkedNotes, setBookmarkedNotes] = useState<Note[]>([]);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<InterviewQuestion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadBookmarks() {
      setLoading(true);
      try {
        const savedNoteIds: string[] = JSON.parse(localStorage.getItem('devnotes_bookmarks') || '[]');
        const savedQuestionIds: string[] = JSON.parse(localStorage.getItem('devnotes_question_bookmarks') || '[]');

        const [notesRes, questionsRes] = await Promise.all([
          fetch('/api/notes?status=all'),
          fetch('/api/questions?status=all')
        ]);
        const allNotes: Note[] = await notesRes.json();
        const allQuestions: InterviewQuestion[] = await questionsRes.json();

        if (Array.isArray(allNotes)) {
          setBookmarkedNotes(allNotes.filter(n => savedNoteIds.includes(n.id)));
        }
        if (Array.isArray(allQuestions)) {
          setBookmarkedQuestions(allQuestions.filter(q => savedQuestionIds.includes(q.id)));
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    loadBookmarks();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      <Breadcrumbs items={[{ label: 'Saved Bookmarks' }]} />

      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Bookmark className="h-8 w-8 text-amber-500 dark:text-amber-400 fill-amber-500 dark:fill-amber-400" />
          My Saved Bookmarks
        </h1>
        <p className="text-sm text-slate-500 dark:text-gray-400">
          Saved technical notes and interview questions for quick offline revision.
        </p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-slate-500 dark:text-gray-400 animate-pulse">
          Loading your saved bookmarks...
        </div>
      ) : (
        <div className="space-y-12">
          
          {/* Saved Notes */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-gray-800 pb-2">
              <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Bookmarked Technical Notes ({bookmarkedNotes.length})
            </h2>

            {bookmarkedNotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookmarkedNotes.map(n => (
                  <NoteCard key={n.id} note={n} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-gray-500 py-4 italic">No notes bookmarked yet. Click the &quot;Bookmark&quot; button while reading a note to save it here.</p>
            )}
          </section>

          {/* Saved Interview Questions */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-gray-800 pb-2">
              <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              Bookmarked Interview Questions ({bookmarkedQuestions.length})
            </h2>

            {bookmarkedQuestions.length > 0 ? (
              <div className="space-y-4">
                {bookmarkedQuestions.map(q => (
                  <QuestionCard key={q.id} question={q} isBookmarked={true} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-gray-500 py-4 italic">No interview questions bookmarked yet. Click the bookmark icon next to any interview question to save it here.</p>
            )}
          </section>

        </div>
      )}

    </div>
  );
}
