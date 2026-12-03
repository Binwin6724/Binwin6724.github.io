/* ============================================================
   Binwin Viju — portfolio UI (content + interactions)
   ============================================================ */
(() => {
  const GH = "https://github.com/Binwin6724/";
  const RAW = "https://raw.githubusercontent.com/Binwin6724/";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------------- content ---------------- */
  const roles = [
    "AI agent platforms",
    "LLM-powered workflows",
    "cloud data pipelines",
    "knowledge graphs",
    "Golang services",
    "local-first desktop apps",
  ];

  const marquee = ["Python", "Golang", "TypeScript", "React", "LLM Agents", "RAG", "Databricks", "AWS", "MongoDB", "Spark", "Snowflake", "Rust", "Swift", "CrewAI", "Airflow", "Three.js"];

  const xp = [
    {
      tag: "Frontend · Product · Agents",
      title: "Adobe Agent Builder / CXO AI Platform",
      points: [
        "Built a six-step agent-creation wizard — essentials, models & connectors, access, knowledge & context, skills — with draft persistence and a guided hand-off into agent chat.",
        "Engineered enterprise chat: react-virtuoso message virtualization, edit & rewind, regeneration, cancellation, reply quoting, date dividers, pending states and reliable PDF export.",
        "Delivered RBAC and admin UX — collaborators, model management, approval & publishing workflows, credential resets, session expiry and consistent confirmation/error handling.",
        "Improved collaboration rooms, knowledge & skills management, accessibility and release readiness alongside backend and deployment engineers.",
      ],
      tags: ["React", "TypeScript", "react-virtuoso", "RBAC", "LLM Agents"],
    },
    {
      tag: "AI product workflows",
      title: "Adobe GTM Strategy Studio · Drafting Table · Knowledge Graph",
      points: [
        "Developed Source-of-Truth and PMM drafting experiences: canonical product-name validation, ICP recommendation discovery, field review signals and provenance-aware editing.",
        "Shipped adaptive landscape Word/PDF exports for wide tables with fixed column sizing and clean re-import compatibility.",
        "Shaped review-layer requirements for grounded AI outputs — evidence & finding status, revision limits, and source/flag metadata that survives human edits.",
        "Built Graph Explorer: search, connection expansion, multi-select, alternate layouts and saved graph arrangements.",
      ],
      tags: ["Grounded AI", "Knowledge Graph", "Provenance", "Doc Export"],
    },
    {
      tag: "Backend · Data · Integrations",
      title: "Adobe Engagement Campaign Platform",
      points: [
        "Developed Golang/Echo services and ingestion flows across Databricks, S3, Lambda, SQS and MongoDB for multi-channel creative publishing and reporting.",
        "Integrated Meta/Facebook, TikTok, Snapchat, YouTube, Flashtalking and Google CM360/DV360 — each with its own metadata, validation and publishing behaviour.",
        "Supported high-volume seasonal launches (including Black Friday), international content ingestion and metadata standardisation.",
        "Earlier: led CrewAI agents for automated post generation, web scraping and image creation, and fed backend data into Power BI.",
      ],
      tags: ["Golang", "Echo", "Databricks", "AWS", "MongoDB", "Ad APIs"],
    },
  ];

  const products = [
    {
      name: "MinPoint", repo: "MinPoint", accent: "#ff7a45",
      icon: RAW + "MinPoint/main/assets/icon.png", shot: RAW + "MinPoint/main/docs/images/overview.png",
      plat: "macOS 13+ · Windows 10/11", tagline: "Your computer. Your controls. Shift + Right Click anywhere.",
      feats: ["AI polish, translate & fix text", "Private clipboard history", "Snippet expansion", "OCR — copy text off screen", "Window snapping", "Universal launcher"],
      stack: ["Rust", "Swift", "Tauri", "React"], tests: 41,
    },
    {
      name: "MinTransfer", repo: "MinTransfer", accent: "#2f80ff",
      icon: RAW + "MinTransfer/main/build/icon.png", shot: RAW + "MinTransfer/main/docs/images/devices.png",
      plat: "macOS 12+ · Windows 10/11 · iOS & Android", tagline: "Back up, restore, recover and erase iPhone and Android phones.",
      feats: ["Full iPhone backups", "Android photos, apps & contacts", "Recover deleted photos & messages", "Safe device erasing", "One app for both platforms", "Open source, no accounts"],
      stack: ["TypeScript", "Electron", "React"], tests: 41,
    },
    {
      name: "MinSoundFX", repo: "MinSoundFX", accent: "#7c5cff",
      icon: RAW + "MinSoundFX/main/build/icon.png", shot: RAW + "MinSoundFX/main/docs/images/dashboard.png",
      plat: "macOS 14.2+ · Windows 10/11", tagline: "Make everything your computer plays sound better — in real time.",
      feats: ["10-band EQ", "Measured headphone correction", "Virtual surround", "Dialogue enhancement", "Dynamic bass & loudness", "Night mode"],
      stack: ["C++17 DSP", "TypeScript", "Electron", "React"], tests: 69,
    },
    {
      name: "MinDesk", repo: "MinDesk", accent: "#0a84ff",
      icon: RAW + "MinDesk/main/docs/images/icon.png", shot: RAW + "MinDesk/main/docs/images/dashboard.png",
      plat: "macOS 14+ · native", tagline: "See what's filling your Mac — and clean it without breaking anything.",
      feats: ["Visual storage analyzer", "System paths hard-blocked", "Trash-by-default review", "Explains every finding", "No network, no telemetry", "Native Swift 6"],
      stack: ["Swift 6", "SwiftUI"], tests: 60,
    },
    {
      name: "MinRemote", repo: "MinRemote", accent: "#8cc63f", isNew: true,
      icon: RAW + "MinRemote/main/docs/images/icon.png", shot: RAW + "MinRemote/main/docs/images/overview.png",
      plat: "Windows 10/11 · iOS & Android", tagline: "Your phone is the remote for your computer.",
      feats: ["Real multi-touch trackpad", "Type in any language & emoji", "Media & live app switcher", "Browser controls & bookmarks", "Power & clipboard sync", "QR pairing, PIN-protected"],
      stack: ["TypeScript", "React Native", "Expo", "Python"],
    },
    {
      name: "MinCreator", accent: "#ff4fa3", isNew: true, isPrivate: true, mock: "creator",
      plat: "Web app · 9 social & ad platforms", tagline: "Publish everywhere, track performance and run ads — with an AI co-pilot.",
      feats: ["One composer for every network", "Scheduling & content calendar", "Cross-platform analytics", "7-step ads campaign wizard", "Claude-powered AI studio", "Video transcripts & content kits"],
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Claude API", "Docker"],
    },
  ];

  const mocks = {
    creator: () => {
      const plats = [["f", "#1877f2"], ["ig", "#e4405f"], ["yt", "#ff0000"], ["tt", "#25f4ee"], ["in", "#0a66c2"], ["x", "#e7e9ea"], ["p", "#e60023"], ["sc", "#fffc00"], ["ads", "#8a5cff"]];
      const bars = [38, 52, 44, 70, 58, 86, 74, 95, 80, 100, 88, 96];
      return `<div class="mock product__shot" role="img" aria-label="Illustration of the MinCreator dashboard">
        <div class="mock__bar"><i></i><i></i><i></i><span>mincreator · compose</span></div>
        <div class="mock__body">
          <div class="mock__side">${["Dashboard", "Compose", "Posts", "Analytics", "Ads", "AI studio", "Media"].map((x, i) => `<span class="${i === 1 ? "on" : ""}">${x}</span>`).join("")}</div>
          <div class="mock__main">
            <div class="mock__plats">${plats.map(([t, c]) => `<b style="--c:${c}">${t}</b>`).join("")}</div>
            <div class="mock__card"><em></em><em></em><em style="width:62%"></em>
              <div class="mock__ai">✦ AI: 3 caption variants ready · #hashtags suggested</div></div>
            <div class="mock__chart">${bars.map((h) => `<i style="height:${h}%"></i>`).join("")}</div>
            <div class="mock__row"><span>Schedule · Fri 6:00 PM</span><span class="go">Publish to 6 →</span></div>
          </div>
        </div>
      </div>`;
    },
  };

  const bento = [
    {
      size: "xl", icon: "🧠", name: "Adgentrix", repo: "Adgentrix",
      desc: "An agentic marketing-intelligence workspace. Chat with an LLM agent that can call tools for deep research, trends, finance, charts and decisions — grounded by a RAG pipeline over your PDFs, spreadsheets and JSON. Includes a campaign simulator, competitor analysis and a live dashboard.",
      flow: ["PDF · CSV · Excel · JSON", "Embeddings", "ChromaDB", "Agent + 8 tools", "Decisions"],
      stack: ["Python", "Flask", "RAG", "ChromaDB", "LLM tools"],
    },
    {
      size: "m", icon: "📣", name: "Brand Awareness Agent", repo: "brand-agent-server",
      desc: "CrewAI flow that scrapes a brand's site, understands its voice and generates on-brand social posts and imagery, with a React front-end to review them.",
      stack: ["CrewAI", "Flask", "React"],
    },
    {
      size: "m", icon: "🛍️", name: "Customer Analytics Platform", repo: "capstone-project",
      desc: "End-to-end ML: Airflow ingestion DAG, segmentation & revenue-forecast models served by FastAPI, and a Streamlit dashboard.",
      stack: ["Airflow", "FastAPI", "Streamlit", "scikit-learn"],
    },
    {
      size: "l", icon: "🕷️", name: "Web Scraper Studio", repo: "web-scraper",
      desc: "A Streamlit app wrapping a configurable Python scraper — point it at a site and pull structured content for downstream AI workflows.",
      stack: ["Python", "Streamlit"],
    },
    {
      size: "l", icon: "⚙️", name: "MLOps & BI Services", repo: "flask-bi-server",
      desc: "A Dockerised Flask BI API with an OpenAPI spec, plus an MLOps training pipeline and a Facebook webhook service for real-time page events.",
      stack: ["Docker", "Flask", "OpenAPI", "Node.js"],
    },
  ];

  const games = [
    {
      hero: true, name: "Nammude Naadu", mal: "നമ്മുടെ നാട്", url: "https://binwin6724.github.io/nammude-naadu/",
      desc: "A Kerala village-life mystery game in the browser — a prologue and five chapters, with every line voiced in Malayalam and English subtitles. Walk, craft, fish and investigate the locked room.",
      stack: ["JavaScript", "Malayalam voice AI", "Browser"], cta: "Play now ↗",
    },
    { emoji: "🏀", name: "Amball — Bounce", repo: "Amball--Bounce-Android-Game-by-Binwin_Viju", desc: "Android bounce game published on the Google Play Store.", stack: ["C#", "Android"] },
    { emoji: "🗺️", name: "Adoria", repo: "Adoria-Desktop-Game-Binwin-Viju", desc: "An adventure game that drops you into a fantasy world, built to grow level by level.", stack: ["JavaScript", "Desktop"] },
    { emoji: "🧩", name: "Memorizer", repo: "Memorizer", desc: "React memory game — don't click the same image twice.", stack: ["React"] },
    { emoji: "✊", name: "Rock · Paper · Scissors", repo: "Rock-Paper-Sissor-ReactApp-Binwin-Viju", desc: "Built and deployed in a single day.", stack: ["React", "Heroku"] },
  ];

  const skills = [
    { h: "Languages & Frontend", s: ["Python", "Golang", "TypeScript", "JavaScript", "React", "Node.js", "HTML/CSS", "SQL", "Rust", "Swift", "C++"] },
    { h: "AI & Agents", s: ["LLM agents", "RAG", "CrewAI", "Google ADK", "Prompt engineering", "Structured outputs", "Embeddings", "Knowledge ingestion", "Agent tools"] },
    { h: "Backend & Data", s: ["REST APIs", "MongoDB", "MySQL", "Oracle", "Snowflake", "Spark / PySpark", "Databricks", "Hive", "Presto", "ETL / ELT", "Power BI"] },
    { h: "Cloud & Engineering", s: ["AWS S3", "Lambda", "SQS", "EC2", "Azure", "GCP", "Docker", "Redis", "NATS", "Airflow", "CI/CD", "Git"] },
  ];

  const archive = [
    { n: "Tinder Clone", r: "Tinder-Clone-React-App-Binwin-Viju", d: "Full MERN app — MongoDB, Express, React, Node — with a build walkthrough on YouTube.", l: "React" },
    { n: "Blooo Messenger", r: "Blooo-Messenger-React-Firebase--Binwin-Viju", d: "Real-time chat app on React + Firebase, deployed to the web.", l: "React" },
    { n: "Fund Tracker", r: "fund-tracker", d: "React front-end with its own Node server for tracking funds.", l: "React" },
    { n: "Todo Calendar", r: "todo-calender", d: "Calendar-based task planner with a separate backend service.", l: "React" },
    { n: "SignIn / Register App", r: "SignIn-Login-ReactApp-BinwinViju", d: "Auth flow with React, Express, Axios and MySQL, fully validated.", l: "React" },
    { n: "Income Tracker", r: "Income-Tracker-Binwin-Viju-ReactJS-NodeJS", d: "Personal income tracker on React and Node.", l: "React" },
    { n: "Jewellery Storefront", r: "jewellery", d: "React storefront UI for a jewellery brand.", l: "React" },
    { n: "Automated News Email", r: "Automated-News-Email-Using-Python", d: "Python automation that mails the daily newspaper PDF with an image and a quote from public APIs.", l: "Python" },
    { n: "Flask + MongoDB CRUD", r: "Python-Flask-MongoDB-by-Binwin-Viju", d: "A clean Flask CRUD service on MongoDB.", l: "Python" },
    { n: "Bi-Typer", r: "bi-typer", d: "Packaged Python desktop utility (PyInstaller).", l: "Python" },
    { n: "ML Restaurant Menu", r: "ml-restaurant", d: "Data-driven restaurant menu page.", l: "Other" },
    { n: "Blood Donation Portal", r: "Blood-Donation-Eclipse-Project-Binwin-Viju__Servelet-JSP-HTML-CSS", d: "Servlet/JSP donor platform with a 3-month donor rest period, MySQL and Tomcat.", l: "Java" },
    { n: "Binwin Viju — Android App", r: "Binwin-Viju-Android-Project", d: "Personal Android app published on Google Play.", l: "Java" },
    { n: "Triple X", r: "Triple-X-Game-Binwin-Viju", d: "Number-puzzle console game in C++.", l: "Other" },
    { n: "npm Table Sorting", r: "npm-tableSorting-by-Binwin", d: "A small published npm package for sorting tables.", l: "Other" },
  ];

  /* ---------------- render ---------------- */
  $("#marquee").innerHTML = [...marquee, ...marquee].map((t) => `<span>${esc(t)}</span>`).join("");

  const chips = (arr) => `<div class="chips">${arr.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>`;

  $("#xpCards").innerHTML = xp.map((c, i) => `
    <article class="xcard glass spot reveal">
      <span class="xcard__num">0${i + 1}</span>
      <span class="xcard__tag">${esc(c.tag)}</span>
      <h4>${esc(c.title)}</h4>
      <ul>${c.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      ${chips(c.tags)}
    </article>`).join("");

  $("#products").innerHTML = products.map((p) => `
    <article class="product glass spot reveal" style="--accent:${p.accent};--accent-soft:${p.accent}40">
      <div class="product__media">${p.mock ? mocks[p.mock]() : `<img class="product__shot" src="${p.shot}" alt="${esc(p.name)} screenshot" loading="lazy" />`}</div>
      <div class="product__body">
        <div class="product__head">
          ${p.icon ? `<img class="product__icon" src="${p.icon}" alt="" loading="lazy" />` : `<div class="product__icon product__icon--txt">${esc(p.name.slice(3, 4))}</div>`}
          <div><div class="product__name">${esc(p.name)}</div><div class="product__plat">${esc(p.plat)}</div></div>
        </div>
        <p class="product__tagline">${esc(p.tagline)}</p>
        <ul>${p.feats.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        ${chips(p.stack)}
        <div class="product__foot" style="margin-top:22px">
          ${p.isPrivate ? `<span class="chip">🔒 Private beta — demo on request</span>` : `
          <a class="btn btn--ghost" href="${GH + p.repo}" target="_blank" rel="noopener" data-magnetic>Source <span class="arrow">↗</span></a>
          <a class="btn btn--ghost" href="${GH + p.repo}/releases/latest" target="_blank" rel="noopener" data-magnetic>Download <span class="arrow">↓</span></a>`}
          ${p.tests ? `<span class="tests">✓ ${p.tests} tests passing</span>` : ""}
          ${p.isNew ? `<span class="tests" style="background:var(--grad)">✦ New</span>` : ""}
        </div>
      </div>
    </article>`).join("");

  $("#bento").innerHTML = bento.map((b) => `
    <a class="bcard bcard--${b.size} glass spot reveal" href="${GH + b.repo}" target="_blank" rel="noopener">
      <div class="bcard__icon">${b.icon}</div>
      <h4>${esc(b.name)}</h4>
      ${b.flow ? `<div class="flow">${b.flow.map((f) => `<span>${esc(f)}</span>`).join("<i>→</i>")}</div>` : ""}
      <p>${esc(b.desc)}</p>
      ${chips(b.stack)}
      <span class="bcard__link">View on GitHub ↗</span>
    </a>`).join("");

  $("#games").innerHTML = games.map((g) => g.hero ? `
    <a class="game game--hero glass spot reveal" href="${g.url}" target="_blank" rel="noopener">
      <div class="mal">${esc(g.mal)}</div>
      <h4>${esc(g.name)}</h4>
      <p>${esc(g.desc)}</p>
      ${chips(g.stack)}
      <span class="btn btn--primary" style="align-self:flex-start;margin-top:10px">${esc(g.cta)}</span>
    </a>` : `
    <a class="game glass spot reveal" href="${GH + g.repo}" target="_blank" rel="noopener">
      <div class="game__emoji">${g.emoji}</div>
      <h4>${esc(g.name)}</h4>
      <p>${esc(g.desc)}</p>
      ${chips(g.stack)}
    </a>`).join("");

  $("#skillsGrid").innerHTML = skills.map((k) => `
    <div class="skill glass spot reveal"><h5>${esc(k.h)}</h5>${chips(k.s)}</div>`).join("");

  const langs = ["All", ...new Set(archive.map((a) => a.l))];
  $("#filters").innerHTML = langs.map((l, i) => `<button class="${i ? "" : "on"}" data-l="${l}">${l}</button>`).join("");
  $("#archiveList").innerHTML = archive.map((a) => `
    <a class="arow reveal" data-l="${a.l}" href="${GH + a.r}" target="_blank" rel="noopener">
      <b>${esc(a.n)}</b><p>${esc(a.d)}</p><span class="lang">${esc(a.l)}</span><span class="go">↗</span>
    </a>`).join("");
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#filters button").forEach((x) => x.classList.toggle("on", x === b));
    $$(".arow").forEach((r) => r.classList.toggle("hide", b.dataset.l !== "All" && r.dataset.l !== b.dataset.l));
  });

  $("#year").textContent = new Date().getFullYear();

  // split hero letters
  $$(".split").forEach((el) => {
    el.innerHTML = [...el.textContent].map((c, i) => `<span class="ch" style="transition-delay:${0.15 + i * 0.05}s">${c}</span>`).join("");
  });

  /* ---------------- loader ---------------- */
  document.body.classList.add("loading");
  let pct = 0;
  const bar = $("#loaderBar"), cnt = $("#loaderCount");
  const tick = setInterval(() => {
    const target = window.__sceneReady ? 100 : 88;
    pct += Math.max(1, (target - pct) * 0.12);
    if (pct > target) pct = target;
    bar.style.width = pct + "%"; cnt.textContent = Math.round(pct);
    if (pct >= 100) finish();
  }, 40);
  const finish = () => {
    clearInterval(tick);
    setTimeout(() => {
      $("#loader").classList.add("done");
      document.body.classList.remove("loading");
      document.body.classList.add("ready");
      startCounters();
    }, 250);
  };
  setTimeout(() => { window.__sceneReady = true; }, 3500); // never block on WebGL/CDN

  /* ---------------- rotator ---------------- */
  let ri = 0; const rot = $("#rotator");
  setInterval(() => {
    const cur = rot.firstElementChild; cur.classList.add("out");
    setTimeout(() => { ri = (ri + 1) % roles.length; rot.innerHTML = `<span>${roles[ri]}</span>`; }, 450);
  }, 2600);

  /* ---------------- reveal ---------------- */
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 0.07}s`; io.observe(el); });

  /* ---------------- counters ---------------- */
  function startCounters() {
    $$("[data-count]").forEach((el) => {
      const to = +el.dataset.count, suf = el.dataset.suffix || ""; const t0 = performance.now(); const dur = 1800;
      const step = (t) => { const k = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }

  /* ---------------- nav / progress / active ---------------- */
  const nav = $("#nav"), prog = $("#progress"); let lastY = 0;
  const sections = $$("section[id]");
  const navLinks = $$(".nav__links a");
  addEventListener("scroll", () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (y / h) * 100 + "%";
    nav.classList.toggle("hidden", y > lastY && y > 300 && !$("#mobileMenu").classList.contains("open"));
    lastY = y;
    let cur = "";
    sections.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id; });
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  }, { passive: true });

  const burger = $("#burger"), mm = $("#mobileMenu");
  burger.addEventListener("click", () => { burger.classList.toggle("open"); mm.classList.toggle("open"); });
  $$("a", mm).forEach((a) => a.addEventListener("click", () => { burger.classList.remove("open"); mm.classList.remove("open"); }));

  /* ---------------- pointer fx ---------------- */
  const fine = matchMedia("(hover: hover) and (min-width: 861px)").matches;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (fine) {
    const cur = $("#cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
    (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
    document.addEventListener("pointerover", (e) => cur.classList.toggle("is-hover", !!e.target.closest("a,button")));
  }

  // spotlight on glass cards
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest(".spot"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  });

  if (fine && !reduce) {
    // magnetic buttons
    $$("[data-magnetic]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
    // 3D tilt on bento + games + skills
    $$(".bcard, .game, .skill").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }
})();
