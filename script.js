/**
 * TRADITIONAL KERALA WEDDING INVITATION SCRIPT
 * Dr Amrutha & Dr Shibin Dev
 */

document.addEventListener("DOMContentLoaded", () => {
  initInvitation();
});

function initInvitation() {
  const config = (typeof WEDDING_CONFIG !== "undefined" ? WEDDING_CONFIG : window.WEDDING_CONFIG) || {};

  // 1. Theme Setup
  initTheme(config.defaultTheme || "kerala-kasavu");

  // 2. Populate Static Details from Config
  populateCoupleDetails(config);

  // 3. Responsive Header & Scroll Spy
  initFloatingHeader();

  // 4. Countdown Timer to Jan 24, 2027 (11:45 AM IST)
  initCountdown(config.weddingDate || "2027-01-24T11:45:00+05:30");

  // 5. Audio Player
  initAudio(config.audio);

  // 6. Floating Jasmine Petals & Golden Sparkles
  initPetalParticles();

  // 7. Lightbox System
  initLightbox();

  // 8. Calendar Generation
  initCalendarButtons(config);

  // 10. Web Share API & Copy Link
  initSharing(config);

  // 11. Wedding Palette Swatches
  initWeddingPalette();
  refreshScrollOffsets();

  // 12. Scroll Cascade Reveal
  initScrollCascade();

  // 13. Horizontal Editorial Gallery Carousel
  initGalleryCarousel();

  // 14. Interactive Beating Love Heart Emblem
  initInvitationHeart();
}

/**
 * Theme Setup
 */
function initTheme(defaultTheme) {
  document.body.setAttribute("data-theme", defaultTheme);
}

/**
 * Populate Couple Information
 */
function populateCoupleDetails(config) {
  const couple = config.couple || {};

  if (couple.monogramHtml) {
    setHTML(".monogram-text", couple.monogramHtml);
    setHTML(".sheet-avatar-circle", couple.monogramHtml);
  } else if (couple.monogram) {
    setText(".monogram-text", couple.monogram);
    setText(".sheet-avatar-circle", couple.monogram);
  }

  setImage(".together-photo", couple.togetherPhoto);

  // Venue (Chethalloor Wedding Ceremony)
  if (config.venue) {
    setText(".venue-name", config.venue.name);
    setText(".venue-address", config.venue.address);
    setText(".venue-airport", config.venue.airportDistance);
    setText(".venue-railway", config.venue.railwayDistance);

    const mapFrameWedding = document.getElementById("google-map-frame-wedding");
    if (mapFrameWedding && config.venue.googleMapsEmbedUrl && mapFrameWedding.getAttribute("src") !== config.venue.googleMapsEmbedUrl) {
      mapFrameWedding.src = config.venue.googleMapsEmbedUrl;
    }

    const directionsBtnWedding = document.getElementById("btn-directions-wedding");
    if (directionsBtnWedding && config.venue.directionsUrl) {
      directionsBtnWedding.href = config.venue.directionsUrl;
    }
  }

  // Reception (Kozhikode Wedding Reception)
  if (config.reception) {
    setText(".reception-venue-name", config.reception.venueName);
    setText(".reception-venue-address", config.reception.venueAddress);
    setText(".reception-airport", config.reception.airportDistance);
    setText(".reception-railway", config.reception.railwayDistance);

    const mapFrameReception = document.getElementById("google-map-frame-reception");
    if (mapFrameReception && config.reception.googleMapsEmbedUrl && mapFrameReception.getAttribute("src") !== config.reception.googleMapsEmbedUrl) {
      mapFrameReception.src = config.reception.googleMapsEmbedUrl;
    }

    const directionsBtnReception = document.getElementById("btn-directions-reception");
    if (directionsBtnReception && config.reception.directionsUrl) {
      directionsBtnReception.href = config.reception.directionsUrl;
    }
  }

  // Update all venue helpline links consistently
  const helplineEls = document.querySelectorAll(".venue-helpline");
  helplineEls.forEach((helplineEl) => {
    const inReception = Boolean(helplineEl.closest("#venue-panel-reception"));
    const source = inReception && config.reception ? config.reception : config.venue;
    if (!source || !source.helplinePhone) return;
    helplineEl.textContent = `${source.helplineName || "Helpdesk"}: ${source.helplinePhone}`;
    if (helplineEl.tagName === "A") {
      helplineEl.href = `tel:${source.helplinePhone.replace(/\s+/g, "")}`;
    }
  });
}

function initCountdown(targetDateStr) {
  const targetDate = new Date(targetDateStr).getTime();
  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMins = document.getElementById("cd-mins");
  const elSecs = document.getElementById("cd-secs");

  let prevDays = null;
  let prevHours = null;
  let prevMins = null;
  let prevSecs = null;
  let timerId = null;

  function triggerTick(el) {
    if (!el) return;
    el.classList.remove("num-tick");
    void el.offsetWidth; // Force CSS reflow to re-trigger bounce animation
    el.classList.add("num-tick");
  }

  function update() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      if (elDays) elDays.textContent = "00";
      if (elHours) elHours.textContent = "00";
      if (elMins) elMins.textContent = "00";
      if (elSecs) elSecs.textContent = "00";
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const sDays = String(days).padStart(2, "0");
    const sHours = String(hours).padStart(2, "0");
    const sMins = String(minutes).padStart(2, "0");
    const sSecs = String(seconds).padStart(2, "0");

    if (sSecs !== prevSecs) {
      if (elSecs) {
        elSecs.textContent = sSecs;
        if (prevSecs !== null) triggerTick(elSecs);
      }
      prevSecs = sSecs;
    }

    if (sMins !== prevMins) {
      if (elMins) {
        elMins.textContent = sMins;
        if (prevMins !== null) triggerTick(elMins);
      }
      prevMins = sMins;
    }

    if (sHours !== prevHours) {
      if (elHours) {
        elHours.textContent = sHours;
        if (prevHours !== null) triggerTick(elHours);
      }
      prevHours = sHours;
    }

    if (sDays !== prevDays) {
      if (elDays) {
        elDays.textContent = sDays;
        if (prevDays !== null) triggerTick(elDays);
      }
      prevDays = sDays;
    }
  }

  update();
  timerId = setInterval(update, 1000);

  // Tactile Spring Bounce on Tile Touch / Click (cleans up class on completion so ambient float resumes)
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".countdown-tile").forEach((tile) => {
    let bounceFallbackTimer = null;
    tile.addEventListener("click", () => {
      if (prefersReducedMotion) return;
      clearTimeout(bounceFallbackTimer);
      tile.classList.remove("tile-tap-bounce");
      void tile.offsetWidth;
      tile.classList.add("tile-tap-bounce");

      const clearBounce = (e) => {
        if (e && e.target !== tile) return;
        tile.classList.remove("tile-tap-bounce");
        tile.removeEventListener("animationend", clearBounce);
        clearTimeout(bounceFallbackTimer);
      };
      tile.addEventListener("animationend", clearBounce);
      bounceFallbackTimer = setTimeout(() => clearBounce(), 560);

      const num = tile.querySelector(".countdown-num");
      if (num) triggerTick(num);
    });
  });
}

/**
 * Audio Player Setup ("Pesamale", trimmed 0:11 to 3:05)
 * Attempts automatic playback from the beginning on page load, and falls back
 * gracefully to starting directly within the first user interaction if blocked.
 */
let audioStartTime = 0.0;
let autoplayUnlockPending = false;
let autoplayBlockedVisual = false;
let userControlledAudio = false;
let hasAudioError = false;
let lastSyncedPlaying = null;
let cleanupAutoplayFallback = () => {};
let refreshScrollOffsets = () => {};

function getAudioTrackTitle() {
  return (window.WEDDING_CONFIG && window.WEDDING_CONFIG.audio && window.WEDDING_CONFIG.audio.title) || "Pesamale";
}

