/* Markiva — Interactive Heritage Learning App Logic */

(() => {
  "use strict";

  const DATA = window.MARKIVA_DATA;
  const STORAGE_KEY = "markiva_student_state_v1";

  const defaultState = () => ({
    xp: 0,
    streak: 1,
    lastVisit: new Date().toDateString(),
    learned: [],
    bookmarks: [],
    notes: {},
    masteredCards: [],
    bestQuizPct: 0,
    quizzesTaken: 0,
    matchWins: 0,
    theme: "light"
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const merged = { ...base, ...parsed };
      const today = new Date().toDateString();
      if (merged.lastVisit !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        merged.streak = merged.lastVisit === yesterday ? (merged.streak || 0) + 1 : 1;
        merged.lastVisit = today;
      }
      return merged;
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let activeTab = "explore";
  let selectedRegion = "All";
  let selectedEra = "All";
  let timelineEra = "All";
  let searchQuery = "";
  let mapSelectedId = DATA.sites[0].id;
  let currentModalSiteId = null;
  let currentModalTab = "story";
  let activeGlossaryIdx = 0;

  // Flashcard state
  let deckFilter = "all";
  let deckOrder = DATA.sites.map((s) => s.id);
  let cardIndex = 0;
  let cardFlipped = false;

  // Quiz state
  let quizSession = null;

  // Match game state
  let matchState = null;

  // Speech narration
  let isSpeaking = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    updateHeaderStats();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getLevelInfo(xp) {
    if (xp >= 900) return { level: 5, title: "Grand Historian", next: 1200 };
    if (xp >= 600) return { level: 4, title: "Junior Curator", next: 900 };
    if (xp >= 350) return { level: 3, title: "Archive Scholar", next: 600 };
    if (xp >= 150) return { level: 2, title: "Field Apprentice", next: 350 };
    return { level: 1, title: "Novice Explorer", next: 150 };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function addXP(amount, reason) {
    const beforeBadges = DATA.badges.filter((b) => b.check(state, DATA)).map((b) => b.id);
    state.xp += amount;
    saveState();
    const afterBadges = DATA.badges.filter((b) => b.check(state, DATA));
    const newlyEarned = afterBadges.find((b) => !beforeBadges.includes(b.id));
    if (newlyEarned) {
      showToast(`+${amount} XP · Badge Unlocked: ${newlyEarned.title}!`);
    } else if (reason) {
      showToast(`+${amount} XP · ${reason}`);
    }
  }

  function checkBadgeToastOnly() {
    saveState();
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    const icon = document.getElementById("themeIcon");
    if (icon) {
      icon.innerHTML = theme === "dark"
        ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    saveState();
  }

  function updateHeaderStats() {
    document.getElementById("xpCount").textContent = `${state.xp} XP`;
    document.getElementById("streakCount").textContent = `${state.streak}d`;
    document.getElementById("navLearnedCount").textContent = `${state.learned.length}`;
    document.getElementById("navCardCount").textContent = `${state.masteredCards.length}/${DATA.sites.length}`;
  }

  function siteImageMarkup(site, cls = "") {
    return `<img class="${cls}" src="${escapeHtml(site.image)}" alt="${escapeHtml(site.name)} in ${escapeHtml(site.location)}" loading="lazy" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='grid';" />
      <div class="art-fallback" style="display:none; background:linear-gradient(135deg, ${escapeHtml(site.accent)}, #22354a);">
        <div><div style="font-size:1.1rem;font-weight:700;">${escapeHtml(site.name)}</div><div style="font-size:0.78rem;opacity:0.85;">${escapeHtml(site.location)}</div></div>
      </div>`;
  }

  function getBadgeSvg(kind) {
    const icons = {
      compass: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10 16 8"/></svg>',
      bookmark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
      globe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18"/></svg>',
      feather: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/></svg>',
      award: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.48 12.89L17 22l-5-3-5 3 1.52-9.11"/></svg>',
      layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      spark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></svg>',
      crown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18h18l-2-10-4.5 4L12 6l-2.5 6L5 8z"/></svg>'
    };
    return icons[kind] || icons.award;
  }

  /* ---------- Navigation ---------- */
  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });
    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `view-${tab}`);
    });
    if (tab === "map") renderMap();
    if (tab === "timeline") renderTimeline();
    if (tab === "flashcards") renderFlashcards();
    if (tab === "quiz") renderQuiz();
    if (tab === "match") {
      if (!matchState) startMatchRound();
      else renderMatch();
    }
    if (tab === "journal") renderJournal();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- Explore View ---------- */
  function getFilteredSites() {
    const q = searchQuery.trim().toLowerCase();
    return DATA.sites.filter((site) => {
      if (selectedRegion !== "All" && site.region !== selectedRegion) return false;
      if (selectedEra !== "All" && site.era !== selectedEra) return false;
      if (q) {
        const hay = `${site.name} ${site.location} ${site.country} ${site.region} ${site.civilization} ${site.style} ${site.era} ${site.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderHero() {
    const dayIdx = new Date().getDate() % DATA.sites.length;
    const featured = DATA.sites[dayIdx];
    const pct = Math.round((state.learned.length / DATA.sites.length) * 100);
    const lvl = getLevelInfo(state.xp);

    document.getElementById("heroBanner").innerHTML = `
      <div class="hero-content">
        <div class="hero-eyebrow">Featured Monument of the Day</div>
        <h1 class="hero-title">Discover living history with Markiva.</h1>
        <p class="hero-sub">Journey across 12 iconic heritage wonders through interactive stories, audio narration, world maps, flashcards, quizzes, and your own student field journal.</p>
        <div class="hero-actions">
          <button class="btn btn-accent" type="button" id="heroOpenFeatured">Explore ${escapeHtml(featured.name)}</button>
          <button class="btn btn-outline" type="button" style="background:rgba(255,253,249,0.12);border-color:rgba(255,253,249,0.28);color:#fffdf9;" id="heroStartQuiz">Launch Quiz Lab</button>
        </div>
        <div class="hero-progress-strip">
          <span><strong>Level ${lvl.level}</strong> · ${escapeHtml(lvl.title)}</span>
          <div class="hero-progress-bar" aria-label="Course completion"><div class="hero-progress-fill" style="width:${pct}%"></div></div>
          <span>${state.learned.length}/${DATA.sites.length} learned</span>
        </div>
      </div>
      <div class="hero-media">
        ${siteImageMarkup(featured)}
        <div class="hero-media-caption">
          <div>
            <strong>${escapeHtml(featured.name)}</strong>
            <span>${escapeHtml(featured.location)} · ${escapeHtml(featured.yearLabel)}</span>
          </div>
          <span class="era-pill">${escapeHtml(featured.era)}</span>
        </div>
      </div>
    `;

    document.getElementById("heroOpenFeatured").addEventListener("click", () => openLesson(featured.id));
    document.getElementById("heroStartQuiz").addEventListener("click", () => {
      switchTab("quiz");
      startQuiz("quick");
    });
  }

  function renderExploreFilters() {
    const rBox = document.getElementById("regionFilters");
    rBox.innerHTML = DATA.regions.map((reg) =>
      `<button class="chip ${selectedRegion === reg ? "active" : ""}" type="button" data-region="${escapeHtml(reg)}">${escapeHtml(reg)}</button>`
    ).join("");
    rBox.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedRegion = btn.dataset.region;
        renderExploreFilters();
        renderSiteGrid();
      });
    });

    const eBox = document.getElementById("eraFilters");
    eBox.innerHTML = DATA.eras.map((era) =>
      `<button class="chip era-chip ${selectedEra === era.id ? "active" : ""}" type="button" data-era="${escapeHtml(era.id)}" title="${escapeHtml(era.range)}">${escapeHtml(era.label)}</button>`
    ).join("");
    eBox.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedEra = btn.dataset.era;
        renderExploreFilters();
        renderSiteGrid();
      });
    });
  }

  function renderSiteGrid() {
    const list = getFilteredSites();
    document.getElementById("navExploreCount").textContent = `${list.length}`;
    const grid = document.getElementById("siteGrid");

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
        <h3 style="margin:0 0 6px;font-family:var(--font-display);">No heritage sites match that filter</h3>
        <p style="margin:0 0 14px;">Try clearing your search term or selecting "All" regions and eras.</p>
        <button class="btn btn-primary btn-sm" type="button" id="clearFiltersBtn">Reset Filters</button>
      </div>`;
      document.getElementById("clearFiltersBtn").addEventListener("click", () => {
        selectedRegion = "All";
        selectedEra = "All";
        searchQuery = "";
        document.getElementById("globalSearch").value = "";
        renderExploreFilters();
        renderSiteGrid();
      });
      return;
    }

    grid.innerHTML = list.map((site) => {
      const saved = state.bookmarks.includes(site.id);
      const learned = state.learned.includes(site.id);
      return `
        <article class="site-card" data-site="${escapeHtml(site.id)}" tabindex="0" role="button" aria-label="Open lesson for ${escapeHtml(site.name)}">
          <div class="site-media">
            ${siteImageMarkup(site)}
            <div class="media-badges">
              <span class="era-pill">${escapeHtml(site.era)}</span>
              <button class="bookmark-fab ${saved ? "saved" : ""}" type="button" data-bookmark="${escapeHtml(site.id)}" aria-label="${saved ? "Remove bookmark" : "Bookmark site"}" title="${saved ? "Saved" : "Save for later"}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              </button>
            </div>
            ${learned ? `<span class="learned-ribbon">✓ Learned</span>` : ""}
          </div>
          <div class="site-body">
            <div class="site-meta">
              <span>${escapeHtml(site.region)}</span>
              <span>${escapeHtml(site.yearLabel)}</span>
            </div>
            <h3 class="site-title">${escapeHtml(site.name)}</h3>
            <p class="site-summary">${escapeHtml(site.summary)}</p>
            <div class="site-foot">
              <span>${escapeHtml(site.gradeBand)} · ${escapeHtml(site.readTime)}</span>
              <span class="site-foot-cta">Open lesson →</span>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".site-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-bookmark]")) return;
        openLesson(card.dataset.site);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLesson(card.dataset.site);
        }
      });
    });

    grid.querySelectorAll("[data-bookmark]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleBookmark(btn.dataset.bookmark);
      });
    });
  }

  function toggleBookmark(id) {
    const idx = state.bookmarks.indexOf(id);
    if (idx === -1) {
      state.bookmarks.push(id);
      showToast("Saved to your reading list");
    } else {
      state.bookmarks.splice(idx, 1);
      showToast("Removed from reading list");
    }
    checkBadgeToastOnly();
    renderSiteGrid();
    if (activeTab === "journal") renderJournal();
    if (currentModalSiteId === id) renderModalDialog();
  }

  /* ---------- Interactive World Map ---------- */
  function renderMap() {
    const svg = document.getElementById("worldMapSvg");
    // Crisp stylized vector continent silhouettes in 1000x500 coordinate space
    const continents = `
      <g opacity="0.22" stroke="var(--primary)" stroke-width="0.6" stroke-dasharray="4 6">
        <line x1="0" y1="125" x2="1000" y2="125"/><line x1="0" y1="250" x2="1000" y2="250"/><line x1="0" y1="375" x2="1000" y2="375"/>
        <line x1="250" y1="0" x2="250" y2="500"/><line x1="500" y1="0" x2="500" y2="500"/><line x1="750" y1="0" x2="750" y2="500"/>
      </g>
      <g class="map-land">
        <!-- North America -->
        <path d="M58,88 L125,68 L225,58 L302,82 L318,118 L280,152 L248,186 L225,212 L212,248 L228,266 L205,274 L178,246 L142,202 L106,162 L76,125 Z"/>
        <!-- Greenland -->
        <path d="M322,38 L388,30 L405,64 L362,88 L332,68 Z"/>
        <!-- South America -->
        <path d="M236,272 L286,268 L336,306 L342,346 L312,395 L286,448 L266,444 L256,396 L246,342 L230,305 Z"/>
        <!-- Europe -->
        <path d="M454,96 L505,74 L558,76 L588,108 L582,146 L552,168 L528,162 L512,175 L488,164 L466,172 L448,150 L452,124 Z"/>
        <!-- UK/Ireland -->
        <path d="M446,110 L460,104 L464,126 L448,132 Z"/>
        <!-- Africa -->
        <path d="M444,186 L506,178 L560,192 L584,230 L608,262 L586,322 L560,378 L524,414 L496,386 L484,328 L452,294 L434,248 L434,212 Z"/>
        <!-- Asia -->
        <path d="M562,84 L658,64 L778,66 L878,84 L922,122 L898,160 L862,176 L836,216 L798,256 L770,282 L746,246 L722,254 L702,282 L674,250 L642,238 L612,244 L584,210 L578,162 L554,132 Z"/>
        <!-- Japan -->
        <path d="M858,166 L874,158 L878,192 L860,204 Z"/>
        <!-- Indonesia / SE Islands -->
        <path d="M768,296 L804,296 L822,312 L784,316 Z"/>
        <path d="M826,302 L860,308 L852,320 L822,315 Z"/>
        <!-- Australia -->
        <path d="M800,348 L866,338 L912,374 L902,418 L854,432 L808,412 L792,380 Z"/>
      </g>
    `;

    const pins = DATA.sites.map((site) => {
      const { x, y } = site.mapCoords;
      const isLearned = state.learned.includes(site.id);
      const isSel = site.id === mapSelectedId;
      const fill = isSel ? "var(--gold)" : isLearned ? "var(--sage)" : "var(--accent)";
      return `
        <g class="map-pin" data-map-pin="${escapeHtml(site.id)}" role="button" tabindex="0" aria-label="${escapeHtml(site.name)}">
          ${isSel ? `<circle class="map-pin-pulse" cx="${x}" cy="${y}" r="11" style="fill:var(--gold)" />` : `<circle class="map-pin-pulse" cx="${x}" cy="${y}" r="9" />`}
          <circle cx="${x}" cy="${y}" r="${isSel ? 8.5 : 6.5}" fill="${fill}" stroke="#fffdf9" stroke-width="2" />
          <title>${escapeHtml(site.name)} (${escapeHtml(site.country)})</title>
        </g>
      `;
    }).join("");

    svg.innerHTML = continents + pins;
    svg.querySelectorAll("[data-map-pin]").forEach((pin) => {
      pin.addEventListener("click", () => {
        mapSelectedId = pin.dataset.mapPin;
        renderMap();
      });
      pin.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          mapSelectedId = pin.dataset.mapPin;
          renderMap();
        }
      });
    });

    const site = DATA.sites.find((s) => s.id === mapSelectedId) || DATA.sites[0];
    const learned = state.learned.includes(site.id);
    document.getElementById("mapPreview").innerHTML = `
      <div class="map-preview-media">${siteImageMarkup(site)}</div>
      <div class="map-preview-body">
        <div class="site-meta"><span>${escapeHtml(site.region)}</span><span>${escapeHtml(site.yearLabel)}</span></div>
        <h3 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.35rem;">${escapeHtml(site.name)}</h3>
        <p style="margin:0 0 8px;font-size:0.84rem;color:var(--ink-muted);font-weight:600;">${escapeHtml(site.location)} · ${escapeHtml(site.civilization)}</p>
        <p style="margin:0 0 16px;font-size:0.9rem;color:var(--ink-soft);">${escapeHtml(site.summary)}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" type="button" id="mapOpenLessonBtn">Open Full Lesson</button>
          <span class="chip" style="cursor:default;${learned ? "background:var(--sage-soft);color:var(--sage);border-color:var(--sage);" : ""}">${learned ? "✓ Learned" : "Not yet studied"}</span>
        </div>
      </div>
    `;
    document.getElementById("mapOpenLessonBtn").addEventListener("click", () => openLesson(site.id));
  }

  /* ---------- Timeline View ---------- */
  function renderTimeline() {
    const fBox = document.getElementById("timelineEraFilters");
    fBox.innerHTML = DATA.eras.map((era) =>
      `<button class="chip era-chip ${timelineEra === era.id ? "active" : ""}" type="button" data-t-era="${escapeHtml(era.id)}">${escapeHtml(era.label)}</button>`
    ).join("");
    fBox.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        timelineEra = btn.dataset.tEra;
        renderTimeline();
      });
    });

    const sorted = [...DATA.sites]
      .filter((s) => timelineEra === "All" || s.era === timelineEra)
      .sort((a, b) => a.yearSort - b.yearSort);

    const list = document.getElementById("timelineList");
    list.innerHTML = sorted.map((site) => {
      const learned = state.learned.includes(site.id);
      return `
        <div class="timeline-item ${learned ? "learned" : ""}" data-tl-site="${escapeHtml(site.id)}" role="button" tabindex="0">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div>
            <div class="timeline-year">${escapeHtml(site.yearLabel)}</div>
            <span class="timeline-era-tag">${escapeHtml(site.era)}</span>
          </div>
          <div class="timeline-card-inner">
            <img class="timeline-thumb" src="${escapeHtml(site.image)}" alt="${escapeHtml(site.name)}" onerror="this.style.display='none'" />
            <div>
              <div style="font-family:var(--font-display);font-weight:700;font-size:1.12rem;">${escapeHtml(site.name)} ${learned ? '<span style="font-size:0.75rem;color:var(--sage);font-family:var(--font-body);">· ✓ Learned</span>' : ""}</div>
              <div style="font-size:0.8rem;color:var(--accent);font-weight:700;">${escapeHtml(site.location)} · ${escapeHtml(site.civilization)}</div>
              <div style="font-size:0.88rem;color:var(--ink-soft);margin-top:3px;">${escapeHtml(site.summary)}</div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    list.querySelectorAll("[data-tl-site]").forEach((el) => {
      el.addEventListener("click", () => openLesson(el.dataset.tlSite));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLesson(el.dataset.tlSite);
        }
      });
    });
  }

  /* ---------- Flashcards View ---------- */
  function getDeckIds() {
    if (deckFilter === "review") {
      const unmastered = deckOrder.filter((id) => !state.masteredCards.includes(id));
      return unmastered;
    }
    return deckOrder;
  }

  function renderFlashcards() {
    const box = document.getElementById("flashcardContainer");
    const ids = getDeckIds();
    const masteredCount = state.masteredCards.length;
    const pct = Math.round((masteredCount / DATA.sites.length) * 100);

    if (!ids.length) {
      box.innerHTML = `<div class="empty-state">
        <h3 style="margin:0 0 8px;font-family:var(--font-display);">All flashcards mastered!</h3>
        <p style="margin:0 0 16px;">Outstanding recall — you've mastered all ${DATA.sites.length} heritage sites.</p>
        <button class="btn btn-primary btn-sm" type="button" id="showAllDeckBtn">Practice Full Deck Again</button>
      </div>`;
      document.getElementById("showAllDeckBtn").addEventListener("click", () => {
        deckFilter = "all";
        cardIndex = 0;
        cardFlipped = false;
        renderFlashcards();
      });
      return;
    }

    if (cardIndex >= ids.length) cardIndex = 0;
    const site = DATA.sites.find((s) => s.id === ids[cardIndex]);
    const isMastered = state.masteredCards.includes(site.id);

    box.innerHTML = `
      <div class="deck-controls">
        <div class="chip-row">
          <button class="chip ${deckFilter === "all" ? "active" : ""}" type="button" id="deckAllBtn">All Cards (${DATA.sites.length})</button>
          <button class="chip ${deckFilter === "review" ? "active" : ""}" type="button" id="deckReviewBtn">Needs Review (${DATA.sites.length - masteredCount})</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span style="font-size:0.84rem;font-weight:700;color:var(--ink-soft);">Card ${cardIndex + 1} / ${ids.length}</span>
          <button class="btn btn-outline btn-sm" type="button" id="shuffleDeckBtn">Shuffle</button>
        </div>
      </div>

      <div class="progress-line" title="Mastery Progress"><div class="progress-line-fill" style="width:${pct}%"></div></div>

      <div class="flip-scene">
        <div id="activeFlipCard" class="flip-card ${cardFlipped ? "flipped" : ""}" role="button" tabindex="0" aria-label="Flip flashcard">
          <div class="flip-face front">
            <div class="flip-kicker">${escapeHtml(site.region)} · ${escapeHtml(site.era)} ${isMastered ? "· ✓ Mastered" : ""}</div>
            <h3 class="flip-term">${escapeHtml(site.name)}</h3>
            <p style="margin:0 0 18px;color:var(--ink-soft);font-size:0.95rem;">What makes this ${escapeHtml(site.civilization)} site in ${escapeHtml(site.country)} unforgettable?</p>
            <span class="flip-hint">Click card or press <strong>Space</strong> to reveal answer</span>
          </div>
          <div class="flip-face back">
            <div class="flip-kicker">${escapeHtml(site.yearLabel)} · ${escapeHtml(site.style)}</div>
            <p class="flip-answer"><strong>${escapeHtml(site.summary)}</strong></p>
            <p style="font-size:0.88rem;color:var(--ink-soft);max-width:540px;margin:0 0 10px;"><em>Secret Fact:</em> ${escapeHtml(site.secretFact)}</p>
            <button class="btn btn-outline btn-sm" type="button" id="cardOpenLesson">Open full lesson</button>
          </div>
        </div>
      </div>

      <div class="deck-actions">
        <button class="btn btn-outline" type="button" id="prevCardBtn">← Previous</button>
        <button class="btn btn-soft" type="button" id="stillLearningBtn">Still Learning</button>
        <button class="btn btn-sage" type="button" id="markMasteredBtn">${isMastered ? "✓ Mastered" : "Mark Mastered (+15 XP)"}</button>
        <button class="btn btn-outline" type="button" id="nextCardBtn">Next →</button>
      </div>
    `;

    document.getElementById("deckAllBtn").addEventListener("click", () => { deckFilter = "all"; cardIndex = 0; cardFlipped = false; renderFlashcards(); });
    document.getElementById("deckReviewBtn").addEventListener("click", () => { deckFilter = "review"; cardIndex = 0; cardFlipped = false; renderFlashcards(); });
    document.getElementById("shuffleDeckBtn").addEventListener("click", () => {
      deckOrder = [...deckOrder].sort(() => Math.random() - 0.5);
      cardIndex = 0;
      cardFlipped = false;
      renderFlashcards();
      showToast("Deck shuffled");
    });

    const flipEl = document.getElementById("activeFlipCard");
    flipEl.addEventListener("click", (e) => {
      if (e.target.closest("#cardOpenLesson")) return;
      cardFlipped = !cardFlipped;
      flipEl.classList.toggle("flipped", cardFlipped);
    });
    document.getElementById("cardOpenLesson").addEventListener("click", (e) => {
      e.stopPropagation();
      openLesson(site.id);
    });

    document.getElementById("prevCardBtn").addEventListener("click", () => {
      cardIndex = (cardIndex - 1 + ids.length) % ids.length;
      cardFlipped = false;
      renderFlashcards();
    });
    document.getElementById("nextCardBtn").addEventListener("click", () => {
      cardIndex = (cardIndex + 1) % ids.length;
      cardFlipped = false;
      renderFlashcards();
    });
    document.getElementById("stillLearningBtn").addEventListener("click", () => {
      state.masteredCards = state.masteredCards.filter((id) => id !== site.id);
      saveState();
      cardIndex = (cardIndex + 1) % ids.length;
      cardFlipped = false;
      renderFlashcards();
    });
    document.getElementById("markMasteredBtn").addEventListener("click", () => {
      if (!state.masteredCards.includes(site.id)) {
        state.masteredCards.push(site.id);
        addXP(15, `Mastered ${site.name}`);
      }
      cardFlipped = false;
      cardIndex = (cardIndex + 1) % Math.max(getDeckIds().length, 1);
      renderFlashcards();
    });
  }

  /* ---------- Quiz Lab ---------- */
  function buildQuestionPool(mode, siteId = null) {
    const siteQs = DATA.sites.map((s) => ({
      siteId: s.id,
      siteName: s.name,
      question: s.quiz.question,
      options: s.quiz.options,
      correct: s.quiz.correct,
      explanation: s.quiz.explanation
    }));
    const extraQs = DATA.extraQuiz.map((q) => ({
      ...q,
      siteName: (DATA.sites.find((s) => s.id === q.siteId) || {}).name || "Heritage"
    }));
    let pool = [...siteQs, ...extraQs];

    if (mode === "site" && siteId) {
      pool = pool.filter((q) => q.siteId === siteId);
    } else {
      pool.sort(() => Math.random() - 0.5);
      if (mode === "quick") pool = pool.slice(0, 5);
      if (mode === "full") pool = pool.slice(0, 10);
      if (mode === "ancient") {
        const ancients = new Set(DATA.sites.filter((s) => s.era === "Ancient" || s.era === "Classical").map((s) => s.id));
        pool = pool.filter((q) => ancients.has(q.siteId)).slice(0, 6);
      }
    }
    return pool;
  }

  function startQuiz(mode, siteId = null) {
    const questions = buildQuestionPool(mode, siteId);
    quizSession = {
      mode,
      questions,
      index: 0,
      score: 0,
      streak: 0,
      answered: false,
      chosen: null,
      missed: []
    };
    renderQuiz();
  }

  function renderQuiz() {
    const box = document.getElementById("quizContainer");
    if (!quizSession) {
      box.innerHTML = `
        <div class="quiz-modes">
          <button class="mode-card" type="button" data-qmode="quick">
            <div class="mode-icon">⚡</div>
            <h3 style="margin:0 0 6px;font-family:var(--font-display);">Quick Warm-Up</h3>
            <p style="margin:0;font-size:0.86rem;color:var(--ink-soft);">5 fast mixed questions to test your memory and keep your streak glowing.</p>
          </button>
          <button class="mode-card" type="button" data-qmode="full">
            <div class="mode-icon" style="background:var(--accent-soft);color:var(--accent);">🏆</div>
            <h3 style="margin:0 0 6px;font-family:var(--font-display);">Full Heritage Exam</h3>
            <p style="margin:0;font-size:0.86rem;color:var(--ink-soft);">10 challenging questions spanning architecture, astronomy, and global history.</p>
          </button>
          <button class="mode-card" type="button" data-qmode="ancient">
            <div class="mode-icon" style="background:var(--gold-soft);color:var(--gold);">🏛️</div>
            <h3 style="margin:0 0 6px;font-family:var(--font-display);">Ancient & Classical</h3>
            <p style="margin:0;font-size:0.86rem;color:var(--ink-soft);">Focus on Egypt, Greece, Rome, Petra, and the early Great Wall frontiers.</p>
          </button>
        </div>
        <div class="panel-card">
          <h3>Your Quiz Stats</h3>
          <div style="display:flex;gap:24px;flex-wrap:wrap;">
            <div><span class="kpi-label">Quizzes Completed</span><div class="kpi-value" style="font-size:1.5rem;">${state.quizzesTaken}</div></div>
            <div><span class="kpi-label">Best Accuracy</span><div class="kpi-value" style="font-size:1.5rem;">${state.bestQuizPct}%</div></div>
          </div>
        </div>
      `;
      box.querySelectorAll("[data-qmode]").forEach((btn) => {
        btn.addEventListener("click", () => startQuiz(btn.dataset.qmode));
      });
      return;
    }

    if (quizSession.index >= quizSession.questions.length) {
      const total = quizSession.questions.length;
      const pct = Math.round((quizSession.score / total) * 100);
      const earned = quizSession.score * 20;
      const missedHtml = quizSession.missed.length
        ? `<div style="text-align:left;margin-top:20px;">
            <h4 style="margin:0 0 10px;font-family:var(--font-display);">Review Missed Questions</h4>
            ${quizSession.missed.map((m) => `
              <div class="note-list-item">
                <div style="font-weight:700;font-size:0.9rem;margin-bottom:4px;">${escapeHtml(m.question)}</div>
                <div style="font-size:0.84rem;color:var(--sage);font-weight:600;">Correct: ${escapeHtml(m.options[m.correct])}</div>
                <div style="font-size:0.82rem;color:var(--ink-soft);margin-top:2px;">${escapeHtml(m.explanation)}</div>
              </div>
            `).join("")}
          </div>`
        : `<p style="color:var(--sage);font-weight:700;margin-top:12px;">Perfect score! Not a single question missed.</p>`;

      box.innerHTML = `
        <div class="quiz-card" style="text-align:center;">
          <div class="section-eyebrow">Round Complete</div>
          <h3 style="margin:6px 0;font-family:var(--font-display);font-size:2.2rem;">${quizSession.score} / ${total} (${pct}%)</h3>
          <p style="margin:0 0 16px;color:var(--ink-soft);">You earned <strong>+${earned} XP</strong> during this quiz round.</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" type="button" id="quizRetryBtn">Play Another Round</button>
            <button class="btn btn-outline" type="button" id="quizHomeBtn">Choose Different Mode</button>
          </div>
          ${missedHtml}
        </div>
      `;
      document.getElementById("quizRetryBtn").addEventListener("click", () => startQuiz(quizSession.mode));
      document.getElementById("quizHomeBtn").addEventListener("click", () => { quizSession = null; renderQuiz(); });
      return;
    }

    const q = quizSession.questions[quizSession.index];
    const progressPct = Math.round(((quizSession.index) / quizSession.questions.length) * 100);
    const letters = ["A", "B", "C", "D"];

    box.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-top">
          <span>Question ${quizSession.index + 1} of ${quizSession.questions.length} · ${escapeHtml(q.siteName)}</span>
          <span>Score: ${quizSession.score} ${quizSession.streak >= 2 ? `· 🔥 ${quizSession.streak} streak` : ""}</span>
        </div>
        <div class="progress-line" style="margin-bottom:8px;"><div class="progress-line-fill" style="width:${progressPct}%"></div></div>
        <h3 class="quiz-q">${escapeHtml(q.question)}</h3>
        <div class="quiz-options">
          ${q.options.map((opt, idx) => {
            let cls = "";
            if (quizSession.answered) {
              if (idx === q.correct) cls = "correct";
              else if (idx === quizSession.chosen) cls = "wrong";
            }
            return `<button class="quiz-opt ${cls}" type="button" data-opt="${idx}" ${quizSession.answered ? "disabled" : ""}>
              <span class="quiz-letter">${letters[idx]}</span>
              <span>${escapeHtml(opt)}</span>
            </button>`;
          }).join("")}
        </div>
        ${quizSession.answered ? `
          <div class="quiz-feedback ${quizSession.chosen === q.correct ? "good" : "bad"}">
            <strong>${quizSession.chosen === q.correct ? "Correct! +20 XP" : "Not quite — good try!"}</strong>
            <div style="margin-top:4px;">${escapeHtml(q.explanation)}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;">
            <button class="btn btn-soft btn-sm" type="button" id="quizQuitBtn">Exit Quiz</button>
            <button class="btn btn-primary" type="button" id="quizNextBtn">${quizSession.index + 1 === quizSession.questions.length ? "View Results" : "Next Question →"}</button>
          </div>
        ` : `
          <div style="margin-top:16px;">
            <button class="btn btn-soft btn-sm" type="button" id="quizQuitBtn">Exit Quiz</button>
          </div>
        `}
      </div>
    `;

    box.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizSession.answered) return;
        const chosen = Number(btn.dataset.opt);
        quizSession.answered = true;
        quizSession.chosen = chosen;
        if (chosen === q.correct) {
          quizSession.score += 1;
          quizSession.streak += 1;
          addXP(20, null);
        } else {
          quizSession.streak = 0;
          quizSession.missed.push(q);
        }
        renderQuiz();
      });
    });

    document.getElementById("quizQuitBtn").addEventListener("click", () => { quizSession = null; renderQuiz(); });
    const nextBtn = document.getElementById("quizNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        quizSession.index += 1;
        quizSession.answered = false;
        quizSession.chosen = null;
        if (quizSession.index >= quizSession.questions.length) {
          state.quizzesTaken += 1;
          const pct = Math.round((quizSession.score / quizSession.questions.length) * 100);
          if (pct > state.bestQuizPct) state.bestQuizPct = pct;
          saveState();
        }
        renderQuiz();
      });
    }
  }

  /* ---------- Match Game ---------- */
  function startMatchRound() {
    const chosen = [...DATA.matchPairs].sort(() => Math.random() - 0.5).slice(0, 6);
    matchState = {
      pairs: chosen,
      left: chosen.map((p) => ({ id: p.id, label: p.a })).sort(() => Math.random() - 0.5),
      right: chosen.map((p) => ({ id: p.id, label: p.b })).sort(() => Math.random() - 0.5),
      selectedLeft: null,
      selectedRight: null,
      matchedIds: [],
      moves: 0,
      wrongPair: null,
      rewarded: false
    };
    renderMatch();
  }

  function renderMatch() {
    const box = document.getElementById("matchContainer");
    if (!matchState) { startMatchRound(); return; }
    const done = matchState.matchedIds.length === matchState.pairs.length;

    box.innerHTML = `
      <div class="match-stats">
        <span class="stat-pill">Matched: <strong>${matchState.matchedIds.length} / ${matchState.pairs.length}</strong></span>
        <span class="stat-pill">Moves: <strong>${matchState.moves}</strong></span>
        <span class="stat-pill">Wins: <strong>${state.matchWins}</strong></span>
      </div>
      ${done ? `
        <div class="callout gold" style="margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div><strong>🎉 Round Cleared in ${matchState.moves} moves!</strong> You earned +60 XP for connecting every monument to its signature feature.</div>
          <button class="btn btn-accent btn-sm" type="button" id="matchPlayAgain">Play Again</button>
        </div>
      ` : ""}
      <div class="match-grid">
        <div class="match-col">
          <div class="match-col-title">Monuments</div>
          ${matchState.left.map((item) => {
            const matched = matchState.matchedIds.includes(item.id);
            const selected = matchState.selectedLeft === item.id;
            const shake = matchState.wrongPair && matchState.wrongPair.left === item.id;
            return `<button class="match-tile ${matched ? "matched" : ""} ${selected ? "selected" : ""} ${shake ? "shake" : ""}" type="button" data-left="${escapeHtml(item.id)}" ${matched ? "disabled" : ""}>${matched ? "✓ " : ""}${escapeHtml(item.label)}</button>`;
          }).join("")}
        </div>
        <div class="match-col">
          <div class="match-col-title">Signature Fact / Secret</div>
          ${matchState.right.map((item) => {
            const matched = matchState.matchedIds.includes(item.id);
            const selected = matchState.selectedRight === item.id;
            const shake = matchState.wrongPair && matchState.wrongPair.right === item.id;
            return `<button class="match-tile ${matched ? "matched" : ""} ${selected ? "selected" : ""} ${shake ? "shake" : ""}" type="button" data-right="${escapeHtml(item.id)}" ${matched ? "disabled" : ""}>${matched ? "✓ " : ""}${escapeHtml(item.label)}</button>`;
          }).join("")}
        </div>
      </div>
    `;

    if (done) {
      document.getElementById("matchPlayAgain").addEventListener("click", startMatchRound);
    }

    function tryEvaluate() {
      if (!matchState.selectedLeft || !matchState.selectedRight) {
        renderMatch();
        return;
      }
      matchState.moves += 1;
      if (matchState.selectedLeft === matchState.selectedRight) {
        matchState.matchedIds.push(matchState.selectedLeft);
        matchState.selectedLeft = null;
        matchState.selectedRight = null;
        matchState.wrongPair = null;
        if (matchState.matchedIds.length === matchState.pairs.length && !matchState.rewarded) {
          matchState.rewarded = true;
          state.matchWins += 1;
          addXP(60, "Heritage Match cleared!");
        }
        renderMatch();
      } else {
        matchState.wrongPair = { left: matchState.selectedLeft, right: matchState.selectedRight };
        renderMatch();
        setTimeout(() => {
          if (!matchState) return;
          matchState.wrongPair = null;
          matchState.selectedLeft = null;
          matchState.selectedRight = null;
          renderMatch();
        }, 380);
      }
    }

    box.querySelectorAll("[data-left]").forEach((btn) => {
      btn.addEventListener("click", () => {
        matchState.selectedLeft = btn.dataset.left;
        tryEvaluate();
      });
    });
    box.querySelectorAll("[data-right]").forEach((btn) => {
      btn.addEventListener("click", () => {
        matchState.selectedRight = btn.dataset.right;
        tryEvaluate();
      });
    });
  }

  /* ---------- Journal / Progress View ---------- */
  function renderJournal() {
    const lvl = getLevelInfo(state.xp);
    const savedNotes = Object.entries(state.notes).filter(([, txt]) => txt && txt.trim());
    const regionSet = [...new Set(DATA.sites.map((s) => s.region))];

    document.getElementById("journalContainer").innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Scholar Rank</div>
          <div class="kpi-value">Lv. ${lvl.level}</div>
          <div class="kpi-sub">${escapeHtml(lvl.title)} · ${state.xp} / ${lvl.next} XP</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Sites Learned</div>
          <div class="kpi-value">${state.learned.length}/${DATA.sites.length}</div>
          <div class="kpi-sub">${Math.round((state.learned.length / DATA.sites.length) * 100)}% of curriculum</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Flashcards Mastered</div>
          <div class="kpi-value">${state.masteredCards.length}</div>
          <div class="kpi-sub">Active recall deck</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Best Quiz Accuracy</div>
          <div class="kpi-value">${state.bestQuizPct}%</div>
          <div class="kpi-sub">${state.quizzesTaken} rounds played</div>
        </div>
      </div>

      <div class="journal-grid">
        <div>
          <div class="panel-card">
            <h3>Unlocked Badges (${DATA.badges.filter((b) => b.check(state, DATA)).length}/${DATA.badges.length})</h3>
            <div class="badge-grid">
              ${DATA.badges.map((b) => {
                const earned = b.check(state, DATA);
                return `<div class="badge-tile ${earned ? "earned" : ""}">
                  <div class="badge-icon">${getBadgeSvg(b.icon)}</div>
                  <div class="badge-name">${escapeHtml(b.title)}</div>
                  <div class="badge-desc">${escapeHtml(b.desc)}</div>
                </div>`;
              }).join("")}
            </div>
          </div>

          <div class="panel-card">
            <h3>Saved Field Notes (${savedNotes.length})</h3>
            ${savedNotes.length ? savedNotes.map(([siteId, txt]) => {
              const s = DATA.sites.find((x) => x.id === siteId);
              if (!s) return "";
              return `<div class="note-list-item">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                  <strong>${escapeHtml(s.name)}</strong>
                  <button class="btn btn-soft btn-sm" type="button" data-open-note="${escapeHtml(s.id)}">Edit</button>
                </div>
                <div style="font-size:0.88rem;color:var(--ink-soft);white-space:pre-wrap;">${escapeHtml(txt)}</div>
              </div>`;
            }).join("") : `<p style="margin:0;color:var(--ink-muted);font-size:0.9rem;">No field notes yet. Open any heritage lesson and record reflections in the "Field Notes" tab.</p>`}
          </div>
        </div>

        <div>
          <div class="panel-card">
            <h3>Mastery by Region</h3>
            ${regionSet.map((reg) => {
              const total = DATA.sites.filter((s) => s.region === reg).length;
              const done = DATA.sites.filter((s) => s.region === reg && state.learned.includes(s.id)).length;
              const pct = Math.round((done / total) * 100);
              return `<div class="region-bar-row">
                <div class="region-bar-label"><span>${escapeHtml(reg)}</span><span>${done}/${total}</span></div>
                <div class="progress-line" style="margin-bottom:0;"><div class="progress-line-fill" style="width:${pct}%"></div></div>
              </div>`;
            }).join("")}
          </div>

          <div class="panel-card">
            <h3>Bookmarked Sites (${state.bookmarks.length})</h3>
            ${state.bookmarks.length ? state.bookmarks.map((id) => {
              const s = DATA.sites.find((x) => x.id === id);
              if (!s) return "";
              return `<div class="note-list-item" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <div><strong style="font-size:0.92rem;">${escapeHtml(s.name)}</strong><div style="font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(s.location)} · ${escapeHtml(s.yearLabel)}</div></div>
                <button class="btn btn-primary btn-sm" type="button" data-open-bm="${escapeHtml(s.id)}">Open</button>
              </div>`;
            }).join("") : `<p style="margin:0;color:var(--ink-muted);font-size:0.9rem;">Bookmark any monument card on the Explore page to save it here for exam revision.</p>`}
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll("[data-open-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentModalTab = "notes";
        openLesson(btn.dataset.openNote, "notes");
      });
    });
    document.querySelectorAll("[data-open-bm]").forEach((btn) => {
      btn.addEventListener("click", () => openLesson(btn.dataset.openBm));
    });
  }

  /* ---------- Lesson Detail Modal ---------- */
  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
  }

  function openLesson(siteId, initialTab = "story") {
    currentModalSiteId = siteId;
    currentModalTab = initialTab;
    activeGlossaryIdx = 0;
    stopSpeech();
    renderModalDialog();
    document.getElementById("lessonModal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLesson() {
    stopSpeech();
    currentModalSiteId = null;
    document.getElementById("lessonModal").classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderModalDialog() {
    const site = DATA.sites.find((s) => s.id === currentModalSiteId);
    if (!site) return;
    const saved = state.bookmarks.includes(site.id);
    const learned = state.learned.includes(site.id);
    const noteText = state.notes[site.id] || "";

    let tabBody = "";
    if (currentModalTab === "story") {
      const gTerm = site.glossary[activeGlossaryIdx] || site.glossary[0];
      tabBody = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
          <strong style="font-size:0.86rem;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.06em;">Student Reading</strong>
          <button class="btn btn-outline btn-sm" type="button" id="listenBtn">
            ${isSpeaking ? "⏸ Stop Narration" : "🔊 Listen to Lesson"}
          </button>
        </div>
        ${site.story.map((p) => `<p style="margin:0 0 12px;font-size:0.96rem;line-height:1.65;">${escapeHtml(p)}</p>`).join("")}
        <div class="callout"><strong>Why It Matters:</strong> ${escapeHtml(site.whyItMatters)}</div>
        <div class="callout gold"><strong>Did You Know?</strong> ${escapeHtml(site.secretFact)}</div>
        <h4 style="margin:18px 0 6px;font-family:var(--font-display);">Interactive Vocabulary</h4>
        <div style="font-size:0.82rem;color:var(--ink-muted);">Click a key term to view its student definition:</div>
        <div class="glossary-chips">
          ${site.glossary.map((g, i) => `<button class="glossary-chip" type="button" data-gidx="${i}" style="${i === activeGlossaryIdx ? "background:var(--primary);color:#fff;" : ""}">${escapeHtml(g.term)}</button>`).join("")}
        </div>
        <div class="glossary-def-box"><strong>${escapeHtml(gTerm.term)}:</strong> ${escapeHtml(gTerm.def)}</div>
      `;
    } else if (currentModalTab === "architecture") {
      tabBody = `
        <p style="margin:0 0 16px;color:var(--ink-soft);font-size:0.94rem;">Explore the four key structural features and engineering breakthroughs that make <strong>${escapeHtml(site.name)}</strong> endure.</p>
        <div class="arch-list">
          ${site.architecture.map((a, idx) => `
            <div class="arch-card">
              <div class="arch-num">${idx + 1}</div>
              <h4 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.05rem;">${escapeHtml(a.title)}</h4>
              <p style="margin:0;font-size:0.88rem;color:var(--ink-soft);">${escapeHtml(a.detail)}</p>
            </div>
          `).join("")}
        </div>
      `;
    } else if (currentModalTab === "timeline") {
      tabBody = `
        <p style="margin:0 0 14px;color:var(--ink-soft);font-size:0.94rem;">Key milestones in the history of <strong>${escapeHtml(site.name)}</strong>:</p>
        <div class="timeline-track">
          ${site.timeline.map((ev) => `
            <div class="timeline-item" style="cursor:default;">
              <span class="timeline-dot"></span>
              <div class="timeline-year">${escapeHtml(ev.year)}</div>
              <div style="font-size:0.92rem;">${escapeHtml(ev.event)}</div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (currentModalTab === "notes") {
      tabBody = `
        <p style="margin:0 0 10px;color:var(--ink-soft);font-size:0.92rem;">Write reflections, exam study points, or questions for class about <strong>${escapeHtml(site.name)}</strong>. Saved automatically on this device.</p>
        <textarea id="siteNotesInput" class="notes-textarea" placeholder="Example: The outward-leaning minarets were an earthquake safety design...">${escapeHtml(noteText)}</textarea>
        <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" type="button" id="saveNotesBtn">Save Field Note</button>
          <button class="btn btn-outline btn-sm" type="button" id="copyCitationBtn">Copy Study Citation</button>
        </div>
      `;
    }

    document.getElementById("lessonDialog").innerHTML = `
      <div class="modal-hero">
        ${siteImageMarkup(site)}
        <div class="modal-hero-scrim">
          <div class="modal-hero-top">
            <span class="era-pill">${escapeHtml(site.era)} · UNESCO ${site.unescoYear}</span>
            <div style="display:flex;gap:8px;">
              <button class="modal-close" type="button" id="modalBmBtn" title="${saved ? "Remove bookmark" : "Bookmark"}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              </button>
              <button class="modal-close" type="button" id="modalCloseBtn" aria-label="Close lesson">✕</button>
            </div>
          </div>
          <div>
            <h2 id="modalTitle" class="modal-title">${escapeHtml(site.name)}</h2>
            <div class="modal-sub">${escapeHtml(site.location)} · ${escapeHtml(site.civilization)}</div>
          </div>
        </div>
      </div>

      <div class="modal-facts">
        <div class="fact-cell"><div class="fact-k">Date</div><div class="fact-v">${escapeHtml(site.yearLabel)}</div></div>
        <div class="fact-cell"><div class="fact-k">Style</div><div class="fact-v">${escapeHtml(site.style)}</div></div>
        <div class="fact-cell"><div class="fact-k">Region</div><div class="fact-v">${escapeHtml(site.region)}</div></div>
        <div class="fact-cell"><div class="fact-k">Level</div><div class="fact-v">${escapeHtml(site.gradeBand)}</div></div>
      </div>

      <div class="modal-tabs" role="tablist">
        <button class="modal-tab ${currentModalTab === "story" ? "active" : ""}" type="button" data-mtab="story">Story & Terms</button>
        <button class="modal-tab ${currentModalTab === "architecture" ? "active" : ""}" type="button" data-mtab="architecture">Architecture & Secrets</button>
        <button class="modal-tab ${currentModalTab === "timeline" ? "active" : ""}" type="button" data-mtab="timeline">Site Timeline</button>
        <button class="modal-tab ${currentModalTab === "notes" ? "active" : ""}" type="button" data-mtab="notes">Field Notes${noteText.trim() ? " •" : ""}</button>
      </div>

      <div class="modal-body">${tabBody}</div>

      <div class="modal-footer">
        <button class="btn btn-outline btn-sm" type="button" id="quizThisSiteBtn">Quiz This Site</button>
        <button class="btn ${learned ? "btn-sage" : "btn-accent"}" type="button" id="markLearnedBtn">
          ${learned ? "✓ Marked as Learned" : "Mark as Learned (+50 XP)"}
        </button>
      </div>
    `;

    document.getElementById("modalCloseBtn").addEventListener("click", closeLesson);
    document.getElementById("modalBmBtn").addEventListener("click", () => toggleBookmark(site.id));
    document.querySelectorAll("[data-mtab]").forEach((t) => {
      t.addEventListener("click", () => {
        stopSpeech();
        currentModalTab = t.dataset.mtab;
        renderModalDialog();
      });
    });

    document.querySelectorAll("[data-gidx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGlossaryIdx = Number(btn.dataset.gidx);
        renderModalDialog();
      });
    });

    const listenBtn = document.getElementById("listenBtn");
    if (listenBtn) {
      listenBtn.addEventListener("click", () => {
        if (!("speechSynthesis" in window)) {
          showToast("Audio narration isn't supported in this browser.");
          return;
        }
        if (isSpeaking) {
          stopSpeech();
          renderModalDialog();
          return;
        }
        const text = `${site.name}. ${site.story.join(" ")} Why it matters: ${site.whyItMatters}`;
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = 0.96;
        utter.onend = () => { isSpeaking = false; if (currentModalSiteId === site.id) renderModalDialog(); };
        isSpeaking = true;
        window.speechSynthesis.speak(utter);
        renderModalDialog();
      });
    }

    const saveNotesBtn = document.getElementById("saveNotesBtn");
    if (saveNotesBtn) {
      saveNotesBtn.addEventListener("click", () => {
        const val = document.getElementById("siteNotesInput").value;
        state.notes[site.id] = val;
        checkBadgeToastOnly();
        showToast("Field note saved!");
        if (activeTab === "journal") renderJournal();
      });
    }

    const copyBtn = document.getElementById("copyCitationBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const txt = `${site.name} (${site.yearLabel}), ${site.location}. Civilization: ${site.civilization}. Style: ${site.style}. UNESCO World Heritage Site (${site.unescoYear}). — Studied in Markiva Heritage Studio.`;
        navigator.clipboard?.writeText(txt).then(() => showToast("Citation copied!")).catch(() => showToast("Copy ready: " + site.name));
      });
    }

    document.getElementById("quizThisSiteBtn").addEventListener("click", () => {
      closeLesson();
      switchTab("quiz");
      startQuiz("site", site.id);
    });

    document.getElementById("markLearnedBtn").addEventListener("click", () => {
      if (!state.learned.includes(site.id)) {
        state.learned.push(site.id);
        addXP(50, `Completed ${site.name}`);
      } else {
        state.learned = state.learned.filter((id) => id !== site.id);
        saveState();
        showToast("Removed from learned list");
      }
      renderHero();
      renderSiteGrid();
      if (activeTab === "map") renderMap();
      if (activeTab === "timeline") renderTimeline();
      if (activeTab === "journal") renderJournal();
      renderModalDialog();
    });
  }

  /* ---------- Export & Reset ---------- */
  function exportJournal() {
    const lvl = getLevelInfo(state.xp);
    const lines = [
      "MARKIVA — STUDENT HERITAGE LEARNING SUMMARY",
      `Generated: ${new Date().toLocaleString()}`,
      `Scholar Level: Lv. ${lvl.level} (${lvl.title}) · ${state.xp} XP · ${state.streak}-day streak`,
      `Sites Learned: ${state.learned.length}/${DATA.sites.length}`,
      `Flashcards Mastered: ${state.masteredCards.length}/${DATA.sites.length}`,
      `Best Quiz Accuracy: ${state.bestQuizPct}%`,
      "",
      "LEARNED SITES:"
    ];
    state.learned.forEach((id) => {
      const s = DATA.sites.find((x) => x.id === id);
      if (s) lines.push(`- ${s.name} (${s.location}, ${s.yearLabel})`);
    });
    lines.push("", "FIELD NOTES:");
    Object.entries(state.notes).forEach(([id, txt]) => {
      if (!txt || !txt.trim()) return;
      const s = DATA.sites.find((x) => x.id === id);
      if (s) lines.push(`\n[${s.name}]\n${txt.trim()}`);
    });
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "markiva-study-journal.txt";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded markiva-study-journal.txt");
  }

  /* ---------- Wire Events ---------- */
  function init() {
    applyTheme(state.theme || "light");
    updateHeaderStats();
    renderHero();
    renderExploreFilters();
    renderSiteGrid();

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-go-tab]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        switchTab(el.dataset.goTab);
      });
    });

    document.getElementById("globalSearch").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      if (activeTab !== "explore") switchTab("explore");
      renderSiteGrid();
    });

    document.getElementById("themeToggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    document.getElementById("surpriseBtn").addEventListener("click", () => {
      const pick = DATA.sites[Math.floor(Math.random() * DATA.sites.length)];
      openLesson(pick.id);
    });

    document.getElementById("newMatchBtn").addEventListener("click", startMatchRound);
    document.getElementById("exportJournalBtn").addEventListener("click", exportJournal);
    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (confirm("Reset all Markiva XP, badges, mastered flashcards, and field notes?")) {
        state = defaultState();
        saveState();
        renderHero();
        renderSiteGrid();
        renderJournal();
        showToast("Student progress reset");
      }
    });

    document.getElementById("lessonModal").addEventListener("click", (e) => {
      if (e.target.id === "lessonModal") closeLesson();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && currentModalSiteId) {
        closeLesson();
        return;
      }
      if (activeTab === "flashcards" && !currentModalSiteId && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        if (e.key === " ") {
          e.preventDefault();
          const el = document.getElementById("activeFlipCard");
          if (el) {
            cardFlipped = !cardFlipped;
            el.classList.toggle("flipped", cardFlipped);
          }
        } else if (e.key === "ArrowRight") {
          const btn = document.getElementById("nextCardBtn");
          if (btn) btn.click();
        } else if (e.key === "ArrowLeft") {
          const btn = document.getElementById("prevCardBtn");
          if (btn) btn.click();
        }
      }
    });
  }

  init();
})();
