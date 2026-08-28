'use client';

import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import ThemeToggle from '../layout/ThemeToggle';

export default function AdminHeader({ title }: { title: string }) {
  return (
    <header className="h-16 border-b border-slate-200 dark:border-gray-800 bg-white dark:bg-[#0d131f] px-6 flex items-center justify-between sticky top-0 z-30 transition-colors duration-200">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">{title}</h1>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-semibold">
          System Active
        </span>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 hover:border-slate-300 dark:hover:border-gray-700 rounded-lg transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" />
          View Live Website
        </Link>
      </div>
    </header>
  );
}