function initAudio(audioConfig) {
  const audioEl = document.getElementById("wedding-audio");
  const musicToggle = document.getElementById("floating-music-toggle");
  if (!audioEl || audioEl.dataset.audioInitialized === "true") return;
  audioEl.dataset.audioInitialized = "true";

  const trackTitle = (audioConfig && audioConfig.title) || getAudioTrackTitle();

  if (audioConfig && typeof audioConfig.startTime === "number") {
    audioStartTime = audioConfig.startTime;
  }

  function setBlockedVisual(blocked) {
    autoplayBlockedVisual = Boolean(blocked);
    if (!musicToggle) return;
    musicToggle.classList.toggle("autoplay-blocked", autoplayBlockedVisual);
    if (autoplayBlockedVisual && audioEl.paused) {
      musicToggle.setAttribute("title", `Tap anywhere to play '${trackTitle}'`);
      musicToggle.setAttribute("data-tooltip", `Tap to play '${trackTitle}'`);
    } else if (audioEl.paused) {
      musicToggle.setAttribute("title", `Play '${trackTitle}' Melody`);
      musicToggle.setAttribute("data-tooltip", `Play '${trackTitle}'`);
    }
  }

  const removeUnlockListeners = () => {
    document.removeEventListener("touchend", handleFirstInteraction, true);
    document.removeEventListener("click", handleFirstInteraction, true);
    document.removeEventListener("keydown", handleFirstInteraction, true);
    autoplayUnlockPending = false;
    setBlockedVisual(false);
  };
  cleanupAutoplayFallback = removeUnlockListeners;

  function cueToStartIfNeeded() {
    if (audioStartTime <= 0 || audioEl.readyState < 1) return;
    try {
      if (audioEl.currentTime < audioStartTime) {
        audioEl.currentTime = audioStartTime;
      }
    } catch (e) {}
  }

  function playFromGestureOrAutoplay(isInitialAutoplay) {
    if (!audioEl.paused || hasAudioError || (userControlledAudio && isInitialAutoplay)) {
      return Promise.resolve(!audioEl.paused);
    }
    cueToStartIfNeeded();
    try {
      const playPromise = audioEl.play();
      if (playPromise !== undefined) {
        return playPromise
          .then(() => {
            removeUnlockListeners();
            syncMusicState(true);
            return true;
          })
          .catch((err) => {
            if (err && err.name === "NotSupportedError") {
              hasAudioError = true;
              removeUnlockListeners();
            }
            syncMusicState(false);
            return false;
          });
      }
      if (!audioEl.paused) {
        removeUnlockListeners();
        syncMusicState(true);
      }
      return Promise.resolve(!audioEl.paused);
    } catch (e) {
      syncMusicState(false);
      return Promise.resolve(false);
    }
  }

  function handleFirstInteraction(event) {
    if (!autoplayUnlockPending || userControlledAudio || hasAudioError) {
      removeUnlockListeners();
      return;
    }

    // If already playing synchronously from an earlier event in this tap, clean up
    if (!audioEl.paused) {
      removeUnlockListeners();
      syncMusicState(true);
      return;
    }

    // Let the floating music button handle clicks on itself via toggleWeddingAudio (prevents play->pause double toggle)
    const target = event.target instanceof Element ? event.target : null;
    if (target && target.closest("#floating-music-toggle")) {
      removeUnlockListeners();
      return;
    }

    // Call audioEl.play() directly and synchronously inside the user interaction event
    playFromGestureOrAutoplay(false);
  }

  function armAutoplayFallback() {
    if (autoplayUnlockPending || userControlledAudio || hasAudioError || !audioEl.paused) return;
    autoplayUnlockPending = true;
    setBlockedVisual(true);
    document.addEventListener("touchend", handleFirstInteraction, { capture: true, passive: true });
    document.addEventListener("click", handleFirstInteraction, { capture: true, passive: true });
    document.addEventListener("keydown", handleFirstInteraction, { capture: true, passive: true });
  }

  // Cue to non-zero start time once metadata/media is ready
  audioEl.addEventListener("loadedmetadata", () => {
    if (audioEl.paused) cueToStartIfNeeded();
  });

  audioEl.addEventListener("canplay", () => {
    if (audioEl.paused) cueToStartIfNeeded();
  });

  // Fallback loop back to start time when audio reaches end (2:54) if native loop isn't active
  audioEl.addEventListener("ended", () => {
    if (audioEl.loop) return;
    try {
      audioEl.currentTime = audioStartTime;
      audioEl.play().catch(() => {});
    } catch (e) {}
  });

  // Handle media loading/decoding errors on both <audio> and final <source> gracefully
  const handleAudioLoadError = () => {
    hasAudioError = true;
    removeUnlockListeners();
    syncMusicState(false);
  };
  audioEl.addEventListener("error", handleAudioLoadError);
  const sources = audioEl.querySelectorAll("source");
  if (sources.length) {
    sources[sources.length - 1].addEventListener("error", handleAudioLoadError);
  }

  // Keep UI synchronized with actual audio element events
  audioEl.addEventListener("play", () => {
    removeUnlockListeners();
    syncMusicState(true);
  });
  audioEl.addEventListener("pause", () => {
    syncMusicState(false);
  });

  if (musicToggle) {
    musicToggle.setAttribute("title", `Play '${trackTitle}' Melody`);
    musicToggle.setAttribute("data-tooltip", `Play '${trackTitle}'`);
    musicToggle.addEventListener("click", () => {
      toggleWeddingAudio(musicToggle);
    });
  }

  // Single autoplay attempt on page load; gracefully arm first-interaction fallback if blocked
  if (!audioConfig || audioConfig.enabled !== false) {
    playFromGestureOrAutoplay(true).then((started) => {
      if (!started && !hasAudioError && !userControlledAudio && audioEl.paused) {
        armAutoplayFallback();
      }
    });
  }
}


/**
 * Continuous Falling Flower Petals Canvas Layer (Reference-Matched Organic Petals)
 * Delicate cherry-blossom, blush-pink, ivory/white, and soft rose petals across all sections
 */
function initPetalParticles() {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotionQuery.matches) return;

  const canvas = document.getElementById("petals-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const rootStyles = getComputedStyle(document.documentElement);
  const readToken = (name, fallback) => rootStyles.getPropertyValue(name).trim() || fallback;

  // Stratified 20-slot floral palette deck: 45% light pink/blush, 30% medium/dusty rose, 15% peach/ivory/white, 10% medium-dark cherry/mauve
  const shadeSpecs = [
    { hex: readToken("--petal-blush", "#F4B6C2"), slots: 4 },
    { hex: readToken("--petal-cherry", "#F7C8D0"), slots: 5 },
    { hex: readToken("--petal-dusty-rose", "#DFA0AD"), slots: 3 },
    { hex: readToken("--petal-medium-rose", "#CC8295"), slots: 3 },
    { hex: readToken("--petal-peach", "#F6D2BE"), slots: 1 },
    { hex: readToken("--petal-ivory", "#FFF1E6"), slots: 1 },
    { hex: readToken("--petal-white", "#FFF8F5"), slots: 1 },
    { hex: readToken("--petal-mauve", "#B96F86"), slots: 1 },
    { hex: readToken("--petal-deep-cherry", "#C65F7D"), slots: 1 }
  ];

  function shadeHex(hex, delta) {
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return hex;
    const clamp = (n) => Math.max(0, Math.min(255, n));
    const r = clamp(parseInt(clean.slice(0, 2), 16) + delta);
    const g = clamp(parseInt(clean.slice(2, 4), 16) + delta);
    const b = clamp(parseInt(clean.slice(4, 6), 16) + delta);
    return `rgb(${r}, ${g}, ${b})`;
  }

  let colorDeck = [];
  let deckCursor = 0;

  function refillColorDeck() {
    colorDeck = [];
    shadeSpecs.forEach((spec) => {
      for (let c = 0; c < spec.slots; c++) {
        colorDeck.push(spec.hex);
      }
    });
    for (let i = colorDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = colorDeck[i];
      colorDeck[i] = colorDeck[j];
      colorDeck[j] = tmp;
    }
    deckCursor = 0;
  }
  refillColorDeck();

  function pickPetalColor() {
    if (deckCursor >= colorDeck.length) {
      refillColorDeck();
    }
    const chosen = colorDeck[deckCursor++];
    const brightnessDelta = Math.round((Math.random() - 0.5) * 12); // Subtle brightness variance
    return shadeHex(chosen, brightnessDelta);
  }

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function syncCanvasSize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  syncCanvasSize();

  function getTargetCount() {
    const base = width < 768
      ? Math.max(14, Math.min(20, Math.round(14 + ((width - 320) * 6) / 440)))
      : Math.max(25, Math.min(38, Math.round(25 + ((width - 768) * 13) / 672)));
    return Math.round(base * 1.1);
  }

  function laneX(laneIdx, total) {
    const laneWidth = width / Math.max(total, 1);
    return laneWidth * (laneIdx + 0.15 + Math.random() * 0.7);
  }

  function createPetal(initialSpread, index = 0, total = 1, laneIdx = index) {
    const isMobile = width < 768;
    const len = 9 + Math.random() * 7; // Cohesive delicate 9..16 CSS px range
    const wide = len * (0.46 + Math.random() * 0.24); // Organic 0.46..0.70 aspect ratio
    const yStart = initialSpread
      ? ((index + 0.15 + Math.random() * 0.7) / Math.max(total, 1)) * (height + 16) - 8
      : -len - Math.random() * 14;
    const spinSign = index % 2 === 0 ? 1 : -1;

    return {
      laneIdx,
      x: laneX(laneIdx, total),
      y: yStart,
      len,
      wide,
      speed: 34 + Math.random() * 16, // Cohesive 34..50 CSS px/s prevents overtake waves & gaps
      driftX: (Math.random() - 0.5) * 6, // Subtle uniform diagonal float
      sway: isMobile ? 14 + Math.random() * 10 : 18 + Math.random() * 14,
      swayFreq: 0.78 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      spin: spinSign * (0.45 + Math.random() * 0.55), // Consistent natural rotation speed
      alpha: 0.52 + Math.random() * 0.28, // Balanced 0.52..0.80 opacity across all shades
      color: pickPetalColor()
    };
  }

  const petals = [];
  function buildShuffledLanes(count) {
    const lanes = Array.from({ length: count }, (_, i) => i);
    for (let i = lanes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = lanes[i];
      lanes[i] = lanes[j];
      lanes[j] = tmp;
    }
    return lanes;
  }

  function syncPetalCount(initialSpread = false) {
    const target = getTargetCount();
    const lanes = buildShuffledLanes(target);
    if (initialSpread || petals.length !== target) {
      petals.length = 0;
      for (let i = 0; i < target; i++) {
        petals.push(createPetal(true, i, target, lanes[i]));
      }
    }
  }
  syncPetalCount(true);

  // Ignore minor height-only URL bar collapse resizes on mobile browsers so petals never flash mid-scroll
  let resizeTimeout;
  window.addEventListener(
    "resize",
    () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const nextW = window.innerWidth;
        const nextH = window.innerHeight;
        if (nextW !== width || Math.abs(nextH - height) > 120) {
          syncCanvasSize();
          syncPetalCount(true);
        }
      }, 180);
    },
    { passive: true }
  );

  let rafId = null;
  let lastTime = 0;
  let animRunning = !document.hidden && !reducedMotionQuery.matches;

  function drawFrame(now) {
    if (!animRunning) return;

    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;

    ctx.clearRect(0, 0, width, height);

    const total = petals.length;
    for (let i = 0; i < total; i++) {
      const p = petals[i];
      p.phase += dt;
      p.y += p.speed * dt;
      p.x += p.driftX * dt;
      p.rotation += p.spin * dt;

      if (p.y > height + 20) {
        petals[i] = createPetal(false, i, total, p.laneIdx);
        continue;
      }

      const drawX = p.x + Math.sin(p.phase * p.swayFreq) * p.sway;
      if (drawX > width + 28) p.x -= width + 40;
      if (drawX < -28) p.x += width + 40;

      ctx.save();
      ctx.translate(drawX, p.y);
      ctx.rotate(p.rotation + Math.cos(p.phase * p.swayFreq) * 0.5);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      // Delicate pointed teardrop/blossom petal via dual quadratic curves
      ctx.beginPath();
      ctx.moveTo(0, -p.len * 0.5);
      ctx.quadraticCurveTo(p.wide, -p.len * 0.12, 0, p.len * 0.5);
      ctx.quadraticCurveTo(-p.wide, -p.len * 0.12, 0, -p.len * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    rafId = requestAnimationFrame(drawFrame);
  }

  function startLoop() {
    if (!animRunning || rafId !== null) return;
    lastTime = 0;
    rafId = requestAnimationFrame(drawFrame);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = 0;
  }

  document.addEventListener("visibilitychange", () => {
    animRunning = !document.hidden && !reducedMotionQuery.matches;
    if (animRunning) {
      startLoop();
    } else {
      stopLoop();
    }
  });

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", (e) => {
      animRunning = !document.hidden && !e.matches;
      if (animRunning) {
        startLoop();
      } else {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
      }
    });
  }

  startLoop();
}

