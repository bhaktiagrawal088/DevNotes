import { DevNotesDB } from '@/lib/db';
import MarkdownRenderer from '@/components/markdown/MarkdownRenderer';
import ReadingProgressBar from '@/components/layout/ReadingProgressBar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import QuestionCard from '@/components/public/QuestionCard';
import NoteActions from '@/components/public/NoteActions';
import { extractTableOfContents, formatDate } from '@/lib/markdown-utils';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { 
  Clock, 
  Tag, 
  HelpCircle, 
  ArrowLeft, 
  ArrowRight,
  List,
  Layers
} from 'lucide-react';

export const revalidate = 60;

interface NoteDetailPageProps {
  params: { topicSlug: string; noteSlug: string };
}

export default async function NoteDetailPage({ params }: NoteDetailPageProps) {
  const { topicSlug, noteSlug } = params;

  const [note, topic, topicNotes, allTopics, questions] = await Promise.all([
    DevNotesDB.getNoteBySlug(topicSlug, noteSlug),
    DevNotesDB.getTopicBySlug(topicSlug),
    DevNotesDB.getNotes({ topicSlug, status: 'published', sortOrder: 'asc' }),
    DevNotesDB.getTopics(),
    DevNotesDB.getQuestions({ topicSlug, status: 'published' })
  ]);

  if (!note) {
    notFound();
  }

  const toc = extractTableOfContents(note.content);

  // Group notes by subcategory if applicable
  const subcategoryGroups: { [key: string]: typeof topicNotes } = {};
  topicNotes.forEach((n) => {
    const sub = n.subcategorySlug && n.subcategorySlug !== 'general' ? n.subcategorySlug.replace(/-/g, ' ') : 'Start here';
    if (!subcategoryGroups[sub]) subcategoryGroups[sub] = [];
    subcategoryGroups[sub].push(n);
  });

  // Calculate prev and next notes
  const currentIndex = topicNotes.findIndex(n => n.id === note.id);
  const prevNote = currentIndex > 0 ? topicNotes[currentIndex - 1] : null;
  const nextNote = currentIndex !== -1 && currentIndex < topicNotes.length - 1 ? topicNotes[currentIndex + 1] : null;

  return (
    <>
      <ReadingProgressBar />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Top Topic Navigation Tabs Bar (Like Screenshots 3, 4, 5) */}
        <div className="border-b border-slate-200 dark:border-gray-800 pb-2">
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-none pb-1">
            {allTopics.map((t) => {
              const isTopicActive = t.slug === topicSlug;
              return (
                <Link
                  key={t.id}
                  href={`/notes?topic=${t.slug}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    isTopicActive
                      ? 'bg-blue-600 text-white font-bold shadow-sm'
                      : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {t.name}
                </Link>
              );
            })}
          </div>
        </div>

        <Breadcrumbs items={[
          { label: 'Notes', href: '/notes' },
          { label: topic?.name || topicSlug, href: `/notes/${topicSlug}` },
          { label: note.title }
        ]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar: Structured Topic & Level Notes Menu */}
          <aside className="lg:col-span-3 hidden lg:block sticky top-24 space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto pr-2">
            <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-4 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-gray-800 pb-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>{topic?.name || topicSlug} Notes</span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                  {topicNotes.length}
                </span>
              </div>

              {/* Subcategories & Level Ordered Notes */}
              <div className="space-y-4">
                {Object.entries(subcategoryGroups).map(([groupTitle, notesList]) => (
                  <div key={groupTitle} className="space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-gray-300 font-mono px-1">
                      {groupTitle}
                    </div>
                    <nav className="space-y-1">
                      {notesList.map((n, idx) => {
                        const isActive = n.slug === note.slug;
                        return (
                          <Link
                            key={n.id}
                            href={`/notes/${n.topicSlug}/${n.slug}`}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                              isActive
                                ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 font-bold shadow-xs'
                                : 'text-slate-700 dark:text-gray-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-gray-800/60'
                            }`}
                          >
                            <span className="text-[10px] font-mono text-slate-400 dark:text-gray-400 shrink-0">
                              {idx + 1}.
                            </span>
                            <span className="line-clamp-1">{n.title}</span>
                          </Link>
                        );
                      })}
                    </nav>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Center Main Note Content */}
          <main className="lg:col-span-6 space-y-8">
            
            {/* Note Header */}
            <header className="space-y-4 border-b border-slate-200 dark:border-gray-800 pb-6">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 uppercase tracking-wide">
                  {note.topicSlug}
                </span>

                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-gray-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {note.readTimeMinutes} min read
                  </span>
                  <span>•</span>
                  <span>Updated {formatDate(note.updatedAt)}</span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                {note.title}
              </h1>

              <p className="text-base text-slate-700 dark:text-gray-200 leading-relaxed font-medium italic">
                {note.excerpt}
              </p>

              {/* Author & Action Controls (Bookmark & Share) */}
              <div className="pt-2 flex items-center justify-between gap-4 flex-wrap border-t border-slate-200 dark:border-gray-800/60">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                    {note.author?.name ? note.author.name.charAt(0) : 'D'}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">{note.author?.name || 'DevNotes'}</div>
                    <div className="text-[11px] text-slate-500 dark:text-gray-400">{note.author?.role || 'Engineer'}</div>
                  </div>
                </div>

                <NoteActions noteId={note.id} title={note.title} />
              </div>
            </header>

            {/* Render Markdown Content */}
            <article className="min-h-[300px]">
              <MarkdownRenderer content={note.content} />
            </article>

            {/* Tags Footer */}
            {note.tags && note.tags.length > 0 && (
              <div className="pt-4 border-t border-slate-200 dark:border-gray-800 flex items-center gap-2 flex-wrap">
                <Tag className="h-4 w-4 text-slate-400 dark:text-gray-400" />
                {note.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-gray-900 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-800">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Next / Previous Note Navigation */}
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-200 dark:border-gray-800">
              {prevNote ? (
                <Link
                  href={`/notes/${prevNote.topicSlug}/${prevNote.slug}`}
                  className="p-4 rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] hover:border-blue-500/40 transition-colors group space-y-1 shadow-sm"
                >
                  <div className="text-xs text-slate-500 dark:text-gray-400 font-mono flex items-center gap-1 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    <ArrowLeft className="h-3 w-3" /> Previous Note
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{prevNote.title}</div>
                </Link>
              ) : <div />}

              {nextNote ? (
                <Link
                  href={`/notes/${nextNote.topicSlug}/${nextNote.slug}`}
                  className="p-4 rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] hover:border-blue-500/40 transition-colors group space-y-1 text-right shadow-sm"
                >
                  <div className="text-xs text-slate-500 dark:text-gray-400 font-mono flex items-center justify-end gap-1 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    Next Note <ArrowRight className="h-3 w-3" />
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{nextNote.title}</div>
                </Link>
              ) : <div />}
            </nav>

            {/* Related Interview Questions */}
            {questions.length > 0 && (
              <section className="pt-8 border-t border-slate-200 dark:border-gray-800 space-y-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  Interview Questions for {topic?.name || topicSlug}
                </h3>
                <div className="space-y-3">
                  {questions.slice(0, 3).map(q => (
                    <QuestionCard key={q.id} question={q} />
                  ))}
                </div>
              </section>
            )}

          </main>

          {/* Right Sidebar: On-this-page Table of Contents */}
          <aside className="lg:col-span-3 sticky top-24 space-y-4 hidden lg:block">
            {toc.length > 0 && (
              <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-4 space-y-3 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-gray-200 border-b border-slate-200 dark:border-gray-800 pb-2">
                  <List className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span>On This Page</span>
                </div>
                <ul className="space-y-1.5 text-xs">
                  {toc.map((item) => (
                    <li
                      key={item.id}
                      style={{ paddingLeft: `${(item.level - 1) * 12}px` }}
                    >
                      <a
                        href={`#${item.id}`}
                        className="text-slate-700 dark:text-gray-300 font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors block py-0.5 line-clamp-1"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

        </div>

      </div>
    </>
  );
}
