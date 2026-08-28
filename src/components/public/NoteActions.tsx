'use client';

import { useState, useEffect } from 'react';
import { Bookmark, Share2, Check } from 'lucide-react';

interface NoteActionsProps {
  noteId: string;
  title: string;
}

export default function NoteActions({ noteId, title }: NoteActionsProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('devnotes_bookmarks');
      if (saved) {
        const ids: string[] = JSON.parse(saved);
        setIsBookmarked(ids.includes(noteId));
      }
    } catch (e) {
      console.error(e);
    }
  }, [noteId]);

  const toggleBookmark = () => {
    try {
      const saved = localStorage.getItem('devnotes_bookmarks');
      let ids: string[] = saved ? JSON.parse(saved) : [];
      if (ids.includes(noteId)) {
        ids = ids.filter(id => id !== noteId);
        setIsBookmarked(false);
      } else {
        ids.push(noteId);
        setIsBookmarked(true);
      }
      localStorage.setItem('devnotes_bookmarks', JSON.stringify(ids));
    } catch (e) {
      console.error(e);
    }
  };

  const shareNote = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggleBookmark}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
          isBookmarked
            ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/30'
            : 'bg-slate-100 dark:bg-gray-900 text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white border-slate-200 dark:border-gray-800'
        }`}
      >
        <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-500 dark:fill-amber-400' : ''}`} />
        <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
      </button>

      <button
        onClick={shareNote}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-gray-800 bg-slate-100 dark:bg-gray-900 text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white text-xs font-semibold transition-colors"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">Link Copied!</span>
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5" />
            <span>Share</span>
          </>
        )}
      </button>
    </div>
  );
}
