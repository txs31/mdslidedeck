<!-- transition: fade -->
<!-- notes: Welcome the audience and introduce yourself. Take a moment to let people settle in. -->
# Welcome to Slide Deck

A simple, beautiful presentation tool

Write your slides in **Markdown** and present them in style

---

<!-- transition: slide -->
<!-- notes: Walk through each feature briefly. Emphasize that there are zero dependencies. -->
# Features

- Write slides in **Markdown**
- Multiple transition effects per slide
- Speaker notes for each slide
- Elapsed & countdown timer
- Fullscreen presentation mode
- Auto-saves your work to localStorage
- Zero dependencies, zero build tools

---

<!-- transition: zoom -->
<!-- notes: Show examples of each markdown feature as you go through them. -->
# Rich Markdown Support

All the formatting you need:

- **Bold** and *italic* text
- `inline code` for technical terms
- [Clickable links](https://example.com)
- ~~Strikethrough~~ for corrections
- Nested lists
  - Second level
  - Another item
- Blockquotes and images

---

<!-- transition: flip -->
<!-- notes: Point out the syntax highlighting class support. -->
# Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Generate first 10 numbers
for (let i = 0; i < 10; i++) {
  console.log(fibonacci(i));
}
```

---

<!-- transition: slide -->
<!-- notes: Demonstrate each transition live by navigating back and forth between slides. -->
# Transitions

Each slide can have its own transition style:

- `fade` — Smooth crossfade (default)
- `slide` — Horizontal slide animation
- `zoom` — Zoom in/out effect
- `flip` — 3D card flip

Set per slide with an HTML comment:

`<!-- transition: zoom -->`

---

<!-- transition: fade -->
<!-- notes: Demo the timer by pressing T, and show both elapsed and countdown modes. -->
# Timer Modes

**Elapsed Mode**
Counts up from 00:00 so you know how long you've been presenting

**Countdown Mode**
Set a target duration and get visual warnings:
- Yellow at 2 minutes remaining
- Red pulse at 1 minute remaining

Press **T** to configure the timer

---

<!-- transition: slide -->
# Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Arrow Keys | Navigate slides |
| Space / Enter | Next slide |
| Backspace | Previous slide |
| **F** | Toggle fullscreen |
| **S** | Toggle speaker notes |
| **T** | Timer settings |
| **Esc** | Exit presentation |

---

<!-- transition: zoom -->
<!-- notes: Thank the audience. Open the floor for questions. -->
# Get Started

1. Write your Markdown in the editor
2. Use `---` to separate slides
3. Add transitions and notes with HTML comments
4. Click **Present** and go!

> The best presentations are the ones you actually give.

**Thank you!**
