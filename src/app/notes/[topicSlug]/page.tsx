import { DevNotesDB } from '@/lib/db';
import NoteCard from '@/components/public/NoteCard';
import QuestionCard from '@/components/public/QuestionCard';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookOpen, HelpCircle, ArrowLeft } from 'lucide-react';

export const revalidate = 60;

interface TopicPageProps {
  params: { topicSlug: string };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const [topic, notes, questions] = await Promise.all([
    DevNotesDB.getTopicBySlug(params.topicSlug),
    DevNotesDB.getNotes({ topicSlug: params.topicSlug, status: 'published', sortOrder: 'asc' }),
    DevNotesDB.getQuestions({ topicSlug: params.topicSlug, status: 'published' })
  ]);

  if (!topic) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      <Breadcrumbs items={[
        { label: 'Topics', href: '/topics' },
        { label: topic.name }
      ]} />

      {/* Topic Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-gray-800 bg-gradient-to-r from-slate-100 via-white to-slate-50 dark:from-gray-900 dark:via-[#111827] dark:to-[#0f172a] p-8 sm:p-10 space-y-4 relative overflow-hidden shadow-sm">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 uppercase">
            {topic.category}
          </span>
          <span className="text-xs font-mono text-slate-500 dark:text-gray-400">
            {notes.length} Notes • {questions.length} Interview Qs
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {topic.name} Notes &amp; Interview Prep
        </h1>

        <p className="text-base text-slate-600 dark:text-gray-300 max-w-3xl leading-relaxed">
          {topic.description}
        </p>

        <div className="pt-2 flex items-center gap-3">
          <Link
            href="/topics"
            className="text-xs font-semibold text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 bg-slate-200 dark:bg-gray-800 px-3 py-1.5 rounded-lg"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Topics
          </Link>
        </div>
      </div>

      {/* Notes Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-gray-800 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            {topic.name} Notes ({notes.length})
          </h2>
        </div>

        {notes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        ) : (
          <div className="p-8 text-center rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] text-slate-500 dark:text-gray-400 text-sm">
            No published notes for {topic.name} yet. Check back soon or add one in Admin!
          </div>
        )}
      </section>

      {/* Related Interview Prep Questions */}
      {questions.length > 0 && (
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-gray-800 pb-3">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              {topic.name} Interview Questions ({questions.length})
            </h2>
            <Link
              href={`/interview-prep?topic=${topic.slug}`}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300"
            >
              View all in Interview Bank &rarr;
            </Link>
          </div>

          <div className="space-y-4">
            {questions.map(q => (
              <QuestionCard key={q.id} question={q} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
