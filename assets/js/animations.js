// Ensure GSAP and ScrollTrigger are loaded
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Sync GSAP ScrollTrigger with Lenis
  if (typeof lenis !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Common Animations
  
  // Fade Up Elements
  const fadeUpElements = document.querySelectorAll('.gsap-fade-up');
  fadeUpElements.forEach((el) => {
    gsap.fromTo(el, 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%", // Trigger when top of element is 85% down viewport
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Staggered Fade Up (e.g., for grids or lists)
  const staggerContainers = document.querySelectorAll('.gsap-stagger-container');
  staggerContainers.forEach((container) => {
    const children = container.querySelectorAll('.gsap-stagger-item');
    gsap.fromTo(children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Hero Section specific animations
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    gsap.fromTo(heroContent.children, 
      { y: 30, opacity: 0 }, 
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        stagger: 0.2, 
        ease: "power3.out",
        delay: 0.2 // Wait a bit after load
      }
    );
  }
  // Service Fan Cards - muncul dari bawah smooth dengan stagger
  const fanGrid = document.querySelector('.services-fan-animate');
  if (fanGrid) {
    const cards = fanGrid.querySelectorAll('.service-image-card');

    // Set z-index bertingkat: kartu kiri di atas kartu kanan (kiri menimpa kanan)
    const totalCards = cards.length;
    function resetZIndex() {
      cards.forEach((card, i) => {
        card.style.zIndex = totalCards - i;
      });
    }
    resetZIndex();

    gsap.fromTo(cards,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: fanGrid,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Hover: naikkan z-index kartu yang di-hover, reset saat mouse keluar grid
    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        card.style.zIndex = totalCards + 10;
      });
      card.addEventListener('mouseleave', () => {
        // Delay sedikit supaya transisi CSS selesai dulu baru reset
        setTimeout(resetZIndex, 420);
      });
    });
  }

  // Process Tabs Animation
  const processTabs = document.querySelectorAll('.process-tab');
  const processPanes = document.querySelectorAll('.process-pane');
  const tabIndicator = document.querySelector('.process-tab-indicator');
  const processContainer = document.querySelector('.process-content-container');
  let currentProcessIndex = 0;
  let isAnimating = false;

  // Update container height to match active pane
  function syncContainerHeight(pane) {
    if (!processContainer || !pane) return;
    processContainer.style.height = pane.offsetHeight + 'px';
  }

  // Init indicator position on first tab
  function moveIndicator(tab) {
    if (!tabIndicator) return;
    tabIndicator.style.width = tab.offsetWidth + 'px';
    tabIndicator.style.transform = `translateX(${tab.offsetLeft - (parseFloat(getComputedStyle(tab.parentElement).paddingLeft) || 6)}px)`;
  }

  // Set indicator to active tab on load
  const firstActiveTab = document.querySelector('.process-tab.active');
  if (firstActiveTab) moveIndicator(firstActiveTab);

  // Inisialisasi: semua pane absolute, set posisi & opacity dengan GSAP
  processPanes.forEach((pane, i) => {
    if (i === 0) {
      gsap.set(pane, { xPercent: 0, opacity: 1, autoAlpha: 1 });
    } else {
      gsap.set(pane, { xPercent: 100, opacity: 0, autoAlpha: 0 });
    }
  });

  // Set container height setelah render
  requestAnimationFrame(() => {
    const activePane = processPanes[0];
    if (activePane) syncContainerHeight(activePane);
  });

  if (processTabs.length > 0 && processPanes.length > 0) {
    processTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        if (currentProcessIndex === index || isAnimating) return;
        isAnimating = true;

        const dir = index > currentProcessIndex ? 1 : -1;
        const currentPane = processPanes[currentProcessIndex];
        const nextPane = processPanes[index];

        // Pindahkan indicator
        moveIndicator(tab);

        // Update active class tab
        processTabs[currentProcessIndex].classList.remove('active');
        tab.classList.add('active');

        // Posisikan nextPane di luar layar (arah masuk)
        gsap.set(nextPane, { xPercent: dir * 100, autoAlpha: 1 });

        // Update container height ke tinggi pane berikutnya
        syncContainerHeight(nextPane);

        // Slide keduanya bersamaan
        const tl = gsap.timeline({
          onComplete: () => {
            // Reset pane lama: geser ke luar, sembunyikan
            gsap.set(currentPane, { xPercent: dir * -100, autoAlpha: 0 });
            currentPane.classList.remove('active');
            nextPane.classList.add('active');
            currentProcessIndex = index;
            isAnimating = false;
          }
        });

        // Pane aktif keluar
        tl.to(currentPane, {
          xPercent: dir * -100,
          duration: 0.45,
          ease: 'power2.inOut'
        }, 0);

        // Pane baru masuk
        tl.to(nextPane, {
          xPercent: 0,
          duration: 0.45,
          ease: 'power2.inOut'
        }, 0);
      });
    });
  }
} else {
  console.warn("GSAP or ScrollTrigger not loaded.");
}
