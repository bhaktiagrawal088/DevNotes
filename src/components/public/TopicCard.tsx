import Link from 'next/link';
import { 
  Atom, 
  Layers, 
  FileCode, 
  Code2, 
  Container, 
  Database, 
  Network, 
  Server, 
  Cpu, 
  HardDrive, 
  Table, 
  Cloud, 
  Binary, 
  GitBranch, 
  Workflow, 
  Layout, 
  ArrowRight
} from 'lucide-react';
import { Topic } from '@/types';

const ICON_MAP: Record<string, any> = {
  Atom,
  Layers,
  FileCode,
  Code2,
  Container,
  Database,
  Network,
  Server,
  Cpu,
  HardDrive,
  Table,
  Cloud,
  Binary,
  GitBranch,
  Workflow,
  Layout
};

interface TopicCardProps {
  topic: Topic;
}

export default function TopicCard({ topic }: TopicCardProps) {
  const IconComponent = ICON_MAP[topic.icon] || Code2;

  return (
    <Link
      href={`/notes/${topic.slug}`}
      className="group relative flex flex-col justify-between rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 hover:border-blue-500/50 dark:hover:border-gray-700 hover:bg-slate-50 dark:hover:bg-[#162032] hover:shadow-xl transition-all duration-200"
    >
      <div>
        {/* Header Icon */}
        <div className="flex items-center justify-between mb-4">
          <div 
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 group-hover:scale-110 transition-transform"
            style={{ color: topic.color || '#3b82f6' }}
          >
            <IconComponent className="h-6 w-6" />
          </div>
          <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-400 border border-slate-200 dark:border-gray-700">
            {topic.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
          {topic.name}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed line-clamp-2 mb-4">
          {topic.description}
        </p>
      </div>

      {/* Counts */}
      <div className="pt-3 border-t border-slate-200 dark:border-gray-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-gray-400">
        <div className="flex items-center gap-3">
          <span className="font-mono text-slate-700 dark:text-gray-300 font-semibold">{topic.noteCount || 0} Notes</span>
          <span>•</span>
          <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{topic.questionCount || 0} Qs</span>
        </div>
        <ArrowRight className="h-4 w-4 text-slate-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
      </div>
    </Link>
  );
}
