/**
 * Presenter controller.
 * Handles keyboard/touch navigation, fullscreen, timer, speaker notes.
 */
const Presenter = (() => {
  let timerInterval = null;
  let timerSeconds = 0;
  let timerMode = 'elapsed'; // 'elapsed' or 'countdown'
  let countdownTotal = 0;
  let timerRunning = false;
  let touchStartX = 0;

  function start() {
    document.getElementById('editor-view').classList.add('hidden');
    document.getElementById('presenter-view').classList.remove('hidden');

    const container = document.getElementById('slides-container');
    SlideRenderer.init(container);
    const markdown = document.getElementById('markdown-input').value;
    const slides = SlideParser.parse(markdown);
    SlideRenderer.render(slides);

    bindKeys();
    bindTouch();
    bindButtons();
    resetTimer();
    startTimer();
  }

  function exit() {
    stopTimer();
    unbindKeys();
    unbindTouch();
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }
    document.getElementById('presenter-view').classList.add('hidden');
    document.getElementById('editor-view').classList.remove('hidden');
  }

  // Keyboard
  function onKeyDown(e) {
    switch (e.key) {
      case 'ArrowRight':
      case ' ':
      case 'Enter':
        e.preventDefault();
        SlideRenderer.next();
        updateNotes();
        break;
      case 'ArrowLeft':
      case 'Backspace':
        e.preventDefault();
        SlideRenderer.prev();
        updateNotes();
        break;
      case 'ArrowUp':
        e.preventDefault();
        SlideRenderer.prev();
        updateNotes();
        break;
      case 'ArrowDown':
        e.preventDefault();
        SlideRenderer.next();
        updateNotes();
        break;
      case 'f':
      case 'F':
        toggleFullscreen();
        break;
      case 's':
      case 'S':
        toggleNotes();
        break;
      case 't':
      case 'T':
        showTimerModal();
        break;
      case 'Escape':
        const modal = document.getElementById('timer-modal');
        if (!modal.classList.contains('hidden')) {
          modal.classList.add('hidden');
        } else if (document.fullscreenElement) {
          // Let browser handle fullscreen exit
        } else {
          exit();
        }
        break;
    }
  }

  function bindKeys() { document.addEventListener('keydown', onKeyDown); }
  function unbindKeys() { document.removeEventListener('keydown', onKeyDown); }

  // Touch
  function onTouchStart(e) { touchStartX = e.touches[0].clientX; }
  function onTouchEnd(e) {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) SlideRenderer.next();
      else SlideRenderer.prev();
      updateNotes();
    }
  }

  function bindTouch() {
    const pv = document.getElementById('presenter-view');
    pv.addEventListener('touchstart', onTouchStart, { passive: true });
    pv.addEventListener('touchend', onTouchEnd, { passive: true });
  }
  function unbindTouch() {
    const pv = document.getElementById('presenter-view');
    pv.removeEventListener('touchstart', onTouchStart);
    pv.removeEventListener('touchend', onTouchEnd);
  }

  // Buttons
  function bindButtons() {
    document.getElementById('btn-notes').onclick = toggleNotes;
    document.getElementById('btn-close-notes').onclick = toggleNotes;
    document.getElementById('btn-timer-toggle').onclick = showTimerModal;
    document.getElementById('btn-fullscreen').onclick = toggleFullscreen;
    document.getElementById('btn-exit').onclick = exit;

    document.getElementById('btn-timer-start').onclick = () => {
      const mins = parseInt(document.getElementById('timer-minutes').value) || 15;
      timerMode = 'countdown';
      countdownTotal = mins * 60;
      timerSeconds = countdownTotal;
      timerRunning = true;
      document.getElementById('timer-modal').classList.add('hidden');
      updateTimerDisplay();
    };

    document.getElementById('btn-timer-elapsed').onclick = () => {
      timerMode = 'elapsed';
      timerSeconds = 0;
      timerRunning = true;
      document.getElementById('timer-modal').classList.add('hidden');
      updateTimerDisplay();
    };
  }

  // Fullscreen
  function toggleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.getElementById('presenter-view').requestFullscreen();
    }
  }

  // Notes
  function toggleNotes() {
    const panel = document.getElementById('notes-panel');
    panel.classList.toggle('hidden');
    updateNotes();
  }

  function updateNotes() {
    const notes = SlideRenderer.getCurrentNotes();
    const el = document.getElementById('notes-content');
    el.textContent = notes || 'No notes for this slide.';
  }

  // Timer
  function resetTimer() {
    timerSeconds = 0;
    timerMode = 'elapsed';
    timerRunning = false;
    updateTimerDisplay();
  }

  function startTimer() {
    timerRunning = true;
    timerInterval = setInterval(() => {
      if (!timerRunning) return;
      if (timerMode === 'elapsed') {
        timerSeconds++;
      } else {
        timerSeconds--;
        if (timerSeconds <= 0) {
          timerSeconds = 0;
          timerRunning = false;
        }
      }
      updateTimerDisplay();
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
  }

  function showTimerModal() {
    document.getElementById('timer-modal').classList.toggle('hidden');
  }

  function updateTimerDisplay() {
    const el = document.getElementById('timer-display');
    const secs = Math.abs(timerSeconds);
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

    el.classList.remove('timer-warning', 'timer-danger');
    if (timerMode === 'countdown') {
      if (timerSeconds <= 60) el.classList.add('timer-danger');
      else if (timerSeconds <= 120) el.classList.add('timer-warning');
    }
  }

  return { start, exit };
})();
