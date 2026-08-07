// hero.js
// Hero section typewriter placeholder + search button — index.html

document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('.hero-search input');
  const btn   = document.querySelector('.hero-search button');

  if (!input || !btn) return;

  // Typewriter Placeholder
  const phrases = [
    'Best tools for remote team collaboration',
    'How to rank on AI-powered search engines',
    'Content strategy for B2B SaaS brands',
    'Agency services for growing startups',
    'How to improve website conversion rate',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let isPaused    = false;
  let timerId     = null;

  const SPEED_TYPE   = 55;
  const SPEED_DELETE = 30;
  const PAUSE_END    = 1800;
  const PAUSE_START  = 400;

  function tick() {
    if (isPaused) return;

    const phrase = phrases[phraseIndex];

    if (!isDeleting) {
      charIndex++;
      input.setAttribute('placeholder', phrase.slice(0, charIndex));

      if (charIndex === phrase.length) {
        timerId = setTimeout(() => {
          isDeleting = true;
          tick();
        }, PAUSE_END);
        return;
      }
    } else {
      charIndex--;
      input.setAttribute('placeholder', phrase.slice(0, charIndex));

      if (charIndex === 0) {
        isDeleting  = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        timerId = setTimeout(tick, PAUSE_START);
        return;
      }
    }

    timerId = setTimeout(tick, isDeleting ? SPEED_DELETE : SPEED_TYPE);
  }

  // Pause when user focuses/types, resume when input is cleared and blurred
  input.addEventListener('focus', () => {
    isPaused = true;
    clearTimeout(timerId);
  });

  input.addEventListener('blur', () => {
    if (input.value.trim() === '') {
      isPaused    = false;
      isDeleting  = false;
      charIndex   = 0;
      tick();
    }
  });

  // Kick off
  timerId = setTimeout(tick, PAUSE_START);

  // Send button animation
  btn.addEventListener('click', () => {
    if (btn.classList.contains('is-sending')) return;
    btn.classList.add('is-sending');
    setTimeout(() => btn.classList.remove('is-sending'), 380);
  });
});
