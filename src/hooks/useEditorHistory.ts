'use client';

import { useState, useCallback, useRef } from 'react';
import { convertHtmlToMarkdown } from '@/lib/clipboard-utils';

export function useEditorHistory(initialContent: string) {
  const [content, setContentState] = useState(initialContent);
  const historyRef = useRef<string[]>([]);
  const redoRef = useRef<string[]>([]);
  const lastContentRef = useRef<string>(initialContent);

  // Update content and push previous state to history stack
  const setContent = useCallback((newVal: string | ((prev: string) => string)) => {
    setContentState((prev) => {
      const nextVal = typeof newVal === 'function' ? newVal(prev) : newVal;
      if (nextVal !== prev) {
        historyRef.current.push(prev);
        if (historyRef.current.length > 50) historyRef.current.shift();
        redoRef.current = []; // Clear redo stack on new edit
        lastContentRef.current = nextVal;
      }
      return nextVal;
    });
  }, []);

  const handleUndo = useCallback(() => {
    if (historyRef.current.length > 0) {
      const lastState = historyRef.current.pop()!;
      setContentState((currentVal) => {
        redoRef.current.push(currentVal);
        lastContentRef.current = lastState;
        return lastState;
      });
    }
  }, []);

  const handleRedo = useCallback(() => {
    if (redoRef.current.length > 0) {
      const nextState = redoRef.current.pop()!;
      setContentState((currentVal) => {
        historyRef.current.push(currentVal);
        lastContentRef.current = nextState;
        return nextState;
      });
    }
  }, []);

  // Keyboard listener for Ctrl+Z and Ctrl+Y / Ctrl+Shift+Z
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z' || e.key === 'Z') {
          if (e.shiftKey) {
            e.preventDefault();
            handleRedo();
          } else {
            e.preventDefault();
            handleUndo();
          }
        } else if (e.key === 'y' || e.key === 'Y') {
          e.preventDefault();
          handleRedo();
        }
      }
    },
    [handleUndo, handleRedo]
  );

  // Smart Paste Handler for Rich Clipboard HTML (Websites, Word, Docs)
  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLTextAreaElement>, textareaRef: React.RefObject<HTMLTextAreaElement>) => {
      const htmlData = e.clipboardData.getData('text/html');
      if (htmlData && htmlData.trim()) {
        const convertedMarkdown = convertHtmlToMarkdown(htmlData);
        if (convertedMarkdown && convertedMarkdown.trim()) {
          e.preventDefault();
          const textarea = textareaRef.current;
          if (!textarea) {
            setContent((prev) => prev + '\n' + convertedMarkdown);
            return;
          }

          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          const currentText = lastContentRef.current;
          const newText = currentText.substring(0, start) + convertedMarkdown + currentText.substring(end);

          setContent(newText);

          setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + convertedMarkdown.length, start + convertedMarkdown.length);
          }, 0);
        }
      }
    },
    [setContent]
  );

  return {
    content,
    setContent,
    setContentDirectly: setContentState,
    handleUndo,
    handleRedo,
    handleKeyDown,
    handlePaste,
    canUndo: historyRef.current.length > 0,
    canRedo: redoRef.current.length > 0,
  };
}
