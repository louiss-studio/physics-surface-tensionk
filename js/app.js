/* ============================================================================
   APP BOOTSTRAP
   16:9 stage scaling, ambient bubbles, overview grid, stat tabs.
   ============================================================================ */

(function () {
  function scaleStage() {
    const stage = document.getElementById("stage");
    if (!stage) return;
    if (window.innerWidth <= 900) {
      stage.style.transform = "";
      return;
    }
    const baseW = 1280;
    const baseH = 720;
    const scale = Math.min(window.innerWidth / baseW, window.innerHeight / baseH);
    stage.style.transform = `scale(${scale})`;
  }

  function createAmbientBubbles() {
    // Disabled for clean, distraction-free PowerPoint presentation style
  }

  function buildOverviewGrid() {
    const grid = document.getElementById("overview-grid");
    if (!grid) return;
    grid.innerHTML = "";
    window.PRESENTATION_DATA.slides.forEach((s, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "overview-card";
      btn.innerHTML = `
        <span class="overview-num">SLIDE ${String(s.index).padStart(2, "0")}</span>
        <span class="overview-name">${s.title}</span>
        <span class="overview-trans">${s.transition}</span>
      `;
      btn.addEventListener("click", () => {
        window.PresentationNav.toggleOverview(false);
        window.PresentationNav.goTo(idx);
      });
      grid.appendChild(btn);
    });
  }

  function initStatTabs() {
    const tabs = document.querySelectorAll(".stat-tab");
    const panels = document.querySelectorAll(".stat-panel");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-stat");
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        panels.forEach((p) => {
          const active = p.getAttribute("data-panel") === target;
          p.classList.toggle("is-active", active);
          if (active) {
            window.PresentationCharts.animateCounters(p);
          }
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    scaleStage();
    window.addEventListener("resize", scaleStage);
    createAmbientBubbles();
    buildOverviewGrid();
    initStatTabs();
    window.PresentationCharts.renderFrequencyChart("freq-bar-chart");
    window.PresentationNav.init();
  });
})();
