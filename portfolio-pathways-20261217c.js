/* Portfolio audience pathways (2026-12-17).
   Adds a schools/clients pathway section on the homepage and a slim
   discovery banner on the main portfolio pages. Plain CSS only: new
   Tailwind classes added after the static build do not exist in the
   compiled stylesheet. */
(function () {
  "use strict";
  var STYLE_ID = "rp-pathways-style";
  var SECTION_ID = "rp-audience-pathways";
  var BANNER_ID = "rp-audience-banner";

  function addStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      ".rp-pathways{margin:2.25rem auto;width:100%;max-width:64rem;text-align:left}",
      ".rp-pathways-kicker{margin:0 0 .45rem;text-align:center;font-size:.75rem;font-weight:850;letter-spacing:.14em;text-transform:uppercase;color:#2563eb}",
      ".rp-pathways-title{margin:0 auto .65rem;max-width:42rem;text-align:center;font-size:clamp(1.65rem,3.4vw,2.45rem);line-height:1.12;letter-spacing:-.035em;color:#0f172a}",
      ".rp-pathways-intro{margin:0 auto 1.25rem;max-width:42rem;text-align:center;color:#526174;line-height:1.65}",
      ".rp-pathways-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}",
      ".rp-path-card{position:relative;overflow:hidden;border:1px solid #dbeafe;border-radius:1.5rem;padding:1.35rem;background:linear-gradient(145deg,rgba(255,255,255,.96),rgba(239,246,255,.92));box-shadow:0 16px 38px rgba(37,99,235,.10)}",
      ".rp-path-card:before{content:'';position:absolute;inset:0 0 auto;height:.35rem;background:linear-gradient(90deg,#2563eb,#0ea5e9)}",
      ".rp-path-card.rp-client:before{background:linear-gradient(90deg,#0f766e,#14b8a6)}",
      ".rp-path-label{margin:.25rem 0 .45rem;font-size:.75rem;font-weight:850;letter-spacing:.12em;text-transform:uppercase;color:#2563eb}",
      ".rp-client .rp-path-label{color:#0f766e}",
      ".rp-path-card h3{margin:0 0 .55rem;font-size:1.35rem;line-height:1.25;letter-spacing:-.02em;color:#0f172a}",
      ".rp-path-card p{margin:0;color:#526174;line-height:1.65;text-align:left}",
      ".rp-proof{display:flex;flex-wrap:wrap;gap:.45rem;margin:1rem 0}",
      ".rp-proof span{border:1px solid #dbeafe;border-radius:999px;background:#eff6ff;color:#1d4ed8;padding:.32rem .62rem;font-size:.8rem;font-weight:750}",
      ".rp-client .rp-proof span{border-color:#ccfbf1;background:#f0fdfa;color:#0f766e}",
      ".rp-actions{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1rem}",
      ".rp-btn{display:inline-flex;align-items:center;justify-content:center;border-radius:999px;padding:.68rem 1rem;border:1px solid #bfdbfe;background:#fff;color:#2563eb;font-weight:800;text-decoration:none}",
      ".rp-btn-primary{background:linear-gradient(135deg,#2563eb,#0ea5e9);border-color:transparent;color:#fff;box-shadow:0 10px 24px rgba(37,99,235,.22)}",
      ".rp-client .rp-btn-primary{background:linear-gradient(135deg,#0f766e,#14b8a6)}",
      ".rp-btn:hover{transform:translateY(-1px)}",
      ".rp-btn:focus-visible{outline:3px solid rgba(14,165,233,.45);outline-offset:3px}",
      ".rp-banner{margin:0 auto 1.5rem;width:100%;max-width:64rem;border:1px solid #dbeafe;border-radius:1.25rem;padding:1rem 1.1rem;background:linear-gradient(135deg,rgba(239,246,255,.96),rgba(240,253,250,.96));box-shadow:0 12px 30px rgba(37,99,235,.08);text-align:center}",
      ".rp-banner strong{color:#0f172a}.rp-banner span{color:#526174}.rp-banner a{font-weight:850;color:#2563eb;text-underline-offset:3px}",
      "html.dark .rp-pathways-title,html.dark .rp-path-card h3,html.dark .rp-banner strong{color:#e2e8f0}",
      "html.dark .rp-pathways-intro,html.dark .rp-path-card p,html.dark .rp-banner span{color:#a8b3c5}",
      "html.dark .rp-path-card{background:linear-gradient(145deg,rgba(15,23,42,.96),rgba(23,37,84,.72));border-color:#1e3a5f}",
      "html.dark .rp-banner{background:linear-gradient(135deg,rgba(23,37,84,.82),rgba(4,47,46,.72));border-color:#1e3a5f}",
      "html.dark .rp-btn{background:#0f172a}",
      "@media(max-width:760px){.rp-pathways-grid{grid-template-columns:1fr}.rp-pathways{margin-top:1.6rem}}",
      "@media(prefers-reduced-motion:reduce){.rp-btn{transition:none}.rp-btn:hover{transform:none}}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function pathwaySection() {
    var section = document.createElement("section");
    section.id = SECTION_ID;
    section.className = "rp-pathways";
    section.setAttribute("aria-labelledby", "rp-pathways-title");
    section.innerHTML =
      '<p class="rp-pathways-kicker">Choose your path</p>' +
      '<h2 class="rp-pathways-title" id="rp-pathways-title">Built for schools. Ready for clients.</h2>' +
      '<p class="rp-pathways-intro">Two focused profiles, one dependable professional: classroom computing and curriculum leadership for schools, organised virtual assistance and data support for businesses.</p>' +
      '<div class="rp-pathways-grid">' +
        '<article class="rp-path-card">' +
          '<p class="rp-path-label">For Schools</p>' +
          '<h3>ICT &amp; Computing Teacher</h3>' +
          '<p>Cambridge and Western Australia curriculum experience, program leadership, levelled coding pathways and a live Primary Quiz Maker your teachers can try today.</p>' +
          '<div class="rp-proof"><span>Teaching since 2020</span><span>TEFL Distinction</span><span>MIT dissertation phase</span></div>' +
          '<div class="rp-actions"><a class="rp-btn rp-btn-primary" href="/for-schools/">View school profile</a><a class="rp-btn" href="https://primary-quiz-maker.pages.dev/" target="_blank" rel="noopener noreferrer">Try quiz maker</a></div>' +
        '</article>' +
        '<article class="rp-path-card rp-client">' +
          '<p class="rp-path-label">For Clients</p>' +
          '<h3>Virtual Assistant &amp; Data Support</h3>' +
          '<p>CRM and spreadsheet cleanup, inbox and calendar systems, WordPress and Shopify support, Canva content and research — with a fixed quote before work begins.</p>' +
          '<div class="rp-proof"><span>Sample galleries</span><span>Fixed quotes</span><span>Free consultation</span></div>' +
          '<div class="rp-actions"><a class="rp-btn rp-btn-primary" href="/for-clients/">View client profile</a><a class="rp-btn" href="/projects/">See sample work</a></div>' +
        '</article>' +
      '</div>';
    return section;
  }

  function banner() {
    var div = document.createElement("div");
    div.id = BANNER_ID;
    div.className = "rp-banner";
    div.innerHTML = '<strong>Hiring for a school?</strong> <span>See Rica’s ICT/Computing profile and live quiz maker.</span> <a href="/for-schools/">For Schools</a> &nbsp;·&nbsp; <strong>Running a business?</strong> <span>See VA, data and CRM support.</span> <a href="/for-clients/">For Clients</a>';
    return div;
  }

  function directChild(container, el) {
    var node = el;
    while (node && node.parentElement !== container) node = node.parentElement;
    return node;
  }

  function insertHome() {
    if (document.getElementById(SECTION_ID)) return;
    var main = document.querySelector("main");
    if (!main) return;
    var container = main.querySelector(".space-y-8") || main;
    var headings = main.querySelectorAll("h2");
    var target = null;
    for (var i = 0; i < headings.length; i++) {
      if (/Teacher\. Virtual Assistant\. Systems thinker\./.test(headings[i].textContent || "")) {
        target = directChild(container, headings[i]);
        break;
      }
    }
    var section = pathwaySection();
    if (target && target.parentElement === container) container.insertBefore(section, target);
    else container.insertBefore(section, container.children[Math.min(1, container.children.length)] || null);
  }

  function insertBanner() {
    if (document.getElementById(BANNER_ID)) return;
    var main = document.querySelector("main");
    if (!main) return;
    main.insertBefore(banner(), main.firstChild);
  }

  function render() {
    try { renderInner(); } catch (e) { /* never break the host page */ }
  }
  function renderInner() {
    addStyle();
    var path = window.location.pathname.replace(/\/+$/, "") || "/";
    var oldSection = document.getElementById(SECTION_ID);
    var oldBanner = document.getElementById(BANNER_ID);
    if (path === "/") {
      if (oldBanner) oldBanner.remove();
      insertHome();
    } else if (["/projects", "/services", "/tools", "/blog"].indexOf(path) !== -1) {
      if (oldSection) oldSection.remove();
      insertBanner();
    } else {
      if (oldSection) oldSection.remove();
      if (oldBanner) oldBanner.remove();
    }
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.setTimeout(function () { scheduled = false; render(); }, 80);
  }

  function start() {
    render();
    if (window.MutationObserver && document.body) {
      new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener("popstate", schedule);
  }

  function hideStuckLoader() {
    try {
      var nodes = document.querySelectorAll("div");
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (el.className && typeof el.className === "string" && el.className.indexOf("z-[9999]") !== -1 && el.textContent.indexOf("Rica Mae Supa") !== -1) {
          el.style.display = "none";
          if (document.body) document.body.style.overflow = "";
        }
      }
    } catch (e) { /* ignore */ }
  }
  window.setTimeout(hideStuckLoader, 4200); window.setTimeout(hideStuckLoader, 5500); window.setTimeout(hideStuckLoader, 7000);
  var started = false;
  function startOnce() { if (started) return; started = true; start(); }
  function delayedStart() { window.setTimeout(startOnce, 2500); }
  if (document.readyState === "complete") delayedStart();
  else window.addEventListener("load", delayedStart);
  window.setTimeout(startOnce, 9000);
})();
