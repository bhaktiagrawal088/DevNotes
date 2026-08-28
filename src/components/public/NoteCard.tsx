import Link from 'next/link';
import { Clock, ArrowUpRight } from 'lucide-react';
import { Note } from '@/types';
import { formatDate } from '@/lib/markdown-utils';

interface NoteCardProps {
  note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
  return (
    <article className="group relative flex flex-col justify-between rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-200">
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-500/10 px-2.5 py-0.5 text-xs font-semibold font-mono text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 uppercase tracking-wide">
            {note.topicSlug}
          </span>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-gray-400 font-mono">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {note.readTimeMinutes} min read
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 mb-2 leading-snug">
          <Link href={`/notes/${note.topicSlug}/${note.slug}`} className="focus:outline-none">
            <span className="absolute inset-0" />
            {note.title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-slate-600 dark:text-gray-400 line-clamp-2 leading-relaxed mb-4">
          {note.excerpt}
        </p>
      </div>

      {/* Footer Details */}
      <div className="pt-4 border-t border-slate-200 dark:border-gray-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-gray-400">
        <div className="flex items-center gap-2">
          {/* Author avatar */}
          <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white text-[10px] font-bold">
            {note.author?.name ? note.author.name.charAt(0) : 'D'}
          </div>
          <span>{formatDate(note.createdAt)}</span>
        </div>

        {/* View Details Icon */}
        <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium group-hover:translate-x-0.5 transition-transform">
          Read Note
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </article>
  );
}
