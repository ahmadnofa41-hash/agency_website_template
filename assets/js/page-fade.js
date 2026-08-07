// page-fade.js
// Simple GSAP entrance animation for static pages (404, privacy, terms)

if (typeof gsap !== 'undefined') {
  gsap.fromTo('.gsap-fade-up',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
  );
}
