/* ============================================================================
   NAVIGATION & TRANSITION ENGINE
   Supports 10 distinct cinematic transitions, keyboard shortcuts,
   sequential reveal, fullscreen toggle, and slide overview modal.
   ============================================================================ */

window.PresentationNav = (function () {
  let slidesMeta = [];
  let slideEls = [];
  let currentIndex = 0;
  let isTransitioning = false;
  let stepMode = false;
  let revealTimers = [];
  let currentStep = 0;

  const TRANSITION_CLASSES = [
    "zoom-in", "zoom-out", "push-left", "push-right", "push-up",
    "crossfade", "mask-reveal", "image-reveal", "parallax",
    "slide-reveal", "morph"
  ];

  function clearRevealTimers() {
    revealTimers.forEach((id) => clearTimeout(id));
    revealTimers = [];
  }

  function clearTransitionClasses(el) {
    el.classList.remove("is-entering", "is-leaving");
    TRANSITION_CLASSES.forEach((t) => {
      el.classList.remove(`t-${t}-enter`, `t-${t}-leave`);
    });
  }

  function prepareReveals(el, autoStagger) {
    clearRevealTimers();
    const items = Array.from(el.querySelectorAll(".reveal"));
    items.forEach((item) => item.classList.remove("is-visible"));
    currentStep = 0;

    if (autoStagger && !stepMode) {
      items.forEach((item, idx) => {
        const t = setTimeout(() => {
          item.classList.add("is-visible");
        }, 90 + idx * 95);
        revealTimers.push(t);
      });
      currentStep = items.length;
    } else if (items.length > 0) {
      items[0].classList.add("is-visible");
      currentStep = 1;
    }
  }

  function revealNextStep() {
    const active = slideEls[currentIndex];
    if (!active) return false;
    const items = Array.from(active.querySelectorAll(".reveal"));
    if (currentStep < items.length) {
      items[currentStep].classList.add("is-visible");
      currentStep += 1;
      return true;
    }
    return false;
  }

  function updateHUD() {
    const total = slidesMeta.length;
    const meta = slidesMeta[currentIndex];
    const counter = document.getElementById("slide-counter");
    const titleEl = document.getElementById("hud-slide-title");
    const progress = document.getElementById("progress-fill");
    const prevBtn = document.getElementById("btn-prev");
    const nextBtn = document.getElementById("btn-next");
    const topBadge = document.getElementById("slide-top-badge");

    if (counter) counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    if (titleEl && meta) titleEl.textContent = meta.title;
    if (topBadge && meta) topBadge.textContent = `SLIDE ${String(currentIndex + 1).padStart(2, "0")} · ${meta.transition}`;
    if (progress) progress.style.width = `${((currentIndex + 1) / total) * 100}%`;
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === total - 1;

    document.querySelectorAll(".overview-card").forEach((card, idx) => {
      card.classList.toggle("is-current", idx === currentIndex);
    });
  }

  function onSlideEntered(index) {
    const active = slideEls[index];
    if (!active) return;
    if (active.id === "slide-11" || active.id === "slide-12") {
      window.PresentationCharts.animateCounters(active);
    }
    if (active.id === "slide-12") {
      window.PresentationCharts.animateChartSlide();
    }
  }

  function goTo(targetIndex, forceInstant) {
    if (targetIndex < 0 || targetIndex >= slideEls.length) return;
    if (targetIndex === currentIndex && !forceInstant) return;
    if (isTransitioning && !forceInstant) return;

    const prevEl = slideEls[currentIndex];
    const nextEl = slideEls[targetIndex];
    const goingForward = targetIndex > currentIndex;

    let transType = slidesMeta[targetIndex].transition || "crossfade";
    if (!goingForward && transType === "push-left") {
      transType = "push-right";
    }

    if (forceInstant) {
      slideEls.forEach((el, idx) => {
        clearTransitionClasses(el);
        el.classList.toggle("is-active", idx === targetIndex);
      });
      currentIndex = targetIndex;
      prepareReveals(nextEl, true);
      updateHUD();
      onSlideEntered(targetIndex);
      return;
    }

    isTransitioning = true;
    clearRevealTimers();

    clearTransitionClasses(prevEl);
    clearTransitionClasses(nextEl);

    prevEl.classList.add("is-leaving", `t-${transType}-leave`);
    nextEl.classList.add("is-entering", "is-active", `t-${transType}-enter`);

    prepareReveals(nextEl, true);
    currentIndex = targetIndex;
    updateHUD();

    const durationMs = 780;
    setTimeout(() => {
      prevEl.classList.remove("is-active");
      clearTransitionClasses(prevEl);
      clearTransitionClasses(nextEl);
      isTransitioning = false;
      onSlideEntered(targetIndex);
    }, durationMs);
  }

  function next() {
    if (stepMode && revealNextStep()) return;
    if (currentIndex < slideEls.length - 1) goTo(currentIndex + 1);
  }

  function prev() {
    if (currentIndex > 0) goTo(currentIndex - 1);
  }

  function toggleFullscreen() {
    const docEl = document.documentElement;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (!fsEl) {
      const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
      if (req) {
        try {
          const res = req.call(docEl);
          if (res && typeof res.catch === "function") res.catch(() => {});
        } catch (_) {}
      }
    } else {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) {
        try {
          const res = exit.call(document);
          if (res && typeof res.catch === "function") res.catch(() => {});
        } catch (_) {}
      }
    }
  }

  function toggleOverview(forceState) {
    const modal = document.getElementById("overview-modal");
    if (!modal) return;
    const willOpen = typeof forceState === "boolean" ? forceState : !modal.classList.contains("is-open");
    modal.classList.toggle("is-open", willOpen);
  }

  function toggleAnimations() {
    const paused = document.body.classList.toggle("animations-paused");
    const btn = document.getElementById("btn-anim");
    if (btn) btn.textContent = paused ? "▶ Tiếp tục" : "⏸ Chuyển động";
  }

  function toggleStepMode() {
    stepMode = !stepMode;
    const btn = document.getElementById("btn-step");
    if (btn) btn.textContent = stepMode ? "Từng bước: BẬT" : "Từng bước: TẮT";
  }

  function init() {
    slidesMeta = window.PRESENTATION_DATA.slides;
    slideEls = Array.from(document.querySelectorAll(".slide"));

    document.getElementById("btn-prev")?.addEventListener("click", prev);
    document.getElementById("btn-next")?.addEventListener("click", next);
    document.getElementById("btn-fullscreen")?.addEventListener("click", toggleFullscreen);
    document.getElementById("btn-overview")?.addEventListener("click", () => toggleOverview());
    document.getElementById("btn-close-overview")?.addEventListener("click", () => toggleOverview(false));
    document.getElementById("btn-anim")?.addEventListener("click", toggleAnimations);
    document.getElementById("btn-step")?.addEventListener("click", toggleStepMode);

    document.addEventListener("keydown", (e) => {
      const overviewOpen = document.getElementById("overview-modal")?.classList.contains("is-open");
      if (e.key === "Escape") {
        if (overviewOpen) {
          toggleOverview(false);
        } else if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        }
        return;
      }
      if (overviewOpen) return;

      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key === "o" || e.key === "O") {
        toggleOverview();
      } else if (e.key === "p" || e.key === "P") {
        toggleAnimations();
      } else if (e.key === "s" || e.key === "S") {
        toggleStepMode();
      } else if (e.key === "Home") {
        goTo(0);
      } else if (e.key === "End") {
        goTo(slideEls.length - 1);
      }
    });

    // Touch swipe navigation for Android & iPhone
    const viewport = document.getElementById("slides-viewport");
    if (viewport) {
      let startX = 0;
      let startY = 0;
      let tracking = false;

      viewport.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        // Ignore swipes starting inside horizontally scrollable tables
        if (e.target.closest(".data-table-wrap")) {
          tracking = false;
          return;
        }
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        tracking = true;
      }, { passive: true });

      viewport.addEventListener("touchend", (e) => {
        if (!tracking || e.changedTouches.length !== 1) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) next();
          else prev();
        }
      }, { passive: true });
    }

    goTo(0, true);
  }

  return { init, goTo, next, prev, toggleOverview, toggleFullscreen };
})();