function trapModalTab(modal, e) {
  if (e.key !== "Tab" || !modal || !modal.classList.contains("active")) return;
  const focusable = Array.from(
    modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ).filter((el) => el.offsetParent !== null || el.getClientRects().length > 0);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey) {
    if (document.activeElement === first || !modal.contains(document.activeElement)) {
      e.preventDefault();
      last.focus();
    }
  } else if (document.activeElement === last || !modal.contains(document.activeElement)) {
    e.preventDefault();
    first.focus();
  }
}

function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext && typeof navigator.clipboard.writeText === "function") {
      return Promise.race([
        Promise.resolve().then(() => navigator.clipboard.writeText(text)),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Clipboard timeout")), 150))
      ]).catch(() => fallbackCopyText(text));
    }
  } catch (_) {}
  return fallbackCopyText(text);
}

function fallbackCopyText(text) {
  return new Promise((resolve, reject) => {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "0";
      textarea.style.left = "-9999px";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus({ preventScroll: true });
      textarea.select();
      textarea.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (ok) resolve();
      else reject(new Error("Copy failed"));
    } catch (err) {
      reject(err);
    }
  });
}

function initLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const modalImg = document.getElementById("lightbox-img");
  const modalCaption = document.getElementById("lightbox-caption");
  const counterEl = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  let lastFocused = null;
  let activeGalleryIndex = -1;
  let switchTimer = null;

  const galleryItems = Array.from(document.querySelectorAll(".gallery-photo-frame[data-gallery-index]"))
    .sort((a, b) => Number(a.dataset.galleryIndex) - Number(b.dataset.galleryIndex))
    .map((el) => {
      const img = el.querySelector("img");
      return {
        url: el.dataset.gallerySrc || (img ? img.getAttribute("src") : ""),
        caption: el.dataset.galleryCaption || "",
        alt: img ? img.getAttribute("alt") || "" : ""
      };
    });

  function updateGalleryControls() {
    const isGalleryMode = activeGalleryIndex >= 0 && galleryItems.length > 1;
    [prevBtn, nextBtn, counterEl].forEach((el) => {
      if (!el) return;
      el.classList.toggle("hidden", !isGalleryMode);
      el.setAttribute("aria-hidden", String(!isGalleryMode));
    });
    if (counterEl && isGalleryMode) {
      counterEl.textContent = `${activeGalleryIndex + 1} / ${galleryItems.length}`;
    }
  }

  function preloadAdjacent(idx) {
    if (idx < 0 || galleryItems.length < 2) return;
    [-1, 1].forEach((offset) => {
      const neighbor = galleryItems[(idx + offset + galleryItems.length) % galleryItems.length];
      if (neighbor && neighbor.url) {
        const preloader = new Image();
        preloader.src = neighbor.url;
      }
    });
  }

  function setStagePhoto(url, caption, altText, animateSwitch = false) {
    if (!modalImg) return;
    clearTimeout(switchTimer);

    const applyPhoto = () => {
      modalImg.classList.remove("is-switching", "is-loaded");
      modalImg.alt = altText || caption || "Enlarged view";
      if (modalCaption) modalCaption.textContent = caption || "";
      const markLoaded = () => {
        if (modal && modal.classList.contains("active")) {
          modalImg.classList.add("is-loaded");
        }
      };
      modalImg.onload = markLoaded;
      modalImg.onerror = markLoaded;
      modalImg.src = url;
      if (modalImg.complete) {
        requestAnimationFrame(markLoaded);
      }
    };

    if (animateSwitch) {
      modalImg.classList.add("is-switching");
      switchTimer = setTimeout(applyPhoto, 140);
    } else {
      applyPhoto();
    }
  }

  function stepGallery(delta) {
    if (activeGalleryIndex < 0 || !galleryItems.length) return;
    activeGalleryIndex = (activeGalleryIndex + delta + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeGalleryIndex];
    updateGalleryControls();
    setStagePhoto(item.url, item.caption, item.alt, true);
    preloadAdjacent(activeGalleryIndex);
  }

  window.openLightbox = function (url, caption, galleryIndex = -1) {
    if (!modal || !modalImg) return;
    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const hasExplicitIndex = typeof galleryIndex === "number" && galleryIndex >= 0 && galleryIndex < galleryItems.length;
    activeGalleryIndex = hasExplicitIndex ? galleryIndex : -1;

    const activeItem = activeGalleryIndex >= 0 ? galleryItems[activeGalleryIndex] : null;
    updateGalleryControls();
    setStagePhoto(activeItem ? activeItem.url : url, activeItem ? activeItem.caption : caption, activeItem ? activeItem.alt : caption, false);
    if (activeGalleryIndex >= 0) preloadAdjacent(activeGalleryIndex);

    modal.classList.add("active");
    if (closeBtn) {
      requestAnimationFrame(() => {
        if (modal.classList.contains("active")) closeBtn.focus();
      });
    }
  };

  function close() {
    clearTimeout(switchTimer);
    if (modal) modal.classList.remove("active");
    if (modalImg) modalImg.classList.remove("is-loaded", "is-switching");
    activeGalleryIndex = -1;
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  if (closeBtn) closeBtn.addEventListener("click", close);
  if (prevBtn) prevBtn.addEventListener("click", () => stepGallery(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepGallery(1));

  if (modal) {
    let lbPointerStartX = 0;
    let lbPointerStartY = 0;
    let lbPointerDown = false;
    let lbSuppressClickClose = false;

    modal.addEventListener("click", (e) => {
      if (lbSuppressClickClose) {
        lbSuppressClickClose = false;
        return;
      }
      if (e.target === modal || e.target.id === "lightbox-stage") close();
    });

    // Touch swipe navigation on mobile
    let touchStartX = 0;
    let touchStartY = 0;
    modal.addEventListener(
      "touchstart",
      (e) => {
        if (activeGalleryIndex < 0 || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    modal.addEventListener(
      "touchend",
      (e) => {
        if (activeGalleryIndex < 0 || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepGallery(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    // Mouse/pointer horizontal drag swipe inside lightbox
    modal.addEventListener("mousedown", (e) => {
      if (activeGalleryIndex < 0 || e.button !== 0 || e.target.closest("button")) return;
      lbPointerDown = true;
      lbPointerStartX = e.clientX;
      lbPointerStartY = e.clientY;
    });
    window.addEventListener("mouseup", (e) => {
      if (!lbPointerDown) return;
      lbPointerDown = false;
      const dx = e.clientX - lbPointerStartX;
      const dy = e.clientY - lbPointerStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        lbSuppressClickClose = true;
        stepGallery(dx < 0 ? 1 : -1);
      }
    });
  }

  // Keyboard activation for clickable cards/photos with ARIA button/link roles
  document.querySelectorAll('[role="button"][tabindex="0"], [role="link"][tabindex="0"]').forEach((el) => {
    if (el.tagName === "BUTTON" || el.tagName === "A") return;
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.code === "Enter" || e.code === "NumpadEnter" || e.key === " " || e.code === "Space") {
        e.preventDefault();
        e.stopPropagation();
        el.click();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!modal || !modal.classList.contains("active")) return;
    if (e.key === "Escape") {
      close();
      return;
    }
    if (activeGalleryIndex >= 0) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        stepGallery(1);
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        stepGallery(-1);
        return;
      }
    }
    trapModalTab(modal, e);
  });
}

/**
 * Interactive Share Invitation Modal with WhatsApp, Email & Social Media
 */
function initSharing(config) {
  const modal = document.getElementById("share-modal");
  const closeBtn = document.getElementById("share-modal-close");
  const openButtons = document.querySelectorAll(".btn-open-share, #btn-share-invitation, #btn-share-hero");

  const urlInput = document.getElementById("share-url-input");
  const copyModalLinkBtn = document.getElementById("btn-copy-modal-link");
  const copyFormattedMsgBtn = document.getElementById("btn-copy-formatted-msg");

  const whatsappBtn = document.getElementById("share-whatsapp");
  const emailBtn = document.getElementById("share-email");
  const nativeBtn = document.getElementById("share-native");

  const currentUrl = window.location.href.split("#")[0];
  const shareTitle = "Wedding Invitation: Dr Amrutha & Dr Shibin Dev";
  
  // WhatsApp Formatted Message
  const whatsappMessage = 
`💍 *Wedding Invitation: Dr Amrutha & Dr Shibin Dev*

With our families, we warmly invite you to celebrate our wedding!

🗓️ *Wedding Ceremony*
• Date: Sunday, 24 January 2027
• Muhurtham: 11:45 AM – 12:30 PM
• Sadya: 12:30 PM Onwards
• Venue: Shifa Auditorium, Chethalloor, Kerala
🗺️ Maps: https://maps.app.goo.gl/bYayqTTpTpdBKMPD6

🎉 *Wedding Reception*
• Date: Monday, 25 January 2027
• Time: 04:00 PM Onwards
• Venue: Silver Palace Convention Centre, Velliparamba, Kozhikode, Kerala 673008
🗺️ Maps: https://maps.google.com/?q=Silver+Palace+Convention+Centre+Velliparamba+Kozhikode

✨ *View Invitation:*
${currentUrl}

സ്നേഹത്തോടെ സ്വാഗതം!`;

  // Email Body
  const emailSubject = "Wedding Invitation: Dr Amrutha & Dr Shibin Dev · 24 & 25 January 2027";
  const emailBody = 
`Dear Family & Friends,

With our families, we warmly invite you to celebrate the marriage of Dr Amrutha & Dr Shibin Dev.

• WEDDING CEREMONY
  Date: Sunday, 24 January 2027
  Muhurtham: 11:45 AM – 12:30 PM
  Sadya: 12:30 PM Onwards
  Venue: Shifa Auditorium, Chethallur - Poovathani Road, Chethalloor, Kerala 678583
  Maps: https://maps.app.goo.gl/bYayqTTpTpdBKMPD6

• WEDDING RECEPTION
  Date: Monday, 25 January 2027
  Time: 04:00 PM Onwards
  Venue: Silver Palace Convention Centre, 7V94+Q3P, Velliparamba, Kozhikode, Kerala 673008
  Maps: https://maps.google.com/?q=Silver+Palace+Convention+Centre+Velliparamba+Kozhikode

View Invitation:
${currentUrl}

Your presence and blessings are our greatest gift.

Warm regards,
Dr Amrutha & Dr Shibin Dev
Chethalloor & Kozhikode, Kerala`;

  // Set URL Input value
  if (urlInput) {
    urlInput.value = currentUrl;
  }

  // Pre-configure Links
  const whatsappHref = `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappMessage)}`;
  if (whatsappBtn) {
    whatsappBtn.href = whatsappHref;
  }
  document.querySelectorAll(".btn-whatsapp-direct").forEach((el) => {
    el.href = whatsappHref;
  });

  if (emailBtn) {
    emailBtn.href = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
  }

  let lastShareTrigger = null;

  // Modal Open Function
  function openShareModal() {
    if (!modal) return;
    lastShareTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modal.classList.add("active");
    if (urlInput) {
      setTimeout(() => {
        urlInput.focus();
        urlInput.select();
      }, 100);
    } else if (closeBtn) {
      setTimeout(() => closeBtn.focus(), 100);
    }
  }

  // Modal Close Function
  function closeShareModal() {
    if (!modal) return;
    modal.classList.remove("active");
    if (lastShareTrigger && document.contains(lastShareTrigger)) {
      lastShareTrigger.focus();
      lastShareTrigger = null;
    }
  }

  // Bind Open Buttons
  openButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openShareModal();
    });
  });

  // Close Events
  if (closeBtn) closeBtn.addEventListener("click", closeShareModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeShareModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!modal || !modal.classList.contains("active")) return;
    if (e.key === "Escape") {
      closeShareModal();
    } else {
      trapModalTab(modal, e);
    }
  });

  // Native Share Button
  if (nativeBtn) {
    nativeBtn.addEventListener("click", async () => {
      if (navigator.share) {
        try {
          await navigator.share({
            title: shareTitle,
            text: `💍 Join us in celebrating the wedding of Dr Amrutha and Dr Shibin Dev on Sunday, 24 January 2027 at Shifa Auditorium, Chethalloor, Kerala!`,
            url: currentUrl
          });
          showToast("Invitation shared! ✨");
        } catch (err) {
          // User dismissed native sheet
        }
      } else {
        // Fallback: Copy message
        copyToClipboard(whatsappMessage).then(() => {
          showToast("Invitation message copied! 📋");
        });
      }
    });
  }

  // Copy Link in Modal (Smooth Tactile Inline Animation, No Intrusive Popups)
  if (copyModalLinkBtn) {
    let modalCopyTimer = null;
    copyModalLinkBtn.addEventListener("click", () => {
      copyToClipboard(currentUrl).then(() => {
        const pillBar = document.querySelector(".share-link-pill-bar");
        clearTimeout(modalCopyTimer);

        copyModalLinkBtn.classList.add("copied");
        if (pillBar) pillBar.classList.add("copied-shimmer");

        copyModalLinkBtn.innerHTML = `
          <span class="copy-btn-content">
            <svg class="check-icon w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
            </svg>
            <span class="copy-btn-text">Copied!</span>
          </span>
        `;

        modalCopyTimer = setTimeout(() => {
          copyModalLinkBtn.classList.remove("copied");
          if (pillBar) pillBar.classList.remove("copied-shimmer");
          copyModalLinkBtn.innerHTML = `
            <span class="copy-btn-content">
              <svg class="copy-icon w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
              </svg>
              <span class="copy-btn-text">Copy</span>
            </span>
          `;
        }, 2200);
      }).catch(() => {
        showToast("Could not copy invitation link.");
      });
    });
  }

  // Copy Formatted Message (Smooth Inline State, No Popup)
  if (copyFormattedMsgBtn) {
    let msgCopyTimer = null;
    const textSpan = copyFormattedMsgBtn.querySelector("span");
    const originalText = textSpan ? textSpan.textContent : "Copy Text";
    copyFormattedMsgBtn.addEventListener("click", () => {
      copyToClipboard(whatsappMessage).then(() => {
        clearTimeout(msgCopyTimer);
        if (textSpan) textSpan.textContent = "Copied! ✓";
        copyFormattedMsgBtn.classList.add("opacity-80");
        msgCopyTimer = setTimeout(() => {
          if (textSpan) textSpan.textContent = originalText;
          copyFormattedMsgBtn.classList.remove("opacity-80");
        }, 2000);
      }).catch(() => {
        showToast("Could not copy invitation message.");
      });
    });
  }
}

