'use client';

import React, { useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code,
  Table,
  Highlighter,
  Palette,
  Type,
  Image as ImageIcon,
  AlertCircle,
  Eye,
  EyeOff,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Minus,
  Subscript,
  Superscript,
  FileText,
  Undo2,
  Redo2,
} from 'lucide-react';

interface EditorToolbarProps {
  textareaRef: React.RefObject<HTMLTextAreaElement>;
  content: string;
  setContent: (value: string) => void;
  onOpenDiagramModal: () => void;
  showPreview?: boolean;
  setShowPreview?: (val: boolean | ((prev: boolean) => boolean)) => void;
  onUndo?: () => void;
  onRedo?: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
}

export default function EditorToolbar({
  textareaRef,
  content,
  setContent,
  onOpenDiagramModal,
  showPreview = true,
  setShowPreview,
  onUndo,
  onRedo,
  canUndo = false,
  canRedo = false,
}: EditorToolbarProps) {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showCalloutPicker, setShowCalloutPicker] = useState(false);

  // Core helper to wrap or insert text at current selection cursor
  const applyFormat = (prefix: string, suffix: string = '', defaultPlaceholder: string = 'text') => {
    const textarea = textareaRef.current;
    if (!textarea) {
      setContent(content + '\n' + prefix + defaultPlaceholder + suffix);
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end) || defaultPlaceholder;

    const replacement = `${prefix}${selectedText}${suffix}`;
    const newContent = content.substring(0, start) + replacement + content.substring(end);

    setContent(newContent);

    // Focus back & highlight the formatted text
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + selectedText.length);
    }, 0);
  };

  const applyFontSize = (size: string) => {
    applyFormat(`<span style="font-size: ${size};">`, '</span>', 'Sample Text');
  };

  const applyFontFamily = (family: string) => {
    applyFormat(`<span style="font-family: ${family};">`, '</span>', 'Sample Text');
  };

  const applyColor = (colorHex: string) => {
    applyFormat(`<span style="color: ${colorHex};">`, '</span>', 'Colored Text');
    setShowColorPicker(false);
  };

  const applyHighlight = () => {
    applyFormat('<mark style="background-color: #fef08a; padding: 2px 4px; border-radius: 4px; color: #1e293b;">', '</mark>', 'Highlighted Text');
  };

  const applyAlignment = (align: 'left' | 'center' | 'right') => {
    applyFormat(`<div style="text-align: ${align};">`, '</div>', 'Aligned Paragraph Text');
  };

  const insertTable = () => {
    const tableSnippet = '\n| Feature | Description | Status |\n| :--- | :--- | :---: |\n| High Performance | Built with Next.js & React | ✅ |\n| Real-time Database | Powered by MongoDB Atlas | ✅ |\n';
    applyFormat(tableSnippet, '', '');
  };

  const insertCallout = (type: 'NOTE' | 'TIP' | 'IMPORTANT' | 'WARNING') => {
    const icons = {
      NOTE: '💡',
      TIP: '✨',
      IMPORTANT: '⚡',
      WARNING: '⚠️',
    };
    const snippet = `\n> [!${type}]\n> **${type}**: ${icons[type]} Write your key developer callout details here...\n`;
    applyFormat(snippet, '', '');
    setShowCalloutPicker(false);
  };

  return (
    <div className="bg-slate-100 dark:bg-[#0f172a] border-b border-slate-200 dark:border-gray-800 p-2 shadow-sm rounded-t-xl select-none">
      {/* Top Ribbon Branding & Quick Status */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200/80 dark:border-gray-800 text-[11px] font-mono text-slate-500 dark:text-gray-400 px-1">
        <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
          <FileText className="h-3.5 w-3.5" />
          <span>MS Word Document Editor</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Words: {content.trim() ? content.trim().split(/\s+/).length : 0}</span>
          <span>Chars: {content.length}</span>
        </div>
      </div>

      {/* Main Formatting Toolbar Ribbon */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        {/* Undo / Redo */}
        <div className="flex items-center gap-0.5 border-r border-slate-300 dark:border-gray-800 pr-1.5">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            className={`p-1.5 rounded transition-colors ${
              canUndo
                ? 'hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300'
                : 'text-slate-300 dark:text-gray-600 cursor-not-allowed'
            }`}
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            className={`p-1.5 rounded transition-colors ${
              canRedo
                ? 'hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300'
                : 'text-slate-300 dark:text-gray-600 cursor-not-allowed'
            }`}
            title="Redo (Ctrl+Y / Ctrl+Shift+Z)"
          >
            <Redo2 className="h-4 w-4" />
          </button>
        </div>

        {/* Headings */}
        <div className="flex items-center gap-0.5 border-r border-slate-300 dark:border-gray-800 pr-1.5">
          <button
            type="button"
            onClick={() => applyFormat('# ', '', 'Main Document Title')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Heading 1 (#)"
          >
            <Heading1 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('## ', '', 'Section Heading')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Heading 2 (##)"
          >
            <Heading2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('### ', '', 'Sub-section Heading')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Heading 3 (###)"
          >
            <Heading3 className="h-4 w-4" />
          </button>
        </div>

        {/* Basic Typography: Bold, Italic, Underline, Strikethrough */}
        <div className="flex items-center gap-0.5 border-r border-slate-300 dark:border-gray-800 pr-1.5">
          <button
            type="button"
            onClick={() => applyFormat('**', '**', 'bold text')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-900 dark:text-white font-bold"
            title="Bold (Ctrl+B / **)"
          >
            <Bold className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('*', '*', 'italic text')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300 italic"
            title="Italic (Ctrl+I / *)"
          >
            <Italic className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('<u>', '</u>', 'underlined text')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300 underline"
            title="Underline (<u>)"
          >
            <Underline className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('~~', '~~', 'strikethrough text')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300 line-through"
            title="Strikethrough (~~)"
          >
            <Strikethrough className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('<sub>', '</sub>', 'subscript')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Subscript (<sub>)"
          >
            <Subscript className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('<sup>', '</sup>', 'superscript')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Superscript (<sup>)"
          >
            <Superscript className="h-4 w-4" />
          </button>
        </div>

        {/* Font Family & Size Selector */}
        <div className="flex items-center gap-1.5 border-r border-slate-300 dark:border-gray-800 pr-1.5">
          <select
            onChange={(e) => {
              if (e.target.value) applyFontFamily(e.target.value);
              e.target.value = '';
            }}
            defaultValue=""
            className="bg-slate-200 dark:bg-gray-800 border border-slate-300 dark:border-gray-700 rounded px-1.5 py-0.5 text-[11px] text-slate-800 dark:text-gray-200 focus:outline-none cursor-pointer"
            title="Font Family"
          >
            <option value="" disabled>Font</option>
            <option value="Arial, sans-serif">Sans-Serif (Arial)</option>
            <option value="Georgia, serif">Serif (Georgia)</option>
            <option value="Courier New, monospace">Monospace</option>
          </select>

          <div className="flex items-center gap-0.5">
            <Type className="h-3.5 w-3.5 text-slate-500" />
            <select
              onChange={(e) => {
                if (e.target.value) applyFontSize(e.target.value);
                e.target.value = '';
              }}
              defaultValue=""
              className="bg-slate-200 dark:bg-gray-800 border border-slate-300 dark:border-gray-700 rounded px-1.5 py-0.5 text-[11px] font-mono text-slate-800 dark:text-gray-200 focus:outline-none cursor-pointer"
              title="Font Size"
            >
              <option value="" disabled>Size</option>
              <option value="12px">12px (Small)</option>
              <option value="16px">16px (Normal)</option>
              <option value="20px">20px (Medium)</option>
              <option value="24px">24px (Large)</option>
              <option value="32px">32px (Title)</option>
            </select>
          </div>
        </div>

        {/* Text Alignment */}
        <div className="flex items-center gap-0.5 border-r border-slate-300 dark:border-gray-800 pr-1.5">
          <button
            type="button"
            onClick={() => applyAlignment('left')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Align Left"
          >
            <AlignLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyAlignment('center')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Align Center"
          >
            <AlignCenter className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyAlignment('right')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Align Right"
          >
            <AlignRight className="h-4 w-4" />
          </button>
        </div>

        {/* Color Palette & Highlighter */}
        <div className="relative flex items-center gap-1 border-r border-slate-300 dark:border-gray-800 pr-1.5">
          <button
            type="button"
            onClick={() => setShowColorPicker(!showColorPicker)}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300 flex items-center gap-1"
            title="Font Color"
          >
            <Palette className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </button>

          {showColorPicker && (
            <div className="absolute top-8 left-0 z-30 flex items-center gap-1.5 bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 p-2 rounded-lg shadow-xl">
              <button type="button" onClick={() => applyColor('#ef4444')} className="w-5 h-5 rounded-full bg-red-500 hover:scale-110 transition-transform" title="Red" />
              <button type="button" onClick={() => applyColor('#3b82f6')} className="w-5 h-5 rounded-full bg-blue-500 hover:scale-110 transition-transform" title="Blue" />
              <button type="button" onClick={() => applyColor('#10b981')} className="w-5 h-5 rounded-full bg-emerald-500 hover:scale-110 transition-transform" title="Green" />
              <button type="button" onClick={() => applyColor('#f59e0b')} className="w-5 h-5 rounded-full bg-amber-500 hover:scale-110 transition-transform" title="Amber" />
              <button type="button" onClick={() => applyColor('#8b5cf6')} className="w-5 h-5 rounded-full bg-purple-500 hover:scale-110 transition-transform" title="Purple" />
              <button type="button" onClick={() => applyColor('#ec4899')} className="w-5 h-5 rounded-full bg-pink-500 hover:scale-110 transition-transform" title="Pink" />
              <button type="button" onClick={() => applyColor('#0f172a')} className="w-5 h-5 rounded-full bg-slate-900 dark:bg-white hover:scale-110 transition-transform" title="Dark / Default" />
            </div>
          )}

          <button
            type="button"
            onClick={applyHighlight}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-amber-600 dark:text-amber-400"
            title="Text Highlight / Background Color"
          >
            <Highlighter className="h-4 w-4" />
          </button>
        </div>

        {/* Lists, Quotes & Divider */}
        <div className="flex items-center gap-0.5 border-r border-slate-300 dark:border-gray-800 pr-1.5">
          <button
            type="button"
            onClick={() => applyFormat('- ', '', 'Bullet item')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Bulleted List (-)"
          >
            <List className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('1. ', '', 'Numbered item')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Numbered List (1.)"
          >
            <ListOrdered className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('> ', '', 'Quote text')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Blockquote (>)"
          >
            <Quote className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('\n---\n', '', '')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Page Horizontal Divider (---)"
          >
            <Minus className="h-4 w-4" />
          </button>
        </div>

        {/* Code, Table, Callouts */}
        <div className="flex items-center gap-1 border-r border-slate-300 dark:border-gray-800 pr-1.5">
          <button
            type="button"
            onClick={() => applyFormat('```javascript\n', '\n```', 'console.log("Hello DevNotes!");')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-blue-600 dark:text-blue-400 flex items-center gap-1 font-mono font-bold"
            title="Insert Code Block"
          >
            <Code className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={insertTable}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-300"
            title="Insert Table"
          >
            <Table className="h-4 w-4" />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowCalloutPicker(!showCalloutPicker)}
              className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-gray-800 text-amber-600 dark:text-amber-400 flex items-center gap-1"
              title="Insert Callout Box"
            >
              <AlertCircle className="h-4 w-4" />
            </button>

            {showCalloutPicker && (
              <div className="absolute top-8 left-0 z-30 flex flex-col gap-1 bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 p-1.5 rounded-lg shadow-xl w-36">
                <button type="button" onClick={() => insertCallout('NOTE')} className="px-2 py-1 text-left text-xs rounded hover:bg-blue-50 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-semibold">💡 Note</button>
                <button type="button" onClick={() => insertCallout('TIP')} className="px-2 py-1 text-left text-xs rounded hover:bg-emerald-50 dark:hover:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 font-semibold">✨ Tip</button>
                <button type="button" onClick={() => insertCallout('IMPORTANT')} className="px-2 py-1 text-left text-xs rounded hover:bg-purple-50 dark:hover:bg-purple-900/40 text-purple-600 dark:text-purple-400 font-semibold">⚡ Important</button>
                <button type="button" onClick={() => insertCallout('WARNING')} className="px-2 py-1 text-left text-xs rounded hover:bg-amber-50 dark:hover:bg-amber-900/40 text-amber-600 dark:text-amber-400 font-semibold">⚠️ Warning</button>
              </div>
            )}
          </div>
        </div>

        {/* Insert Architecture Diagram / Image */}
        <button
          type="button"
          onClick={onOpenDiagramModal}
          className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
          title="Insert Architecture Diagram / Image"
        >
          <ImageIcon className="h-3.5 w-3.5" />
          <span>Insert Diagram</span>
        </button>

        {/* Live Preview Toggle Button (Corner) */}
        {setShowPreview && (
          <button
            type="button"
            onClick={() => setShowPreview((prev) => !prev)}
            className={`ml-auto px-2.5 py-1 rounded font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm ${
              showPreview
                ? 'bg-blue-600 hover:bg-blue-500 text-white'
                : 'bg-slate-200 dark:bg-gray-800 text-slate-700 dark:text-gray-300 hover:bg-slate-300 dark:hover:bg-gray-700'
            }`}
            title={showPreview ? 'Hide Live Preview' : 'Show Live Preview'}
          >
            {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showPreview ? 'Hide Preview' : 'Show Preview'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
