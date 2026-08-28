'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  Layers, 
  HelpCircle, 
  Image as ImageIcon, 
  Tag, 
  Settings, 
  LogOut,
  Code2,
  Plus,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Notes', href: '/admin/notes', icon: FileText },
    { name: 'Topics', href: '/admin/topics', icon: Layers },
    { name: 'Interview Questions', href: '/admin/questions', icon: HelpCircle },
    { name: 'Images & Diagrams', href: '/admin/images', icon: ImageIcon },
    { name: 'Tags', href: '/admin/tags', icon: Tag },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <aside className={`${isCollapsed ? 'w-16' : 'w-64'} border-r border-slate-200 dark:border-gray-800 bg-slate-50 dark:bg-[#0d131f] flex flex-col justify-between shrink-0 min-h-screen transition-all duration-300 relative z-20`}>
      <div>
        {/* Brand Logo & Collapse Toggle */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-gray-800 bg-white dark:bg-[#0b0f19]">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
              <Code2 className="h-4 w-4" />
            </div>
            {!isCollapsed && (
              <span className="font-bold text-slate-900 dark:text-white text-base truncate">
                DevNotes Admin
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>

        {/* Quick Action Button */}
        <div className="p-3">
          <Link
            href="/admin/notes/create"
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 transition-all ${
              isCollapsed ? 'w-10 h-10 p-0 mx-auto' : 'w-full'
            }`}
            title="Create New Note"
          >
            <Plus className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span>Create New Note</span>}
          </Link>
        </div>

        {/* Sidebar Nav Items */}
        <nav className="px-2 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                title={isCollapsed ? item.name : undefined}
                className={`flex items-center gap-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                  isCollapsed ? 'justify-center px-0' : 'px-3.5'
                } ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-600/15 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 font-bold'
                    : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-gray-800/60'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-gray-400'}`} />
                {!isCollapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer / Logout */}
      <div className="p-3 border-t border-slate-200 dark:border-gray-800 bg-white dark:bg-[#0b0f19]">
        {!isCollapsed && (
          <div className="flex items-center gap-3 mb-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
              BA
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">Bhakti Agrawal</div>
              <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">System Admin</div>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 bg-red-50 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-950/60 rounded-lg border border-red-200 dark:border-red-900/50 transition-colors ${
            isCollapsed ? 'w-10 h-10 p-0 mx-auto' : 'w-full'
          }`}
          title="Logout Session"
        >
          <LogOut className="h-3.5 w-3.5 shrink-0" />
          {!isCollapsed && <span>Logout Session</span>}
        </button>
      </div>
    </aside>
  );
}
