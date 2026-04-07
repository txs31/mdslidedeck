<p align="center">
  <img src="https://img.shields.io/badge/zero-dependencies-brightgreen?style=flat-square" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/build-none_needed-blue?style=flat-square" alt="No Build">
  <img src="https://img.shields.io/badge/license-MIT-orange?style=flat-square" alt="MIT License">
  <img src="https://img.shields.io/badge/vanilla-HTML%2FCSS%2FJS-yellow?style=flat-square" alt="Vanilla Stack">
</p>

<h1 align="center">Slide Deck</h1>

<p align="center">
  <strong>A minimal, beautiful presentation tool powered by Markdown.</strong><br>
  Write your slides in Markdown. Present them in style. No build tools. No dependencies. Just open and go.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/transitions-fade%20%C2%B7%20slide%20%C2%B7%20zoom%20%C2%B7%20flip-blueviolet?style=for-the-badge" alt="Transitions">
</p>

---

## Features

| Feature | Description |
|---|---|
| **Split-pane editor** | Write Markdown on the left, see your slides rendered live on the right |
| **4 transition styles** | `fade`, `slide`, `zoom`, `flip` — configurable per slide |
| **Speaker notes** | Add private notes to any slide, toggle with `S` during presentation |
| **Dual timer** | Elapsed mode (counts up) or countdown mode with color warnings |
| **Fullscreen** | Immersive presentation mode with keyboard and touch navigation |
| **Auto-save** | Your work is saved to `localStorage` automatically |
| **Mobile-friendly** | Swipe navigation on touch devices |
| **Zero config** | No npm, no webpack, no frameworks. Just HTML, CSS, and JS |

---

## Quick Start

**Option 1 — Just open the file**
```bash
open index.html
```
> Note: The "Load Example" button requires a local server to fetch `example.md`.

**Option 2 — With a local server** (recommended)
```bash
# Python
python3 -m http.server 8080

# Ruby
ruby -run -e httpd . -p 8080

# Then open http://localhost:8080
```

---

## Writing Slides

Slides are written in standard **Markdown**, separated by `---` on its own line.

Add per-slide metadata using HTML comments:

```markdown
<!-- transition: zoom -->
<!-- notes: This is only visible in the speaker notes panel -->
# My Slide Title

Your content here with **bold**, *italic*, `code`, and more.

---

<!-- transition: flip -->
# Next Slide

- Bullet points
- [Links](https://example.com)
- ~~Strikethrough~~

---

# Code Example

```javascript
function hello() {
  console.log("Hello, world!");
}
`` `
```

> Remove the space in the closing code fence above — it's there to avoid formatting issues in this README.

---

## Supported Markdown

| Syntax | Result |
|---|---|
| `# Heading` through `######` | H1 through H6 |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `***bold italic***` | ***bold italic*** |
| `` `inline code` `` | `inline code` |
| `~~strikethrough~~` | ~~strikethrough~~ |
| `[text](url)` | Hyperlinks |
| `![alt](url)` | Images |
| `> blockquote` | Blockquotes |
| ` ``` ` code blocks | Fenced code blocks |
| `- item` or `* item` | Unordered lists (nested) |
| `1. item` | Ordered lists (nested) |

---

## Transitions

Set the transition for any slide by adding a comment at the top:

```markdown
<!-- transition: fade -->
```

| Transition | Effect |
|---|---|
| `fade` | Smooth crossfade *(default)* |
| `slide` | Horizontal slide left/right |
| `zoom` | Zoom in/out |
| `flip` | 3D card flip |

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Arrow Right` / `Space` / `Enter` | Next slide |
| `Arrow Left` / `Backspace` | Previous slide |
| `Arrow Up` / `Arrow Down` | Navigate slides |
| `F` | Toggle fullscreen |
| `S` | Toggle speaker notes |
| `T` | Timer settings |
| `Esc` | Exit presentation / close modal |

**Touch:** Swipe left/right to navigate on mobile and tablets.

---

## Timer

The presentation timer has two modes, toggled by pressing `T`:

**Elapsed Mode**
Counts up from `00:00`. Great for tracking how long you've been presenting.

**Countdown Mode**
Set a target duration in minutes. The timer provides visual warnings:
- **Yellow** at 2 minutes remaining
- **Red pulse** at 1 minute remaining
- Stops at `00:00`

---

## Project Structure

```
slide-deck/
├── index.html          # Single-page app entry point
├── css/
│   └── styles.css      # All styling, transitions, themes
├── js/
│   ├── parser.js       # Markdown to HTML parser + metadata extraction
│   ├── renderer.js     # Slide rendering engine + CSS transitions
│   ├── presenter.js    # Navigation, timer, notes, fullscreen
│   └── editor.js       # Editor UI, live preview, localStorage
├── example.md          # 8-slide demo deck
├── LICENSE             # MIT License
└── README.md
```

---

## Browser Support

Works in all modern browsers:
- Chrome / Edge 80+
- Firefox 75+
- Safari 13+
- Mobile Safari / Chrome for Android

---

## License

[MIT](LICENSE) — use it however you want.

---

<p align="center">
  Built with vanilla HTML, CSS, and JS.<br>
  No frameworks were harmed in the making of this project.
</p>