/**
 * Google Calendar & iCal Generator
 */
function initCalendarButtons(config) {
  const gcalBtn = document.getElementById("btn-add-gcal");
  const icalBtn = document.getElementById("btn-download-ical");

  const title = `Wedding: Dr Amrutha & Dr Shibin Dev`;
  const details = `Wedding of Dr Amrutha & Dr Shibin Dev at Shifa Auditorium, Chethalloor, Kerala. Muhurtham: 11:45 AM – 12:30 PM. Maps: ${config.venue?.directionsUrl || ''}`;
  const location = `${config.venue?.name || 'Shifa Auditorium'}, ${config.venue?.address || 'Chethalloor, Kerala 678583'}`;
  
  // Jan 24, 2027: 11:45 AM to 02:30 PM IST (06:15 to 09:00 UTC)
  const startTime = "20270124T061500Z";
  const endTime = "20270124T090000Z";

  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startTime}/${endTime}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;

  if (gcalBtn) {
    gcalBtn.href = gcalUrl;
  }

  // Also bind to any other calendar buttons across the site
  document.querySelectorAll(".btn-add-gcal").forEach(el => {
    el.setAttribute("href", gcalUrl);
  });

  if (icalBtn) {
    icalBtn.addEventListener("click", () => {
      const icsData = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "BEGIN:VEVENT",
        `SUMMARY:${title}`,
        `DESCRIPTION:${details}`,
        `LOCATION:${location}`,
        `DTSTART:${startTime}`,
        `DTEND:${endTime}`,
        "STATUS:CONFIRMED",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.setAttribute("download", "Wedding-DrAmrutha-DrShibinDev-Jan24-2027.ics");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast("Calendar event downloaded (.ics) 📅");
    });
  }
}


/**
 * Interactive Venue & Maps Toggling Window (Chethalloor Wedding & Kozhikode Reception)
 */
function switchVenueTab(tabName) {
  const weddingTab = document.getElementById("venue-tab-wedding");
  const receptionTab = document.getElementById("venue-tab-reception");
  const weddingPanel = document.getElementById("venue-panel-wedding");
  const receptionPanel = document.getElementById("venue-panel-reception");

  if (!weddingTab || !receptionTab || !weddingPanel || !receptionPanel) return;

  if (tabName === "reception") {
    weddingTab.classList.remove("active");
    weddingTab.setAttribute("aria-selected", "false");
    receptionTab.classList.add("active");
    receptionTab.setAttribute("aria-selected", "true");

    weddingPanel.classList.remove("active");
    receptionPanel.classList.add("active");
  } else {
    receptionTab.classList.remove("active");
    receptionTab.setAttribute("aria-selected", "false");
    weddingTab.classList.add("active");
    weddingTab.setAttribute("aria-selected", "true");

    receptionPanel.classList.remove("active");
    weddingPanel.classList.add("active");
  }
  refreshScrollOffsets();
}
window.switchVenueTab = switchVenueTab;

/**
 * Dedicated Copy Address with tactile button feedback
 */
window.copyAddressText = function (type) {
  const isReception = type === "reception";
  const address = isReception
    ? (window.WEDDING_CONFIG?.reception?.venueAddress
        ? `${window.WEDDING_CONFIG.reception.venueName}, ${window.WEDDING_CONFIG.reception.venueAddress}`
        : "Silver Palace Convention Centre, 7V94+Q3P, Velliparamba, Kozhikode, Kerala 673008")
    : (window.WEDDING_CONFIG?.venue?.address
        ? `${window.WEDDING_CONFIG.venue.name}, ${window.WEDDING_CONFIG.venue.address}`
        : "Shifa Auditorium, Chethallur - Poovathani Road, Chethalloor, Thachanattukara, Kerala 678583");
  const btn = document.getElementById(isReception ? "copy-btn-reception" : "copy-btn-wedding");

  copyToClipboard(address).then(() => {
    showToast("Address copied to clipboard! 📋");
    if (btn) {
      if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
      clearTimeout(btn._copyResetTimer);
      btn.textContent = "Address Copied! ✓";
      btn.classList.add("bg-amber-100", "text-amber-950", "border-amber-400");
      btn._copyResetTimer = setTimeout(() => {
        btn.textContent = btn.dataset.origLabel;
        btn.classList.remove("bg-amber-100", "text-amber-950", "border-amber-400");
      }, 2000);
    }
  }).catch(() => {
    showToast("Could not copy text.");
  });
};

