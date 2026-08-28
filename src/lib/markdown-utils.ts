import { TableOfContentsItem } from '@/types';

export function extractTableOfContents(markdown: string): TableOfContentsItem[] {
  const headingLines = markdown.split('\n').filter(line => line.match(/^#{1,3}\s+/));
  
  return headingLines.map(line => {
    const match = line.match(/^(#{1,3})\s+(.*)$/);
    if (!match) return { id: '', text: '', level: 1 };
    
    const level = match[1].length;
    const rawText = match[2].trim();
    // Strip inline markdown symbols like bold/italic/links
    const text = rawText.replace(/[*_`]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    return { id, text, level };
  }).filter(item => item.text.length > 0);
}

export function calculateReadingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateString;
  }
}
