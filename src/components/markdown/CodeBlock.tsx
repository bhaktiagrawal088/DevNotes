'use client';

import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export default function CodeBlock({ code, language = 'text' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative my-5 overflow-hidden rounded-xl border border-gray-800 bg-[#0d1117] font-mono text-sm shadow-xl">
      {/* Code Header Bar */}
      <div className="flex items-center justify-between border-b border-gray-800/80 bg-[#161b22] px-4 py-2 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-blue-400" />
          <span className="font-semibold text-gray-300 uppercase tracking-wider">{language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md bg-gray-800/80 hover:bg-gray-700 px-2.5 py-1 text-xs text-gray-300 hover:text-white transition-colors border border-gray-700/60"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Body */}
      <div className="p-4 overflow-x-auto text-gray-200 leading-relaxed font-mono text-xs sm:text-sm">
        <pre>
          <code>{code.trim()}</code>
        </pre>
      </div>
    </div>
  );
}