/**
 * Utility: Copy Text to Clipboard & Toast
 */
window.copyText = function (text) {
  copyToClipboard(text).then(() => {
    showToast("Address copied to clipboard! 📋");
    const activeBtn = document.activeElement;
    if (activeBtn && activeBtn.tagName === "BUTTON") {
      if (!activeBtn.dataset.origLabel) activeBtn.dataset.origLabel = activeBtn.textContent;
      clearTimeout(activeBtn._copyResetTimer);
      activeBtn.textContent = "Address Copied! ✓";
      activeBtn._copyResetTimer = setTimeout(() => {
        activeBtn.textContent = activeBtn.dataset.origLabel;
      }, 2000);
    }
  }).catch(() => {
    showToast("Could not copy text.");
  });
};

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3500);
}

function setText(selector, text) {
  document.querySelectorAll(selector).forEach((el) => {
    el.textContent = text;
  });
}

function setHTML(selector, html) {
  document.querySelectorAll(selector).forEach((el) => {
    el.innerHTML = html;
  });
}

function setImage(selector, src) {
  if (!src) return;
  document.querySelectorAll(selector).forEach((el) => {
    if (el.getAttribute("src") !== src) el.src = src;
  });
}


/**
 * Synchronize music control state across the UI
 */
function syncMusicState(isPlaying) {
  const floatingToggle = document.getElementById("floating-music-toggle");
  const trackTitle = getAudioTrackTitle();

  if (floatingToggle) {
    floatingToggle.classList.toggle("playing", isPlaying);
    if (isPlaying) {
      floatingToggle.classList.remove("autoplay-blocked");
    }
    if (lastSyncedPlaying !== isPlaying) {
      floatingToggle.setAttribute("aria-pressed", String(isPlaying));
      floatingToggle.setAttribute(
        "aria-label",
        isPlaying ? "Pause wedding background music" : "Play wedding background music"
      );
      floatingToggle.innerHTML = isPlaying
        ? `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`
        : `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>`;
    }
    floatingToggle.setAttribute(
      "title",
      isPlaying
        ? `Pause '${trackTitle}' Melody`
        : autoplayBlockedVisual
          ? `Tap anywhere to play '${trackTitle}'`
          : `Play '${trackTitle}' Melody`
    );
    floatingToggle.setAttribute(
      "data-tooltip",
      isPlaying
        ? `Pause '${trackTitle}'`
        : autoplayBlockedVisual
          ? `Tap to play '${trackTitle}'`
          : `Play '${trackTitle}'`
    );
  }

  lastSyncedPlaying = isPlaying;
}

/**
 * Tactile micro-animation feedback on music button click (no popups)
 */
function triggerMusicTapFeedback(triggerEl) {
  const el = triggerEl || document.getElementById("floating-music-toggle");
  if (!el) return;
  el.classList.remove("music-tap-active");
  // Force DOM reflow to restart CSS animation cleanly
  void el.offsetWidth;
  el.classList.add("music-tap-active");
  setTimeout(() => {
    el.classList.remove("music-tap-active");
  }, 550);
}

/**
 * Universal toggle for wedding melody
 * Direct, instantaneous HTML5 audio playback
 */
function toggleWeddingAudio(triggerEl) {
  const audioEl = document.getElementById("wedding-audio");
  const trackTitle = getAudioTrackTitle();
  userControlledAudio = true;
  cleanupAutoplayFallback();
  triggerMusicTapFeedback(triggerEl);

  if (!audioEl) return;

  // 1. If currently playing -> pause cleanly
  if (!audioEl.paused) {
    audioEl.pause();
    syncMusicState(false);
    return;
  }

  // 2. Cue to start time only when configured offset is positive; otherwise resume from currentTime
  if (audioStartTime > 0 && audioEl.readyState >= 1) {
    try {
      if (audioEl.currentTime < audioStartTime) {
        audioEl.currentTime = audioStartTime;
      }
    } catch (e) {}
  }

  // 3. Play or resume audio gracefully
  try {
    const playPromise = audioEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          syncMusicState(true);
          if (typeof showToast === "function") {
            showToast(`🎵 Playing: ${trackTitle}`);
          }
        })
        .catch(() => {
          syncMusicState(false);
          if (typeof showToast === "function") {
            showToast("Unable to play background music right now.");
          }
        });
    }
  } catch (e) {
    syncMusicState(false);
  }
}

/**
 * Floating Header Navigation & Scroll Spy
 */
