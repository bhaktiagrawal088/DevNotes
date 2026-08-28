'use client';

import { useState, useEffect } from 'react';
import QuestionCard from '@/components/public/QuestionCard';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { InterviewQuestion, Topic } from '@/types';
import { HelpCircle, Search, Filter, Sparkles } from 'lucide-react';

export default function InterviewPrepPage() {
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  // Load saved bookmarks from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('devnotes_question_bookmarks');
      if (saved) setBookmarkedIds(JSON.parse(saved));
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Fetch topics and questions
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [topicsRes, questionsRes] = await Promise.all([
          fetch('/api/topics'),
          fetch(`/api/questions?topic=${selectedTopic}&difficulty=${selectedDifficulty}&search=${encodeURIComponent(searchQuery)}`)
        ]);
        const topicsData = await topicsRes.json();
        const questionsData = await questionsRes.json();

        setTopics(Array.isArray(topicsData) ? topicsData : []);
        setQuestions(Array.isArray(questionsData) ? questionsData : []);
      } catch (error) {
        console.error('Fetch error:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [selectedTopic, selectedDifficulty, searchQuery]);

  const toggleBookmark = (id: string) => {
    let updated: string[];
    if (bookmarkedIds.includes(id)) {
      updated = bookmarkedIds.filter(bId => bId !== id);
    } else {
      updated = [...bookmarkedIds, id];
    }
    setBookmarkedIds(updated);
    try {
      localStorage.setItem('devnotes_question_bookmarks', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      <Breadcrumbs items={[{ label: 'Interview Preparation' }]} />

      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-gray-800 bg-gradient-to-r from-emerald-50 via-white to-slate-50 dark:from-emerald-950/40 dark:via-[#111827] dark:to-[#0d131f] p-8 sm:p-10 space-y-4 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 text-xs font-mono font-semibold">
          <Sparkles className="h-3.5 w-3.5" /> Interview Prep Repository
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Full-Stack Interview Preparation
        </h1>
        <p className="text-base text-slate-600 dark:text-gray-300 max-w-2xl">
          Curated interview questions, system design problems, and code walkthroughs filtered by topic and difficulty level.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-4 bg-white dark:bg-[#111827] p-5 rounded-xl border border-slate-200 dark:border-gray-800 shadow-sm">
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 dark:text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search interview questions by keyword, topic, or code..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm font-medium"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Topic Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedTopic('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors shrink-0 ${
                selectedTopic === 'all'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-gray-900 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-gray-800'
              }`}
            >
              All Topics
            </button>
            {topics.map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedTopic(t.slug)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors shrink-0 ${
                  selectedTopic === t.slug
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-slate-100 dark:bg-gray-900 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-gray-800'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>

          {/* Difficulty Level Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-500 dark:text-gray-400 font-mono flex items-center gap-1">
              <Filter className="h-3.5 w-3.5" /> Difficulty:
            </span>
            {['all', 'Easy', 'Medium', 'Hard'].map(diff => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold uppercase transition-colors ${
                  selectedDifficulty === diff
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-slate-100 dark:bg-gray-900 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-gray-800'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Questions List */}
      {loading ? (
        <div className="py-16 text-center text-sm text-slate-500 dark:text-gray-400 animate-pulse">
          Loading interview questions...
        </div>
      ) : questions.length > 0 ? (
        <div className="space-y-4">
          {questions.map(q => (
            <QuestionCard
              key={q.id}
              question={q}
              isBookmarked={bookmarkedIds.includes(q.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] text-slate-500 dark:text-gray-400 space-y-2">
          <HelpCircle className="h-8 w-8 text-slate-400 dark:text-gray-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">No interview questions found</h3>
          <p className="text-xs">Try selecting a different topic or clearing your search filters.</p>
        </div>
      )}

    </div>
  );
}
