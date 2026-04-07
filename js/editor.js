/**
 * Editor controller.
 * Manages the split-pane editor, live preview, localStorage, and example loading.
 */
const Editor = (() => {
  const STORAGE_KEY = 'slide-deck-markdown';
  let previewIndex = 0;
  let previewSlides = [];

  function init() {
    const input = document.getElementById('markdown-input');
    const btnPresent = document.getElementById('btn-present');
    const btnExample = document.getElementById('btn-load-example');
    const btnPrev = document.getElementById('btn-prev-preview');
    const btnNext = document.getElementById('btn-next-preview');

    // Load saved content
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      input.value = saved;
    }

    // Live preview on input
    input.addEventListener('input', () => {
      localStorage.setItem(STORAGE_KEY, input.value);
      updatePreview();
    });

    // Present button
    btnPresent.addEventListener('click', () => {
      if (input.value.trim()) Presenter.start();
    });

    // Load example
    btnExample.addEventListener('click', loadExample);

    // Preview navigation
    btnPrev.addEventListener('click', () => {
      if (previewIndex > 0) {
        previewIndex--;
        showPreviewSlide();
      }
    });
    btnNext.addEventListener('click', () => {
      if (previewIndex < previewSlides.length - 1) {
        previewIndex++;
        showPreviewSlide();
      }
    });

    // Initial preview
    updatePreview();
  }

  function updatePreview() {
    const input = document.getElementById('markdown-input');
    const md = input.value;
    if (!md.trim()) {
      document.getElementById('preview-container').innerHTML =
        '<div class="preview-empty">Start typing to see your slides</div>';
      document.getElementById('preview-slide-counter').textContent = '0 / 0';
      previewSlides = [];
      previewIndex = 0;
      return;
    }
    previewSlides = SlideParser.parse(md);
    if (previewIndex >= previewSlides.length) {
      previewIndex = Math.max(0, previewSlides.length - 1);
    }
    showPreviewSlide();
  }

  function showPreviewSlide() {
    const container = document.getElementById('preview-container');
    const counter = document.getElementById('preview-slide-counter');
    if (previewSlides.length === 0) {
      container.innerHTML = '<div class="preview-empty">Start typing to see your slides</div>';
      counter.textContent = '0 / 0';
      return;
    }
    const slide = previewSlides[previewIndex];
    container.innerHTML = `<div class="preview-slide"><div class="slide-content">${slide.html}</div></div>`;
    counter.textContent = `${previewIndex + 1} / ${previewSlides.length}`;

    // Show transition badge
    if (slide.transition && slide.transition !== 'fade') {
      const badge = document.createElement('div');
      badge.className = 'transition-badge';
      badge.textContent = slide.transition;
      container.querySelector('.preview-slide').appendChild(badge);
    }
  }

  async function loadExample() {
    const input = document.getElementById('markdown-input');
    try {
      const resp = await fetch('example.md');
      if (resp.ok) {
        input.value = await resp.text();
      } else {
        input.value = getDefaultExample();
      }
    } catch {
      input.value = getDefaultExample();
    }
    localStorage.setItem(STORAGE_KEY, input.value);
    previewIndex = 0;
    updatePreview();
  }

  function getDefaultExample() {
    return `<!-- transition: fade -->
<!-- notes: Welcome the audience and introduce yourself -->
# Welcome to Slide Deck

A simple, beautiful presentation tool

Write your slides in **Markdown**

---

<!-- transition: slide -->
<!-- notes: Explain the key features briefly -->
# Features

- Write slides in Markdown
- Multiple transition effects
- Speaker notes
- Elapsed & countdown timer
- Fullscreen mode
- Auto-saves your work

---

<!-- transition: zoom -->
# Markdown Support

You can use all your favorite Markdown:

- **Bold** and *italic* text
- \`inline code\` and code blocks
- [Links](https://example.com)
- ~~Strikethrough~~
- Nested lists
  - Like this one
  - And this

---

<!-- transition: flip -->
<!-- notes: Show the code block rendering -->
# Code Blocks

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));
\`\`\`

---

<!-- transition: slide -->
# Transitions

Each slide can have its own transition:

- \`fade\` — Smooth crossfade
- \`slide\` — Horizontal slide
- \`zoom\` — Zoom in/out
- \`flip\` — 3D card flip

Set with \`<!-- transition: type -->\`

---

<!-- transition: fade -->
<!-- notes: Wrap up and invite questions -->
# Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Arrow Keys | Navigate |
| Space / Enter | Next slide |
| F | Fullscreen |
| S | Speaker notes |
| T | Timer settings |
| Esc | Exit |

---

<!-- transition: zoom -->
# Thank You!

Press **Present** to try it out`;
  }

  // Auto-init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return { loadExample };
})();
