/**
 * Markdown slide parser.
 * Splits markdown on --- separators, extracts per-slide metadata
 * (transition, notes), and converts markdown to HTML.
 */
const SlideParser = (() => {

  function parse(markdown) {
    const raw = markdown.split(/\n---\n/);
    return raw.map((slideText, i) => {
      const meta = extractMeta(slideText);
      const cleanedText = removeMeta(slideText);
      return {
        index: i,
        html: markdownToHtml(cleanedText.trim()),
        transition: meta.transition || 'fade',
        notes: meta.notes || '',
      };
    });
  }

  function extractMeta(text) {
    const meta = {};
    const transitionMatch = text.match(/<!--\s*transition:\s*(\w+)\s*-->/);
    if (transitionMatch) meta.transition = transitionMatch[1];
    const notesMatch = text.match(/<!--\s*notes:\s*([\s\S]*?)\s*-->/);
    if (notesMatch) meta.notes = notesMatch[1].trim();
    return meta;
  }

  function removeMeta(text) {
    return text
      .replace(/<!--\s*transition:\s*\w+\s*-->\n?/g, '')
      .replace(/<!--\s*notes:\s*[\s\S]*?\s*-->\n?/g, '');
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function markdownToHtml(md) {
    const lines = md.split('\n');
    let html = '';
    let inCodeBlock = false;
    let codeContent = '';
    let codeLang = '';
    let inList = false;
    let listType = '';
    let listDepthStack = [];

    function closeAllLists() {
      let closing = '';
      while (listDepthStack.length > 0) {
        const t = listDepthStack.pop();
        closing += t === 'ul' ? '</ul>' : '</ol>';
      }
      if (closing) {
        html += closing;
        inList = false;
        listType = '';
      }
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Code blocks
      if (line.trim().startsWith('```')) {
        if (!inCodeBlock) {
          closeAllLists();
          inCodeBlock = true;
          codeLang = line.trim().slice(3).trim();
          codeContent = '';
        } else {
          const langClass = codeLang ? ` class="language-${escapeHtml(codeLang)}"` : '';
          html += `<pre><code${langClass}>${escapeHtml(codeContent.trimEnd())}</code></pre>`;
          inCodeBlock = false;
          codeLang = '';
        }
        continue;
      }
      if (inCodeBlock) {
        codeContent += (codeContent ? '\n' : '') + line;
        continue;
      }

      // Blank line
      if (line.trim() === '') {
        closeAllLists();
        continue;
      }

      // Headers
      const headerMatch = line.match(/^(#{1,6})\s+(.*)$/);
      if (headerMatch) {
        closeAllLists();
        const level = headerMatch[1].length;
        html += `<h${level}>${inlineMarkdown(headerMatch[2])}</h${level}>`;
        continue;
      }

      // Blockquote
      if (line.trim().startsWith('> ')) {
        closeAllLists();
        html += `<blockquote>${inlineMarkdown(line.trim().slice(2))}</blockquote>`;
        continue;
      }

      // Unordered list
      const ulMatch = line.match(/^(\s*)[*\-+]\s+(.*)$/);
      if (ulMatch) {
        const indent = ulMatch[1].length;
        const content = ulMatch[2];
        handleListItem('ul', indent, content);
        continue;
      }

      // Ordered list
      const olMatch = line.match(/^(\s*)\d+\.\s+(.*)$/);
      if (olMatch) {
        const indent = olMatch[1].length;
        const content = olMatch[2];
        handleListItem('ol', indent, content);
        continue;
      }

      // Image (standalone on its own line)
      const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        closeAllLists();
        html += `<img src="${escapeHtml(imgMatch[2])}" alt="${escapeHtml(imgMatch[1])}">`;
        continue;
      }

      // Paragraph
      closeAllLists();
      html += `<p>${inlineMarkdown(line)}</p>`;
    }

    closeAllLists();
    if (inCodeBlock) {
      html += `<pre><code>${escapeHtml(codeContent.trimEnd())}</code></pre>`;
    }

    return html;

    function handleListItem(type, indent, content) {
      if (!inList) {
        inList = true;
        listType = type;
        listDepthStack.push(type);
        html += type === 'ul' ? '<ul>' : '<ol>';
      } else {
        // Simple nesting: if indent increased, nest deeper
        const currentDepth = listDepthStack.length - 1;
        const targetDepth = Math.floor(indent / 2);

        if (targetDepth > currentDepth) {
          listDepthStack.push(type);
          html += type === 'ul' ? '<ul>' : '<ol>';
        } else if (targetDepth < currentDepth) {
          while (listDepthStack.length - 1 > targetDepth && listDepthStack.length > 1) {
            const t = listDepthStack.pop();
            html += t === 'ul' ? '</ul>' : '</ol>';
          }
        }
      }
      html += `<li>${inlineMarkdown(content)}</li>`;
    }
  }

  function inlineMarkdown(text) {
    // Inline code (must be first to prevent inner parsing)
    text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Images
    text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">');
    // Links
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    // Bold + italic
    text = text.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
    // Bold
    text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    // Italic
    text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');
    // Strikethrough
    text = text.replace(/~~(.+?)~~/g, '<del>$1</del>');
    return text;
  }

  return { parse };
})();
