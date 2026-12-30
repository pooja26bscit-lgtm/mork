/* Markiva — Interactive Heritage Learning App Logic */

(() => {
  "use strict";

  const DATA = window.MARKIVA_DATA;
  const AUTH = window.MarkivaAuth;
  const THEME_KEY = "markiva_theme_pref_v1";

  let currentSession = null;
  let storageKey = "markiva_student_state_default";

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
    readStories: [],
    starredPoints: [],
    recentSearches: [],
    theme: localStorage.getItem(THEME_KEY) || "light"
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(storageKey);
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

  let state = defaultState();
  let activeTab = "home";
  let selectedMoodId = DATA.aiMoods[0].id;
  let aiChatHistory = [
    { role: "bot", text: "Hi! I'm Markiva AI — ask me about any heritage monument, exam study tip, architectural secret, or UNESCO preservation." }
  ];
  let storyTimer = null;
  let storySlideIdx = 0;
  let storyPlaying = false;
  let scanStream = null;
  let mythIdx = 0;
  let mythAnswered = false;
  let mythScore = 0;
  let mythSecondsLeft = 60;
  let mythTimerHandle = null;
  let mythTopicList = [];
  let mythTopicLabel = "World Heritage";
  let searchCategory = "all";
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
    if (!currentSession) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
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
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    const icon = document.getElementById("themeIcon");
    if (icon) {
      icon.innerHTML = theme === "dark"
        ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    if (currentSession) saveState();
  }

  function updateHeaderStats() {
    document.getElementById("xpCount").textContent = `${state.xp} XP`;
    document.getElementById("streakCount").textContent = `${state.streak}d`;
    document.getElementById("navLearnedCount").textContent = `${state.learned.length}`;
    document.getElementById("navCardCount").textContent = `${state.masteredCards.length}/${DATA.sites.length}`;
    const bmBadge = document.getElementById("navBookmarkCount");
    const starredCount = Array.isArray(state.starredPoints) ? state.starredPoints.length : 0;
    if (bmBadge) bmBadge.textContent = `${state.bookmarks.length + starredCount}`;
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
    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });
    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `view-${tab}`);
    });
    if (tab === "home") renderHome();
    if (tab === "search") renderSearchHub();
    if (tab === "aimood") renderAIMood();
    if (tab === "bookmarks") renderBookmarks();
    if (tab === "profile") renderProfile();
    if (tab === "explore") { renderHero(); renderSiteGrid(); }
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

  /* ---------- Grade-Adaptive Home Page (Black & White Editorial) ---------- */
  function getActiveGradeKey() {
    const g = currentSession && currentSession.grade ? currentSession.grade : "High School (Grades 9–12)";
    if (DATA.gradeCurricula[g]) return g;
    if (/1|2|3|4|primary/i.test(g)) return "Primary (Grades 1–4)";
    if (/5|6|7|8|middle/i.test(g)) return "Middle School (Grades 5–8)";
    if (/college|univ/i.test(g)) return "College / University";
    if (/teach|educat/i.test(g)) return "Educator / Teacher";
    return "High School (Grades 9–12)";
  }

  function changeStudentGrade(newGrade) {
    if (!currentSession) return;
    const res = AUTH.updateGrade(newGrade);
    if (res.ok) {
      currentSession.grade = res.grade;
      populateAccountHeader();
      showToast(`Home page tailored for ${res.grade}`);
      if (activeTab === "home") renderHome();
      if (activeTab === "profile") renderProfile();
    }
  }

  function renderHome() {
    const gradeKey = getActiveGradeKey();
    const cur = DATA.gradeCurricula[gradeKey];
    const rawStd = currentSession && currentSession.grade ? currentSession.grade : "Std 10";
    const stdTopic = (DATA.stdHighlights && DATA.stdHighlights[rawStd]) || cur.headline;
    const firstName = currentSession && currentSession.name ? currentSession.name.split(" ")[0] : "Student";
    const featured = DATA.sites.find((s) => s.id === cur.recommendedSites[0]) || DATA.sites[0];
    const recSites = cur.recommendedSites
      .map((id) => DATA.sites.find((s) => s.id === id))
      .filter(Boolean);
    const stdList = [
      "Std 1", "Std 2", "Std 3", "Std 4", "Std 5", "Std 6",
      "Std 7", "Std 8", "Std 9", "Std 10", "Std 11", "Std 12",
      "College / University", "Educator / Teacher"
    ];
    const videos = DATA.videoLessons || [];
    const arts = DATA.traditionalArts || [];
    const stories = DATA.heritageStories || [];
    const tbPics = DATA.textbookPictures || [];
    const concepts = DATA.cultureConcepts || [];
    const readStories = Array.isArray(state.readStories) ? state.readStories : [];
    const totalTasks = DATA.sites.length + stories.length + DATA.sites.length;
    const doneTasks = state.learned.length + readStories.length + state.masteredCards.length;
    const overallPct = Math.min(100, Math.round((doneTasks / totalTasks) * 100));

    document.getElementById("homeDashboard").innerHTML = `
      <!-- EXACT MOCKUP SIGNATURE CARDS: SCAN + FEATURED + ACTIVITIES -->
      <div class="mk-home-stack">
        <div class="mk-home-top-grid">
          <!-- Card 1: Scan Heritage Bookmark -->
          <section class="mk-card" aria-label="Scan Heritage Bookmark">
            <div class="mk-card-head">
              <h2 class="mk-card-title">Scan Heritage Bookmark</h2>
            </div>
            <div class="mk-scan-body">
              <div class="mk-art-box">
                <img src="assets/images/scan-bookmark-art.svg" alt="Phone scanning an ornate heritage bookmark" />
              </div>
              <div style="display:grid;gap:12px;">
                <p style="margin:0;font-size:0.94rem;color:var(--ink-soft);line-height:1.45;">Scan any physical bookmark to uncover its history and origin</p>
                <button id="openScannerBtn" class="mk-scan-cta" type="button">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                  Scan Bookmark
                </button>
                <span style="font-size:0.8rem;color:var(--ink-muted);">Works offline with saved cards</span>
              </div>
            </div>
          </section>

          <!-- Card 2: Featured Bookmark of the Day -->
          <section id="featuredSilkRoadCard" class="mk-card mk-featured-card" role="button" tabindex="0" aria-label="Open Featured Bookmark of the Day">
            <div class="mk-card-head">
              <h2 class="mk-card-title">Featured Bookmark of the Day</h2>
              <span class="mk-pick-pill">★ Pick of the Week</span>
            </div>
            <div class="mk-featured-body">
              <div class="mk-art-box">
                <img src="assets/images/silk-road-bookmark.svg" alt="The Ancient Silk Road Bookmark" />
              </div>
              <div>
                <h3 style="margin:0 0 6px;font-family:var(--font-body);font-size:1.12rem;font-weight:800;line-height:1.25;">The Ancient Silk Road Bookmark</h3>
                <p style="margin:0;font-size:0.88rem;color:var(--ink-soft);line-height:1.45;">Explore ornate patterns, traditional dyes, and centuries of travel and trade</p>
                <div class="mk-meta-row">
                  <span class="mk-saved-chip">✓ Saved Offline</span>
                  <span>◔ 5 min read</span>
                </div>
              </div>
            </div>
            <div class="bm-prompt-box">
              <strong>1-Sentence Journal Prompt:</strong> ${escapeHtml((DATA.bookmarkExtras["great-wall"] || {}).journalPrompt || "Write one sentence about why Silk Road trade connected distant cultures.")}
            </div>
            <div class="bm-challenge-bar">
              <button id="featQuiz3Btn" class="btn btn-primary btn-sm" type="button">3-Question Quiz</button>
              <button id="featMyth60Btn" class="btn btn-outline btn-sm" type="button">⏱ 60s True or Myth</button>
              <button id="featPromptBtn" class="btn btn-soft btn-sm" type="button">✎ Write 1-Sentence Note</button>
            </div>
          </section>
        </div>

        <!-- Card 3: Activities & Quizzes -->
        <section class="mk-card" aria-label="Activities and Quizzes">
          <div>
            <h2 class="mk-card-title" style="margin-bottom:4px;">Activities &amp; Quizzes</h2>
            <p style="margin:0;font-size:0.9rem;color:var(--ink-soft);">Test your knowledge and earn badges</p>
          </div>
          <div class="mk-activity-row">
            <button id="actSearchTopicBtn" class="mk-pill-btn" type="button">⌕ Search Topic</button>
            <button id="act60sQuizBtn" class="mk-pill-btn" type="button">⚡ 60s Quiz</button>
            <button id="actHistoryNotesBtn" class="mk-pill-btn" type="button">💬 History Notes</button>
            <button id="actMythFactBtn" class="mk-pill-btn" type="button">✓ Myth or Fact</button>
            <button class="mk-pill-btn" type="button" data-hub-go="aimood">✦ AI Mood</button>
          </div>
          <div class="mk-xp-strip">
            <span>✦</span>
            <span>Earn <strong>+20 XP</strong> for completing today's challenge · Hello, <strong>${escapeHtml(firstName)}</strong> (${escapeHtml(rawStd)})</span>
          </div>
        </section>
      </div>

      <!-- LEARNER PROGRESS TRACKER -->
      <section class="tracker-card" aria-label="Learner Progress Tracker">
        <div class="mk-card-head">
          <div>
            <div class="section-eyebrow" style="margin-bottom:2px;">Learner Progress Tracker</div>
            <h2 class="mk-card-title">Your Heritage &amp; Culture Mastery: ${overallPct}%</h2>
          </div>
          <button id="trackerJournalBtn" class="btn btn-outline btn-sm" type="button">Full Journal →</button>
        </div>
        <div class="progress-line" style="margin:12px 0 4px;"><div class="progress-line-fill" style="width:${overallPct}%"></div></div>
        <div class="tracker-metrics">
          <div class="tracker-stat"><strong>${state.learned.length} / ${DATA.sites.length}</strong><span>Monuments Learned</span></div>
          <div class="tracker-stat"><strong>${readStories.length} / ${stories.length}</strong><span>Culture Stories Read</span></div>
          <div class="tracker-stat"><strong>${state.masteredCards.length} / ${DATA.sites.length}</strong><span>Flashcards Mastered</span></div>
          <div class="tracker-stat"><strong>${state.quizzesTaken}</strong><span>Quizzes Completed</span></div>
        </div>
      </section>

      <!-- School Standard (Std) Adaptive Selector Bar -->
      <div class="grade-bar">
        <div>
          <div class="section-eyebrow" style="margin-bottom:2px;">School Standard Syllabus · ${escapeHtml(cur.track)}</div>
          <strong style="font-size:0.96rem;">${escapeHtml(rawStd)}: ${escapeHtml(stdTopic)}</strong>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <label for="homeStdSelect" style="font-size:0.8rem;font-weight:700;color:var(--ink-soft);">Change Std:</label>
          <select id="homeStdSelect" style="padding:8px 12px;border-radius:10px;border:1.5px solid var(--ink);background:var(--bg-elev);font-weight:700;font-size:0.86rem;">
            ${stdList.map((s) => `<option value="${escapeHtml(s)}" ${s === rawStd ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
          </select>
        </div>
      </div>

      <!-- CULTURE & HERITAGE IN EASY ENGLISH (PROMPT 23) -->
      <div class="section-head">
        <div>
          <div class="section-eyebrow">Culture &amp; Heritage Basics</div>
          <h2 class="section-title">Understanding Culture &amp; Heritage in Easy English</h2>
          <p class="section-desc">Four simple ideas every student should know for school and exams.</p>
        </div>
      </div>

      <div class="culture-grid">
        ${concepts.map((c) => `
          <article class="culture-card">
            <div class="site-meta"><span>${escapeHtml(c.tag)}</span><span>Easy English</span></div>
            <h4>${escapeHtml(c.title)}</h4>
            <p>${escapeHtml(c.text)}</p>
            <div style="margin-top:4px;">
              ${renderStarButton({ id: `concept:${c.id}`, siteId: "taj-mahal", siteName: c.title, label: c.tag, text: c.text })}
            </div>
          </article>
        `).join("")}
      </div>

      <!-- 4 Important Culture & Heritage Pillars for This Standard -->
      <div class="section-head">
        <div>
          <div class="section-eyebrow">Easy Textbook Highlights</div>
          <h2 class="section-title">Important Culture &amp; Heritage for ${escapeHtml(rawStd)}</h2>
          <p class="section-desc">${escapeHtml(cur.intro)}</p>
        </div>
        <div class="chip-row">
          ${cur.quickTopics.map((t) => `<span class="chip" style="cursor:default;">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>

      <div class="pillar-grid">
        ${cur.pillars.map((p) => `
          <div class="pillar-card">
            <div class="pillar-num">${escapeHtml(p.num)}</div>
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.summary)}</p>
          </div>
        `).join("")}
      </div>

      <!-- TRADITIONAL ART & ARCHITECTURE SHOWCASE -->
      <div class="section-head">
        <div>
          <div class="section-eyebrow">Culture &amp; Craft</div>
          <h2 class="section-title">Traditional Art &amp; Architecture</h2>
          <p class="section-desc">Explore timeless building crafts, natural dyes, and stone art in simple English.</p>
        </div>
      </div>

      <div class="culture-grid">
        ${arts.map((art) => `
          <article class="culture-card">
            <div class="site-meta"><span>${escapeHtml(art.category)}</span><span>${escapeHtml(art.origin)}</span></div>
            <h4>${escapeHtml(art.title)}</h4>
            <p>${escapeHtml(art.easyDesc)}</p>
            <div style="font-size:0.76rem;color:var(--ink-muted);"><strong>Materials:</strong> ${escapeHtml(art.materials)}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
              <button class="btn btn-outline btn-sm" type="button" data-art-site="${escapeHtml(art.siteId)}">Explore Monument →</button>
              ${renderStarButton({ id: `art:${art.id}`, siteId: art.siteId, siteName: art.title, label: art.category, text: art.easyDesc })}
            </div>
          </article>
        `).join("")}
      </div>

      <!-- HERITAGE STORIES & LIVING CULTURE -->
      <div class="section-head">
        <div>
          <div class="section-eyebrow">Short Easy Reads</div>
          <h2 class="section-title">Heritage Stories &amp; Living Culture</h2>
          <p class="section-desc">Read short cultural stories from around the world and mark each one complete (+15 XP).</p>
        </div>
      </div>

      <div class="culture-grid">
        ${stories.map((st) => {
          const isRead = readStories.includes(st.id);
          return `
            <article class="culture-card">
              <div class="site-meta"><span>${escapeHtml(st.region)}</span><span>${escapeHtml(st.readTime)}</span></div>
              <h4>${escapeHtml(st.title)}</h4>
              <p>${escapeHtml(st.story)}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
                <button class="btn ${isRead ? "btn-sage" : "btn-primary"} btn-sm" type="button" data-read-story="${escapeHtml(st.id)}">${isRead ? "✓ Story Read" : "Mark Read (+15 XP)"}</button>
                <button class="btn btn-outline btn-sm" type="button" data-art-site="${escapeHtml(st.siteId)}">Open Lesson</button>
                ${renderStarButton({ id: `story:${st.id}`, siteId: st.siteId, siteName: st.title, label: st.region, text: st.story })}
              </div>
            </article>
          `;
        }).join("")}
      </div>

      <!-- TEXTBOOK PICTURE DIAGRAMS (PROMPT 20) -->
      <div class="section-head">
        <div>
          <div class="section-eyebrow">Visual Textbook Guide</div>
          <h2 class="section-title">Textbook Picture Diagrams</h2>
          <p class="section-desc">Clear labelled pictures to help you understand school textbook topics in seconds.</p>
        </div>
      </div>

      <div class="video-grid">
        ${tbPics.map((pic) => `
          <article class="culture-card" style="padding:14px;">
            <img src="${escapeHtml(pic.image)}" alt="${escapeHtml(pic.title)}" style="width:100%;border-radius:10px;" loading="lazy" />
            <div class="site-meta" style="margin-top:6px;"><span>Diagram</span><span>${escapeHtml(pic.topic)}</span></div>
            <h4>${escapeHtml(pic.title)}</h4>
            <p>${escapeHtml(pic.caption)}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
              <button class="btn btn-primary btn-sm" type="button" data-art-site="${escapeHtml(pic.siteId)}">Open Lesson →</button>
              ${renderStarButton({ id: `pic:${pic.id}`, siteId: pic.siteId, siteName: pic.title, label: pic.topic, text: pic.caption })}
            </div>
          </article>
        `).join("")}
      </div>

      <!-- PICTURE & VIDEO TEXTBOOK LESSONS (PROMPT 6) -->
      <div class="section-head">
        <div>
          <div class="section-eyebrow">Learn With Pictures &amp; Video</div>
          <h2 class="section-title">Visual Textbook Video Lessons</h2>
          <p class="section-desc">Tap any card to play an animated picture-and-voice video walkthrough that works offline, or open the linked YouTube lesson.</p>
        </div>
      </div>

      <div class="video-grid">
        ${videos.map((v) => `
          <article class="video-card">
            <div class="video-thumb-wrap" data-play-video="${escapeHtml(v.siteId)}" role="button" tabindex="0" aria-label="Play ${escapeHtml(v.title)}">
              <img src="${escapeHtml(v.thumb)}" alt="${escapeHtml(v.title)}" loading="lazy" />
              <div class="play-overlay">
                <div class="play-circle">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                </div>
              </div>
              <span class="video-dur">${escapeHtml(v.duration)}</span>
            </div>
            <div class="video-body">
              <div class="site-meta"><span>Video Lesson</span><span>${escapeHtml(v.level)}</span></div>
              <h4>${escapeHtml(v.title)}</h4>
              <p>${escapeHtml(v.easySummary)}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" type="button" data-play-video="${escapeHtml(v.siteId)}">▶ Play Offline Video</button>
                <a class="btn btn-outline btn-sm" href="${escapeHtml(v.youtubeQuery)}" data-yt-link="${escapeHtml(v.siteId)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">YouTube ↗</a>
              </div>
            </div>
          </article>
        `).join("")}
      </div>

      <div class="editorial-quote-box">
        <div>
          <div class="section-eyebrow" style="color:rgba(255,255,255,0.68);margin-bottom:8px;">Daily Culture Insight</div>
          <blockquote class="editorial-quote-text">“${escapeHtml(cur.dailyQuote)}”</blockquote>
        </div>
        <div class="editorial-tip-box">
          <strong style="display:block;text-transform:uppercase;font-size:0.72rem;letter-spacing:0.08em;margin-bottom:6px;">Study &amp; Exam Tip (${escapeHtml(rawStd)})</strong>
          ${escapeHtml(cur.examTip)}
        </div>
      </div>

      <!-- Recommended Monuments for This Standard -->
      <div class="section-head">
        <div>
          <div class="section-eyebrow">Curated For ${escapeHtml(rawStd)}</div>
          <h2 class="section-title">Priority Heritage Lessons</h2>
          <p class="section-desc">Start with these ${recSites.length} recommended picture lessons matching your school standard.</p>
        </div>
        <button class="btn btn-outline btn-sm" type="button" id="homeViewAllBtn">Explore All 12 Sites →</button>
      </div>

      <div class="card-grid">
        ${recSites.map((site) => {
          const saved = state.bookmarks.includes(site.id);
          const learned = state.learned.includes(site.id);
          return `
            <article class="site-card" data-home-site="${escapeHtml(site.id)}" tabindex="0" role="button">
              <div class="site-media">
                ${siteImageMarkup(site)}
                <div class="media-badges">
                  <span class="era-pill">${escapeHtml(site.era)}</span>
                  <button class="bookmark-fab ${saved ? "saved" : ""}" type="button" data-bookmark="${escapeHtml(site.id)}" aria-label="${saved ? "Remove bookmark" : "Bookmark site"}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                  </button>
                </div>
                ${learned ? `<span class="learned-ribbon">✓ Learned</span>` : ""}
              </div>
              <div class="site-body">
                <div class="site-meta"><span>${escapeHtml(site.region)}</span><span>${escapeHtml(site.yearLabel)}</span></div>
                <h3 class="site-title">${escapeHtml(site.name)}</h3>
                <p class="site-summary">${escapeHtml(site.summary)}</p>
                <div class="site-foot">
                  <span>${escapeHtml(site.gradeBand)} · ${escapeHtml(site.readTime)}</span>
                  <span class="site-foot-cta">Open lesson →</span>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    // Wire Mockup Card Actions
    document.getElementById("openScannerBtn").addEventListener("click", openScanModal);
    document.getElementById("featuredSilkRoadCard").addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      openLesson("great-wall", "video");
    });
    document.getElementById("featQuiz3Btn").addEventListener("click", (e) => {
      e.stopPropagation();
      startBookmarkQuiz3("great-wall");
    });
    document.getElementById("featMyth60Btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openMythModal("great-wall");
    });
    document.getElementById("featPromptBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      openLesson("great-wall", "notes");
    });
    document.getElementById("actSearchTopicBtn").addEventListener("click", () => {
      switchTab("search");
      setTimeout(() => document.getElementById("hubSearchInput")?.focus(), 120);
    });
    document.getElementById("act60sQuizBtn").addEventListener("click", () => {
      switchTab("quiz");
      startQuiz("quick");
    });
    document.getElementById("actHistoryNotesBtn").addEventListener("click", () => switchTab("journal"));
    document.getElementById("actMythFactBtn").addEventListener("click", () => openMythModal());

    document.getElementById("homeStdSelect").addEventListener("change", (e) => {
      changeStudentGrade(e.target.value);
    });

    document.getElementById("homeViewAllBtn").addEventListener("click", () => switchTab("explore"));
    document.getElementById("trackerJournalBtn").addEventListener("click", () => switchTab("journal"));
    bindStarButtons(document.getElementById("homeDashboard"));

    document.querySelectorAll("[data-art-site]").forEach((btn) => {
      btn.addEventListener("click", () => openLesson(btn.dataset.artSite));
    });

    document.querySelectorAll("[data-read-story]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.dataset.readStory;
        if (!Array.isArray(state.readStories)) state.readStories = [];
        if (!state.readStories.includes(sid)) {
          state.readStories.push(sid);
          addXP(15, "Culture story read!");
        } else {
          state.readStories = state.readStories.filter((x) => x !== sid);
          saveState();
        }
        renderHome();
      });
    });

    document.querySelectorAll("[data-hub-go]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.hubGo));
    });

    document.querySelectorAll("[data-play-video]").forEach((el) => {
      el.addEventListener("click", () => openLesson(el.dataset.playVideo, "video"));
    });

    document.querySelectorAll("[data-yt-link]").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (!navigator.onLine) {
          e.preventDefault();
          showToast("You are offline — playing built-in offline Story Video!");
          openLesson(link.dataset.ytLink, "video");
        }
      });
    });

    document.querySelectorAll("[data-home-site]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-bookmark]")) return;
        openLesson(card.dataset.homeSite);
      });
    });

    document.querySelectorAll("#homeDashboard [data-bookmark]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleBookmark(btn.dataset.bookmark);
        renderHome();
      });
    });
  }

  /* ---------- Scan Heritage Bookmark Modal ---------- */
  function stopScannerStream() {
    if (scanStream) {
      scanStream.getTracks().forEach((t) => t.stop());
      scanStream = null;
    }
  }

  function closeScanModal() {
    stopScannerStream();
    document.getElementById("scanModal").classList.remove("open");
  }

  function openScanModal() {
    document.getElementById("scanModal").classList.add("open");
    const body = document.getElementById("scanModalBody");
    body.innerHTML = `
      <div id="scanPreviewZone" class="scan-preview-zone">
        <div>
          <img src="assets/images/scan-bookmark-art.svg" alt="" style="width:92px;height:92px;margin:0 auto 10px;" />
          <div style="font-weight:700;font-size:0.94rem;">Point camera at a heritage bookmark or upload a photo</div>
          <div style="font-size:0.8rem;color:var(--ink-muted);margin-top:4px;">Works offline with your saved Markiva heritage cards.</div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        <button id="startCameraBtn" class="btn btn-primary btn-sm" type="button">📷 Open Camera</button>
        <label class="btn btn-outline btn-sm" style="cursor:pointer;">
          Upload Photo
          <input id="scanFileInput" type="file" accept="image/*" hidden />
        </label>
        <button id="simulateScanBtn" class="btn btn-soft btn-sm" type="button">Try Sample Card</button>
      </div>
      <div id="scanResultBox"></div>
    `;

    const showMatchedSite = (site) => {
      stopScannerStream();
      if (!state.bookmarks.includes(site.id)) {
        state.bookmarks.push(site.id);
        saveState();
      }
      document.getElementById("scanResultBox").innerHTML = `
        <div class="mk-card" style="padding:14px;gap:10px;">
          <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;">✓ Bookmark Recognized Offline</div>
          <div style="display:flex;gap:12px;align-items:center;">
            <img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.name)}" style="width:64px;height:48px;border-radius:8px;object-fit:cover;" />
            <div>
              <strong style="display:block;font-family:var(--font-display);font-size:1.05rem;">${escapeHtml(site.name)}</strong>
              <span style="font-size:0.8rem;color:var(--ink-soft);">${escapeHtml(site.location)} · ${escapeHtml(site.yearLabel)}</span>
            </div>
          </div>
          <button id="openScannedSiteBtn" class="btn btn-primary btn-sm" type="button">Open Lesson &amp; Video →</button>
        </div>
      `;
      document.getElementById("openScannedSiteBtn").addEventListener("click", () => {
        closeScanModal();
        openLesson(site.id, "video");
      });
      addXP(15, `Scanned ${site.name} bookmark`);
    };

    document.getElementById("startCameraBtn").addEventListener("click", async () => {
      const zone = document.getElementById("scanPreviewZone");
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        zone.innerHTML = `<div style="font-size:0.86rem;">Camera preview is unavailable on this browser. Use <strong>Upload Photo</strong> or <strong>Try Sample Card</strong> below.</div>`;
        return;
      }
      try {
        scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        zone.innerHTML = `<video id="scanVideo" autoplay playsinline></video>`;
        document.getElementById("scanVideo").srcObject = scanStream;
        setTimeout(() => {
          const pick = DATA.sites[Math.floor(Math.random() * DATA.sites.length)];
          showMatchedSite(pick);
        }, 2200);
      } catch {
        zone.innerHTML = `<div style="font-size:0.86rem;">Camera permission was denied. You can still <strong>Upload Photo</strong> or tap <strong>Try Sample Card</strong>.</div>`;
      }
    });

    document.getElementById("scanFileInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      document.getElementById("scanPreviewZone").innerHTML = `<img src="${url}" alt="Uploaded bookmark" />`;
      const nameLower = file.name.toLowerCase();
      const matched = DATA.sites.find((s) => nameLower.includes(s.id.split("-")[0])) || DATA.sites[0];
      showMatchedSite(matched);
    });

    document.getElementById("simulateScanBtn").addEventListener("click", () => {
      const pick = DATA.sites[Math.floor(Math.random() * DATA.sites.length)];
      document.getElementById("scanPreviewZone").innerHTML = `<img src="${escapeHtml(pick.image)}" alt="${escapeHtml(pick.name)}" />`;
      showMatchedSite(pick);
    });
  }

  /* ---------- 60-Second True or Myth Modal (Prompt 9) ---------- */
  function stopMythTimer() {
    clearInterval(mythTimerHandle);
    mythTimerHandle = null;
  }

  function closeMythModal() {
    stopMythTimer();
    document.getElementById("mythModal").classList.remove("open");
  }

  function openMythModal(siteId = null) {
    stopMythTimer();
    mythIdx = 0;
    mythAnswered = false;
    mythScore = 0;
    mythSecondsLeft = 60;

    const all = [...(DATA.mythFacts || [])];
    if (siteId) {
      const site = DATA.sites.find((s) => s.id === siteId);
      mythTopicLabel = site ? site.name : "Bookmark Topic";
      const match = all.filter((m) => m.siteId === siteId);
      const rest = all.filter((m) => m.siteId !== siteId).sort(() => Math.random() - 0.5);
      mythTopicList = [...match, ...rest].slice(0, 6);
    } else {
      mythTopicLabel = "World Heritage";
      mythTopicList = all.sort(() => Math.random() - 0.5).slice(0, 6);
    }

    document.getElementById("mythModalTitle").textContent = `60s True or Myth · ${mythTopicLabel}`;
    document.getElementById("mythModal").classList.add("open");

    mythTimerHandle = setInterval(() => {
      mythSecondsLeft -= 1;
      const clockEl = document.getElementById("mythClockValue");
      if (clockEl) clockEl.textContent = `${Math.max(0, mythSecondsLeft)}s`;
      if (mythSecondsLeft <= 0) {
        stopMythTimer();
        mythIdx = mythTopicList.length;
        renderMythModal();
      }
    }, 1000);

    renderMythModal();
  }

  function renderMythModal() {
    const list = mythTopicList;
    const body = document.getElementById("mythModalBody");
    if (mythIdx >= list.length || mythSecondsLeft <= 0) {
      stopMythTimer();
      const reason = mythSecondsLeft <= 0 ? "Time's up! 60 seconds finished." : "60-second round complete!";
      body.innerHTML = `
        <div style="text-align:center;padding:12px 0;">
          <div class="section-eyebrow">${escapeHtml(reason)}</div>
          <h3 style="margin:6px 0 8px;font-family:var(--font-display);font-size:2rem;">${mythScore} / ${list.length}</h3>
          <p style="margin:0 0 18px;color:var(--ink-soft);">Great thinking on <strong>${escapeHtml(mythTopicLabel)}</strong>! You earned +20 XP.</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button id="mythPlayAgainBtn" class="btn btn-outline btn-sm" type="button">Play 60s Again</button>
            <button id="mythDoneBtn" class="btn btn-primary btn-sm" type="button">Done</button>
          </div>
        </div>
      `;
      document.getElementById("mythPlayAgainBtn").addEventListener("click", () => openMythModal());
      document.getElementById("mythDoneBtn").addEventListener("click", closeMythModal);
      return;
    }

    const item = list[mythIdx];
    const pct = Math.round((mythSecondsLeft / 60) * 100);
    body.innerHTML = `
      <div class="myth-timer-row">
        <span>Card ${mythIdx + 1} of ${list.length} · Score: ${mythScore}</span>
        <span class="myth-clock">⏱ <span id="mythClockValue">${mythSecondsLeft}s</span></span>
      </div>
      <div class="progress-line" style="margin-bottom:14px;"><div class="progress-line-fill" style="width:${pct}%"></div></div>
      <div class="mk-card" style="margin-bottom:16px;">
        <p style="margin:0;font-family:var(--font-display);font-size:1.16rem;line-height:1.38;">“${escapeHtml(item.statement)}”</p>
      </div>
      ${!mythAnswered ? `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <button class="btn btn-outline" type="button" data-mf="Myth">✗ Myth</button>
          <button class="btn btn-primary" type="button" data-mf="Fact">✓ True</button>
        </div>
      ` : `
        <div class="callout" style="margin-top:0;">
          <strong>Answer: ${item.answer === "Fact" ? "True" : "Myth"}</strong> — ${escapeHtml(item.explanation)}
        </div>
        <button id="mythNextBtn" class="btn btn-primary" style="width:100%;" type="button">${mythIdx + 1 === list.length ? "Finish Round (+20 XP)" : "Next Statement →"}</button>
      `}
    `;

    body.querySelectorAll("[data-mf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mythAnswered = true;
        if (btn.dataset.mf === item.answer) mythScore += 1;
        renderMythModal();
      });
    });
    const nextBtn = document.getElementById("mythNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        mythIdx += 1;
        mythAnswered = false;
        if (mythIdx >= list.length) addXP(20, "Completed 60s True or Myth!");
        renderMythModal();
      });
    }
  }

  /* ---------- Dedicated Multi-Topic Search Engine (Prompt 7) ---------- */
  function saveRecentSearch(q) {
    const clean = String(q || "").trim();
    if (clean.length < 2) return;
    if (!Array.isArray(state.recentSearches)) state.recentSearches = [];
    state.recentSearches = [clean, ...state.recentSearches.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    saveState();
  }

  function runTopicSearch(query) {
    const q = String(query || "").trim().toLowerCase();
    const sites = DATA.sites.filter((s) => {
      if (!q) return false;
      const hay = [
        s.name, s.location, s.country, s.region, s.era, s.civilization,
        s.style, s.summary, s.whyItMatters, s.secretFact,
        ...s.story,
        ...s.architecture.map((a) => `${a.title} ${a.detail}`),
        ...s.glossary.map((g) => `${g.term} ${g.def}`)
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    const videos = (DATA.videoLessons || []).filter((v) => {
      if (!q) return false;
      return `${v.title} ${v.easySummary} ${v.level}`.toLowerCase().includes(q);
    });

    const glossary = [];
    if (q) {
      DATA.sites.forEach((s) => {
        s.glossary.forEach((g) => {
          if (`${g.term} ${g.def} ${s.name}`.toLowerCase().includes(q)) {
            glossary.push({ term: g.term, def: g.def, siteId: s.id, siteName: s.name });
          }
        });
      });
    }

    const textbook = [];
    if (q) {
      Object.entries(DATA.stdHighlights || {}).forEach(([std, topic]) => {
        if (`${std} ${topic}`.toLowerCase().includes(q)) {
          textbook.push({ label: std, title: topic, detail: "School Standard syllabus focus — click to adapt your Home Page.", std });
        }
      });
      Object.entries(DATA.gradeCurricula || {}).forEach(([gKey, cur]) => {
        cur.pillars.forEach((p) => {
          if (`${gKey} ${p.title} ${p.summary} ${cur.quickTopics.join(" ")}`.toLowerCase().includes(q)) {
            textbook.push({ label: cur.shortLabel, title: p.title, detail: p.summary, gradeKey: gKey });
          }
        });
      });
    }

    const myths = (DATA.mythFacts || []).filter((m) => {
      if (!q) return false;
      return `${m.statement} ${m.answer} ${m.explanation}`.toLowerCase().includes(q);
    });

    const arts = (DATA.traditionalArts || []).filter((a) => {
      if (!q) return false;
      return `${a.title} ${a.origin} ${a.category} ${a.easyDesc} ${a.materials}`.toLowerCase().includes(q);
    });

    const stories = (DATA.heritageStories || []).filter((st) => {
      if (!q) return false;
      return `${st.title} ${st.region} ${st.story}`.toLowerCase().includes(q);
    });

    return { sites, videos, glossary, textbook, myths, arts, stories };
  }

  function renderSearchHub() {
    const box = document.getElementById("searchHubContainer");
    const q = searchQuery.trim();
    const popular = ["Symmetry", "Pietra Dura", "Mud Festival", "Water", "Earthquake", "UNESCO", "Chola", "Silk Road", "Std 10", "Taj Mahal"];
    const recent = Array.isArray(state.recentSearches) ? state.recentSearches : [];
    const results = runTopicSearch(q);
    const total = results.sites.length + results.videos.length + results.glossary.length + results.textbook.length + results.myths.length + results.arts.length + results.stories.length;

    let bodyHtml = "";
    if (!q) {
      bodyHtml = `
        <div class="mk-card" style="margin-bottom:20px;">
          <h3 class="mk-card-title" style="font-size:1.05rem;">Popular Heritage Topics</h3>
          <p style="margin:0;font-size:0.86rem;color:var(--ink-soft);">Tap any topic below or type your own textbook keyword above:</p>
          <div class="chip-row">
            ${popular.map((t) => `<button class="mk-pill-btn" type="button" data-search-chip="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join("")}
          </div>
        </div>
        ${recent.length ? `
          <div class="mk-card">
            <div class="mk-card-head">
              <h3 class="mk-card-title" style="font-size:1.05rem;">Recent Searches</h3>
              <button id="clearRecentSearchBtn" class="text-link" type="button">Clear</button>
            </div>
            <div class="chip-row">
              ${recent.map((r) => `<button class="chip" type="button" data-search-chip="${escapeHtml(r)}">${escapeHtml(r)}</button>`).join("")}
            </div>
          </div>
        ` : ""}
      `;
    } else if (!total) {
      bodyHtml = `<div class="empty-state">
        <h3 style="margin:0 0 8px;font-family:var(--font-display);">No results for “${escapeHtml(q)}”</h3>
        <p style="margin:0 0 14px;">Try searching keywords like <strong>Taj Mahal</strong>, <strong>Petra</strong>, <strong>Water</strong>, <strong>Vimana</strong>, <strong>UNESCO</strong>, or <strong>Std 8</strong>.</p>
        <button id="clearHubSearchBtn" class="btn btn-primary btn-sm" type="button">Show Suggested Topics</button>
      </div>`;
    } else {
      const showSites = searchCategory === "all" || searchCategory === "sites";
      const showVideos = searchCategory === "all" || searchCategory === "videos";
      const showGlossary = searchCategory === "all" || searchCategory === "glossary";
      const showCulture = searchCategory === "all" || searchCategory === "culture";
      const showTextbook = searchCategory === "all" || searchCategory === "textbook";

      bodyHtml = `
        <div class="chip-row" style="margin-bottom:18px;">
          <button class="chip ${searchCategory === "all" ? "active" : ""}" type="button" data-scat="all">All (${total})</button>
          <button class="chip ${searchCategory === "sites" ? "active" : ""}" type="button" data-scat="sites">Sites (${results.sites.length})</button>
          <button class="chip ${searchCategory === "culture" ? "active" : ""}" type="button" data-scat="culture">Art &amp; Stories (${results.arts.length + results.stories.length})</button>
          <button class="chip ${searchCategory === "videos" ? "active" : ""}" type="button" data-scat="videos">Videos (${results.videos.length})</button>
          <button class="chip ${searchCategory === "glossary" ? "active" : ""}" type="button" data-scat="glossary">Words (${results.glossary.length})</button>
          <button class="chip ${searchCategory === "textbook" ? "active" : ""}" type="button" data-scat="textbook">Textbook (${results.textbook.length + results.myths.length})</button>
        </div>

        ${showSites && results.sites.length ? `
          <div class="search-result-group">
            <h3 class="search-group-title">Heritage Sites (${results.sites.length})</h3>
            <div class="card-grid">
              ${results.sites.map((site) => `
                <article class="site-card" data-sr-site="${escapeHtml(site.id)}" tabindex="0" role="button">
                  <div class="site-media">${siteImageMarkup(site)}</div>
                  <div class="site-body">
                    <div class="site-meta"><span>${escapeHtml(site.region)}</span><span>${escapeHtml(site.yearLabel)}</span></div>
                    <h3 class="site-title">${escapeHtml(site.name)}</h3>
                    <p class="site-summary">${escapeHtml(site.summary)}</p>
                    <div class="site-foot"><span>${escapeHtml(site.gradeBand)}</span><span class="site-foot-cta">Open lesson →</span></div>
                  </div>
                </article>
              `).join("")}
            </div>
          </div>
        ` : ""}

        ${showCulture && (results.arts.length || results.stories.length) ? `
          <div class="search-result-group">
            <h3 class="search-group-title">Traditional Art, Architecture &amp; Stories (${results.arts.length + results.stories.length})</h3>
            ${results.arts.map((a) => `
              <div class="search-list-card">
                <div>
                  <span class="era-pill" style="display:inline-block;margin-bottom:4px;font-size:0.65rem;">${escapeHtml(a.category)}</span>
                  <div><strong>${escapeHtml(a.title)}</strong> <span style="font-size:0.78rem;color:var(--ink-muted);">· ${escapeHtml(a.origin)}</span></div>
                  <div style="font-size:0.84rem;color:var(--ink-soft);">${escapeHtml(a.easyDesc)}</div>
                </div>
                <button class="btn btn-outline btn-sm" type="button" data-sr-site="${escapeHtml(a.siteId)}">Open Lesson</button>
              </div>
            `).join("")}
            ${results.stories.map((st) => `
              <div class="search-list-card">
                <div>
                  <span class="era-pill" style="display:inline-block;margin-bottom:4px;font-size:0.65rem;">${escapeHtml(st.region)}</span>
                  <div><strong>${escapeHtml(st.title)}</strong></div>
                  <div style="font-size:0.84rem;color:var(--ink-soft);">${escapeHtml(st.story)}</div>
                </div>
                <button class="btn btn-outline btn-sm" type="button" data-sr-site="${escapeHtml(st.siteId)}">Open Lesson</button>
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${showVideos && results.videos.length ? `
          <div class="search-result-group">
            <h3 class="search-group-title">Video Lessons (${results.videos.length})</h3>
            ${results.videos.map((v) => `
              <div class="search-list-card">
                <div style="display:flex;gap:12px;align-items:center;">
                  <img src="${escapeHtml(v.thumb)}" alt="" style="width:76px;height:48px;border-radius:8px;object-fit:cover;filter:grayscale(85%);" />
                  <div>
                    <strong>${escapeHtml(v.title)}</strong>
                    <div style="font-size:0.82rem;color:var(--ink-soft);">${escapeHtml(v.easySummary)}</div>
                  </div>
                </div>
                <button class="btn btn-primary btn-sm" type="button" data-sr-video="${escapeHtml(v.siteId)}">▶ Play</button>
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${showGlossary && results.glossary.length ? `
          <div class="search-result-group">
            <h3 class="search-group-title">Vocabulary Terms (${results.glossary.length})</h3>
            ${results.glossary.map((g) => `
              <div class="search-list-card">
                <div>
                  <strong>${escapeHtml(g.term)}</strong> <span style="font-size:0.78rem;color:var(--ink-muted);">· ${escapeHtml(g.siteName)}</span>
                  <div style="font-size:0.86rem;color:var(--ink-soft);margin-top:2px;">${escapeHtml(g.def)}</div>
                </div>
                <button class="btn btn-outline btn-sm" type="button" data-sr-site="${escapeHtml(g.siteId)}">Lesson</button>
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${showTextbook && (results.textbook.length || results.myths.length) ? `
          <div class="search-result-group">
            <h3 class="search-group-title">Textbook Topics &amp; Facts (${results.textbook.length + results.myths.length})</h3>
            ${results.textbook.map((t) => `
              <div class="search-list-card">
                <div>
                  <span class="era-pill" style="display:inline-block;margin-bottom:4px;font-size:0.65rem;">${escapeHtml(t.label)}</span>
                  <div><strong>${escapeHtml(t.title)}</strong></div>
                  <div style="font-size:0.84rem;color:var(--ink-soft);">${escapeHtml(t.detail)}</div>
                </div>
                ${t.std ? `<button class="btn btn-outline btn-sm" type="button" data-sr-std="${escapeHtml(t.std)}">Switch Std</button>` : ""}
              </div>
            `).join("")}
            ${results.myths.map((m) => `
              <div class="search-list-card">
                <div>
                  <span class="era-pill" style="display:inline-block;margin-bottom:4px;font-size:0.65rem;">${escapeHtml(m.answer)}</span>
                  <div><strong>“${escapeHtml(m.statement)}”</strong></div>
                  <div style="font-size:0.84rem;color:var(--ink-soft);">${escapeHtml(m.explanation)}</div>
                </div>
              </div>
            `).join("")}
          </div>
        ` : ""}
      `;
    }

    box.innerHTML = `
      <div class="search-hero-box">
        <form id="hubSearchForm" class="search-big-form">
          <input id="hubSearchInput" class="search-big-input" type="search" value="${escapeHtml(searchQuery)}" placeholder="Search monument, dynasty, vocabulary, Std 1–12, or video topic..." aria-label="Search heritage topic" />
          <button class="btn btn-primary" type="submit">Search</button>
          ${q ? `<button id="hubClearBtn" class="btn btn-soft" type="button">Clear</button>` : ""}
        </form>
        <div style="font-size:0.8rem;color:var(--ink-muted);">Searches offline across all 12 heritage sites, video lessons, vocabulary definitions, textbook pillars, and myth-or-fact cards.</div>
      </div>
      ${bodyHtml}
    `;

    const form = document.getElementById("hubSearchForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      searchQuery = document.getElementById("hubSearchInput").value;
      document.getElementById("globalSearch").value = searchQuery;
      searchCategory = "all";
      saveRecentSearch(searchQuery);
      renderSearchHub();
    });

    document.getElementById("hubClearBtn")?.addEventListener("click", () => {
      searchQuery = "";
      document.getElementById("globalSearch").value = "";
      renderSearchHub();
    });
    document.getElementById("clearHubSearchBtn")?.addEventListener("click", () => {
      searchQuery = "";
      document.getElementById("globalSearch").value = "";
      renderSearchHub();
    });
    document.getElementById("clearRecentSearchBtn")?.addEventListener("click", () => {
      state.recentSearches = [];
      saveState();
      renderSearchHub();
    });

    box.querySelectorAll("[data-search-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        searchQuery = btn.dataset.searchChip;
        document.getElementById("globalSearch").value = searchQuery;
        searchCategory = "all";
        saveRecentSearch(searchQuery);
        renderSearchHub();
      });
    });

    box.querySelectorAll("[data-scat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        searchCategory = btn.dataset.scat;
        renderSearchHub();
      });
    });

    box.querySelectorAll("[data-sr-site]").forEach((el) => {
      el.addEventListener("click", () => openLesson(el.dataset.srSite));
    });
    box.querySelectorAll("[data-sr-video]").forEach((el) => {
      el.addEventListener("click", () => openLesson(el.dataset.srVideo, "video"));
    });
    box.querySelectorAll("[data-sr-std]").forEach((el) => {
      el.addEventListener("click", () => {
        changeStudentGrade(el.dataset.srStd);
        switchTab("home");
      });
    });
  }

  /* ---------- AI Mood Companion ---------- */
  function generateAIReply(query) {
    const q = String(query || "").trim().toLowerCase();
    const gradeKey = getActiveGradeKey();
    const cur = DATA.gradeCurricula[gradeKey];

    // Check if user asks about a specific heritage site
    for (const s of DATA.sites) {
      const firstWord = s.name.toLowerCase().split(" ")[0];
      if (q.includes(s.name.toLowerCase()) || (firstWord.length > 4 && q.includes(firstWord)) || q.includes(s.country.toLowerCase())) {
        return `${s.name} (${s.location}, ${s.yearLabel}): ${s.summary} Secret fact: ${s.secretFact} Why it matters: ${s.whyItMatters}`;
      }
    }
    if (q.includes("grade") || q.includes("syllabus") || q.includes("school") || q.includes("study")) {
      return `For ${gradeKey}, focus on: ${cur.quickTopics.join(", ")}. Tip: ${cur.examTip}`;
    }
    if (q.includes("unesco")) {
      return "UNESCO protects cultural and natural sites of outstanding universal value. Every one of the 12 sites in Markiva is a UNESCO World Heritage Site — from Giza (1979) to Himeji Castle (1993).";
    }
    if (q.includes("exam") || q.includes("quiz") || q.includes("test") || q.includes("tip")) {
      return `Exam Tip for ${cur.shortLabel}: ${cur.examTip} Try a Quick Warm-Up in Quiz Lab or review flashcards with Space & Arrow keys.`;
    }
    if (q.includes("culture") || q.includes("heritage")) {
      return "Culture is the living identity of a community — traditions, festivals, art, music, food, and language. Heritage includes both tangible monuments (temples, pyramids, castles) and intangible traditions passed across generations.";
    }
    if (q.includes("tired") || q.includes("bored") || q.includes("stress") || q.includes("sad")) {
      return "Take it easy! Switch to Calm / Listen mode, open any lesson, and press 'Listen to Lesson' — or try one relaxed round of the Heritage Match Game.";
    }
    return `Great question! For ${gradeKey}, try exploring ${cur.recommendedSites.slice(0, 2).map((id) => (DATA.sites.find((x) => x.id === id) || {}).name).join(" and ")}. You can also ask me directly about any site (like Taj Mahal, Petra, Angkor Wat, or Chichen Itza), UNESCO, culture, or exam tips.`;
  }

  function renderAIMood() {
    const mood = DATA.aiMoods.find((m) => m.id === selectedMoodId) || DATA.aiMoods[0];
    document.getElementById("aiMoodContainer").innerHTML = `
      <div class="mood-grid">
        ${DATA.aiMoods.map((m) => `
          <button class="mood-card ${m.id === selectedMoodId ? "active" : ""}" type="button" data-mood="${escapeHtml(m.id)}">
            <h3>${escapeHtml(m.label)}</h3>
            <p>${escapeHtml(m.tagline)}</p>
          </button>
        `).join("")}
      </div>

      <div class="editorial-quote-box" style="margin-bottom:20px;">
        <div>
          <div class="section-eyebrow" style="color:rgba(255,255,255,0.68);margin-bottom:6px;">Recommended for “${escapeHtml(mood.label)}” Mood</div>
          <p class="editorial-quote-text" style="font-size:1.3rem;">${escapeHtml(mood.message)}</p>
        </div>
        <div style="display:flex;justify-content:flex-end;">
          <button class="btn" type="button" style="background:#ffffff;color:#0a0a0a;" id="moodLaunchBtn">${escapeHtml(mood.actionLabel)} →</button>
        </div>
      </div>

      <div class="ai-chat-card">
        <h3 style="margin:0 0 12px;font-family:var(--font-display);">Ask Markiva AI</h3>
        <div id="aiMessages" class="ai-messages">
          ${aiChatHistory.map((m) => `<div class="ai-msg ${m.role}">${escapeHtml(m.text)}</div>`).join("")}
        </div>
        <form id="aiAskForm" class="ai-input-row">
          <input id="aiAskInput" type="text" placeholder="Ask about Taj Mahal, culture, UNESCO, exam tips..." required />
          <button class="btn btn-primary" type="submit">Ask AI</button>
        </form>
        <div class="chip-row" style="margin-top:10px;">
          ${["Why does heritage matter?", "Tell me about Petra", "Exam tips for my grade", "What is UNESCO?"].map((q) =>
            `<button class="chip" type="button" data-quick-ask="${escapeHtml(q)}">${escapeHtml(q)}</button>`
          ).join("")}
        </div>
      </div>
    `;

    document.querySelectorAll("[data-mood]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedMoodId = btn.dataset.mood;
        renderAIMood();
      });
    });

    document.getElementById("moodLaunchBtn").addEventListener("click", () => {
      if (mood.targetType === "lesson") openLesson(mood.siteId);
      else if (mood.targetType === "quiz") { switchTab("quiz"); startQuiz(mood.mode || "quick"); }
      else switchTab(mood.tab);
    });

    const sendQuestion = (txt) => {
      const clean = String(txt || "").trim();
      if (!clean) return;
      aiChatHistory.push({ role: "user", text: clean });
      aiChatHistory.push({ role: "bot", text: generateAIReply(clean) });
      renderAIMood();
      const box = document.getElementById("aiMessages");
      if (box) box.scrollTop = box.scrollHeight;
    };

    document.getElementById("aiAskForm").addEventListener("submit", (e) => {
      e.preventDefault();
      sendQuestion(document.getElementById("aiAskInput").value);
    });

    document.querySelectorAll("[data-quick-ask]").forEach((btn) => {
      btn.addEventListener("click", () => sendQuestion(btn.dataset.quickAsk));
    });
  }

  function isPointStarred(pointId) {
    return Array.isArray(state.starredPoints) && state.starredPoints.some((p) => p.id === pointId);
  }

  function toggleStarPoint({ id, siteId, siteName, label, text }) {
    if (!Array.isArray(state.starredPoints)) state.starredPoints = [];
    const idx = state.starredPoints.findIndex((p) => p.id === id);
    if (idx === -1) {
      state.starredPoints.unshift({ id, siteId, siteName, label, text });
      showToast("⭐ Important point bookmarked!");
    } else {
      state.starredPoints.splice(idx, 1);
      showToast("☆ Removed from starred points");
    }
    saveState();
    if (activeTab === "bookmarks") renderBookmarks();
    if (activeTab === "home") renderHome();
    if (currentModalSiteId) renderModalDialog();
  }

  function renderStarButton(point) {
    const starred = isPointStarred(point.id);
    return `<button class="star-point-btn ${starred ? "starred" : ""}" type="button"
      data-star-id="${escapeHtml(point.id)}"
      data-star-site="${escapeHtml(point.siteId)}"
      data-star-sname="${escapeHtml(point.siteName)}"
      data-star-label="${escapeHtml(point.label)}"
      data-star-text="${escapeHtml(point.text)}"
      aria-label="${starred ? "Remove star bookmark" : "Star this important point"}"
      title="${starred ? "Starred in Bookmarks" : "Bookmark important point with star"}">
      ${starred ? "⭐ Starred" : "☆ Bookmark"}
    </button>`;
  }

  function bindStarButtons(root = document) {
    root.querySelectorAll("[data-star-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleStarPoint({
          id: btn.dataset.starId,
          siteId: btn.dataset.starSite,
          siteName: btn.dataset.starSname,
          label: btn.dataset.starLabel,
          text: btn.dataset.starText
        });
      });
    });
  }

  /* ---------- Dedicated Bookmarks View ---------- */
  function renderBookmarks() {
    const box = document.getElementById("bookmarksContainer");
    const savedSites = state.bookmarks
      .map((id) => DATA.sites.find((s) => s.id === id))
      .filter(Boolean);
    const starred = Array.isArray(state.starredPoints) ? state.starredPoints : [];

    if (!savedSites.length && !starred.length) {
      box.innerHTML = `<div class="empty-state">
        <h3 style="margin:0 0 8px;font-family:var(--font-display);">No bookmarks saved yet</h3>
        <p style="margin:0 0 16px;">Tap <strong>☆ Bookmark</strong> on any important point inside a lesson, or bookmark any heritage monument card to save it here.</p>
        <button class="btn btn-primary btn-sm" type="button" id="bmGoExploreBtn">Explore Monuments</button>
      </div>`;
      document.getElementById("bmGoExploreBtn").addEventListener("click", () => switchTab("explore"));
      return;
    }

    const starredHtml = `
      <div style="margin-bottom:26px;">
        <div class="section-head" style="margin-bottom:12px;">
          <div>
            <div class="section-eyebrow">Quick Revision Notes</div>
            <h3 style="margin:0;font-family:var(--font-display);font-size:1.3rem;">⭐ Starred Important Points (${starred.length})</h3>
          </div>
        </div>
        ${starred.length ? starred.map((pt) => `
          <div class="starred-point-card">
            <div>
              <div style="font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-muted);margin-bottom:4px;">⭐ ${escapeHtml(pt.siteName)} · ${escapeHtml(pt.label)}</div>
              <div style="font-size:0.93rem;line-height:1.5;color:var(--ink);">${escapeHtml(pt.text)}</div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm" type="button" data-bm-open="${escapeHtml(pt.siteId)}">Lesson</button>
              <button class="star-point-btn starred" type="button" data-unstar-id="${escapeHtml(pt.id)}" title="Remove star">⭐ Remove</button>
            </div>
          </div>
        `).join("") : `<div class="note-list-item" style="color:var(--ink-soft);font-size:0.9rem;">No starred points yet. Open any lesson and tap <strong>☆ Bookmark</strong> next to an important point to save it here!</div>`}
      </div>
    `;

    const sitesHtml = savedSites.length ? `
      <div>
        <div class="section-head" style="margin-bottom:12px;">
          <div>
            <div class="section-eyebrow">Saved Lessons</div>
            <h3 style="margin:0;font-family:var(--font-display);font-size:1.3rem;">Bookmarked Heritage Sites (${savedSites.length})</h3>
          </div>
        </div>
        <div class="card-grid">
          ${savedSites.map((site) => {
            const learned = state.learned.includes(site.id);
            const extra = (DATA.bookmarkExtras && DATA.bookmarkExtras[site.id]) || {};
            return `
              <article class="site-card" data-bm-site="${escapeHtml(site.id)}" tabindex="0" role="button">
                <div class="site-media">
                  ${siteImageMarkup(site)}
                  <div class="media-badges">
                    <span class="era-pill">${escapeHtml(site.era)}</span>
                    <button class="bookmark-fab saved" type="button" data-bookmark="${escapeHtml(site.id)}" aria-label="Remove bookmark" title="Remove">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2.2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                    </button>
                  </div>
                  ${learned ? `<span class="learned-ribbon">✓ Learned</span>` : ""}
                </div>
                <div class="site-body">
                  <div class="site-meta"><span>${escapeHtml(site.region)}</span><span>${escapeHtml(site.yearLabel)}</span></div>
                  <h3 class="site-title">${escapeHtml(site.name)}</h3>
                  <p class="site-summary">${escapeHtml(site.summary)}</p>
                  ${extra.journalPrompt ? `<div class="bm-prompt-box" style="margin-bottom:10px;"><strong>1-Sentence Journal Prompt:</strong> ${escapeHtml(extra.journalPrompt)}</div>` : ""}
                  <div class="bm-challenge-bar" style="margin-top:auto;">
                    <button class="btn btn-primary btn-sm" type="button" data-bm-quiz3="${escapeHtml(site.id)}">3-Q Quiz</button>
                    <button class="btn btn-outline btn-sm" type="button" data-bm-myth60="${escapeHtml(site.id)}">⏱ 60s True/Myth</button>
                    <button class="btn btn-soft btn-sm" type="button" data-bm-note="${escapeHtml(site.id)}">✎ Journal</button>
                  </div>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </div>
    ` : "";

    box.innerHTML = starredHtml + sitesHtml;

    box.querySelectorAll("[data-bm-open]").forEach((btn) => {
      btn.addEventListener("click", () => openLesson(btn.dataset.bmOpen));
    });
    box.querySelectorAll("[data-unstar-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.starredPoints = (state.starredPoints || []).filter((p) => p.id !== btn.dataset.unstarId);
        saveState();
        showToast("☆ Removed from starred points");
        renderBookmarks();
      });
    });
    box.querySelectorAll("[data-bm-site]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        openLesson(card.dataset.bmSite);
      });
    });
    box.querySelectorAll("[data-bm-quiz3]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); startBookmarkQuiz3(btn.dataset.bmQuiz3); });
    });
    box.querySelectorAll("[data-bm-myth60]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); openMythModal(btn.dataset.bmMyth60); });
    });
    box.querySelectorAll("[data-bm-note]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); openLesson(btn.dataset.bmNote, "notes"); });
    });
    box.querySelectorAll("[data-bookmark]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleBookmark(btn.dataset.bookmark);
        renderBookmarks();
      });
    });
  }

  /* ---------- Dedicated User Profile View ---------- */
  function renderProfile() {
    const lvl = getLevelInfo(state.xp);
    const gradeKey = getActiveGradeKey();
    const rawStd = currentSession && currentSession.grade ? currentSession.grade : "Std 10";
    const stdTopic = (DATA.stdHighlights && DATA.stdHighlights[rawStd]) || (DATA.gradeCurricula[gradeKey] && DATA.gradeCurricula[gradeKey].headline) || "";
    const initials = currentSession && currentSession.name
      ? currentSession.name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("")
      : "S";
    const earnedBadges = DATA.badges.filter((b) => b.check(state, DATA));

    document.getElementById("profileContainer").innerHTML = `
      <div class="profile-hero">
        <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
          <div class="profile-avatar-lg">${escapeHtml(initials)}</div>
          <div>
            <div class="section-eyebrow" style="color:rgba(255,255,255,0.68);margin-bottom:2px;">Verified Student Account</div>
            <h2 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.75rem;">${escapeHtml(currentSession ? currentSession.name : "Student")}</h2>
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:0.86rem;">
              <span style="padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.24);">✉ ${escapeHtml(currentSession ? currentSession.email : "")}</span>
              <span style="padding:4px 10px;border-radius:999px;background:#ffffff;color:#0a0a0a;font-weight:800;">🎓 ${escapeHtml(rawStd)}</span>
              <span style="opacity:0.82;">Lv. ${lvl.level} ${escapeHtml(lvl.title)}</span>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn" type="button" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,0.35);" id="profileChangePwBtn">Change Password</button>
          <button class="btn" type="button" style="background:#fff;color:#0a0a0a;" id="profileLogoutBtn">Sign Out</button>
        </div>
      </div>

      <div class="panel-card" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-bottom:20px;">
        <div>
          <div class="kpi-label">Registered Email ID</div>
          <div style="font-weight:700;font-size:1rem;margin-top:4px;word-break:break-all;">${escapeHtml(currentSession ? currentSession.email : "")}</div>
        </div>
        <div>
          <div class="kpi-label">Currently Learning Standard</div>
          <div style="font-weight:800;font-size:1.05rem;margin-top:4px;">${escapeHtml(rawStd)}</div>
          <div style="font-size:0.82rem;color:var(--ink-soft);margin-top:2px;">${escapeHtml(stdTopic)}</div>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Total XP</div><div class="kpi-value">${state.xp}</div><div class="kpi-sub">Next rank at ${lvl.next} XP</div></div>
        <div class="kpi-card"><div class="kpi-label">Daily Streak</div><div class="kpi-value">${state.streak}d</div><div class="kpi-sub">Keep learning daily</div></div>
        <div class="kpi-card"><div class="kpi-label">Sites Learned</div><div class="kpi-value">${state.learned.length}/${DATA.sites.length}</div><div class="kpi-sub">Heritage lessons</div></div>
        <div class="kpi-card"><div class="kpi-label">Bookmarks</div><div class="kpi-value">${state.bookmarks.length}</div><div class="kpi-sub">Saved sites</div></div>
      </div>

      <div class="panel-card">
        <h3>Your School Standard / Std (Customizes Home Page)</h3>
        <p style="margin:0 0 14px;color:var(--ink-soft);font-size:0.9rem;">Select the exact Standard (Std 1–12) you are currently studying in school. Markiva adapts your Home Page textbook pillars, video lessons, and exam tips automatically.</p>
        <div class="grade-chips">
          ${["Std 1","Std 2","Std 3","Std 4","Std 5","Std 6","Std 7","Std 8","Std 9","Std 10","Std 11","Std 12","College / University","Educator / Teacher"].map((k) =>
            `<button class="grade-chip ${k === (currentSession && currentSession.grade) ? "active" : ""}" type="button" data-prof-grade="${escapeHtml(k)}">${escapeHtml(k)}</button>`
          ).join("")}
        </div>
      </div>

      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <h3 style="margin:0;">Unlocked Badges (${earnedBadges.length}/${DATA.badges.length})</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" type="button" id="profileOpenJournalBtn">Open Full Journal</button>
            <button class="btn btn-soft btn-sm" type="button" id="profileExportBtn">Export Summary</button>
          </div>
        </div>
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
    `;

    document.querySelectorAll("[data-prof-grade]").forEach((btn) => {
      btn.addEventListener("click", () => changeStudentGrade(btn.dataset.profGrade));
    });
    document.getElementById("profileChangePwBtn").addEventListener("click", () => {
      document.getElementById("passwordModal").classList.add("open");
    });
    document.getElementById("profileLogoutBtn").addEventListener("click", () => {
      AUTH.logout();
      lockToAuthScreen("signin");
      showToast("You have been signed out safely.");
    });
    document.getElementById("profileOpenJournalBtn").addEventListener("click", () => switchTab("journal"));
    document.getElementById("profileExportBtn").addEventListener("click", exportJournal);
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

    const firstName = currentSession && currentSession.name ? currentSession.name.split(" ")[0] : "Explorer";

    document.getElementById("heroBanner").innerHTML = `
      <div class="hero-content">
        <div class="hero-eyebrow">Welcome back, ${escapeHtml(firstName)} · Monument of the Day</div>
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
    if (activeTab === "home") renderHome();
    if (activeTab === "bookmarks") renderBookmarks();
    if (activeTab === "profile") renderProfile();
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
      const bmExtra = DATA.bookmarkExtras && DATA.bookmarkExtras[siteId];
      if (bmExtra && Array.isArray(bmExtra.quiz3) && bmExtra.quiz3.length === 3) {
        const sName = (DATA.sites.find((s) => s.id === siteId) || {}).name || "Bookmark";
        return bmExtra.quiz3.map((q) => ({ ...q, siteId, siteName: sName }));
      }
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

  function startBookmarkQuiz3(siteId) {
    closeLesson();
    switchTab("quiz");
    startQuiz("site", siteId);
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

  function stopStoryPlayer() {
    clearInterval(storyTimer);
    storyTimer = null;
    storyPlaying = false;
  }

  function closeLesson() {
    stopSpeech();
    stopStoryPlayer();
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
    const tbPic = (DATA.textbookPictures || []).find((p) => p.siteId === site.id);
    if (currentModalTab === "story") {
      const gTerm = site.glossary[activeGlossaryIdx] || site.glossary[0];
      tabBody = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
          <strong style="font-size:0.86rem;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.06em;">Easy English Lesson</strong>
          <button class="btn btn-outline btn-sm" type="button" id="listenBtn">
            ${isSpeaking ? "⏸ Stop Voice" : "🔊 Listen in Easy English"}
          </button>
        </div>
        ${site.easyExplain ? `
          <div class="callout callout-with-star" style="margin-top:0;">
            <div><strong>Easy Summary:</strong> ${escapeHtml(site.easyExplain)}</div>
            ${renderStarButton({ id: `${site.id}:easy`, siteId: site.id, siteName: site.name, label: "Easy Summary", text: site.easyExplain })}
          </div>
        ` : ""}
        ${Array.isArray(site.clearSteps) && site.clearSteps.length ? `
          <div class="mk-card" style="padding:14px 16px;margin:12px 0;gap:8px;">
            <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-muted);">Clear 3-Point Explanation</div>
            <ul style="margin:0;padding-left:18px;display:grid;gap:6px;font-size:0.9rem;line-height:1.45;">
              ${site.clearSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
            </ul>
          </div>
        ` : ""}
        ${tbPic ? `
          <div class="mk-card" style="padding:14px;margin:14px 0;">
            <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-muted);">Textbook Diagram · ${escapeHtml(tbPic.topic)}</div>
            <img src="${escapeHtml(tbPic.image)}" alt="${escapeHtml(tbPic.title)}" style="width:100%;max-height:260px;object-fit:contain;border-radius:10px;" />
            <div style="font-size:0.84rem;color:var(--ink-soft);">${escapeHtml(tbPic.caption)}</div>
          </div>
        ` : ""}
        ${site.story.map((p) => `<p style="margin:0 0 12px;font-size:0.96rem;line-height:1.65;">${escapeHtml(p)}</p>`).join("")}
        <div class="callout callout-with-star">
          <div><strong>Why It Matters:</strong> ${escapeHtml(site.whyItMatters)}</div>
          ${renderStarButton({ id: `${site.id}:why`, siteId: site.id, siteName: site.name, label: "Why It Matters", text: site.whyItMatters })}
        </div>
        <div class="callout gold callout-with-star">
          <div><strong>Fun Secret Fact:</strong> ${escapeHtml(site.secretFact)}</div>
          ${renderStarButton({ id: `${site.id}:secret`, siteId: site.id, siteName: site.name, label: "Secret Fact", text: site.secretFact })}
        </div>
        <h4 style="margin:18px 0 6px;font-family:var(--font-display);">Easy Word Guide</h4>
        <div style="font-size:0.82rem;color:var(--ink-muted);">Tap any word below to read its simple meaning:</div>
        <div class="glossary-chips">
          ${site.glossary.map((g, i) => `<button class="glossary-chip" type="button" data-gidx="${i}" style="${i === activeGlossaryIdx ? "background:var(--primary);color:#fff;" : ""}">${escapeHtml(g.term)}</button>`).join("")}
        </div>
        <div class="glossary-def-box"><strong>${escapeHtml(gTerm.term)}:</strong> ${escapeHtml(gTerm.def)}</div>
      `;
    } else if (currentModalTab === "architecture") {
      tabBody = `
        <p style="margin:0 0 16px;color:var(--ink-soft);font-size:0.94rem;">Here are 4 simple building secrets that help <strong>${escapeHtml(site.name)}</strong> stay strong:</p>
        <div class="arch-list">
          ${site.architecture.map((a, idx) => `
            <div class="arch-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <div class="arch-num" style="margin-bottom:0;">${idx + 1}</div>
                ${renderStarButton({ id: `${site.id}:arch:${idx}`, siteId: site.id, siteName: site.name, label: a.title, text: a.detail })}
              </div>
              <h4 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.05rem;">${escapeHtml(a.title)}</h4>
              <p style="margin:0;font-size:0.88rem;color:var(--ink-soft);">${escapeHtml(a.detail)}</p>
            </div>
          `).join("")}
        </div>
        ${site.easyExplain ? `<div class="callout gold" style="margin-top:16px;"><strong>Remember It Easily:</strong> ${escapeHtml(site.easyExplain)}</div>` : ""}
      `;
    } else if (currentModalTab === "video") {
      const slides = [
        { title: "Overview", text: `${site.name} (${site.location}, ${site.yearLabel}) — ${site.summary}` },
        { title: "Textbook Story", text: site.story[0] },
        { title: "Key Architecture", text: `${site.architecture[0].title}: ${site.architecture[0].detail}` },
        { title: "Secret Fact", text: site.secretFact },
        { title: "Why It Matters", text: site.whyItMatters }
      ];
      if (storySlideIdx >= slides.length) storySlideIdx = 0;
      const activeSlide = slides[storySlideIdx];
      const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(site.name + " history architecture explained for students")}`;
      tabBody = `
        <div class="story-player">
          <div class="story-stage ${storyPlaying ? "" : "paused"}">
            <img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.name)}" />
            <div class="story-caption-bar">
              <div class="story-slide-kicker">Scene ${storySlideIdx + 1} / ${slides.length} · ${escapeHtml(activeSlide.title)}</div>
              <p class="story-caption-text">${escapeHtml(activeSlide.text)}</p>
            </div>
          </div>
          <div class="story-controls">
            <div style="display:flex;gap:8px;align-items:center;">
              <button id="storyPrevBtn" class="btn btn-soft btn-sm" type="button">←</button>
              <button id="storyPlayBtn" class="btn btn-sm" style="background:#fff;color:#0b0b0b;" type="button">${storyPlaying ? "⏸ Pause" : "▶ Play Story"}</button>
              <button id="storyNextBtn" class="btn btn-soft btn-sm" type="button">→</button>
            </div>
            <div class="story-dots">
              ${slides.map((_, i) => `<button class="story-dot ${i === storySlideIdx ? "active" : ""}" type="button" data-story-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}
            </div>
            <a class="btn btn-outline btn-sm" href="${ytUrl}" target="_blank" rel="noopener noreferrer" style="color:#fff;border-color:rgba(255,255,255,0.4);text-decoration:none;">YouTube Video ↗</a>
          </div>
        </div>
        <p style="margin:0;font-size:0.86rem;color:var(--ink-soft);">This animated picture-story walkthrough works <strong>100% offline</strong> inside the app so students can revise textbook topics anytime. Tap <strong>YouTube Video ↗</strong> when online for extra documentary clips.</p>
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
      const bmExtra = (DATA.bookmarkExtras && DATA.bookmarkExtras[site.id]) || {};
      tabBody = `
        ${bmExtra.journalPrompt ? `<div class="callout" style="margin-top:0;"><strong>1-Sentence Journal Prompt:</strong> ${escapeHtml(bmExtra.journalPrompt)}</div>` : ""}
        <p style="margin:0 0 10px;color:var(--ink-soft);font-size:0.92rem;">Write your one-sentence answer or study notes about <strong>${escapeHtml(site.name)}</strong>. Saved automatically on this device.</p>
        <textarea id="siteNotesInput" class="notes-textarea" placeholder="Write your 1-sentence reflection here...">${escapeHtml(noteText)}</textarea>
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
        <button class="modal-tab ${currentModalTab === "video" ? "active" : ""}" type="button" data-mtab="video">▶ Video & Visuals</button>
        <button class="modal-tab ${currentModalTab === "architecture" ? "active" : ""}" type="button" data-mtab="architecture">Architecture & Secrets</button>
        <button class="modal-tab ${currentModalTab === "timeline" ? "active" : ""}" type="button" data-mtab="timeline">Site Timeline</button>
        <button class="modal-tab ${currentModalTab === "notes" ? "active" : ""}" type="button" data-mtab="notes">Field Notes${noteText.trim() ? " •" : ""}</button>
      </div>

      <div class="modal-body">${tabBody}</div>

      <div class="modal-footer">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" type="button" id="quizThisSiteBtn">3-Question Quiz</button>
          <button class="btn btn-soft btn-sm" type="button" id="mythThisSiteBtn">⏱ 60s True or Myth</button>
        </div>
        <button class="btn ${learned ? "btn-sage" : "btn-accent"}" type="button" id="markLearnedBtn">
          ${learned ? "✓ Marked as Learned" : "Mark as Learned (+50 XP)"}
        </button>
      </div>
    `;

    document.getElementById("modalCloseBtn").addEventListener("click", closeLesson);
    document.getElementById("modalBmBtn").addEventListener("click", () => toggleBookmark(site.id));
    bindStarButtons(document.getElementById("lessonDialog"));
    document.querySelectorAll("[data-mtab]").forEach((t) => {
      t.addEventListener("click", () => {
        stopSpeech();
        stopStoryPlayer();
        storySlideIdx = 0;
        currentModalTab = t.dataset.mtab;
        renderModalDialog();
      });
    });

    const storyPrev = document.getElementById("storyPrevBtn");
    const storyNext = document.getElementById("storyNextBtn");
    const storyPlay = document.getElementById("storyPlayBtn");
    if (storyPrev && storyNext && storyPlay) {
      storyPrev.addEventListener("click", () => {
        storySlideIdx = (storySlideIdx - 1 + 5) % 5;
        renderModalDialog();
      });
      storyNext.addEventListener("click", () => {
        storySlideIdx = (storySlideIdx + 1) % 5;
        renderModalDialog();
      });
      storyPlay.addEventListener("click", () => {
        if (storyPlaying) {
          stopStoryPlayer();
          renderModalDialog();
        } else {
          storyPlaying = true;
          clearInterval(storyTimer);
          storyTimer = setInterval(() => {
            if (!currentModalSiteId || currentModalTab !== "video") { stopStoryPlayer(); return; }
            storySlideIdx = (storySlideIdx + 1) % 5;
            renderModalDialog();
          }, 4200);
          renderModalDialog();
        }
      });
      document.querySelectorAll("[data-story-dot]").forEach((dot) => {
        dot.addEventListener("click", () => {
          storySlideIdx = Number(dot.dataset.storyDot);
          renderModalDialog();
        });
      });
    }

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
      startBookmarkQuiz3(site.id);
    });

    document.getElementById("mythThisSiteBtn").addEventListener("click", () => {
      closeLesson();
      openMythModal(site.id);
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
      `Student: ${currentSession ? `${currentSession.name} (${currentSession.email})` : "Student"}`,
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
    lines.push("", "STARRED IMPORTANT POINTS:");
    (state.starredPoints || []).forEach((pt) => {
      lines.push(`- [${pt.siteName} · ${pt.label}] ${pt.text}`);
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

  /* ---------- Authentication Gate & Account UI ---------- */
  let appEventsBound = false;
  let lockoutTimer = null;

  function setAuthAlert(msg, isSuccess = false) {
    const el = document.getElementById("authAlert");
    if (!msg) {
      el.hidden = true;
      el.textContent = "";
      el.classList.remove("success");
      return;
    }
    el.hidden = false;
    el.textContent = msg;
    el.classList.toggle("success", isSuccess);
  }

  function showAuthMode(mode) {
    setAuthAlert("");
    const signInForm = document.getElementById("signInForm");
    const signUpForm = document.getElementById("signUpForm");
    const resetForm = document.getElementById("resetForm");
    const tabs = document.getElementById("authModeTabs");
    const heading = document.getElementById("authHeading");
    const sub = document.getElementById("authSubheading");

    signInForm.hidden = mode !== "signin";
    signUpForm.hidden = mode !== "signup";
    resetForm.hidden = mode !== "reset";
    tabs.hidden = mode === "reset";

    document.getElementById("tabSignIn").classList.toggle("active", mode === "signin");
    document.getElementById("tabSignIn").setAttribute("aria-selected", String(mode === "signin"));
    document.getElementById("tabSignUp").classList.toggle("active", mode === "signup");
    document.getElementById("tabSignUp").setAttribute("aria-selected", String(mode === "signup"));

    if (mode === "signin") {
      heading.textContent = "Sign in to Markiva";
      sub.textContent = "Login is required before entering the heritage app.";
    } else if (mode === "signup") {
      heading.textContent = "Create your student account";
      sub.textContent = "Set up a secure email & password to save your heritage journey.";
    } else {
      heading.textContent = "Reset your password";
      sub.textContent = "Verify your registered email and security question to regain access.";
      document.getElementById("resetQuestionBox").hidden = true;
    }
  }

  function populateAccountHeader() {
    if (!currentSession) return;
    const initials = currentSession.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join("") || "S";
    const first = currentSession.name.split(/\s+/)[0] || "Student";
    document.getElementById("accountAvatar").textContent = initials;
    document.getElementById("accountShortName").textContent = first;
    document.getElementById("dropUserName").textContent = currentSession.name;
    document.getElementById("dropUserEmail").textContent = currentSession.email;
    document.getElementById("dropUserGrade").textContent = currentSession.grade || "Student";
  }

  function enterAuthenticatedApp(session) {
    currentSession = session;
    storageKey = `markiva_student_state_${session.userId}`;
    state = loadState();
    applyTheme(localStorage.getItem(THEME_KEY) || state.theme || "light");

    document.getElementById("authGate").hidden = true;
    document.getElementById("appShell").hidden = false;

    populateAccountHeader();
    updateHeaderStats();
    renderHero();
    renderExploreFilters();
    renderSiteGrid();
    switchTab("home");

    if (!appEventsBound) {
      bindAppEvents();
      appEventsBound = true;
    }
  }

  function lockToAuthScreen(initialMode) {
    closeLesson();
    stopSpeech();
    document.getElementById("passwordModal").classList.remove("open");
    document.getElementById("accountDropdown").hidden = true;
    document.getElementById("accountMenuBtn").setAttribute("aria-expanded", "false");

    currentSession = null;
    quizSession = null;
    matchState = null;

    document.getElementById("appShell").hidden = true;
    document.getElementById("authGate").hidden = false;

    const mode = initialMode || (AUTH.hasAnyAccount() ? "signin" : "signup");
    showAuthMode(mode);
  }

  function bindAuthEvents() {
    // Populate security question options
    const sqSelect = document.getElementById("regSecQuestion");
    sqSelect.innerHTML = AUTH.SECURITY_QUESTIONS
      .map((q) => `<option value="${escapeHtml(q)}">${escapeHtml(q)}</option>`)
      .join("");

    document.getElementById("tabSignIn").addEventListener("click", () => showAuthMode("signin"));
    document.getElementById("tabSignUp").addEventListener("click", () => showAuthMode("signup"));
    document.getElementById("forgotPwLink").addEventListener("click", () => {
      document.getElementById("resetEmail").value = document.getElementById("loginEmail").value.trim();
      showAuthMode("reset");
    });
    document.getElementById("backToSignInBtn").addEventListener("click", () => showAuthMode("signin"));

    document.getElementById("authThemeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });

    // Show / Hide password buttons
    document.querySelectorAll("[data-toggle-pw]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePw);
        if (!input) return;
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.textContent = show ? "Hide" : "Show";
      });
    });

    // Live password strength indicator
    document.getElementById("regPassword").addEventListener("input", (e) => {
      const res = AUTH.evaluatePassword(e.target.value);
      const fill = document.getElementById("pwStrengthFill");
      const label = document.getElementById("pwStrengthLabel");
      const pct = e.target.value ? Math.max(15, (res.score / 5) * 100) : 0;
      fill.style.width = `${pct}%`;
      fill.style.background = res.score >= 4 ? "var(--sage)" : res.score === 3 ? "var(--gold)" : "var(--danger)";
      label.textContent = e.target.value
        ? `Strength: ${res.label} ${res.isValid ? "✓" : "· Add 8+ chars, a letter & a number"}`
        : "Enter 8+ chars with a letter & number";
    });

    // Sign In submission
    document.getElementById("signInForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      setAuthAlert("");
      const btn = document.getElementById("signInSubmitBtn");
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;
      const remember = document.getElementById("loginRemember").checked;
      const grade = document.getElementById("loginGrade") ? document.getElementById("loginGrade").value : undefined;

      btn.disabled = true;
      btn.textContent = "Verifying...";
      const res = await AUTH.login({ email, password, remember, grade });
      btn.disabled = false;
      btn.textContent = "Sign In & Open Markiva";

      if (!res.ok) {
        setAuthAlert(res.error);
        if (res.locked && res.remainingMs) {
          clearInterval(lockoutTimer);
          let left = Math.ceil(res.remainingMs / 1000);
          lockoutTimer = setInterval(() => {
            left -= 1;
            if (left <= 0) {
              clearInterval(lockoutTimer);
              setAuthAlert("");
            } else {
              setAuthAlert(`Too many failed attempts. Try again in ${left}s.`);
            }
          }, 1000);
        }
        return;
      }

      document.getElementById("loginPassword").value = "";
      enterAuthenticatedApp(res.session);
      showToast(`Welcome back, ${res.session.name.split(" ")[0]}!`);
    });

    // Sign Up submission
    document.getElementById("signUpForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      setAuthAlert("");
      const btn = document.getElementById("signUpSubmitBtn");
      btn.disabled = true;
      btn.textContent = "Securing account...";

      const res = await AUTH.register({
        name: document.getElementById("regName").value,
        grade: document.getElementById("regGrade").value,
        email: document.getElementById("regEmail").value,
        password: document.getElementById("regPassword").value,
        confirmPassword: document.getElementById("regConfirm").value,
        securityQuestion: document.getElementById("regSecQuestion").value,
        securityAnswer: document.getElementById("regSecAnswer").value,
        remember: document.getElementById("regRemember").checked
      });

      btn.disabled = false;
      btn.textContent = "Create Secure Account";

      if (!res.ok) {
        setAuthAlert(res.error);
        return;
      }

      document.getElementById("signUpForm").reset();
      document.getElementById("pwStrengthFill").style.width = "0%";
      document.getElementById("pwStrengthLabel").textContent = "Enter 8+ chars with a letter & number";
      enterAuthenticatedApp(res.session);
      showToast(`Account created! Welcome to Markiva, ${res.session.name.split(" ")[0]}.`);
    });

    // Forgot Password lookup
    document.getElementById("lookupQuestionBtn").addEventListener("click", () => {
      setAuthAlert("");
      const email = document.getElementById("resetEmail").value;
      const q = AUTH.getSecurityQuestion(email);
      if (!q) {
        document.getElementById("resetQuestionBox").hidden = true;
        setAuthAlert("No account found with that email address.");
        return;
      }
      document.getElementById("resetQuestionText").textContent = q;
      document.getElementById("resetQuestionBox").hidden = false;
    });

    // Reset Password submission
    document.getElementById("resetForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      setAuthAlert("");
      const res = await AUTH.resetPassword({
        email: document.getElementById("resetEmail").value,
        securityAnswer: document.getElementById("resetAnswer").value,
        newPassword: document.getElementById("resetNewPw").value,
        confirmPassword: document.getElementById("resetConfirmPw").value
      });
      if (!res.ok) {
        setAuthAlert(res.error);
        return;
      }
      const email = document.getElementById("resetEmail").value.trim();
      document.getElementById("resetForm").reset();
      showAuthMode("signin");
      document.getElementById("loginEmail").value = email;
      setAuthAlert("Password updated! Sign in with your new password.", true);
    });
  }

  /* ---------- Wire Authenticated App Events ---------- */
  function bindAppEvents() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("browseAllFromBmBtn").addEventListener("click", () => switchTab("explore"));
    document.getElementById("closeScanModalBtn").addEventListener("click", closeScanModal);
    document.getElementById("scanModal").addEventListener("click", (e) => { if (e.target.id === "scanModal") closeScanModal(); });
    document.getElementById("closeMythModalBtn").addEventListener("click", closeMythModal);
    document.getElementById("mythModal").addEventListener("click", (e) => { if (e.target.id === "mythModal") closeMythModal(); });

    document.querySelectorAll("[data-go-tab]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        switchTab(el.dataset.goTab);
      });
    });

    document.getElementById("globalSearchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      searchQuery = document.getElementById("globalSearch").value;
      searchCategory = "all";
      if (searchQuery.trim()) saveRecentSearch(searchQuery);
      switchTab("search");
      if (!searchQuery.trim()) {
        setTimeout(() => document.getElementById("hubSearchInput")?.focus(), 120);
      }
    });

    document.getElementById("globalSearch").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      if (activeTab === "search") renderSearchHub();
      if (activeTab === "explore") renderSiteGrid();
    });

    document.getElementById("themeToggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Account dropdown menu
    const acctBtn = document.getElementById("accountMenuBtn");
    const acctDrop = document.getElementById("accountDropdown");
    acctBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = acctDrop.hidden;
      acctDrop.hidden = !open;
      acctBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".account-wrap")) {
        acctDrop.hidden = true;
        acctBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
      AUTH.logout();
      lockToAuthScreen("signin");
      showToast("You have been signed out safely.");
    });

    // Change Password modal
    const pwModal = document.getElementById("passwordModal");
    const closePwModal = () => {
      pwModal.classList.remove("open");
      document.getElementById("changePwForm").reset();
      document.getElementById("changePwAlert").hidden = true;
    };
    document.getElementById("openChangePwBtn").addEventListener("click", () => {
      acctDrop.hidden = true;
      acctBtn.setAttribute("aria-expanded", "false");
      pwModal.classList.add("open");
    });
    document.getElementById("closePwModalBtn").addEventListener("click", closePwModal);
    document.getElementById("cancelPwModalBtn").addEventListener("click", closePwModal);
    pwModal.addEventListener("click", (e) => { if (e.target.id === "passwordModal") closePwModal(); });

    document.getElementById("changePwForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const alertEl = document.getElementById("changePwAlert");
      alertEl.hidden = true;
      const res = await AUTH.changePassword({
        currentPassword: document.getElementById("cpCurrent").value,
        newPassword: document.getElementById("cpNew").value,
        confirmPassword: document.getElementById("cpConfirm").value
      });
      if (!res.ok) {
        alertEl.textContent = res.error;
        alertEl.classList.remove("success");
        alertEl.hidden = false;
        return;
      }
      closePwModal();
      showToast("Password changed securely!");
    });

    document.getElementById("surpriseBtn").addEventListener("click", () => {
      const pick = DATA.sites[Math.floor(Math.random() * DATA.sites.length)];
      openLesson(pick.id);
    });

    document.getElementById("newMatchBtn").addEventListener("click", startMatchRound);
    document.getElementById("exportJournalBtn").addEventListener("click", exportJournal);
    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (confirm("Reset all Markiva XP, badges, mastered flashcards, and field notes for this account?")) {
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
      if (!currentSession) return;
      if (e.key === "Escape") {
        if (pwModal.classList.contains("open")) { closePwModal(); return; }
        if (currentModalSiteId) { closeLesson(); return; }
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

  function registerOfflineSupport() {
    const updatePill = () => {
      const pill = document.getElementById("offlineStatusPill");
      if (!pill) return;
      pill.textContent = navigator.onLine ? "✓ Offline Ready" : "✓ Offline Mode";
    };
    window.addEventListener("online", updatePill);
    window.addEventListener("offline", updatePill);
    updatePill();

    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  function init() {
    registerOfflineSupport();
    applyTheme(localStorage.getItem(THEME_KEY) || "light");
    bindAuthEvents();
    const existing = AUTH.getSession();
    if (existing) {
      enterAuthenticatedApp(existing);
    } else {
      lockToAuthScreen();
    }
  }

  init();
})();
