/* ==========================================================================
   RAGAV BUILDERS — SCROLL-SCRUBBED CINEMATIC HERO CONTROLLER
   Inspected source asset: assets/bgvideo_clean.mp4 (1280x720, 20.125s, 24fps,
   483 all-intra keyframes, muted +faststart). Strictly paused at frame 0 on load —
   driven 100% by visitor scroll progress with bidirectional RAF-coalesced seeking,
   ultra-smooth damping, ImageBitmap fallback, and full cleanup.
   ========================================================================== */

(() => {
  function initHeroModule() {
    const openingContainer = document.getElementById('openingCinema');
    const heroSection = document.getElementById('hero');
    const heroStage =
      (openingContainer && openingContainer.querySelector('.rb-hero__stage')) ||
      (heroSection && heroSection.querySelector('.rb-hero__stage')) ||
      document.querySelector('.rb-hero__stage');
    const heroVideo = document.getElementById('heroBgVideo');
    const heroCanvas = document.getElementById('heroScrubCanvas');
    if (!heroSection || !heroVideo) return;
    const progressHost = openingContainer || heroSection;

    function setFallbackActive(flag) {
      heroSection.classList.toggle('rb-hero--fallback', flag);
      if (openingContainer) {
        openingContainer.classList.toggle('rb-hero--fallback', flag);
      }
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 768px)');
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isLowDataMode = Boolean(connection && connection.saveData);
    const effectiveNet = connection && connection.effectiveType ? String(connection.effectiveType) : '';

    const SEEK_WATCHDOG_MS = 95;
    const DAMPING_DESKTOP = 0.42;
    const DAMPING_MOBILE = 0.52;
    const PROGRESS_SNAP_EPSILON = 0.001;
    const TIME_EPSILON_DESKTOP = 0.016;
    const TIME_EPSILON_MOBILE = 0.032;
    const MAX_END_OFFSET_SEC = 0.04;
    const FRAME_CACHE_BUCKETS = 120;

    let prefersReducedMotion = motionQuery.matches;
    let isMobileViewport = mobileQuery.matches;
    let isMetadataReady = false;
    let hasRefreshedScrollTrigger = false;
    let videoDuration = 0;
    let targetProgress = 0;
    let smoothedProgress = 0;
    let lastRequestedSeekTime = -1;
    let isSeeking = false;
    let seekTimer = null;
    let seekStartedAt = 0;
    let rafId = null;
    let isDestroyed = false;

    const frameCache = new Map();
    const canCaptureBitmaps =
      typeof window.createImageBitmap === 'function' &&
      Boolean(heroCanvas && heroCanvas.getContext) &&
      !isLowDataMode;
    const canvasCtx = canCaptureBitmaps ? heroCanvas.getContext('2d', { alpha: false }) : null;

    const ac = typeof window.AbortController === 'function' ? new window.AbortController() : null;
    const listenOpts = ac ? { signal: ac.signal } : undefined;

    function enforcePausedState() {
      heroVideo.removeAttribute('autoplay');
      heroVideo.removeAttribute('loop');
      heroVideo.autoplay = false;
      heroVideo.loop = false;
      if (!heroVideo.paused) {
        heroVideo.pause();
      }
    }

    function updateProgressUi(progress) {
      progressHost.style.setProperty('--rb-hero-progress', progress.toFixed(4));
      if (heroStage) {
        heroStage.classList.toggle('is-intro-silver', progress < 0.05);
      }
      heroVideo.classList.toggle('is-scrub-started', progress > 0.002);
    }

    function getSafeDuration() {
      if (!isMetadataReady || !videoDuration) return 0;
      const maxSeekable =
        heroVideo.seekable && heroVideo.seekable.length > 0
          ? heroVideo.seekable.end(heroVideo.seekable.length - 1)
          : videoDuration;
      const usable = Math.min(videoDuration, maxSeekable > 0 ? maxSeekable : videoDuration);
      return Math.max(0.05, usable - MAX_END_OFFSET_SEC);
    }

    function canSeekVideo() {
      return (
        !isDestroyed &&
        !prefersReducedMotion &&
        isMetadataReady &&
        videoDuration > 0 &&
        heroVideo.seekable &&
        heroVideo.seekable.length > 0
      );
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

    function hideBridgeCanvas() {
      if (heroCanvas) {
        heroCanvas.classList.remove('is-active');
      }
    }

    function syncCanvasResolution() {
      if (!heroCanvas || !heroVideo.videoWidth || !heroVideo.videoHeight) return;
      if (heroCanvas.width !== heroVideo.videoWidth || heroCanvas.height !== heroVideo.videoHeight) {
        heroCanvas.width = heroVideo.videoWidth;
        heroCanvas.height = heroVideo.videoHeight;
      }
    }

    function captureCurrentFrameToCache() {
      if (!canCaptureBitmaps || !canvasCtx || prefersReducedMotion || isMobileViewport) return;
      if (heroVideo.readyState < 2 || !heroVideo.videoWidth) return;
      const safeDuration = getSafeDuration();
      if (!safeDuration) return;

      const norm = Math.max(0, Math.min(1, heroVideo.currentTime / safeDuration));
      const bucket = Math.round(norm * FRAME_CACHE_BUCKETS);
      if (frameCache.has(bucket)) return;

      window
        .createImageBitmap(heroVideo)
        .then((bitmap) => {
          if (isDestroyed) {
            bitmap.close();
            return;
          }
          if (frameCache.size > FRAME_CACHE_BUCKETS + 4) {
            const oldestKey = frameCache.keys().next().value;
            const oldestBmp = frameCache.get(oldestKey);
            frameCache.delete(oldestKey);
            if (oldestBmp && typeof oldestBmp.close === 'function') oldestBmp.close();
          }
          frameCache.set(bucket, bitmap);
        })
        .catch(() => null);
    }

    function drawNearestCachedFrame(normProgress) {
      if (!canCaptureBitmaps || !canvasCtx || frameCache.size === 0) return false;
      const targetBucket = Math.round(normProgress * FRAME_CACHE_BUCKETS);
      let bestBucket = -1;
      let bestDist = 7;

      frameCache.forEach((_bmp, key) => {
        const dist = Math.abs(key - targetBucket);
        if (dist < bestDist) {
          bestDist = dist;
          bestBucket = key;
        }
      });

      if (bestBucket === -1) return false;
      const bmp = frameCache.get(bestBucket);
      if (!bmp) return false;

      syncCanvasResolution();
      canvasCtx.drawImage(bmp, 0, 0, heroCanvas.width, heroCanvas.height);
      heroCanvas.classList.add('is-active');
      return true;
    }

    function performSeek(targetTime) {
      isSeeking = true;
      seekStartedAt = performance.now();
      lastRequestedSeekTime = targetTime;
      if (seekTimer !== null) window.clearTimeout(seekTimer);
      seekTimer = window.setTimeout(() => {
        clearSeekLock();
        ensureRafRunning();
      }, SEEK_WATCHDOG_MS);

      try {
        heroVideo.currentTime = targetTime;
      } catch (_err) {
        clearSeekLock();
      }
    }

    function stepScrub() {
      rafId = null;
      if (isDestroyed || prefersReducedMotion || !canSeekVideo()) return;

      const safeDuration = getSafeDuration();
      const baseDamping = isMobileViewport ? DAMPING_MOBILE : DAMPING_DESKTOP;
      const timeEpsilon = isMobileViewport ? TIME_EPSILON_MOBILE : TIME_EPSILON_DESKTOP;

      const deltaProgress = targetProgress - smoothedProgress;
      const damping = Math.abs(deltaProgress) > 0.12 ? Math.max(baseDamping, 0.65) : baseDamping;
      smoothedProgress += deltaProgress * damping;

      if (Math.abs(targetProgress - smoothedProgress) <= PROGRESS_SNAP_EPSILON) {
        smoothedProgress = targetProgress;
      }

      const desiredTime = Math.max(0, Math.min(safeDuration, smoothedProgress * safeDuration));
      const actualDiff = Math.abs(heroVideo.currentTime - desiredTime);
      const pendingDiff = Math.abs(lastRequestedSeekTime - desiredTime);

      if (!isSeeking && actualDiff > timeEpsilon && (lastRequestedSeekTime < 0 || pendingDiff > timeEpsilon * 0.5)) {
        performSeek(desiredTime);
      } else if (isSeeking && performance.now() - seekStartedAt > 115) {
        drawNearestCachedFrame(smoothedProgress);
      }

      const stillInterpolating = Math.abs(targetProgress - smoothedProgress) > PROGRESS_SNAP_EPSILON;
      const needsFinalSnap = Math.abs(heroVideo.currentTime - targetProgress * safeDuration) > timeEpsilon;

      if (stillInterpolating || needsFinalSnap || isSeeking) {
        rafId = window.requestAnimationFrame(stepScrub);
      }
    }

    function ensureRafRunning() {
      if (!isDestroyed && rafId === null && !prefersReducedMotion && canSeekVideo()) {
        rafId = window.requestAnimationFrame(stepScrub);
      }
    }

    function markVideoReady() {
      enforcePausedState();
      if (Number.isFinite(heroVideo.duration) && heroVideo.duration > 0) {
        videoDuration = heroVideo.duration;
        isMetadataReady = true;
        syncCanvasResolution();
        if (!hasRefreshedScrollTrigger && window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
          hasRefreshedScrollTrigger = true;
          window.ScrollTrigger.refresh();
        }
      }
      if (heroVideo.readyState >= 2) {
        setFallbackActive(false);
        heroVideo.classList.add('is-ready');
        heroVideo.classList.toggle('is-scrub-started', targetProgress > 0.002);
        captureCurrentFrameToCache();
      }
      if (canSeekVideo() && targetProgress > 0) {
        ensureRafRunning();
      } else if (canSeekVideo() && targetProgress === 0 && heroVideo.currentTime > 0.05) {
        performSeek(0);
      }
    }

    function setTargetProgress(progress) {
      if (isDestroyed) return;
      const clamped = Math.max(0, Math.min(1, Number(progress) || 0));
      targetProgress = clamped;
      updateProgressUi(clamped);

      if (prefersReducedMotion) return;

      heroVideo.classList.toggle('is-scrubbing', clamped > 0 && clamped < 1);
      if (canSeekVideo()) {
        ensureRafRunning();
      }
    }

    enforcePausedState();
    updateProgressUi(0);

    heroVideo.addEventListener('loadedmetadata', markVideoReady, listenOpts);
    heroVideo.addEventListener('loadeddata', markVideoReady, listenOpts);
    heroVideo.addEventListener('canplay', markVideoReady, listenOpts);
    heroVideo.addEventListener('canplaythrough', markVideoReady, listenOpts);

    heroVideo.addEventListener(
      'seeked',
      () => {
        clearSeekLock();
        hideBridgeCanvas();
        captureCurrentFrameToCache();
        ensureRafRunning();
      },
      listenOpts
    );

    heroVideo.addEventListener(
      'play',
      () => {
        // Never allow background autoplay — scrolling owns playback position strictly.
        heroVideo.pause();
      },
      listenOpts
    );

    heroVideo.addEventListener(
      'error',
      () => {
        stopRaf();
        clearSeekLock();
        hideBridgeCanvas();
        setFallbackActive(true);
        heroVideo.classList.remove('is-scrubbing');
      },
      listenOpts
    );

    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopRaf();
        clearSeekLock();
        hideBridgeCanvas();
        enforcePausedState();
        targetProgress = 0;
        smoothedProgress = 0;
        updateProgressUi(0);
        if (heroVideo.readyState >= 1) {
          try {
            heroVideo.currentTime = 0;
          } catch (_err) {
            /* ignore seek before metadata */
          }
        }
      }
    };

    const handleViewportChange = (e) => {
      isMobileViewport = e.matches;
    };

    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', handleMotionChange, listenOpts);
      mobileQuery.addEventListener('change', handleViewportChange, listenOpts);
    }

    const shouldDeferVideo =
      isLowDataMode || (isMobileViewport && (effectiveNet === '2g' || effectiveNet === 'slow-2g'));

    if (shouldDeferVideo) {
      heroVideo.preload = 'none';
      setFallbackActive(true);
    } else if (heroVideo.readyState >= 1) {
      markVideoReady();
    } else {
      try {
        heroVideo.load();
      } catch (_err) {
        /* ignore load guard */
      }
    }

    window.__rbHeroVideoCtrl = {
      setTargetProgress,
      isScrubbing: () => targetProgress > 0 && targetProgress < 1,
      getVideoMetrics: () => ({
        duration: videoDuration,
        ready: canSeekVideo(),
        width: heroVideo.videoWidth || 0,
        height: heroVideo.videoHeight || 0,
        cachedFrames: frameCache.size
      }),
      destroy: () => {
        isDestroyed = true;
        stopRaf();
        clearSeekLock();
        hideBridgeCanvas();
        frameCache.forEach((bmp) => {
          if (bmp && typeof bmp.close === 'function') bmp.close();
        });
        frameCache.clear();
        if (ac) ac.abort();
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroModule, { once: true });
  } else {
    initHeroModule();
  }
})();
