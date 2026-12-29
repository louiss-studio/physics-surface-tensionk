/* ============================================================================
   CHARTS & NUMBER ANIMATIONS (Lightweight Pure SVG)
   ============================================================================ */

window.PresentationCharts = (function () {
  function createSvgEl(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs || {}).forEach((k) => el.setAttribute(k, attrs[k]));
    return el;
  }

  function renderFrequencyChart(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const { intervals, group1, group2 } = window.PRESENTATION_DATA.experiment;
    const width = 620;
    const height = 290;
    const pad = { top: 24, right: 16, bottom: 48, left: 40 };
    const innerW = width - pad.left - pad.right;
    const innerH = height - pad.top - pad.bottom;
    const maxVal = 9;

    const svg = createSvgEl("svg", {
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-label": "Biểu đồ tần số đường kính bong bóng xà phòng giữa Nhóm 1 và Nhóm 2"
    });

    // Horizontal grid lines & y-axis labels
    for (let v = 0; v <= maxVal; v += 2) {
      const y = pad.top + innerH - (v / maxVal) * innerH;
      svg.appendChild(createSvgEl("line", {
        x1: pad.left, x2: width - pad.right,
        y1: y, y2: y,
        stroke: "#cbd5e1",
        "stroke-dasharray": v === 0 ? "none" : "4 4"
      }));
      const label = createSvgEl("text", {
        x: pad.left - 10, y: y + 4,
        "text-anchor": "end",
        fill: "#475569",
        "font-size": "11",
        "font-family": "JetBrains Mono, monospace"
      });
      label.textContent = v;
      svg.appendChild(label);
    }

    // Axes base
    svg.appendChild(createSvgEl("line", {
      x1: pad.left, x2: pad.left,
      y1: pad.top, y2: pad.top + innerH,
      stroke: "#64748b"
    }));
    svg.appendChild(createSvgEl("line", {
      x1: pad.left, x2: width - pad.right,
      y1: pad.top + innerH, y2: pad.top + innerH,
      stroke: "#475569"
    }));

    // Bars
    const slotW = innerW / intervals.length;
    const barW = Math.min(20, slotW * 0.34);
    const gap = 4;

    intervals.forEach((lbl, i) => {
      const cx = pad.left + i * slotW + slotW / 2;

      // Group 1 bar
      const f1 = group1.frequencies[i];
      const h1 = (f1 / maxVal) * innerH;
      const y1 = pad.top + innerH - h1;
      const r1 = createSvgEl("rect", {
        x: cx - barW - gap / 2,
        y: y1,
        width: barW,
        height: Math.max(h1, 0),
        rx: 4,
        fill: "#16325c",
        class: "chart-bar-rect",
        style: `transition-delay: ${i * 55}ms`
      });
      svg.appendChild(r1);

      if (f1 > 0) {
        const t1 = createSvgEl("text", {
          x: cx - barW / 2 - gap / 2,
          y: y1 - 5,
          "text-anchor": "middle",
          fill: "#16325c",
          "font-size": "10.5",
          "font-weight": "700",
          "font-family": "JetBrains Mono, monospace"
        });
        t1.textContent = f1;
        svg.appendChild(t1);
      }

      // Group 2 bar
      const f2 = group2.frequencies[i];
      const h2 = (f2 / maxVal) * innerH;
      const y2 = pad.top + innerH - h2;
      const r2 = createSvgEl("rect", {
        x: cx + gap / 2,
        y: y2,
        width: barW,
        height: Math.max(h2, 0),
        rx: 4,
        fill: "#2d6a4f",
        class: "chart-bar-rect",
        style: `transition-delay: ${i * 55 + 90}ms`
      });
      svg.appendChild(r2);

      if (f2 > 0) {
        const t2 = createSvgEl("text", {
          x: cx + barW / 2 + gap / 2,
          y: y2 - 5,
          "text-anchor": "middle",
          fill: "#2d6a4f",
          "font-size": "10.5",
          "font-weight": "700",
          "font-family": "JetBrains Mono, monospace"
        });
        t2.textContent = f2;
        svg.appendChild(t2);
      }

      // X-axis interval label
      const xl = createSvgEl("text", {
        x: cx,
        y: pad.top + innerH + 20,
        "text-anchor": "middle",
        fill: "#1e293b",
        "font-size": "10.5",
        "font-family": "JetBrains Mono, monospace"
      });
      xl.textContent = lbl;
      svg.appendChild(xl);
    });

    const xTitle = createSvgEl("text", {
      x: pad.left + innerW / 2,
      y: height - 8,
      "text-anchor": "middle",
      fill: "#94a3b8",
      "font-size": "11.5"
    });
    xTitle.textContent = "Khoảng đường kính bong bóng (cm)";
    svg.appendChild(xTitle);

    container.innerHTML = "";
    container.appendChild(svg);
  }

  function animateChartSlide() {
    const bars = document.querySelectorAll("#slide-12 .chart-bar-rect");
    bars.forEach((b) => b.classList.remove("is-grown"));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bars.forEach((b) => b.classList.add("is-grown"));
      });
    });

    const fills = document.querySelectorAll("#slide-12 .metric-bar-fill");
    fills.forEach((f) => {
      f.style.width = "0%";
      const target = f.getAttribute("data-width") || "0%";
      setTimeout(() => {
        f.style.width = target;
      }, 120);
    });

    animateCounters(document.getElementById("slide-12"));
  }

  function animateCounters(rootEl) {
    if (!rootEl) return;
    const nums = rootEl.querySelectorAll("[data-count-to]");
    nums.forEach((el) => {
      const target = parseFloat(el.getAttribute("data-count-to"));
      const decimals = parseInt(el.getAttribute("data-decimals") || "2", 10);
      const prefix = el.getAttribute("data-prefix") || "";
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 850;
      const start = performance.now();

      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const current = target * eased;
        el.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  return {
    renderFrequencyChart,
    animateChartSlide,
    animateCounters
  };
})();
