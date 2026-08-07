// animations.js
// GSAP + ScrollTrigger animations for all pages.
// Requires: gsap, ScrollTrigger, lenis (loaded before this script).

if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Sync ScrollTrigger with Lenis smooth scroll
  if (typeof lenis !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Fade up on scroll — add class .gsap-fade-up to any element
  document.querySelectorAll('.gsap-fade-up').forEach((el) => {
    gsap.fromTo(el,
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' }
      }
    );
  });

  // Staggered fade up — add class .gsap-stagger-container with .gsap-stagger-item children
  document.querySelectorAll('.gsap-stagger-container').forEach((container) => {
    gsap.fromTo(container.querySelectorAll('.gsap-stagger-item'),
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: container, start: 'top 80%', toggleActions: 'play none none reverse' }
      }
    );
  });

  // Hero entrance animation
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    gsap.fromTo(heroContent.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out', delay: 0.2, clearProps: 'transform' }
    );
  }

  // Service fan cards — staggered entrance with hover z-index management
  const fanGrid = document.querySelector('.services-fan-animate');
  if (fanGrid) {
    const cards = fanGrid.querySelectorAll('.service-image-card');
    const total = cards.length;

    const resetZIndex = () => cards.forEach((c, i) => (c.style.zIndex = total - i));
    resetZIndex();

    gsap.fromTo(cards,
      { y: 100, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: fanGrid, start: 'top 80%', toggleActions: 'play none none reverse' }
      }
    );

    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => (card.style.zIndex = total + 10));
      card.addEventListener('mouseleave', () => setTimeout(resetZIndex, 420));
    });
  }

  // Process Tabs — cinematic transitions
  const processTabs   = document.querySelectorAll('.process-tab');
  const processSlides = document.querySelectorAll('.process-slide');
  const tabIndicator  = document.querySelector('.process-tab-indicator');
  let currentIndex = 0;
  let isAnimating  = false;

  function moveIndicator(tab) {
    if (!tabIndicator) return;
    const wrapper  = tab.parentElement;
    const wrapperPad = parseFloat(getComputedStyle(wrapper).paddingLeft) || 4;
    tabIndicator.style.width     = tab.offsetWidth + 'px';
    tabIndicator.style.transform = `translateX(${tab.offsetLeft - wrapperPad}px)`;
  }

  const firstTab = document.querySelector('.process-tab.active');
  if (firstTab) moveIndicator(firstTab);

  function switchSlide(nextIndex) {
    if (isAnimating || nextIndex === currentIndex) return;
    isAnimating = true;

    const dir      = nextIndex > currentIndex ? 1 : -1;
    const outSlide = processSlides[currentIndex];
    const inSlide  = processSlides[nextIndex];

    const outImg = outSlide.querySelector('.macbook-screen-img');
    const outH3  = outSlide.querySelector('.macbook-screen-overlay h3');
    const outP   = outSlide.querySelector('.macbook-screen-overlay p');

    const inImg  = inSlide.querySelector('.macbook-screen-img');
    const inH3   = inSlide.querySelector('.macbook-screen-overlay h3');
    const inP    = inSlide.querySelector('.macbook-screen-overlay p');

    // Update tabs immediately
    processTabs[currentIndex].classList.remove('active');
    processTabs[nextIndex].classList.add('active');
    moveIndicator(processTabs[nextIndex]);

    // Make incoming slide visible underneath (both visible during transition)
    inSlide.classList.add('active');

    // Set incoming start states (content inside screen only)
    gsap.set(inImg, { opacity: 0 });
    gsap.set(inH3,  { y: 60, opacity: 0 });
    gsap.set(inP,   { x: 120 * dir, opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        outSlide.classList.remove('active');
        gsap.set([outImg, outH3, outP, inImg, inH3, inP], { clearProps: 'all' });
        currentIndex = nextIndex;
        isAnimating  = false;
      }
    });

    // OUTGOING: bg fades, title drops down, desc slides out
    tl.to(outImg, { opacity: 0, duration: 0.35, ease: 'power2.in' }, 0);
    tl.to(outH3,  { y: 40, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0);
    tl.to(outP,   { x: -80 * dir, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0);

    // INCOMING: bg fades in, title rises from bottom, desc slides in from direction
    tl.to(inImg, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.2);
    tl.to(inH3,  { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' }, 0.3);
    tl.to(inP,   { x: 0, opacity: 1, duration: 0.70, ease: 'power3.out' }, 0.4);
  }

  if (processTabs.length && processSlides.length) {
    processTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => switchSlide(index));
    });
  }

  // Scroll animation for process section header
  const processSection = document.querySelector('.process-section');
  if (processSection) {
    const tabsWrapper = processSection.querySelector('.process-tabs-wrapper');
    if (tabsWrapper) {
      gsap.fromTo(tabsWrapper,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: processSection, start: 'top 75%' }
        }
      );
    }
  }

} else {
  console.warn('animations.js: GSAP or ScrollTrigger not loaded.');
}
