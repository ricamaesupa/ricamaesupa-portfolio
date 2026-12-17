/* Portfolio project filter by audience (2026-12-17).
   Lets schools and VA clients find relevant sample work fast on
   /projects/. Plain CSS only: new Tailwind classes added after the
   static build do not exist in the compiled stylesheet. Categories
   describe the existing cards only; no new claims are introduced. */
(function () {
  "use strict";
  var STYLE_ID = "rp-filter-style";
  var BAR_ID = "rp-project-filter";

  var CATEGORIES = [
    { id: "all", label: "All projects" },
    { id: "schools", label: "For Schools & Teaching" },
    { id: "clients", label: "VA Clients" },
    { id: "data", label: "Data & CRM" },
    { id: "web", label: "Web & Stores" },
    { id: "design", label: "Design & Media" }
  ];

  /* Existing card title -> audiences it genuinely serves. */
  var CARD_CATEGORIES = [
    ["CRM Cleanup", ["clients", "data"]],
    ["Inbox Zero", ["clients"]],
    ["Social Media Content Calendar", ["clients", "design"]],
    ["WordPress Website", ["clients", "web"]],
    ["Shopify Product Listings", ["clients", "web"]],
    ["Online Research", ["clients", "data"]],
    ["Customer Support", ["clients"]],
    ["Digital File Organization", ["clients", "data"]],
    ["Presentation & Marketing", ["clients", "design"]],
    ["Online Class Support", ["schools"]],
    ["Search Engine Optimization", ["clients", "web"]],
    ["Lead Generation", ["clients", "data"]],
    ["Web Development", ["clients", "web"]],
    ["Shopify Dropshipping", ["clients", "web"]],
    ["ADS Specialist", ["clients", "design"]],
    ["Video Editing", ["clients", "design"]]
  ];

  var active = "all";

  function categoriesFor(title) {
    for (var i = 0; i < CARD_CATEGORIES.length; i++) {
      if (title.indexOf(CARD_CATEGORIES[i][0]) !== -1) return CARD_CATEGORIES[i][1];
    }
    return ["clients"];
  }

  function addStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      ".rp-filter{margin:0 0 1.5rem;border:1px solid #dbeafe;border-radius:1.25rem;padding:1rem 1.1rem;background:linear-gradient(135deg,rgba(239,246,255,.96),rgba(240,253,250,.96));box-shadow:0 12px 30px rgba(37,99,235,.08);text-align:left}",
      ".rp-filter-title{margin:0 0 .25rem;font-size:1rem;font-weight:850;letter-spacing:-.01em;color:#0f172a}",
      ".rp-filter-hint{margin:0 0 .8rem;color:#526174;line-height:1.55;font-size:.92rem}",
      ".rp-filter-row{display:flex;flex-wrap:wrap;gap:.5rem}",
      ".rp-filter-btn{appearance:none;cursor:pointer;border-radius:999px;padding:.55rem .95rem;border:1px solid #bfdbfe;background:#fff;color:#1d4ed8;font:inherit;font-size:.9rem;font-weight:800}",
      ".rp-filter-btn:hover{transform:translateY(-1px)}",
      ".rp-filter-btn:focus-visible{outline:3px solid rgba(14,165,233,.45);outline-offset:3px}",
      ".rp-filter-btn[aria-pressed='true']{background:linear-gradient(135deg,#2563eb,#0ea5e9);border-color:transparent;color:#fff;box-shadow:0 8px 20px rgba(37,99,235,.22)}",
      ".rp-filter-count{margin:.8rem 0 0;color:#526174;font-size:.9rem;font-weight:700}",
      ".rp-filter-note{margin:.8rem 0 0;border-top:1px solid #dbeafe;padding-top:.8rem;color:#334155;line-height:1.6;font-size:.95rem}",
      ".rp-filter-note a{font-weight:850;color:#2563eb;text-underline-offset:3px}",
      "html.dark .rp-filter{background:linear-gradient(135deg,rgba(23,37,84,.82),rgba(4,47,46,.72));border-color:#1e3a5f}",
      "html.dark .rp-filter-title{color:#e2e8f0}",
      "html.dark .rp-filter-hint,html.dark .rp-filter-count{color:#a8b3c5}",
      "html.dark .rp-filter-note{color:#cbd5e1;border-color:#1e3a5f}",
      "html.dark .rp-filter-btn{background:#0f172a}",
      "html.dark .rp-filter-btn[aria-pressed='true']{background:linear-gradient(135deg,#2563eb,#0ea5e9)}",
      "@media(max-width:560px){.rp-filter-btn{flex:1 1 44%;padding:.6rem .5rem}}",
      "@media(prefers-reduced-motion:reduce){.rp-filter-btn{transition:none}.rp-filter-btn:hover{transform:none}}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function findGrid() {
    var grids = document.querySelectorAll("div.grid");
    for (var i = 0; i < grids.length; i++) {
      if (grids[i].querySelector("h2")) return grids[i];
    }
    return null;
  }

  function cardsOf(grid) {
    var cards = [];
    for (var i = 0; i < grid.children.length; i++) {
      var child = grid.children[i];
      var heading = child.querySelector ? child.querySelector("h2") : null;
      if (heading) cards.push({ el: child, title: (heading.textContent || "").trim() });
    }
    return cards;
  }

  function countFor(cards, id) {
    if (id === "all") return cards.length;
    var n = 0;
    cards.forEach(function (card) {
      if (categoriesFor(card.title).indexOf(id) !== -1) n++;
    });
    return n;
  }

  function apply(grid, cards) {
    var shown = 0;
    cards.forEach(function (card) {
      var show = active === "all" || categoriesFor(card.title).indexOf(active) !== -1;
      card.el.style.display = show ? "" : "none";
      if (show) shown++;
    });
    grid.setAttribute("data-rp-filter", active);
    var bar = document.getElementById(BAR_ID);
    if (!bar) return;
    var buttons = bar.querySelectorAll(".rp-filter-btn");
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-filter") === active ? "true" : "false");
    });
    var count = bar.querySelector(".rp-filter-count");
    if (count) {
      count.textContent = "Showing " + shown + " of " + cards.length + " projects" +
        (active === "all" ? "." : " for this audience.");
    }
    var note = bar.querySelector(".rp-filter-note");
    if (note) note.style.display = active === "schools" ? "" : "none";
  }

  function setFilter(id, updateHash) {
    var known = CATEGORIES.some(function (c) { return c.id === id; });
    active = known ? id : "all";
    if (updateHash) {
      try {
        history.replaceState(null, "", active === "all" ? window.location.pathname : "#filter=" + active);
      } catch (e) { /* hash is a nicety, never break filtering */ }
    }
    var grid = findGrid();
    if (grid) apply(grid, cardsOf(grid));
  }

  function buildBar(cards) {
    var bar = document.createElement("section");
    bar.id = BAR_ID;
    bar.className = "rp-filter";
    bar.setAttribute("aria-labelledby", "rp-filter-title");
    var buttons = CATEGORIES.map(function (cat) {
      return '<button type="button" class="rp-filter-btn" data-filter="' + cat.id +
        '" aria-pressed="' + (cat.id === active ? "true" : "false") + '">' +
        cat.label + " (" + countFor(cards, cat.id) + ")</button>";
    }).join("");
    bar.innerHTML =
      '<h2 class="rp-filter-title" id="rp-filter-title">Find sample work for your needs</h2>' +
      '<p class="rp-filter-hint">Hiring for a school, or delegating business tasks? Filter the projects below by audience.</p>' +
      '<div class="rp-filter-row" role="group" aria-label="Filter projects by audience">' + buttons + "</div>" +
      '<p class="rp-filter-count" role="status" aria-live="polite"></p>' +
      '<p class="rp-filter-note" style="display:none">Teaching proof lives on the ' +
      '<a href="/for-schools/">For Schools profile</a> — ICT/Computing experience, credentials and a ' +
      '<a href="https://primary-quiz-maker.pages.dev/" target="_blank" rel="noopener noreferrer">live Primary Quiz Maker</a> ' +
      "your teachers can try today.</p>";
    bar.querySelectorAll(".rp-filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setFilter(btn.getAttribute("data-filter"), true);
      });
    });
    return bar;
  }

  function render() {
    var path = window.location.pathname.replace(/\/+$/, "") || "/";
    if (path !== "/projects") return;
    addStyle();
    var grid = findGrid();
    if (!grid) return;
    var cards = cardsOf(grid);
    if (!cards.length) return;
    if (!document.getElementById(BAR_ID)) {
      grid.parentNode.insertBefore(buildBar(cards), grid);
    }
    if (grid.getAttribute("data-rp-filter") !== active) apply(grid, cards);
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.setTimeout(function () { scheduled = false; render(); }, 80);
  }

  function start() {
    var match = /#filter=([a-z]+)/.exec(window.location.hash || "");
    if (match) {
      var known = CATEGORIES.some(function (c) { return c.id === match[1]; });
      if (known) active = match[1];
    }
    render();
    if (window.MutationObserver && document.body) {
      new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener("popstate", schedule);
    window.addEventListener("hashchange", function () {
      var m = /#filter=([a-z]+)/.exec(window.location.hash || "");
      setFilter(m ? m[1] : "all", false);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
