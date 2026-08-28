import { DevNotesDB } from '@/lib/db';
import NoteCard from '@/components/public/NoteCard';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';

export const revalidate = 60;

interface NotesPageProps {
  searchParams: { topic?: string; search?: string };
}

export default async function NotesPage({ searchParams }: NotesPageProps) {
  const selectedTopic = searchParams.topic || 'all';
  const searchQuery = searchParams.search || '';

  const [topics, notes] = await Promise.all([
    DevNotesDB.getTopics(),
    DevNotesDB.getNotes({
      topicSlug: selectedTopic !== 'all' ? selectedTopic : undefined,
      search: searchQuery || undefined,
      status: 'published',
    })
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      <Breadcrumbs items={[{ label: 'Technical Notes' }]} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            Developer Technical Notes
          </h1>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
            Curated engineering notes, visual diagrams, and code blueprints.
          </p>
        </div>

        {/* Topic Filter Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Link
            href="/notes"
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors shrink-0 ${
              selectedTopic === 'all'
                ? 'bg-blue-600 text-white font-bold shadow'
                : 'bg-slate-100 dark:bg-gray-900 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-gray-800'
            }`}
          >
            All ({notes.length})
          </Link>
          {topics.map(t => (
            <Link
              key={t.id}
              href={`/notes?topic=${t.slug}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors shrink-0 ${
                selectedTopic === t.slug
                  ? 'bg-blue-600 text-white font-bold shadow'
                  : 'bg-slate-100 dark:bg-gray-900 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-gray-800'
              }`}
            >
              {t.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Notes Grid */}
      {notes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map(note => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center rounded-2xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] space-y-3">
          <BookOpen className="h-10 w-10 text-slate-400 dark:text-gray-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No technical notes found</h3>
          <p className="text-sm text-slate-500 dark:text-gray-400">Try adjusting your topic filter or search criteria.</p>
          <Link
            href="/notes"
            className="inline-block mt-2 px-4 py-2 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 rounded-lg border border-blue-200 dark:border-blue-500/20"
          >
            Clear Filters
          </Link>
        </div>
      )}

    </div>
  );
}
