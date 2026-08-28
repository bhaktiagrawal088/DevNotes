import { DevNotesDB } from '@/lib/db';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import Link from 'next/link';
import { 
  FileText, 
  Layers, 
  HelpCircle, 
  Image as ImageIcon, 
  Plus, 
  Eye,
  Edit
} from 'lucide-react';
import { formatDate } from '@/lib/markdown-utils';

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const [topics, notes, questions, images] = await Promise.all([
    DevNotesDB.getTopics(),
    DevNotesDB.getNotes({ status: 'all' }),
    DevNotesDB.getQuestions({ status: 'all' }),
    DevNotesDB.getImages()
  ]);

  const publishedNotesCount = notes.filter(n => n.status === 'published').length;
  const publishedQuestionsCount = questions.filter(q => q.status === 'published').length;

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-gray-100 transition-colors duration-200">
      
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader title="Dashboard Overview" />

        <main className="p-6 space-y-8 overflow-y-auto">
          
          {/* Key Metric Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            
            {/* Notes Stat */}
            <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500 dark:text-gray-400 font-semibold uppercase">Total Notes</span>
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <FileText className="h-5 w-5" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">{notes.length}</span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-medium">
                  {publishedNotesCount} Published
                </span>
              </div>
            </div>

            {/* Topics Stat */}
            <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500 dark:text-gray-400 font-semibold uppercase">Active Topics</span>
                <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <Layers className="h-5 w-5" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">{topics.length}</span>
                <span className="text-xs text-slate-500 dark:text-gray-400 font-mono">18 Categories</span>
              </div>
            </div>

            {/* Interview Qs Stat */}
            <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500 dark:text-gray-400 font-semibold uppercase">Interview Questions</span>
                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <HelpCircle className="h-5 w-5" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">{questions.length}</span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-medium">{publishedQuestionsCount} Live</span>
              </div>
            </div>

            {/* Diagrams Stat */}
            <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500 dark:text-gray-400 font-semibold uppercase">Images &amp; Diagrams</span>
                <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <ImageIcon className="h-5 w-5" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">{images.length}</span>
                <span className="text-xs text-slate-500 dark:text-gray-400 font-mono">Assets</span>
              </div>
            </div>

          </div>

          {/* Quick Actions Bar */}
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Quick Content Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <Link
                href="/admin/notes/create"
                className="flex items-center justify-center gap-2 p-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg transition-all"
              >
                <Plus className="h-4 w-4" /> Create New Note
              </Link>

              <Link
                href="/admin/questions"
                className="flex items-center justify-center gap-2 p-3 rounded-lg bg-slate-100 dark:bg-gray-900 hover:bg-slate-200 dark:hover:bg-gray-800 text-emerald-600 dark:text-emerald-400 font-semibold text-xs border border-slate-200 dark:border-gray-800 transition-colors"
              >
                <Plus className="h-4 w-4" /> Add Interview Question
              </Link>

              <Link
                href="/admin/topics"
                className="flex items-center justify-center gap-2 p-3 rounded-lg bg-slate-100 dark:bg-gray-900 hover:bg-slate-200 dark:hover:bg-gray-800 text-indigo-600 dark:text-indigo-400 font-semibold text-xs border border-slate-200 dark:border-gray-800 transition-colors"
              >
                <Plus className="h-4 w-4" /> Add New Topic
              </Link>

              <Link
                href="/admin/images"
                className="flex items-center justify-center gap-2 p-3 rounded-lg bg-slate-100 dark:bg-gray-900 hover:bg-slate-200 dark:hover:bg-gray-800 text-amber-600 dark:text-amber-400 font-semibold text-xs border border-slate-200 dark:border-gray-800 transition-colors"
              >
                <Plus className="h-4 w-4" /> Upload Architecture Diagram
              </Link>
            </div>
          </div>

          {/* Recent Notes Table */}
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] overflow-hidden space-y-4 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">Recent Content Updates</h3>
              <Link href="/admin/notes" className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                View All Notes &rarr;
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700 dark:text-gray-300">
                <thead className="bg-slate-100 dark:bg-gray-900/80 text-slate-500 dark:text-gray-400 uppercase font-mono border-b border-slate-200 dark:border-gray-800">
                  <tr>
                    <th className="py-3 px-4">Title</th>
                    <th className="py-3 px-4">Topic</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Updated At</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-gray-800/80">
                  {notes.map((n) => (
                    <tr key={n.id} className="hover:bg-slate-50 dark:hover:bg-gray-900/40 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white max-w-xs truncate">
                        {n.title}
                      </td>
                      <td className="py-3.5 px-4 font-mono">
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 uppercase font-bold">
                          {n.topicSlug}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                          n.status === 'published'
                            ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60'
                            : 'bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60'
                        }`}>
                          {n.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-500 dark:text-gray-400">
                        {formatDate(n.updatedAt)}
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <Link
                          href={`/notes/${n.topicSlug}/${n.slug}`}
                          target="_blank"
                          className="inline-flex p-1.5 rounded bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white"
                          title="Preview Live Note"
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
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>

    </div>
  );
}
