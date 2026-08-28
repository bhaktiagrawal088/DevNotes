import TurndownService from 'turndown';

const turndownService = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  emDelimiter: '*',
  bulletListMarker: '-',
});

// Preserve custom styling elements if present (underlines, marks, colored spans)
turndownService.addRule('preserveCustomTags', {
  filter: (node) => {
    const tag = node.nodeName.toLowerCase();
    return ['u', 'mark', 'sub', 'sup'].includes(tag) || (tag === 'span' && node.hasAttribute('style'));
  },
  replacement: (content, node) => {
    const element = node as HTMLElement;
    return element.outerHTML || content;
  },
});

export function convertHtmlToMarkdown(html: string): string {
  try {
    if (!html || !html.trim()) return '';
    const markdown = turndownService.turndown(html);
    return markdown;
  } catch (error) {
    console.warn('HTML to Markdown conversion failed, falling back to plain text:', error);
    return '';
  }
}
