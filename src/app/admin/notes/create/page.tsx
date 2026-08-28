'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import MarkdownRenderer from '@/components/markdown/MarkdownRenderer';
import { Topic, ImageAsset } from '@/types';
import { 
  Save, 
  Eye, 
  Bold, 
  Heading, 
  Code, 
  Image as ImageIcon, 
  AlertCircle, 
  ArrowLeft
} from 'lucide-react';

import EditorToolbar from '@/components/admin/EditorToolbar';
import { useEditorHistory } from '@/hooks/useEditorHistory';

const INITIAL_NOTE_CONTENT = `# Introduction to Javascript Engine

JavaScript is a high-level, single-threaded interpreted or JIT-compiled programming language...

## Execution Context & Call Stack

When JavaScript executes, it creates execution contexts...

\`\`\`javascript
const greeting = "Hello DevNotes!";
console.log(greeting);
\`\`\`

> [!NOTE]
> **Key Tip**: The call stack manages execution order synchronously.
`;

export default function CreateNotePage() {
  const router = useRouter();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [diagrams, setDiagrams] = useState<ImageAsset[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Note form state
  const [title, setTitle] = useState('');
  const [topicSlug, setTopicSlug] = useState('javascript');
  const [excerpt, setExcerpt] = useState('');
  const [tags, setTags] = useState('javascript, web-dev, fundamentals');
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  
  const {
    content,
    setContent,
    handleUndo,
    handleRedo,
    handleKeyDown,
    handlePaste,
    canUndo,
    canRedo,
  } = useEditorHistory(INITIAL_NOTE_CONTENT);

  const [saving, setSaving] = useState(false);
  const [showDiagramModal, setShowDiagramModal] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.max(520, textareaRef.current.scrollHeight)}px`;
    }
  }, [content]);

  useEffect(() => {
    async function init() {
      try {
        const [tRes, dRes] = await Promise.all([
          fetch('/api/topics'),
          fetch('/api/upload')
        ]);
        const tData = await tRes.json();
        const dData = await dRes.json();
        setTopics(Array.isArray(tData) ? tData : []);
        setDiagrams(Array.isArray(dData) ? dData : []);
      } catch (e) {
        console.error(e);
      }
    }
    init();
  }, []);

  const handleSave = async () => {
    if (!title.trim()) {
      alert('Please enter a note title');
      return;
    }

    setSaving(true);
    try {
      const tagList = tags.split(',').map(t => t.trim()).filter(Boolean);
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          topicSlug,
          excerpt,
          content,
          tags: tagList,
          status,
        })
      });

      if (res.ok) {
        router.push('/admin/notes');
        router.refresh();
      } else {
        alert('Failed to save note');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const insertText = (snippet: string) => {
    setContent(prev => prev + '\n' + snippet);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-gray-100 transition-colors duration-200">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader title="Create New Technical Note" />

        <main className="p-6 space-y-6 overflow-y-auto">
          
          {/* Action Header */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={() => router.back()}
              className="text-xs font-semibold text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5 bg-slate-100 dark:bg-gray-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-gray-800"
            >
              <ArrowLeft className="h-4 w-4" /> Cancel &amp; Back
            </button>

            <button
              onClick={handleSave}
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Publishing Note...' : 'Save & Publish Note'}
            </button>
          </div>

          {/* Note Metadata Inputs */}
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 space-y-4 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Title */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Note Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. What is Redis? Architecture & Caching Flow"
                  className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 font-semibold"
                />
              </div>

              {/* Topic Selector */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Topic</label>
                <select
                  value={topicSlug}
                  onChange={(e) => setTopicSlug(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 font-medium capitalize"
                >
                  {topics.map(t => (
                    <option key={t.id} value={t.slug}>{t.name}</option>
                  ))}
                </select>
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Excerpt */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Short Excerpt / Summary</label>
                <input
                  type="text"
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Brief overview of what developers will learn in this note..."
                  className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Status & Tags */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Publish Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
                  className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none font-bold font-mono"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">Tags (comma separated)</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="redis, caching, backend, performance"
                className="w-full bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-lg p-2.5 text-xs text-slate-700 dark:text-gray-300 focus:outline-none font-mono"
              />
            </div>
          </div>

          {/* Split-View Markdown Editor & Live Preview */}
          <div className={`grid grid-cols-1 ${showPreview ? 'lg:grid-cols-2' : ''} gap-6 items-start transition-all`}>
            
            {/* Left: MS Word Document Paper Editor */}
            <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] overflow-hidden shadow-md flex flex-col">
              
              {/* Editor Ribbon Toolbar */}
              <EditorToolbar
                textareaRef={textareaRef}
                content={content}
                setContent={setContent}
                onOpenDiagramModal={() => setShowDiagramModal(true)}
                showPreview={showPreview}
                setShowPreview={setShowPreview}
                onUndo={handleUndo}
                onRedo={handleRedo}
                canUndo={canUndo}
                canRedo={canRedo}
              />

              {/* Word Paper Document Area */}
              <div className="bg-slate-200/70 dark:bg-[#0b0f19] p-3 sm:p-6 min-h-[580px] flex justify-center">
                <div className="w-full bg-white dark:bg-[#182030] border border-slate-300 dark:border-gray-700/60 rounded-lg shadow-xl p-6 sm:p-10 min-h-[520px] transition-all">
                  <textarea
                    ref={textareaRef}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onPaste={(e) => handlePaste(e, textareaRef)}
                    placeholder="Start typing or paste formatted text from websites/documents..."
                    className="w-full bg-transparent text-sm sm:text-base font-sans text-slate-800 dark:text-gray-100 leading-relaxed focus:outline-none resize-none min-h-[500px] overflow-hidden"
                  />
                </div>
              </div>
            </div>

            {/* Right: Live Preview (Conditional) */}
            {showPreview && (
              <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-5 min-h-[520px] shadow-sm animate-fadeIn">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-500 dark:text-gray-400 uppercase border-b border-slate-200 dark:border-gray-800 pb-2 mb-4">
                  <Eye className="h-4 w-4 text-blue-600 dark:text-blue-400" /> Live Rendered Preview
                </div>
                <MarkdownRenderer content={content} />
              </div>
            )}

          </div>

        </main>
      </div>

      {/* Diagram Selection Modal */}
      {showDiagramModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" /> Select Architecture Diagram
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto">
              {diagrams.map(d => (
                <div
                  key={d.id}
                  onClick={() => {
                    insertText(`![${d.title}](${d.url})`);
                    setShowDiagramModal(false);
                  }}
                  className="p-3 rounded-lg border border-slate-200 dark:border-gray-800 hover:border-blue-500 bg-slate-50 dark:bg-gray-900 cursor-pointer space-y-1 transition-all"
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{d.title}</div>
                  <div className="text-[10px] font-mono text-blue-600 dark:text-blue-400">{d.category}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowDiagramModal(false)}
              className="w-full py-2 bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300 text-xs font-semibold rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
