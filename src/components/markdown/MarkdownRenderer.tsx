'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import CodeBlock from './CodeBlock';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose-content leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const codeText = String(children).replace(/\n$/, '');
            if (match) {
              return <CodeBlock code={codeText} language={match[1]} />;
            }
            return (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
          h2({ children }) {
            const text = String(children);
            const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            return <h2 id={id}>{children}</h2>;
          },
          h3({ children }) {
            const text = String(children);
            const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            return <h3 id={id}>{children}</h3>;
          },
          img({ src, alt }) {
            if (!src) return null;
            return (
              <figure className="my-8 overflow-hidden rounded-xl border border-slate-200 dark:border-gray-800 bg-slate-50 dark:bg-[#0d1117] p-2 sm:p-4 text-center">
                <img
                  src={src}
                  alt={alt || 'Technical Diagram'}
                  className="mx-auto max-h-[500px] w-auto rounded-lg object-contain"
                />
                {alt && (
                  <figcaption className="mt-3 text-xs text-slate-500 dark:text-gray-400 font-mono">
                    📊 {alt}
                  </figcaption>
                )}
              </figure>
            );
          },
          blockquote({ children }) {
            const contentStr = String(children);
            let calloutClass = 'callout-note';
            
            if (contentStr.includes('[!NOTE]')) calloutClass = 'callout-note';
            else if (contentStr.includes('[!TIP]')) calloutClass = 'callout-tip';
            else if (contentStr.includes('[!IMPORTANT]')) calloutClass = 'callout-important';
            else if (contentStr.includes('[!WARNING]')) calloutClass = 'callout-warning';

            return (
              <blockquote className={`my-5 rounded-r-xl p-4 text-sm font-medium ${calloutClass}`}>
                {children}
              </blockquote>
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
