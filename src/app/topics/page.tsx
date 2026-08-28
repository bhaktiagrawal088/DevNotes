import { DevNotesDB } from '@/lib/db';
import TopicCard from '@/components/public/TopicCard';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { Layers } from 'lucide-react';
import { TopicCategory } from '@/types';

export const revalidate = 60;

export default async function TopicsPage() {
  const topics = await DevNotesDB.getTopics();

  const categories: TopicCategory[] = [
    'Frontend',
    'Backend',
    'DevOps & Cloud',
    'Databases',
    'System Architecture',
    'CS Fundamentals'
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      <Breadcrumbs items={[{ label: 'Topics' }]} />

      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Layers className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          Technical Topics Hub
        </h1>
        <p className="text-base text-slate-500 dark:text-gray-400 max-w-2xl">
          Browse technical notes and interview questions structured by technology stack and core computer science domains.
        </p>
      </div>

      <div className="space-y-12">
        {categories.map((category) => {
          const categoryTopics = topics.filter(t => t.category === category);
          if (categoryTopics.length === 0) return null;

          return (
            <section key={category} className="space-y-5">
              <div className="flex items-center gap-3 border-b border-slate-200 dark:border-gray-800 pb-3">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{category}</h2>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-400 border border-slate-200 dark:border-gray-700">
                  {categoryTopics.length} Topics
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {categoryTopics.map(topic => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

    </div>
  );
}
