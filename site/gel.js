// Draws the hero gel from window.GEL (assets/gel-data.js) and wires the copy buttons.
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const W = 400, H = 300, TOP = 26, BOTTOM = 268;
  const el = (name, attrs) => {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };
  const short = (b) => b.split("-").map((w) => w[0]).join("").toUpperCase();

  function draw(svg, lanes) {
    const n = lanes.length, laneW = W / n, bandW = laneW * 0.62;
    lanes.forEach((lane, i) => {
      const x = i * laneW + (laneW - bandW) / 2;
      svg.appendChild(el("line", { class: "lane-rule", x1: i * laneW + laneW / 2, x2: i * laneW + laneW / 2, y1: TOP, y2: BOTTOM }));
      svg.appendChild(el("rect", { class: "well", x, y: 8, width: bandW, height: 10 }));
      lane.bands.forEach((b, j) => {
        const r = el("rect", {
          class: "band",
          x, y: (TOP + b.y * (BOTTOM - TOP - 6)).toFixed(1),
          width: bandW, height: b.kind === "pattern" ? 6 : 4,
          rx: 1.5, opacity: b.w.toFixed(2),
        });
        r.style.animationDelay = `${i * 40 + j * 25}ms`;
        svg.appendChild(r);
      });
      const t = el("text", { class: "lane-label", x: i * laneW + laneW / 2, y: H - 8, "text-anchor": "middle" });
      t.textContent = short(lane.brief);
      svg.appendChild(t);
    });
  }

  const data = window.GEL;
  document.querySelectorAll("[data-gel]").forEach((svg) => {
    if (!data) return;
    draw(svg, data.lanes.filter((l) => l.condition.startsWith(svg.dataset.gel)));
  });
  const body = document.querySelector("[data-gel-table]");
  if (body && data) {
    const by = {};
    data.lanes.forEach((l) => ((by[l.brief] ||= {})[l.condition.startsWith("baseline") ? "a" : "b"] = l));
    for (const brief in by) {
      const tr = document.createElement("tr");
      const cell = (txt) => { const td = document.createElement("td"); td.textContent = txt; tr.appendChild(td); };
      const fmt = (l) => `${l.fonts.join(", ")}${l.patterns.length ? " · " + l.patterns.join(", ") : ""}`;
      cell(`${short(brief)} ${brief.replace(/-/g, " ")}`);
      cell(fmt(by[brief].a));
      cell(fmt(by[brief].b));
      body.appendChild(tr);
    }
  }
  const fig = document.querySelector(".gel");
  if (fig) requestAnimationFrame(() => fig.classList.add("run"));

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.classList.add("copied");
        setTimeout(() => btn.classList.remove("copied"), 1800);
      } catch { /* clipboard blocked: the command is still visible to select */ }
    });
  });
})();
