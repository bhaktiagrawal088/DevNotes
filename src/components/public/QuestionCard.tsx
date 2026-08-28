'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Code2, Bookmark } from 'lucide-react';
import { InterviewQuestion } from '@/types';
import CodeBlock from '../markdown/CodeBlock';

interface QuestionCardProps {
  question: InterviewQuestion;
  isBookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
}

export default function QuestionCard({ question, isBookmarked = false, onToggleBookmark }: QuestionCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const difficultyColors = {
    Easy: 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60',
    Medium: 'bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/60',
    Hard: 'bg-red-50 dark:bg-red-950/80 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/60',
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] overflow-hidden transition-all duration-200 hover:border-slate-300 dark:hover:border-gray-700">
      {/* Header Bar */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-start justify-between gap-4 p-5 cursor-pointer select-none hover:bg-slate-50 dark:hover:bg-gray-800/40 transition-colors"
      >
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold border ${difficultyColors[question.difficulty]}`}>
              {question.difficulty}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-slate-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-gray-700 uppercase">
              {question.topicSlug}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-snug">
            {question.question}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0 pt-1">
          {onToggleBookmark && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(question.id);
              }}
              className={`p-2 rounded-lg border transition-colors ${
                isBookmarked
                  ? 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 text-amber-600 dark:text-amber-400'
                  : 'bg-slate-100 dark:bg-gray-900 border-slate-200 dark:border-gray-800 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Question'}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-amber-500 dark:fill-amber-400' : ''}`} />
            </button>
          )}

          <button className="p-2 rounded-lg bg-slate-100 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white">
            {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Detailed Answer */}
      {isOpen && (
        <div className="border-t border-slate-200 dark:border-gray-800/80 bg-slate-50/50 dark:bg-[#0d131f] p-5 space-y-4 text-sm leading-relaxed animate-fade-in">
          <div className="space-y-3 text-slate-700 dark:text-gray-300">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-400">Detailed Answer:</h4>
            <div className="whitespace-pre-line leading-relaxed text-slate-800 dark:text-gray-200">
              {question.answer}
            </div>
          </div>

          {/* Optional Code Snippet */}
          {question.codeExample && (
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                <Code2 className="h-4 w-4" /> Code Example:
              </h4>
              <CodeBlock code={question.codeExample} language="javascript" />
            </div>
          )}

          {/* Tags */}
          {question.tags && question.tags.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap pt-2">
              <span className="text-xs text-slate-500 dark:text-gray-500">Tags:</span>
              {question.tags.map((tag, idx) => (
                <span key={idx} className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-400 border border-slate-200 dark:border-gray-700">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
