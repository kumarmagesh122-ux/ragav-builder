/* ==========================================================================
   RAGAV BUILDERS — INDEPENDENT HERO VIDEO & SCRUB CONTROLLER
   Self-contained controller exposing window.__rbHeroVideoCtrl for
   GSAP ScrollTrigger progress-linked scrubbing with RAF damping,
   sparse-keyframe seek gating, and poster fallback on errors.
   ========================================================================== */

(() => {
  function initHeroModule() {
    const heroVideo = document.getElementById('heroBgVideo');
    if (!heroVideo) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SEEK_WATCHDOG_MS = 150;
    const LERP_FACTOR = 0.14;
    const EPSILON_SEC = 0.015;
    const ACTIVE_THRESHOLD = 0.008;

    let isMetadataReady = false;
    let videoDuration = 0;
    let isScrubActive = false;
    let targetProgress = 0;
    let smoothedTime = 0;
    let isSeeking = false;
    let seekTimer = null;
    let rafId = null;

    function syncPlayState() {
      heroVideo.classList.toggle('is-paused', heroVideo.paused);
    }

    function markVideoReady() {
      heroVideo.classList.add('is-ready');
      if (Number.isFinite(heroVideo.duration) && heroVideo.duration > 0) {
        videoDuration = heroVideo.duration;
        isMetadataReady = true;
      }
    }

    function clearSeekLock() {
      isSeeking = false;
      if (seekTimer !== null) {
        window.clearTimeout(seekTimer);
        seekTimer = null;
      }
    }

    function stopRaf() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function canSeekVideo() {
      return (
        !prefersReducedMotion &&
        isMetadataReady &&
        videoDuration > 0 &&
        heroVideo.seekable &&
        heroVideo.seekable.length > 0
      );
    }

    function stepScrub() {
      rafId = null;

      if (!isScrubActive || !canSeekVideo()) {
        return;
      }

      const maxSeekable = heroVideo.seekable.end(heroVideo.seekable.length - 1);
      const safeDuration = Math.min(videoDuration, maxSeekable > 0 ? maxSeekable : videoDuration);
      const targetTime = Math.max(0, Math.min(safeDuration - 0.05, targetProgress * (safeDuration - 0.05)));
      const delta = targetTime - smoothedTime;

      smoothedTime += delta * LERP_FACTOR;

      if (Math.abs(targetTime - smoothedTime) <= EPSILON_SEC) {
        smoothedTime = targetTime;
      }

      if (!isSeeking && Math.abs(heroVideo.currentTime - smoothedTime) > EPSILON_SEC) {
        isSeeking = true;
        if (seekTimer !== null) window.clearTimeout(seekTimer);
        seekTimer = window.setTimeout(clearSeekLock, SEEK_WATCHDOG_MS);
        try {
          heroVideo.currentTime = smoothedTime;
        } catch (_err) {
          clearSeekLock();
        }
      }

      if (isScrubActive && (Math.abs(targetTime - smoothedTime) > EPSILON_SEC || isSeeking)) {
        rafId = window.requestAnimationFrame(stepScrub);
      }
    }

    function ensureRafRunning() {
      if (rafId === null && isScrubActive && canSeekVideo()) {
        rafId = window.requestAnimationFrame(stepScrub);
      }
    }

    function setTargetProgress(progress) {
      if (prefersReducedMotion) return;

      const clamped = Math.max(0, Math.min(1, Number(progress) || 0));
      targetProgress = clamped;

      if (clamped >= ACTIVE_THRESHOLD) {
        if (!isScrubActive) {
          isScrubActive = true;
          heroVideo.classList.add('is-scrubbing');
          smoothedTime = Number.isFinite(heroVideo.currentTime) ? heroVideo.currentTime : 0;
          if (!heroVideo.paused) {
            heroVideo.pause();
          }
        }
        ensureRafRunning();
      } else if (isScrubActive) {
        isScrubActive = false;
        heroVideo.classList.remove('is-scrubbing');
        stopRaf();
        clearSeekLock();
        if (heroVideo.paused) {
          const resumeAttempt = heroVideo.play();
          if (resumeAttempt && typeof resumeAttempt.catch === 'function') {
            resumeAttempt.catch(() => syncPlayState());
          }
        }
      }
    }

    heroVideo.addEventListener('loadedmetadata', markVideoReady);
    heroVideo.addEventListener('loadeddata', markVideoReady, { once: true });
    heroVideo.addEventListener('canplay', markVideoReady, { once: true });
    heroVideo.addEventListener('seeked', () => {
      clearSeekLock();
      ensureRafRunning();
    });
    heroVideo.addEventListener('error', () => {
      stopRaf();
      clearSeekLock();
      heroVideo.classList.remove('is-ready');
      heroVideo.classList.remove('is-scrubbing');
    });
    heroVideo.addEventListener('play', syncPlayState);
    heroVideo.addEventListener('pause', syncPlayState);

    if (heroVideo.readyState >= 1) {
      markVideoReady();
    }

    if (prefersReducedMotion) {
      heroVideo.pause();
    } else {
      const playAttempt = heroVideo.play();
      if (playAttempt && typeof playAttempt.catch === 'function') {
        playAttempt.catch(() => syncPlayState());
      }
    }

    syncPlayState();

    window.__rbHeroVideoCtrl = {
      setTargetProgress,
      isScrubbing: () => isScrubActive,
      destroy: () => {
        stopRaf();
        clearSeekLock();
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroModule);
  } else {
    initHeroModule();
  }
})();