function initFloatingHeader() {
  const siteHeader = document.getElementById("site-header");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const navLinks = document.querySelectorAll(".desktop-nav .nav-item, .mobile-sheet-link");

  if (!siteHeader) return;

  const navSectionIds = new Set(
    Array.from(navLinks)
      .map((l) => (l.getAttribute("href") || "").replace(/^#/, ""))
      .filter(Boolean)
  );
  const trackedSections = Array.from(document.querySelectorAll("section[id]")).filter((sec) =>
    navSectionIds.has(sec.id)
  );

  let isScrollTicking = false;
  let isHeaderScrolled = false;
  let activeSectionId = "hero";
  let cachedSectionOffsets = [];
  let resizeOffsetRaf = null;

  function updateSectionOffsets() {
    cachedSectionOffsets = trackedSections.map((sec) => ({
      id: sec.id,
      top: sec.offsetTop
    }));
  }
  refreshScrollOffsets = updateSectionOffsets;
  updateSectionOffsets();

  window.addEventListener(
    "resize",
    () => {
      if (resizeOffsetRaf) return;
      resizeOffsetRaf = requestAnimationFrame(() => {
        resizeOffsetRaf = null;
        updateSectionOffsets();
      });
    },
    { passive: true }
  );
  window.addEventListener("load", updateSectionOffsets, { passive: true });

  function handleScrollFrame() {
    const scrollY = window.scrollY || window.pageYOffset || 0;

    // Header elevation: only mutate DOM when state changes
    const shouldScrolled = scrollY > 20;
    if (shouldScrolled !== isHeaderScrolled) {
      isHeaderScrolled = shouldScrolled;
      siteHeader.classList.toggle("scrolled", isHeaderScrolled);
    }

    // Active Section Highlight: in-memory lookup without calling sec.offsetTop
    if (cachedSectionOffsets.length && navLinks.length) {
      const scrollPos = scrollY + 140;
      let newSectionId = "hero";
      for (let i = 0; i < cachedSectionOffsets.length; i++) {
        if (cachedSectionOffsets[i].top <= scrollPos) {
          newSectionId = cachedSectionOffsets[i].id;
        }
      }
      if (newSectionId !== activeSectionId) {
        activeSectionId = newSectionId;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${activeSectionId}`);
        });
      }
    }

    isScrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!isScrollTicking) {
        isScrollTicking = true;
        requestAnimationFrame(handleScrollFrame);
      }
    },
    { passive: true }
  );

  // Smooth in-page navigation for links without fighting direct scrollbar dragging
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const hash = this.getAttribute("href");
      if (!hash || hash === "#") return;
      const targetEl = document.querySelector(hash);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        if (window.history.pushState) {
          window.history.pushState(null, null, hash);
        }
      }
    });
  });

  // Close drawer on navigation link or action button click
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = mobileDrawer.classList.toggle("active");
      mobileToggle.classList.toggle("active", isOpen);
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });

    // Close on navigation link or action button click inside drawer
    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileDrawer.classList.remove("active");
        mobileToggle.classList.remove("active");
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });

    // Close when tapping outside
    document.addEventListener("click", (e) => {
      if (!siteHeader.contains(e.target)) {
        mobileDrawer.classList.remove("active");
        mobileToggle.classList.remove("active");
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      }
    });

    // Close on Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileDrawer.classList.contains("active")) {
        mobileDrawer.classList.remove("active");
        mobileToggle.classList.remove("active");
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
        mobileToggle.focus();
      }
    });
  }
}


/**
 * Cinema-Grade Luxury Scroll Cascade Reveal (Optimized with IntersectionObserver)
 * Propagates cascading waterfall reveal to child cards, story folios, and gallery items
 */
function initScrollCascade() {
  try {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealTargets = [];

    function registerTarget(el, mode = "stagger") {
      if (!el || revealTargets.includes(el)) return;
      if (mode === "group") {
        el.classList.add("cascade-group");
      } else if (mode === "scale") {
        if (!el.classList.contains("cascade-scale")) el.classList.add("cascade-scale");
      } else if (!el.classList.contains("story-folio-item") && !el.classList.contains("cascade-stagger") && !el.classList.contains("cascade-scale")) {
        el.classList.add("cascade-stagger");
      }
      revealTargets.push(el);
    }

    // Hero Polaroid on mobile: if stacked below initial fold, wait and reveal as user scrolls into it
    const heroPhoto = document.querySelector(".hero-cascade-photo");
    if (heroPhoto && !prefersReducedMotion && window.innerWidth < 1024) {
      const heroRect = heroPhoto.getBoundingClientRect();
      if (heroRect.top >= window.innerHeight * 0.68) {
        heroPhoto.classList.add("hero-photo-pending");
        if ("IntersectionObserver" in window) {
          const heroPhotoObs = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
                  heroPhoto.classList.add("hero-photo-in");
                  heroPhotoObs.unobserve(heroPhoto);
                }
              });
            },
            { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
          );
          heroPhotoObs.observe(heroPhoto);
        } else {
          heroPhoto.classList.add("hero-photo-in");
        }
      }
    }

    // 1. Invitation Section: Header children & Royal Card inner beats
    registerTarget(document.querySelector("#invitation .max-w-2xl"), "group");
    registerTarget(document.querySelector("#invitation .max-w-5xl > div.bg-white\\/85"), "group");

    // 2. Ceremony Section: Header children, Countdown (inner tile stagger), 3 Detail Cards individually
    registerTarget(document.querySelector("#ceremony .text-center"), "group");
    const ceremonyCountdown = document.querySelector("#ceremony .max-w-lg");
    if (ceremonyCountdown) {
      ceremonyCountdown.classList.add("ceremony-countdown-grid");
      registerTarget(ceremonyCountdown);
    }
    document.querySelectorAll("#ceremony .grid.grid-cols-1.md\\:grid-cols-3 > div").forEach((card) => {
      registerTarget(card);
    });

    // 3. Story Photo Gallery Section: Header, Horizontal Carousel & Controls
    registerTarget(document.querySelector("#story .gallery-header"), "group");
    registerTarget(document.querySelector("#story .gallery-carousel-shell"));
    registerTarget(document.querySelector("#story .gallery-controls-bar"));

    // 4. Events Section: Header children & Twin Folio Cards individually
    registerTarget(document.querySelector("#events .text-center.max-w-2xl"), "group");
    document.querySelectorAll("#events .grid > div").forEach((card) => {
      registerTarget(card);
    });

    // 5. Venue Section: Header children, Segmented Control & Map Card individually
    registerTarget(document.querySelector("#venue .text-center"), "group");
    registerTarget(document.querySelector("#venue .venue-segmented-control"));
    registerTarget(document.querySelector("#venue .venue-card"), "scale");

    // 5b. Wedding Palette Section: Header, Individual Swatches & Selection Bar
    registerTarget(document.querySelector("#palette .palette-header"), "group");
    document.querySelectorAll("#palette .palette-swatch-item").forEach((swatch) => {
      registerTarget(swatch);
    });
    registerTarget(document.querySelector("#palette .palette-selection-wrap"));

    // 6. Closing Section & Footer (sequential child cascades + mirror image un-zoom)
    registerTarget(document.querySelector("#closing .max-w-3xl > p:first-child"));
    registerTarget(document.querySelector("#closing h2"));
    registerTarget(document.querySelector("#closing .font-script"));
    registerTarget(document.querySelector("#closing .my-6"), "scale");
    registerTarget(document.querySelector("#closing .max-w-3xl > p.tracking-\\[2px\\], #closing .max-w-3xl > p.uppercase:last-of-type"));
    registerTarget(document.querySelector("#closing .btn-open-share"));
    registerTarget(document.querySelector("footer .max-w-4xl"), "group");

    // Helper to reveal targets cleanly; staggers simultaneous viewport entries without delaying mobile scroll items
    function revealBatch(elements) {
      elements.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
      elements.forEach((el, idx) => {
        const isGroup = el.classList.contains("cascade-group");
        const delay = elements.length > 1 && !isGroup ? Math.min(idx, 4) * 85 : 0;
        if (delay > 0) {
          el.style.transitionDelay = `${delay}ms`;
          setTimeout(() => {
            el.style.transitionDelay = "";
          }, delay + 950);
        }
        el.classList.add("revealed");
        if (isGroup) {
          setTimeout(() => {
            el.classList.add("cascade-settled");
          }, 1350);
        }
      });
    }

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => {
        el.classList.add("revealed");
        if (el.classList.contains("cascade-group")) el.classList.add("cascade-settled");
      });
      return;
    }

    const initialVisible = [];
    const deferred = [];
    const vpHeight = window.innerHeight || 800;

    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vpHeight * 0.94) {
        initialVisible.push(el);
      } else {
        deferred.push(el);
      }
    });

    if (initialVisible.length) {
      revealBatch(initialVisible);
    }

    // Disconnect observer and idle scroll listener once every element is revealed
    let scrollIdleHandler = null;
    function checkAllRevealedCleanup() {
      const heroDone = !heroPhoto || !heroPhoto.classList.contains("hero-photo-pending") || heroPhoto.classList.contains("hero-photo-in");
      const targetsDone = revealTargets.every((el) => el.classList.contains("revealed"));
      if (heroDone && targetsDone) {
        itemObserver.disconnect();
        if (scrollIdleHandler) {
          window.removeEventListener("scroll", scrollIdleHandler);
          scrollIdleHandler = null;
        }
      }
    }

    const itemObserver = new IntersectionObserver(
      (entries) => {
        const entering = [];
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entering.push(entry.target);
            itemObserver.unobserve(entry.target);
          }
        });
        if (entering.length) {
          revealBatch(entering);
          checkAllRevealedCleanup();
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -36px 0px"
      }
    );

    deferred.forEach((el) => itemObserver.observe(el));
    checkAllRevealedCleanup();

    // Safety sweep on scroll idle to ensure fast flicks or anchor jumps never leave an element hidden
    if (deferred.length || (heroPhoto && heroPhoto.classList.contains("hero-photo-pending"))) {
      let safetyTimer = null;
      scrollIdleHandler = () => {
        clearTimeout(safetyTimer);
        safetyTimer = setTimeout(() => {
          const missed = [];
          const vh = window.innerHeight || 800;
          if (heroPhoto && heroPhoto.classList.contains("hero-photo-pending") && !heroPhoto.classList.contains("hero-photo-in")) {
            if (heroPhoto.getBoundingClientRect().top < vh * 0.95) {
              heroPhoto.classList.add("hero-photo-in");
            }
          }
          revealTargets.forEach((el) => {
            if (!el.classList.contains("revealed")) {
              const r = el.getBoundingClientRect();
              if (r.top < vh * 0.95) {
                missed.push(el);
                itemObserver.unobserve(el);
              }
            }
          });
          if (missed.length) {
            revealBatch(missed);
          }
          checkAllRevealedCleanup();
        }, 110);
      };
      window.addEventListener("scroll", scrollIdleHandler, { passive: true });
    }
  } catch (err) {
    // Progressive fallback: ensure all content stays visible if an unexpected error occurs
    document.documentElement.classList.remove("js-cascade");
  }
}

/**
 * Horizontal Editorial Photo Gallery Carousel
 * True GPU-composited infinite-loop carousel (`translate3d`) with cloned full cycles,
 * identical center spotlight animations for all slides (first through last), strict post-transition
 * silent clone normalization, synchronized arrows/dots/year labels, pointer drag, touch swipe & wheel.
 */
function initGalleryCarousel() {
  const track = document.getElementById("gallery-track");
  const viewport = document.getElementById("gallery-viewport") || track?.parentElement;
  const paginationEl = document.getElementById("gallery-pagination");
  if (!track || !viewport || !paginationEl) return;

  const realSlides = Array.from(track.querySelectorAll(".gallery-slide"));
  const realCount = realSlides.length;
  if (!realCount) return;

  const prevBtns = [document.getElementById("gallery-prev"), document.getElementById("gallery-mobile-prev")].filter(Boolean);
  const nextBtns = [document.getElementById("gallery-next"), document.getElementById("gallery-mobile-next")].filter(Boolean);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Clone one full cycle before and after so rapid multi-step slides or wide swipes never expose a boundary
  const CLONE_COUNT = realCount;

  realSlides.forEach((slide, idx) => {
    slide.dataset.logicalIndex = String(idx);
  });

  function createCloneSlide(sourceSlide, logicalIdx) {
    const clone = sourceSlide.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");
    clone.dataset.clone = "true";
    clone.dataset.logicalIndex = String(logicalIdx);
    const frame = clone.querySelector(".gallery-photo-frame");
    if (frame) {
      frame.removeAttribute("data-gallery-index");
      frame.setAttribute("tabindex", "-1");
    }
    return clone;
  }

  const leadingClones = realSlides.map((slide, idx) => createCloneSlide(slide, idx));
  const trailingClones = realSlides.map((slide, idx) => createCloneSlide(slide, idx));

  const fragBefore = document.createDocumentFragment();
  leadingClones.forEach((clone) => fragBefore.appendChild(clone));
  track.insertBefore(fragBefore, track.firstChild);

  const fragAfter = document.createDocumentFragment();
  trailingClones.forEach((clone) => fragAfter.appendChild(clone));
  track.appendChild(fragAfter);

  const allSlides = Array.from(track.querySelectorAll(".gallery-slide"));
  let currentTrackIdx = CLONE_COUNT; // Start centered on first real slide (2017)
  let currentLogicalIdx = 0;
  let currentX = 0;
  let isTransitioning = false;
  let queuedDelta = 0;
  let queuedLogicalIdx = null;
  let transitionFallbackTimer = null;

  function getLogicalIndex(trackIdx) {
    return (((trackIdx - CLONE_COUNT) % realCount) + realCount) % realCount;
  }

  function getTargetX(trackIdx) {
    const clamped = Math.max(0, Math.min(trackIdx, allSlides.length - 1));
    const slide = allSlides[clamped];
    return -(slide.offsetLeft + slide.offsetWidth / 2 - viewport.clientWidth / 2);
  }

  function getCycleSpan() {
    if (allSlides.length > CLONE_COUNT + realCount) {
      const span = allSlides[CLONE_COUNT + realCount].offsetLeft - allSlides[CLONE_COUNT].offsetLeft;
      if (span > 0) return span;
    }
    return 0;
  }

  function getLiveTranslateX() {
    const computed = getComputedStyle(track).transform;
    if (!computed || computed === "none") return currentX;
    try {
      return new DOMMatrixReadOnly(computed).m41;
    } catch (_) {
      return currentX;
    }
  }

  function getNearestIndexForX(x) {
    const viewportCenterInTrack = -x + viewport.clientWidth / 2;
    let bestIdx = CLONE_COUNT;
    let bestDiff = Infinity;
    for (let i = 0; i < allSlides.length; i++) {
      const slideCenter = allSlides[i].offsetLeft + allSlides[i].offsetWidth / 2;
      const diff = Math.abs(slideCenter - viewportCenterInTrack);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  function setTranslateX(x) {
    currentX = x;
    track.style.transform = `translate3d(${x.toFixed(3)}px, 0, 0)`;
  }

  function applyVisualHighlight(logicalIdx) {
    // Keep matching real + clone slides synced on .is-featured so post-transition swaps are pixel-identical
    allSlides.forEach((slide) => {
      const slideLogical = Number(slide.dataset.logicalIndex);
      slide.classList.toggle("is-featured", slideLogical === logicalIdx);
    });

    const dots = Array.from(paginationEl.querySelectorAll(".gallery-dot"));
    dots.forEach((dot, idx) => {
      const active = idx === logicalIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });

    prevBtns.forEach((btn) => {
      btn.disabled = false;
    });
    nextBtns.forEach((btn) => {
      btn.disabled = false;
    });
  }

  function syncState(trackIdx) {
    const clamped = Math.max(0, Math.min(trackIdx, allSlides.length - 1));
    currentTrackIdx = clamped;
    currentLogicalIdx = getLogicalIndex(clamped);
    applyVisualHighlight(currentLogicalIdx);
  }

  function jumpSilentlyTo(trackIdx) {
    const clamped = Math.max(0, Math.min(trackIdx, allSlides.length - 1));
    track.classList.add("is-instant");
    syncState(clamped);
    setTranslateX(getTargetX(clamped));
    void track.offsetHeight;
    track.classList.remove("is-instant");
  }

  function normalizeIfCloneAfterTransition() {
    if (currentTrackIdx >= CLONE_COUNT && currentTrackIdx < CLONE_COUNT + realCount) {
      return;
    }
    const canonicalIdx = CLONE_COUNT + getLogicalIndex(currentTrackIdx);
    jumpSilentlyTo(canonicalIdx);
  }

  function finalizeTransition() {
    clearTimeout(transitionFallbackTimer);
    if (!isTransitioning) return;
    isTransitioning = false;
    normalizeIfCloneAfterTransition();

    if (queuedLogicalIdx !== null) {
      const targetLogical = queuedLogicalIdx;
      queuedLogicalIdx = null;
      queuedDelta = 0;
      goToLogical(targetLogical);
      return;
    }

    if (queuedDelta !== 0) {
      const nextDelta = queuedDelta;
      queuedDelta = 0;
      stepBy(nextDelta);
    }
  }

  function animateToTrackIndex(targetIdx) {
    const clamped = Math.max(0, Math.min(targetIdx, allSlides.length - 1));
    const destX = getTargetX(clamped);
    const prevX = getLiveTranslateX();

    clearTimeout(transitionFallbackTimer);
    syncState(clamped);

    if (prefersReducedMotion || Math.abs(destX - prevX) < 0.5) {
      isTransitioning = false;
      jumpSilentlyTo(clamped);
      normalizeIfCloneAfterTransition();
      return;
    }

    isTransitioning = true;
    track.classList.remove("is-dragging", "is-instant");
    setTranslateX(destX);

    transitionFallbackTimer = setTimeout(finalizeTransition, 620);
  }

  function stepBy(delta) {
    if (!delta) return;
    // If rapidly approaching outer buffer limits while mid-transition, queue 1 clean step after settle
    if (
      isTransitioning &&
      ((delta < 0 && currentTrackIdx <= 2) || (delta > 0 && currentTrackIdx >= allSlides.length - 3))
    ) {
      queuedDelta = delta > 0 ? 1 : -1;
      return;
    }

    // Never jump mid-transition when inside safe runway; normalize only when already idle on a clone
    if (!isTransitioning && (currentTrackIdx < CLONE_COUNT || currentTrackIdx >= CLONE_COUNT + realCount)) {
      normalizeIfCloneAfterTransition();
    }

    animateToTrackIndex(currentTrackIdx + delta);
  }

  function goToLogical(targetLogical) {
    const currentLogical = getLogicalIndex(currentTrackIdx);
    if (targetLogical === currentLogical && !isTransitioning) {
      animateToTrackIndex(CLONE_COUNT + targetLogical);
      return;
    }

    if (!isTransitioning) {
      normalizeIfCloneAfterTransition();
    } else if (currentTrackIdx <= 2 || currentTrackIdx >= allSlides.length - 3) {
      queuedLogicalIdx = targetLogical;
      queuedDelta = 0;
      return;
    }

    const forwardDiff = (targetLogical - currentLogical + realCount) % realCount;
    const backwardDiff = (currentLogical - targetLogical + realCount) % realCount;

    let targetTrackIdx;
    if (forwardDiff <= backwardDiff) {
      let candidate = currentTrackIdx + forwardDiff;
      if (candidate > allSlides.length - 2) candidate -= realCount;
      targetTrackIdx = candidate;
    } else {
      let candidate = currentTrackIdx - backwardDiff;
      if (candidate < 1) candidate += realCount;
      targetTrackIdx = candidate;
    }

    queuedDelta = 0;
    queuedLogicalIdx = null;
    animateToTrackIndex(targetTrackIdx);
  }

  function buildPagination() {
    paginationEl.innerHTML = "";
    for (let i = 0; i < realCount; i++) {
      const yearText = realSlides[i].querySelector(".gallery-year-label")?.textContent?.trim() || String(i + 1);
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "gallery-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `View ${yearText} photograph (${i + 1} of ${realCount})`);
      dot.addEventListener("click", () => goToLogical(i));
      paginationEl.appendChild(dot);
    }
  }

  track.addEventListener("transitionend", (e) => {
    if (e.target === track && e.propertyName === "transform") {
      finalizeTransition();
    }
  });

  prevBtns.forEach((btn) => btn.addEventListener("click", () => stepBy(-1)));
  nextBtns.forEach((btn) => btn.addEventListener("click", () => stepBy(1)));

  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    }
  });

  // Trackpad two-finger horizontal wheel support
  let lastWheelStepAt = 0;
  viewport.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 16) return;
      e.preventDefault();
      const now = Date.now();
      if (now - lastWheelStepAt < 380) return;
      lastWheelStepAt = now;
      stepBy(e.deltaX > 0 ? 1 : -1);
    },
    { passive: false }
  );

  // Unified Pointer Events for crisp desktop mouse drag + mobile touch swipe
  let activePointerId = null;
  let axisLock = null; // null | "x" | "y"
  let pointerStartX = 0;
  let pointerStartY = 0;
  let dragBaseX = 0;
  let dragStartIdx = CLONE_COUNT;
  let lastSampleX = 0;
  let lastSampleTime = 0;
  let velocityX = 0;
  let suppressNextClick = false;

  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    clearTimeout(transitionFallbackTimer);
    queuedDelta = 0;
    queuedLogicalIdx = null;

    // Capture live interpolated position if grabbed mid-glide without jumping
    const liveX = isTransitioning ? getLiveTranslateX() : currentX;
    if (isTransitioning) {
      isTransitioning = false;
      track.classList.add("is-instant");
      setTranslateX(liveX);
      void track.offsetHeight;
      track.classList.remove("is-instant");
    }

    // Re-center into middle real band silently if near outer clone margin before dragging
    let nearest = getNearestIndexForX(liveX);
    if (nearest <= 2 || nearest >= allSlides.length - 3) {
      const canonicalIdx = CLONE_COUNT + getLogicalIndex(nearest);
      const shift = getTargetX(canonicalIdx) - getTargetX(nearest);
      track.classList.add("is-instant");
      setTranslateX(liveX + shift);
      syncState(canonicalIdx);
      void track.offsetHeight;
      track.classList.remove("is-instant");
      nearest = canonicalIdx;
    }

    activePointerId = e.pointerId;
    axisLock = null;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    dragBaseX = currentX;
    dragStartIdx = nearest;
    lastSampleX = e.clientX;
    lastSampleTime = performance.now();
    velocityX = 0;
  });

  window.addEventListener("pointermove", (e) => {
    if (activePointerId === null || e.pointerId !== activePointerId) return;

    const dx = e.clientX - pointerStartX;
    const dy = e.clientY - pointerStartY;

    if (axisLock === null) {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx) * 1.15) {
        activePointerId = null;
        axisLock = "y";
        return;
      }
      if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
        axisLock = "x";
        track.classList.add("is-dragging");
        try {
          track.setPointerCapture(e.pointerId);
        } catch (_) {}
      } else {
        return;
      }
    }

    if (axisLock !== "x") return;

    const now = performance.now();
    const dt = now - lastSampleTime;
    if (dt > 0) {
      velocityX = (e.clientX - lastSampleX) / dt;
      lastSampleX = e.clientX;
      lastSampleTime = now;
    }

    let nextX = dragBaseX + dx;
    const cycleSpan = getCycleSpan();
    const maxSafeX = getTargetX(1);
    const minSafeX = getTargetX(allSlides.length - 2);

    if (cycleSpan > 0) {
      let wraps = 0;
      while (nextX > maxSafeX && wraps < 3) {
        dragBaseX -= cycleSpan;
        nextX -= cycleSpan;
        dragStartIdx += realCount;
        wraps++;
      }
      while (nextX < minSafeX && wraps < 3) {
        dragBaseX += cycleSpan;
        nextX += cycleSpan;
        dragStartIdx -= realCount;
        wraps++;
      }
    }

    setTranslateX(nextX);
    applyVisualHighlight(getLogicalIndex(getNearestIndexForX(nextX)));
  });

  function finishPointerDrag(e) {
    if (activePointerId === null || e.pointerId !== activePointerId) return;
    const wasHorizontalDrag = axisLock === "x";
    const totalDx = e.clientX - pointerStartX;

    activePointerId = null;
    axisLock = null;
    track.classList.remove("is-dragging");

    try {
      if (track.hasPointerCapture(e.pointerId)) {
        track.releasePointerCapture(e.pointerId);
      }
    } catch (_) {}

    if (!wasHorizontalDrag) return;

    suppressNextClick = true;
    setTimeout(() => {
      suppressNextClick = false;
    }, 100);

    let targetIdx = getNearestIndexForX(currentX);
    if (targetIdx === dragStartIdx && (Math.abs(totalDx) >= 36 || Math.abs(velocityX) >= 0.25)) {
      const dir = (Math.abs(velocityX) >= 0.25 ? velocityX : totalDx) > 0 ? -1 : 1;
      targetIdx = dragStartIdx + dir;
    }

    animateToTrackIndex(targetIdx);
  }

  window.addEventListener("pointerup", finishPointerDrag);
  window.addEventListener("pointercancel", finishPointerDrag);

  track.addEventListener(
    "click",
    (e) => {
      if (suppressNextClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    { capture: true }
  );

  function realignActiveSlide() {
    clearTimeout(transitionFallbackTimer);
    isTransitioning = false;
    queuedDelta = 0;
    queuedLogicalIdx = null;
    const canonicalIdx = CLONE_COUNT + currentLogicalIdx;
    jumpSilentlyTo(canonicalIdx);
  }

  let resizeTimer = null;
  window.addEventListener(
    "resize",
    () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(realignActiveSlide, 90);
    },
    { passive: true }
  );
  if (typeof ResizeObserver === "function") {
    let lastWidth = viewport.clientWidth;
    const ro = new ResizeObserver(() => {
      if (viewport.clientWidth !== lastWidth) {
        lastWidth = viewport.clientWidth;
        realignActiveSlide();
      }
    });
    ro.observe(viewport);
  }
  window.addEventListener("load", realignActiveSlide, { passive: true });

  buildPagination();
  jumpSilentlyTo(CLONE_COUNT);
}

/**
 * Our Wedding Palette — Interactive Swatch Selection & HEX Copy
 */
const WEDDING_PALETTE = [
  { name: "Mocha Brown", hex: "#A67C52" },
  { name: "Warm Beige", hex: "#D2B48C" },
  { name: "Olive Green", hex: "#6B8E4E" },
  { name: "Terracotta", hex: "#B5523C" },
  { name: "Muted Mustard", hex: "#B8860B" },
  { name: "Dusty Rose", hex: "#B76E79" },
  { name: "Cream", hex: "#F8E7C3" },
  { name: "Deep Burgundy", hex: "#722F37" }
];

function initWeddingPalette() {
  const grid = document.getElementById("palette-grid");
  const selectedDot = document.getElementById("palette-selected-dot");
  const selectedName = document.getElementById("palette-selected-name");
  const selectedHex = document.getElementById("palette-selected-hex");
  const copyBtn = document.getElementById("palette-copy-btn");
  const copyLabel = document.getElementById("palette-copy-label");
  if (!grid) return;

  let activeIndex = 0;
  let resetCopyTimer = null;
  const itemEls = [];
  const hexBtnLabels = [];

  function selectShade(idx) {
    activeIndex = idx;
    const colour = WEDDING_PALETTE[idx];
    clearTimeout(resetCopyTimer);
    itemEls.forEach((item, i) => {
      const selected = i === idx;
      item.classList.toggle("is-selected", selected);
      const swatchBtn = item.querySelector(".palette-swatch-btn");
      if (swatchBtn) swatchBtn.setAttribute("aria-pressed", String(selected));
    });
    hexBtnLabels.forEach((el, i) => {
      el.textContent = WEDDING_PALETTE[i].hex;
    });
    if (selectedDot) selectedDot.style.backgroundColor = colour.hex;
    if (selectedName) selectedName.textContent = colour.name;
    if (selectedHex) selectedHex.textContent = colour.hex;
    if (copyLabel) copyLabel.textContent = "Copy HEX";
  }

  function handleCopyHex(colour, inlineLabelEl) {
    copyToClipboard(colour.hex)
      .then(() => {
        showToast(`Copied ${colour.name} · ${colour.hex}`);
        clearTimeout(resetCopyTimer);
        if (copyLabel) copyLabel.textContent = "Copied ✓";
        if (inlineLabelEl) inlineLabelEl.textContent = "Copied ✓";
        resetCopyTimer = setTimeout(() => {
          if (copyLabel) copyLabel.textContent = "Copy HEX";
          hexBtnLabels.forEach((el, i) => {
            el.textContent = WEDDING_PALETTE[i].hex;
          });
        }, 1800);
      })
      .catch(() => {
        showToast("Unable to copy HEX code automatically");
      });
  }

  const fragment = document.createDocumentFragment();
  WEDDING_PALETTE.forEach((colour, idx) => {
    const item = document.createElement("div");
    item.className = "palette-swatch-item";
    item.dataset.paletteIndex = String(idx);

    const swatchBtn = document.createElement("button");
    swatchBtn.type = "button";
    swatchBtn.className = "palette-swatch-btn";
    swatchBtn.setAttribute("aria-label", `Select ${colour.name} (${colour.hex})`);
    swatchBtn.setAttribute("aria-pressed", String(idx === 0));
    swatchBtn.innerHTML = `
      <span class="palette-swatch-disc" style="background-color: ${colour.hex};">
        <span class="palette-swatch-check" aria-hidden="true">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        </span>
      </span>
    `;
    swatchBtn.addEventListener("click", () => selectShade(idx));

    const nameEl = document.createElement("p");
    nameEl.className = "palette-swatch-name font-serif";
    nameEl.textContent = colour.name;

    const hexBtn = document.createElement("button");
    hexBtn.type = "button";
    hexBtn.className = "palette-hex-btn font-sans";
    hexBtn.setAttribute("aria-label", `Copy ${colour.name} HEX code ${colour.hex}`);
    const hexSpan = document.createElement("span");
    hexSpan.textContent = colour.hex;
    hexBtn.appendChild(hexSpan);
    hexBtn.insertAdjacentHTML(
      "beforeend",
      `<svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>`
    );
    hexBtn.addEventListener("click", () => {
      selectShade(idx);
      handleCopyHex(colour, hexSpan);
    });

    item.appendChild(swatchBtn);
    item.appendChild(nameEl);
    item.appendChild(hexBtn);
    itemEls.push(item);
    hexBtnLabels.push(hexSpan);
    fragment.appendChild(item);
  });

  grid.appendChild(fragment);
  selectShade(0);

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const colour = WEDDING_PALETTE[activeIndex];
      handleCopyHex(colour, hexBtnLabels[activeIndex]);
    });
  }
}

/**
 * Interactive Invitation Love Heart Medallion
 * Uses physiological Lub-Dub cardiac cadence, synced hairline waves, subtle mobile haptics,
 * and bespoke gold-foil & wine vector motes (zero emojis, zero double-triggering).
 */
function initInvitationHeart() {
  const heartBtn = document.getElementById("invitation-heart-btn");
  if (!heartBtn) return;

  const container = document.getElementById("heart-particles-container");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CYCLE_MS = 1250; // Matches 1.25s cardiac-lub-dub keyframe
  const ACTIVE_CYCLES = 4; // 4 full Lub-Dub beats = 5000ms (lands on resting diastole)
  let beatTimer = null;
  let lastTriggerAt = 0;

  function createVectorMote(isGoldSparkle) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    const size = isGoldSparkle ? 9 : 10;
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("heart-mote");

    const path = document.createElementNS(svgNS, "path");
    if (isGoldSparkle) {
      // 4-point Kasavu gold filigree sparkle
      path.setAttribute("d", "M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4Z");
      path.setAttribute("fill", "#d97706");
    } else {
      // Delicate Royal Wine mini heart vector
      path.setAttribute(
        "d",
        "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      );
      path.setAttribute("fill", "#9f1239");
    }

    svg.appendChild(path);
    return svg;
  }

  function spawnMote(delayMs, angleSign, isGoldSparkle) {
    if (!container || prefersReducedMotion) return;
    setTimeout(() => {
      const mote = createVectorMote(isGoldSparkle);
      const baseDrift = angleSign * (8 + Math.random() * 12);
      const swayDrift = baseDrift + (Math.random() - 0.5) * 14;
      const endDrift = swayDrift + angleSign * 4;
      const rot1 = angleSign * (6 + Math.random() * 12);
      const rot2 = -rot1 * 0.8;

      mote.style.setProperty("--mx1", `${baseDrift.toFixed(1)}px`);
      mote.style.setProperty("--mx2", `${swayDrift.toFixed(1)}px`);
      mote.style.setProperty("--mx3", `${endDrift.toFixed(1)}px`);
      mote.style.setProperty("--mrot1", `${rot1.toFixed(1)}deg`);
      mote.style.setProperty("--mrot2", `${rot2.toFixed(1)}deg`);

      container.appendChild(mote);
      setTimeout(() => mote.remove(), 1500);
    }, delayMs);
  }

  function triggerBeat() {
    const now = Date.now();
    if (now - lastTriggerAt < 320) return; // Guard against touch + synthetic click double-fire
    lastTriggerAt = now;

    heartBtn.classList.add("is-beating");
    heartBtn.setAttribute("aria-pressed", "true");

    // Subtle Lub-Dub haptic tap on supported mobile devices
    if (!prefersReducedMotion && typeof navigator.vibrate === "function") {
      try {
        navigator.vibrate([16, 110, 24]);
      } catch (_) {}
    }

    // Spawn 4 restrained vector filigree accents timed near S1 & S2 peaks
    spawnMote(90, -1, false);
    spawnMote(180, 1, true);
    spawnMote(360, 0.7, false);
    spawnMote(480, -0.7, true);

    clearTimeout(beatTimer);
    beatTimer = setTimeout(() => {
      heartBtn.classList.remove("is-beating");
      heartBtn.setAttribute("aria-pressed", "false");
    }, CYCLE_MS * ACTIVE_CYCLES);
  }

  // Zero-latency touch/pointer trigger
  heartBtn.addEventListener("pointerdown", () => {
    triggerBeat();
  });

  // Keyboard accessibility (Enter / Space trigger synthetic click with detail === 0)
  heartBtn.addEventListener("click", (e) => {
    if (e.detail === 0) {
      triggerBeat();
    }
  });
}
