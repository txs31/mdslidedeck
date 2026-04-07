/**
 * Slide renderer.
 * Takes parsed slides and renders them into the DOM with transitions.
 */
const SlideRenderer = (() => {
  let slides = [];
  let currentIndex = 0;
  let container = null;

  function init(containerEl) {
    container = containerEl;
  }

  function render(parsedSlides) {
    slides = parsedSlides;
    container.innerHTML = '';
    slides.forEach((slide, i) => {
      const div = document.createElement('div');
      div.className = 'slide' + (i === 0 ? ' active' : '');
      div.dataset.index = i;
      div.dataset.transition = slide.transition;
      div.innerHTML = `<div class="slide-content">${slide.html}</div>`;
      container.appendChild(div);
    });
    currentIndex = 0;
    updateCounter();
    updateProgress();
  }

  function goTo(index, direction) {
    if (index < 0 || index >= slides.length || index === currentIndex) return;

    const oldSlide = container.querySelector('.slide.active');
    const newSlide = container.children[index];
    if (!oldSlide || !newSlide) return;

    const transition = newSlide.dataset.transition || 'fade';
    const dir = direction || (index > currentIndex ? 'forward' : 'backward');

    // Remove all transition classes
    oldSlide.classList.remove('active', 'exit-left', 'exit-right', 'exit-zoom', 'exit-flip');
    newSlide.classList.remove('enter-left', 'enter-right', 'enter-zoom', 'enter-flip');

    // Apply transition
    switch (transition) {
      case 'slide':
        if (dir === 'forward') {
          oldSlide.classList.add('exit-left');
          newSlide.classList.add('enter-right');
        } else {
          oldSlide.classList.add('exit-right');
          newSlide.classList.add('enter-left');
        }
        break;
      case 'zoom':
        oldSlide.classList.add('exit-zoom');
        newSlide.classList.add('enter-zoom');
        break;
      case 'flip':
        oldSlide.classList.add('exit-flip');
        newSlide.classList.add('enter-flip');
        break;
      case 'fade':
      default:
        // Fade is handled by CSS opacity transition on .active
        break;
    }

    // Activate new slide after a frame to trigger CSS transitions
    requestAnimationFrame(() => {
      newSlide.classList.add('active');
      // Clean up old transition classes after animation
      setTimeout(() => {
        oldSlide.classList.remove('exit-left', 'exit-right', 'exit-zoom', 'exit-flip');
        newSlide.classList.remove('enter-left', 'enter-right', 'enter-zoom', 'enter-flip');
      }, 500);
    });

    currentIndex = index;
    updateCounter();
    updateProgress();
  }

  function next() {
    if (currentIndex < slides.length - 1) {
      goTo(currentIndex + 1, 'forward');
    }
  }

  function prev() {
    if (currentIndex > 0) {
      goTo(currentIndex - 1, 'backward');
    }
  }

  function getCurrentIndex() {
    return currentIndex;
  }

  function getSlideCount() {
    return slides.length;
  }

  function getCurrentNotes() {
    return slides[currentIndex]?.notes || '';
  }

  function updateCounter() {
    const counter = document.getElementById('slide-counter');
    if (counter) counter.textContent = `${currentIndex + 1} / ${slides.length}`;
  }

  function updateProgress() {
    const fill = document.getElementById('progress-fill');
    if (fill) {
      const pct = slides.length > 1 ? (currentIndex / (slides.length - 1)) * 100 : 100;
      fill.style.width = pct + '%';
    }
  }

  return { init, render, next, prev, goTo, getCurrentIndex, getSlideCount, getCurrentNotes };
})();
