// leadership.js
// Cinematic leadership section interaction — about.html

document.addEventListener('DOMContentLoaded', () => {
  const navItems      = document.querySelectorAll('.leadership-nav-item');
  const descriptions  = document.querySelectorAll('.leadership-desc');
  const videoWrappers = document.querySelectorAll('.leadership-video-wrapper');
  const section       = document.querySelector('.leadership-cinematic');

  if (!section || !navItems.length) return;

  // Helper: get the currently active video element
  function getActiveVideo() {
    const activeWrapper = document.querySelector('.leadership-video-wrapper.active');
    return activeWrapper ? activeWrapper.querySelector('video') : null;
  }

  // Play a video from the start
  function playVideo(video) {
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  }

  // Pause a video and reset to start
  function resetVideo(video) {
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  }

  // Navigation click: switch active member and restart that video
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const index = item.getAttribute('data-index');

      // Pause & reset the currently playing video
      resetVideo(getActiveVideo());

      // Swap active classes
      navItems.forEach(nav => nav.classList.remove('active'));
      descriptions.forEach(desc => desc.classList.remove('active'));
      videoWrappers.forEach(wrapper => wrapper.classList.remove('active'));

      item.classList.add('active');
      document.querySelector(`.leadership-desc[data-index="${index}"]`).classList.add('active');
      document.querySelector(`.leadership-video-wrapper[data-index="${index}"]`).classList.add('active');

      // Play the new active video from the start
      playVideo(getActiveVideo());
    });
  });

  // IntersectionObserver: play active video when section enters view,
  // pause & reset when section leaves view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const activeVideo = getActiveVideo();
      if (entry.isIntersecting) {
        playVideo(activeVideo);
      } else {
        resetVideo(activeVideo);
      }
    });
  }, {
    threshold: 0.25
  });

  observer.observe(section);
});
