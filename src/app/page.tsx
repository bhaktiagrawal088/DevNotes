import Link from 'next/link';
import { DevNotesDB } from '@/lib/db';
import TopicCard from '@/components/public/TopicCard';
import NoteCard from '@/components/public/NoteCard';
import QuestionCard from '@/components/public/QuestionCard';
import { 
  BookOpen, 
  HelpCircle, 
  Layers, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck,
  Terminal
} from 'lucide-react';

export const revalidate = 60;

export default async function HomePage() {
  const [topics, notes, questions] = await Promise.all([
    DevNotesDB.getTopics(),
    DevNotesDB.getNotes({ status: 'published' }),
    DevNotesDB.getQuestions({ status: 'published' })
  ]);

  const popularTopics = topics.slice(0, 8);
  const latestNotes = notes.slice(0, 6);
  const featuredQuestions = questions.slice(0, 4);

  return (
    <div className="space-y-16 pb-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-slate-200 dark:border-gray-800/80 bg-gradient-to-b from-blue-50/50 via-slate-50 to-slate-50 dark:from-[#0F172A]/80 dark:via-[#0B0F17] dark:to-[#0B0F17] transition-colors duration-200">
        
        {/* Glow backdrop effects */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Developer Knowledge &amp; Interview Hub</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Learn. Build. <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 dark:from-blue-400 dark:via-indigo-300 dark:to-cyan-400 bg-clip-text text-transparent">Understand.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-600 dark:text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            High quality developer notes, visual architecture diagrams, and interview preparation questions on React, Next.js, Docker, Redis, System Design, and DevOps.
          </p>

          {/* Call-to-Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/notes"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/25 flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <BookOpen className="h-4 w-4" />
              Explore All Notes
            </Link>

            <Link
              href="/topics"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white dark:bg-gray-900 hover:bg-slate-100 dark:hover:bg-gray-800 text-slate-800 dark:text-gray-200 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-gray-800 font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              Browse Topics
            </Link>

            <Link
              href="/interview-prep"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 font-semibold text-sm flex items-center justify-center gap-2 transition-all"
            >
              <HelpCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Interview Prep ({questions.length})
            </Link>
          </div>

          {/* Key Metrics Bar */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl bg-white/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800/80 shadow-sm">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">{notes.length}+</div>
              <div className="text-xs text-slate-500 dark:text-gray-400 mt-1 font-medium">Technical Notes</div>
            </div>
            <div className="p-4 rounded-xl bg-white/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800/80 shadow-sm">
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-mono">{topics.length}</div>
              <div className="text-xs text-slate-500 dark:text-gray-400 mt-1 font-medium">Core Topics</div>
            </div>
            <div className="p-4 rounded-xl bg-white/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800/80 shadow-sm">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">{questions.length}+</div>
              <div className="text-xs text-slate-500 dark:text-gray-400 mt-1 font-medium">Interview Questions</div>
            </div>
            <div className="p-4 rounded-xl bg-white/80 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800/80 shadow-sm">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">100%</div>
              <div className="text-xs text-slate-500 dark:text-gray-400 mt-1 font-medium">Free &amp; Developer First</div>
            </div>
          </div>

        </div>
      </section>

      {/* Popular Topics Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Layers className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Popular Topics
            </h2>
            <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">Master foundational concepts and modern framework architectures.</p>
          </div>

          <Link href="/topics" className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1">
            View All ({topics.length}) <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularTopics.map(topic => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </section>

      {/* Latest Technical Notes */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              Latest Developer Notes
            </h2>
            <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">In-depth technical guides with code samples and diagrams.</p>
          </div>

          <Link href="/notes" className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1">
            Browse All Notes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestNotes.map(note => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      </section>

      {/* Interview Prep Spotlight */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              Featured Interview Questions
            </h2>
            <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">Test your concepts with real-world technical interview scenarios.</p>
          </div>

          <Link href="/interview-prep" className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center gap-1">
            Open Question Bank <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="space-y-4">
          {featuredQuestions.map(q => (
            <QuestionCard key={q.id} question={q} />
          ))}
        </div>
      </section>

      {/* Admin Callout */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 dark:border-gray-800 bg-gradient-to-r from-slate-100 via-white to-slate-50 dark:from-gray-900 dark:via-[#111827] dark:to-[#0d131f] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4" /> Admin Management Suite
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Create &amp; Manage Your Developer Notes</h3>
            <p className="text-sm text-slate-600 dark:text-gray-400 max-w-xl">
              Write rich markdown notes, manage topics, upload architecture diagrams, and publish interview preparation questions via the secure Admin Dashboard.
            </p>
          </div>

          <Link
            href="/admin"
            className="px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-gray-950 font-bold text-sm hover:bg-slate-800 dark:hover:bg-gray-200 shadow-xl transition-all shrink-0 flex items-center gap-2"
          >
            <Terminal className="h-4 w-4 text-blue-400 dark:text-blue-600" />
            Open Admin Dashboard
          </Link>
        </div>
      </section>

    </div>
  );
}
