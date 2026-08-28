export type TopicCategory = 
  | 'Frontend'
  | 'Backend'
  | 'DevOps & Cloud'
  | 'Databases'
  | 'System Architecture'
  | 'CS Fundamentals'
  | 'General'
  | (string & {});

export interface Topic {
  id: string;
  name: string;
  slug: string;
  icon: string; // Lucide icon name or emoji
  description: string;
  category: TopicCategory;
  noteCount?: number;
  questionCount?: number;
  color?: string;
}

export interface Subcategory {
  id: string;
  topicSlug: string;
  name: string;
  slug: string;
  description?: string;
  sortOrder: number;
}

export interface Note {
  id: string;
  title: string;
  slug: string;
  topicSlug: string;
  subcategorySlug?: string;
  excerpt: string;
  content: string; // Markdown content
  tags: string[];
  status: 'published' | 'draft';
  readTimeMinutes: number;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  featuredImage?: string;
  isPopular?: boolean;
  viewCount?: number;
  createdAt: string;
  updatedAt: string;
}

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface InterviewQuestion {
  id: string;
  question: string;
  topicSlug: string;
  difficulty: DifficultyLevel;
  answer: string; // Detailed answer markdown
  explanation?: string;
  codeExample?: string;
  tags: string[];
  status: 'published' | 'draft';
  createdAt: string;
  updatedAt: string;
}

export interface ImageAsset {
  id: string;
  title: string;
  url: string;
  alt: string;
  category: string;
  uploadedAt: string;
}

export interface TableOfContentsItem {
  id: string;
  text: string;
  level: number;
}
