'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import { Topic, TopicCategory } from '@/types';
import { Plus, Trash2 } from 'lucide-react';

export default function AdminTopicsPage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TopicCategory>('Frontend');
  const [icon, setIcon] = useState('Code2');
  const [color, setColor] = useState('#3b82f6');
  const [loading, setLoading] = useState(false);

  const fetchTopics = async () => {
    try {
      const res = await fetch('/api/topics');
      const data = await res.json();
      setTopics(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  const handleDeleteTopic = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete topic "${name}"?`)) return;
    try {
      const res = await fetch(`/api/topics/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setTopics(topics.filter((t) => t.id !== id));
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to delete topic');
      }
    } catch (e) {
      console.error('Failed to delete topic:', e);
    }
  };

  const handleCreateTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      const topicSlug = slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const res = await fetch('/api/topics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          slug: topicSlug,
          description,
          category,
          icon,
          color,
        })
      });

      if (res.ok) {
        setName('');
        setSlug('');
        setDescription('');
        fetchTopics();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-gray-100 transition-colors duration-200">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader title="Topics & Subtopics Manager" />

        <main className="p-6 space-y-8 overflow-y-auto">
          
          {/* Create Topic Form */}
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-600 dark:text-blue-400" /> Create New Topic
            </h3>

            <form onSubmit={handleCreateTopic} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Topic Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (!slug) setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
                    }}
                    placeholder="e.g. GraphQL"
                    required
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">URL Slug</label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="graphql"
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-blue-600 dark:text-blue-400 font-mono focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TopicCategory)}
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="DevOps & Cloud">DevOps &amp; Cloud</option>
                    <option value="Databases">Databases</option>
                    <option value="System Architecture">System Architecture</option>
                    <option value="CS Fundamentals">CS Fundamentals</option>
                  </select>
                </div>

              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Topic summary and key learning outcomes..."
                  className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-700 dark:text-gray-300 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md"
              >
                {loading ? 'Creating...' : 'Save New Topic'}
              </button>
            </form>
          </div>

          {/* Topics Grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Active Topics Library ({topics.length})</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topics.map(t => (
                <div key={t.id} className="p-4 rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] space-y-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">{t.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-400 uppercase">
                        {t.category}
                      </span>
                      <button
                        onClick={() => handleDeleteTopic(t.id, t.name)}
                        className="p-1 rounded bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400 transition-colors"
                        title="Delete Topic"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-gray-400 line-clamp-2">{t.description}</p>
                  <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-gray-500 border-t border-slate-200 dark:border-gray-800">
                    <span>Slug: /{t.slug}</span>
                    <span className="text-blue-600 dark:text-blue-400 font-semibold">{t.noteCount || 0} Notes</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
