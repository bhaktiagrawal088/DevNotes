'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Code2, Github, Twitter, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  // Hide footer on admin dashboard
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="border-t border-slate-200 dark:border-gray-800 bg-slate-100 dark:bg-[#070A11] text-slate-600 dark:text-gray-400 py-12 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
                <Code2 className="h-4 w-4" />
              </div>
              <span className="font-bold text-slate-900 dark:text-white text-lg">DevNotes</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
              Open technical learning platform with curated notes, architecture diagrams, and interview preparation questions for full-stack software engineers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-900 dark:text-white font-semibold text-sm mb-4 tracking-wider uppercase">Core Topics</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/notes/react" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">React.js Deep Dive</Link></li>
              <li><Link href="/notes/nextjs" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Next.js App Router</Link></li>
              <li><Link href="/notes/docker" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Docker &amp; Containers</Link></li>
              <li><Link href="/notes/redis" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Redis Architecture</Link></li>
              <li><Link href="/notes/system-design" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">System Design</Link></li>
            </ul>
          </div>

          {/* Platform Navigation */}
          <div>
            <h4 className="text-slate-900 dark:text-white font-semibold text-sm mb-4 tracking-wider uppercase">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/notes" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">All Technical Notes</Link></li>
              <li><Link href="/topics" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Browse Topics</Link></li>
              <li><Link href="/interview-prep" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Interview Questions Bank</Link></li>
              <li><Link href="/bookmarks" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">My Bookmarks</Link></li>
              <li><Link href="/admin/login" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* Socials & Tech */}
          <div className="space-y-4">
            <h4 className="text-slate-900 dark:text-white font-semibold text-sm tracking-wider uppercase">Connect</h4>
            <div className="flex items-center gap-3">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2.5 bg-slate-200 dark:bg-gray-900 hover:bg-slate-300 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2.5 bg-slate-200 dark:bg-gray-900 hover:bg-slate-300 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2.5 bg-slate-200 dark:bg-gray-900 hover:bg-slate-300 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
            <div className="text-xs text-slate-500 dark:text-gray-500">
              Built with Next.js 14, React, Tailwind CSS, TypeScript, and MongoDB.
            </div>
          </div>

        </div>

        <div className="border-t border-slate-200 dark:border-gray-800/60 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} DevNotes. Built for developers by Bhakti Agrawal.</p>
          <p className="flex items-center gap-1">
            Learn. Build. Understand. <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500 inline ml-1" />
          </p>
        </div>
      </div>
    </footer>
  );
}
