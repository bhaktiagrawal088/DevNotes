'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import { InterviewQuestion, Topic, DifficultyLevel } from '@/types';
import { Plus, Trash2 } from 'lucide-react';

export default function AdminQuestionsPage() {
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);

  // Form state
  const [questionText, setQuestionText] = useState('');
  const [topicSlug, setTopicSlug] = useState('react');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Medium');
  const [answer, setAnswer] = useState('');
  const [codeExample, setCodeExample] = useState('');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchQuestions = async () => {
    try {
      const [qRes, tRes] = await Promise.all([
        fetch('/api/questions?status=all'),
        fetch('/api/topics')
      ]);
      const qData = await qRes.json();
      const tData = await tRes.json();
      setQuestions(Array.isArray(qData) ? qData : []);
      setTopics(Array.isArray(tData) ? tData : []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim() || !answer.trim()) return;

    setLoading(true);
    try {
      const tagList = tags.split(',').map(t => t.trim()).filter(Boolean);
      const res = await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: questionText,
          topicSlug,
          difficulty,
          answer,
          codeExample,
          tags: tagList,
          status: 'published'
        })
      });

      if (res.ok) {
        setQuestionText('');
        setAnswer('');
        setCodeExample('');
        setTags('');
        fetchQuestions();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this question?')) return;
    try {
      const res = await fetch(`/api/questions/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setQuestions(questions.filter(q => q.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-gray-100 transition-colors duration-200">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader title="Interview Questions Bank Manager" />

        <main className="p-6 space-y-8 overflow-y-auto">
          
          {/* Create Question Form */}
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Plus className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> Add New Interview Question
            </h3>

            <form onSubmit={handleCreate} className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Question Text</label>
                  <input
                    type="text"
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    placeholder="e.g. How does Redis expire keys in the background?"
                    required
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Topic</label>
                  <select
                    value={topicSlug}
                    onChange={(e) => setTopicSlug(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none capitalize"
                  >
                    {topics.map(t => (
                      <option key={t.id} value={t.slug}>{t.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Difficulty Level</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none font-mono"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="redis, expiration, memory"
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-700 dark:text-gray-300 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Detailed Answer (Markdown)</label>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  rows={4}
                  required
                  placeholder="Comprehensive technical answer explanation..."
                  className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-800 dark:text-gray-200 focus:outline-none leading-relaxed"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Optional Code Snippet</label>
                <textarea
                  value={codeExample}
                  onChange={(e) => setCodeExample(e.target.value)}
                  rows={3}
                  placeholder="// Paste code snippet here..."
                  className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs font-mono text-blue-600 dark:text-blue-300 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md"
              >
                {loading ? 'Saving...' : 'Add Question to Bank'}
              </button>

            </form>
          </div>

          {/* Existing Questions List */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Question Bank ({questions.length})</h3>

            <div className="space-y-3">
              {questions.map(q => (
                <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] flex items-start justify-between gap-4 shadow-sm">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        q.difficulty === 'Easy' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400' :
                        q.difficulty === 'Medium' ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400' : 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400'
                      }`}>
                        {q.difficulty}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 font-mono text-[10px] uppercase font-bold">
                        {q.topicSlug}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{q.question}</h4>
                    <p className="text-xs text-slate-600 dark:text-gray-400 line-clamp-2">{q.answer}</p>
                  </div>

                  <button
                    onClick={() => handleDelete(q.id)}
                    className="p-2 rounded bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900 transition-colors shrink-0"
                    title="Delete Question"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
