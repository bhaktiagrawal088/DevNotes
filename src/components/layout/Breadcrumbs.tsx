import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-gray-400 mb-6 flex-wrap">
      <Link href="/" className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors">
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-slate-400 dark:text-gray-600" />
          {item.href ? (
            <Link href={item.href} className="hover:text-slate-900 dark:hover:text-white transition-colors capitalize">
              {item.label}
            </Link>
          ) : (
            <span className="text-slate-800 dark:text-gray-200 font-medium capitalize line-clamp-1">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
