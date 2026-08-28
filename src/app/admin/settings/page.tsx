'use client';

import { useState } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import { RefreshCw, Database, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AdminSettingsPage() {
  const [resetting, setResetting] = useState(false);
  const [message, setMessage] = useState('');

  const handleResetSeed = async () => {
    if (!confirm('Are you sure you want to reset the database to initial production seed data? Custom edits will be restored to defaults.')) return;

    setResetting(true);
    setMessage('');
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      if (res.ok) {
        setMessage('Database successfully reset to default production technical notes & diagrams!');
      }
    } catch (e) {
      console.error(e);
      setMessage('Failed to reset seed data.');
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-gray-100 transition-colors duration-200">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader title="Platform Settings & Data Engine" />

        <main className="p-6 space-y-6 overflow-y-auto">
          
          {/* Admin Credentials Info */}
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> Admin Session Security
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 space-y-1">
                <span className="text-slate-500 dark:text-gray-400 font-mono">Active Admin Account</span>
                <div className="font-bold text-slate-900 dark:text-white text-sm">Bhakti Agrawal (admin@devnotes.com)</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 space-y-1">
                <span className="text-slate-500 dark:text-gray-400 font-mono">Session Token</span>
                <div className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">JWT HTTP-Only Cookie (7 Days)</div>
              </div>
            </div>
          </div>

          {/* Database Engine Status */}
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Database className="h-4 w-4 text-blue-600 dark:text-blue-400" /> Database &amp; Storage Engine
            </h3>

            <div className="p-4 rounded-lg bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-700 dark:text-gray-300 font-semibold">Hybrid Storage Mode:</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-[10px] font-mono font-bold">
                  Active (File DB / Mongo Support)
                </span>
              </div>
              <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                The platform is using zero-config persistent storage (`data/devnotes.json`). If `MONGODB_URI` environment variable is defined in production, it automatically connects to MongoDB Atlas seamlessly.
              </p>
            </div>
          </div>

          {/* Reset Seed Data */}
          <div className="rounded-xl border border-red-200 dark:border-red-900/40 bg-red-50/50 dark:bg-red-950/10 p-5 space-y-4 shadow-sm">
            <div>
              <h3 className="text-sm font-bold text-red-600 dark:text-red-400 uppercase tracking-wider flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> Reset Database to Factory Seeds
              </h3>
              <p className="text-xs text-slate-600 dark:text-gray-400 mt-1">
                Restore default production notes for React, Docker, Redis, System Design, and 30+ interview questions.
              </p>
            </div>

            {message && (
              <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs flex items-center gap-2 font-mono">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{message}</span>
              </div>
            )}

            <button
              onClick={handleResetSeed}
              disabled={resetting}
              className="px-4 py-2 rounded-lg bg-red-600 dark:bg-red-900 hover:bg-red-700 dark:hover:bg-red-800 text-white font-bold text-xs shadow-md transition-colors"
            >
              {resetting ? 'Resetting Database...' : 'Restore Factory Seed Content'}
            </button>
          </div>

        </main>
      </div>
    </div>
  );
}
