/**
 * RAGAV BUILDERS — Portfolio Hover-Video Controller
 * Keeps static architectural images crisp on load (preload="none"), cross-fades
 * and plays the corresponding /videos/*.mp4 clip on mouseenter with subtle
 * cinematic zoom (GSAP when available, CSS fallback otherwise), resets cleanly
 * on mouseleave, and provides an inline tap-to-preview toggle on touch devices.
 */
(() => {
  'use strict';

  const containers = document.querySelectorAll('.project-thumb--hover-video');
  if (!containers.length) return;

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const supportsFineHover =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const FADE_MS = 450;

  function setMediaZoom(img, video, scaleValue, instant) {
    if (prefersReducedMotion || instant) {
      if (window.gsap) {
        window.gsap.killTweensOf([img, video], 'scale');
        window.gsap.set([img, video], { scale: scaleValue });
      } else {
        if (img) img.style.transform = `scale(${scaleValue})`;
        if (video) video.style.transform = `scale(${scaleValue})`;
      }
      return;
    }

    if (window.gsap) {
      window.gsap.killTweensOf([img, video], 'scale');
      window.gsap.to([img, video], {
        scale: scaleValue,
        duration: scaleValue > 1 ? 0.9 : 0.65,
        ease: 'power3.out',
        overwrite: 'auto'
      });
    } else {
      if (img) img.style.transform = `scale(${scaleValue})`;
      if (video) video.style.transform = `scale(${scaleValue})`;
    }
  }

  function setMediaOpacity(img, video, showVideo) {
    const imgTarget = showVideo ? 0 : 1;
    const vidTarget = showVideo ? 1 : 0;

    if (window.gsap && !prefersReducedMotion) {
      window.gsap.killTweensOf([img, video], 'opacity');
      window.gsap.to(img, {
        opacity: imgTarget,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto'
      });
      window.gsap.to(video, {
        opacity: vidTarget,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    } else {
      if (img) img.style.opacity = String(imgTarget);
      if (video) video.style.opacity = String(vidTarget);
    }
  }

  containers.forEach((box) => {
    const img = box.querySelector('.project-thumb-img');
    const video = box.querySelector('.project-thumb-video');
    const touchBtn = box.querySelector('.project-touch-toggle');
    if (!img || !video) return;

    // Guarantee clean initial state: static image visible, video paused at t=0
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.pause();
    try { video.currentTime = 0; } catch (_) {}

    if (window.gsap && !prefersReducedMotion) {
      img.style.transition = 'none';
      video.style.transition = 'none';
    }

    const state = {
      active: false,
      resetTimer: null,
      readyListener: null
    };

    function clearPending() {
      if (state.resetTimer) {
        clearTimeout(state.resetTimer);
        state.resetTimer = null;
      }
      if (state.readyListener) {
        video.removeEventListener('canplay', state.readyListener);
        video.removeEventListener('playing', state.readyListener);
        state.readyListener = null;
      }
    }

    function updateTouchUi(playing) {
      if (!touchBtn) return;
      touchBtn.setAttribute('aria-pressed', String(playing));
      const icon = touchBtn.querySelector('.project-touch-icon');
      const label = touchBtn.querySelector('.project-touch-label');
      if (icon) icon.textContent = playing ? '❚❚' : '▶';
      if (label) label.textContent = playing ? 'Pause' : 'Preview';
    }

    function revealVideoWhenReady() {
      if (!state.active) return;
      box.classList.add('is-video-active');
      setMediaOpacity(img, video, true);
    }

    function startInlinePlayback() {
      if (prefersReducedMotion) return;
      clearPending();
      state.active = true;
      box.classList.add('is-hover-zoom');
      setMediaZoom(img, video, 1.06, false);
      updateTouchUi(true);

      if (video.readyState >= 2) {
        revealVideoWhenReady();
      } else {
        state.readyListener = () => {
          state.readyListener = null;
          revealVideoWhenReady();
        };
        video.addEventListener('canplay', state.readyListener, { once: true });
        video.addEventListener('playing', state.readyListener, { once: true });
      }

      try {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              if (state.active) revealVideoWhenReady();
            })
            .catch(() => {
              if (state.active) {
                box.classList.remove('is-video-active');
                setMediaOpacity(img, video, false);
                updateTouchUi(false);
              }
            });
        }
      } catch (_) {
        box.classList.remove('is-video-active');
        setMediaOpacity(img, video, false);
        updateTouchUi(false);
      }
    }

    function stopInlinePlayback() {
      clearPending();
      state.active = false;
      box.classList.remove('is-hover-zoom', 'is-video-active');
      setMediaOpacity(img, video, false);
      setMediaZoom(img, video, 1, false);
      updateTouchUi(false);

      try {
        video.pause();
      } catch (_) {}

      // Reset playback position invisibly once the static image has faded back in
      state.resetTimer = setTimeout(() => {
        state.resetTimer = null;
        if (!state.active) {
          try { video.currentTime = 0; } catch (_) {}
        }
      }, FADE_MS);
    }

    // Desktop mouse hover on the image frame itself
    box.addEventListener('mouseenter', () => {
      if (!supportsFineHover) return;
      startInlinePlayback();
    });

    box.addEventListener('mouseleave', () => {
      if (!supportsFineHover) return;
      stopInlinePlayback();
    });

    // Touch / mobile inline preview toggle button (stops propagation so modal stays separate)
    if (touchBtn) {
      touchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (state.active) {
          stopInlinePlayback();
        } else {
          // Stop any other active inline preview on touch screens for memory efficiency
          containers.forEach((other) => {
            if (other !== box && typeof other.__stopHoverVideo === 'function') {
              other.__stopHoverVideo();
            }
          });
          startInlinePlayback();
        }
      });
    }

    box.__stopHoverVideo = stopInlinePlayback;
  });
})();
