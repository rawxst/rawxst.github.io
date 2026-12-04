/**
 * rawxst — Personal Profile Application Logic
 */

(function () {
  const STORAGE_KEY = "rawxst_profile_v5";

  const SOCIAL_ICONS = {
    discord:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
    applemusic:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>',
    spotify:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>',
    steam:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658a3.387 3.387 0 0 1 1.912-.59c.064 0 .127.003.19.008l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396a3.406 3.406 0 0 1-3.329-2.707L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.606 0 11.979 0zM7.54 18.21l-1.473-.61a2.54 2.54 0 0 0 4.629-.895 2.541 2.541 0 0 0-2.539-2.54c-.226 0-.444.03-.653.084l1.522.629a1.869 1.869 0 0 1-1.486 3.332zm11.418-9.3a3.015 3.015 0 1 0-6.03 0 3.015 3.015 0 0 0 6.03 0zm-5.274 0a2.263 2.263 0 1 1 4.525 0 2.263 2.263 0 0 1-4.525 0z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.21 11.19.6.11.82-.25.82-.57v-2.02c-3.34.71-4.04-1.58-4.04-1.58-.55-1.37-1.33-1.73-1.33-1.73-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.8 2.81 1.28 3.49.98.11-.76.42-1.28.76-1.58-2.66-.3-5.47-1.31-5.47-5.82 0-1.29.47-2.34 1.24-3.16-.12-.3-.54-1.51.12-3.15 0 0 1.01-.32 3.3 1.21a11.7 11.7 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.64.24 2.85.12 3.15.77.82 1.24 1.87 1.24 3.16 0 4.52-2.81 5.52-5.49 5.81.43.37.82 1.09.82 2.2v3.26c0 .32.22.69.83.57C20.57 21.92 24 17.5 24 12.29 24 5.78 18.63.5 12 .5z"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeDeep(base, override) {
    if (!override || typeof override !== "object") return base;
    const result = Array.isArray(base) ? [...base] : { ...base };
    for (const key of Object.keys(override)) {
      if (Array.isArray(override[key])) {
        result[key] = deepClone(override[key]);
      } else if (
        override[key] &&
        typeof override[key] === "object" &&
        base[key] &&
        typeof base[key] === "object" &&
        !Array.isArray(base[key])
      ) {
        result[key] = mergeDeep(base[key], override[key]);
      } else {
        result[key] = override[key];
      }
    }
    return result;
  }

  function loadConfig() {
    const base = deepClone(window.RAWXST_CONFIG || {});
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeDeep(base, JSON.parse(saved));
      }
    } catch (_) {}
    return base;
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let state = loadConfig();
  let lanyardTimer = null;
  let toastTimer = null;

  // Build 6-bar subtle visualizer
  const visualizerEl = document.getElementById("visualizer");
  const visBars = [];
  for (let i = 0; i < 6; i++) {
    const bar = document.createElement("span");
    bar.className = "vis-bar";
    visualizerEl.appendChild(bar);
    visBars.push(bar);
  }

  function formatTime(seconds) {
    const s = Math.max(0, Math.floor(seconds || 0));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  const musicEngine = new window.MusicEngine({
    onStateChange: (m) => {
      document.getElementById("music-title").textContent = m.title;
      document.getElementById("music-artist").textContent = m.artist;

      document.getElementById("play-icon").classList.toggle("hidden", m.isPlaying);
      document.getElementById("pause-icon").classList.toggle("hidden", !m.isPlaying);
      document.getElementById("top-play-icon").classList.toggle("hidden", m.isPlaying);
      document.getElementById("top-pause-icon").classList.toggle("hidden", !m.isPlaying);

      document.getElementById("vol-on-icon").classList.toggle("hidden", m.muted || m.volume === 0);
      document.getElementById("vol-off-icon").classList.toggle("hidden", !m.muted && m.volume > 0);
      document.getElementById("music-seek-row").classList.toggle("hidden", m.mode !== "file");
    },
    onProgress: ({ current, duration, percent, isSynth }) => {
      if (isSynth) return;
      const slider = document.getElementById("music-progress");
      if (document.activeElement !== slider) {
        slider.value = String(Number((percent || 0).toFixed(1)));
      }
      document.getElementById("music-current-time").textContent = formatTime(current);
      document.getElementById("music-duration").textContent = formatTime(duration);
    },
    onVisualizer: (levels) => {
      visBars.forEach((bar, idx) => {
        const lvl = levels[idx * 2] ?? 0.16;
        bar.style.height = `${Math.round(lvl * 100)}%`;
      });
    },
  });

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function applyThemeAnd3D() {
    const glassStyle = state.theme.glassStyle || "translucent";
    document.documentElement.dataset.glass = glassStyle;
    const is3D = state.theme.enable3D !== false;
    document.body.classList.toggle("fx-3d", is3D);
    const fxCanvas = document.getElementById("fx-canvas");
    if (fxCanvas) {
      fxCanvas.classList.toggle("hidden", !is3D);
    }
  }

  function updateTimespanLabel() {
    const startSec = window.MusicEngine.parseTimestamp(state.music.startTime || 0);
    const endSec = window.MusicEngine.parseTimestamp(state.music.endTime || 0);
    const el = document.getElementById("timespan-pill-label");
    if (!el) return;
    if (startSec > 0 && endSec > startSec) {
      el.textContent = `${formatTime(startSec)}–${formatTime(endSec)}`;
    } else if (startSec > 0) {
      el.textContent = `From ${formatTime(startSec)}`;
    } else if (endSec > 0) {
      el.textContent = `Until ${formatTime(endSec)}`;
    } else {
      el.textContent = "Timespan";
    }
  }

  function renderBackground() {
    const wrap = document.getElementById("bg-media-wrap");
    const url = (state.theme.backgroundUrl || "./assets/bg.jpg").trim();
    wrap.innerHTML = "";
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
      const video = document.createElement("video");
      video.src = url;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      wrap.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = url;
      img.alt = "Scenic twilight background";
      wrap.appendChild(img);
    }
  }

  function renderAvatar(container, url, name) {
    container.innerHTML = "";
    if (url && url.trim()) {
      const img = document.createElement("img");
      img.src = url.trim();
      img.alt = `${name} avatar`;
      img.onerror = () => {
        container.textContent = (name || "R").charAt(0).toUpperCase();
      };
      container.appendChild(img);
    } else {
      container.textContent = (name || "R").charAt(0).toUpperCase();
    }
  }

  function renderProfile() {
    const p = state.profile;
    const name = p.name || "rawxst";
    const displayTitle = name.endsWith(".") ? name : `${name}.`;
    document.title = name;

    document.getElementById("entry-title").innerHTML =
      `${escapeHtml(displayTitle)}<br /><span class="entry-subline">stay awhile.</span>`;
    document.getElementById("entry-tagline").textContent = p.tagline || "";
    document.getElementById("entry-prompt").textContent = state.theme.enterPrompt || "click anywhere to enter";

    document.getElementById("profile-name").textContent = displayTitle;
    document.getElementById("profile-pronouns").textContent = p.pronouns || "";
    document.getElementById("profile-pronouns").classList.toggle("hidden", !p.pronouns);
    document.getElementById("profile-tagline").textContent = p.tagline || "";

    renderAvatar(document.getElementById("hero-avatar"), p.avatarUrl, name);

    const socialRow = document.getElementById("social-row");
    socialRow.innerHTML = "";
    (p.socials || []).forEach((s) => {
      const iconSvg = SOCIAL_ICONS[s.icon] || SOCIAL_ICONS.link;
      if (s.action === "copy") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "social-circle";
        btn.style.color = s.color || "#ffffff";
        btn.innerHTML = `${iconSvg}<span class="social-tooltip">${escapeHtml(s.label)}</span>`;
        btn.addEventListener("click", () => copyDiscordHandle(s.value || state.discord.username));
        socialRow.appendChild(btn);
      } else if (s.url) {
        const a = document.createElement("a");
        a.className = "social-circle";
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.style.color = s.color || "#ffffff";
        a.innerHTML = `${iconSvg}<span class="social-tooltip">${escapeHtml(s.label)}</span>`;
        socialRow.appendChild(a);
      }
    });
  }

  function applyDiscordCard(d) {
    const status = ["online", "idle", "dnd", "offline"].includes(d.status) ? d.status : "dnd";
    document.getElementById("hero-status-dot").className = `status-dot ${status}`;
    document.getElementById("discord-status-dot").className = `discord-status-dot ${status}`;

    renderAvatar(
      document.getElementById("discord-avatar"),
      d.avatarUrl || state.profile.avatarUrl,
      d.displayName || state.profile.name
    );

    document.getElementById("discord-display-name").textContent = d.displayName || "rawxst";
    document.getElementById("discord-username").textContent = `@${d.username || "rawxst"}`;
    document.getElementById("discord-status-line").textContent = d.statusLine || "No activity shared";
    document.getElementById("discord-status-sub").textContent =
      d.statusSub || `status: ${status} • dm's open`;
  }

  async function syncDiscord() {
    const d = state.discord;
    document.getElementById("discord-live-badge").textContent = "Discord";
    applyDiscordCard(d);

    clearInterval(lanyardTimer);
    const uid = (d.lanyardUserId || "").trim();
    if (!uid) return;

    const fetchLanyard = async () => {
      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${encodeURIComponent(uid)}`);
        if (!res.ok) return;
        const json = await res.json();
        if (!json.success || !json.data) return;

        const data = json.data;
        const u = data.discord_user || {};
        const avatarHash = u.avatar;
        const avatarUrl = avatarHash
          ? `https://cdn.discordapp.com/avatars/${u.id}/${avatarHash}.${avatarHash.startsWith("a_") ? "gif" : "png"}?size=256`
          : d.avatarUrl;

        const customAct = (data.activities || []).find((a) => a.type === 4);
        const gameAct = (data.activities || []).find((a) => a.type !== 4);
        let statusLine = customAct?.state || d.statusLine;
        let statusSub = customAct?.state ? "Custom status" : `status: ${data.discord_status || d.status}`;

        if (data.listening_to_spotify && data.spotify) {
          statusLine = data.spotify.song;
          statusSub = `Listening to ${data.spotify.artist} • Spotify`;
        } else if (gameAct) {
          statusLine = `Playing ${gameAct.name}`;
          statusSub = [gameAct.details, gameAct.state].filter(Boolean).join(" • ") || "Active now";
        }

        document.getElementById("discord-live-badge").textContent = "Lanyard";
        applyDiscordCard({
          ...d,
          displayName: u.global_name || u.username || d.displayName,
          username: u.username || d.username,
          avatarUrl,
          status: data.discord_status || d.status,
          statusLine,
          statusSub,
        });
      } catch (_) {}
    };

    await fetchLanyard();
    lanyardTimer = setInterval(fetchLanyard, 30000);
  }

  const STAGGER_PRESETS = [
    [
      { h: "clamp(275px, 36vh, 335px)", y: "-10px", tilt: "-1.4deg" },
      { h: "clamp(305px, 41vh, 370px)", y: "12px", tilt: "0.8deg" },
      { h: "clamp(265px, 34vh, 320px)", y: "-4px", tilt: "1.5deg" },
    ],
    [
      { h: "clamp(300px, 40vh, 365px)", y: "10px", tilt: "1.2deg" },
      { h: "clamp(270px, 35vh, 325px)", y: "-12px", tilt: "-1.1deg" },
      { h: "clamp(295px, 39vh, 355px)", y: "8px", tilt: "-1.3deg" },
    ],
    [
      { h: "clamp(270px, 35vh, 330px)", y: "-8px", tilt: "1.4deg" },
      { h: "clamp(290px, 38vh, 350px)", y: "14px", tilt: "-0.9deg" },
      { h: "clamp(305px, 41vh, 370px)", y: "-8px", tilt: "1.1deg" },
    ],
  ];
  let staggerPresetIdx = 0;
  let rotationOffset = 0;

  function getVisibleGameCount() {
    if (window.innerWidth <= 500) return 1;
    if (window.innerWidth <= 680) return 2;
    return 3;
  }

  function renderGames(animMode = "", highlightIndex = -1) {
    const games = state.favoriteGames || [];
    const grid = document.getElementById("games-grid");
    const prevBtn = document.getElementById("rotate-prev-btn");
    const nextBtn = document.getElementById("rotate-next-btn");
    const dotsWrap = document.getElementById("games-dots");
    grid.innerHTML = "";

    if (games.length === 0) {
      prevBtn.classList.add("hidden");
      nextBtn.classList.add("hidden");
      dotsWrap.classList.add("hidden");
      grid.innerHTML =
        '<article class="game-tile"><div class="game-tile-scrim"></div><div class="game-tile-body"><h3 class="game-tile-title">No games yet</h3><p class="game-tile-meta">Click "+ Add game" above</p></div></article>';
      return;
    }

    const visibleCount = Math.min(getVisibleGameCount(), games.length);
    const canCycle = games.length > 1;
    const canRotate = games.length > visibleCount;
    prevBtn.classList.toggle("hidden", !canCycle);
    nextBtn.classList.toggle("hidden", !canCycle);
    dotsWrap.classList.toggle("hidden", !canRotate);

    rotationOffset = ((rotationOffset % games.length) + games.length) % games.length;
    const pattern = STAGGER_PRESETS[staggerPresetIdx % STAGGER_PRESETS.length];

    for (let i = 0; i < visibleCount; i++) {
      const realIdx = (rotationOffset + i) % games.length;
      const g = games[realIdx];
      const card = document.createElement("article");
      card.className = "game-tile";
      if (animMode) card.classList.add(`anim-${animMode}`);
      if (realIdx === highlightIndex) card.classList.add("newly-added");

      const slot = pattern[i % pattern.length];
      card.style.setProperty("--slot-i", String(i));
      card.style.setProperty("--tile-h", slot.h);
      card.style.setProperty("--offset-y", slot.y);
      card.style.setProperty("--tilt", slot.tilt);

      if (g.coverUrl && g.coverUrl.trim()) {
        const img = document.createElement("img");
        img.src = g.coverUrl.trim();
        img.alt = g.title;
        img.loading = "lazy";
        img.onerror = () => img.remove();
        card.appendChild(img);
      }

      const scrim = document.createElement("div");
      scrim.className = "game-tile-scrim";
      card.appendChild(scrim);

      const body = document.createElement("div");
      body.className = "game-tile-body";
      body.innerHTML = `
        <h3 class="game-tile-title">${escapeHtml(g.title)}</h3>
        ${g.meta ? `<p class="game-tile-meta">${escapeHtml(g.meta)}</p>` : ""}
        ${g.note ? `<p class="game-tile-note">${escapeHtml(g.note)}</p>` : ""}
      `;
      card.appendChild(body);
      grid.appendChild(card);
    }

    // Render subtle indicator dots when rotating
    dotsWrap.innerHTML = "";
    if (canRotate) {
      games.forEach((g, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `game-dot${idx === rotationOffset ? " active" : ""}`;
        dot.title = g.title;
        dot.addEventListener("click", () => {
          const forward = idx >= rotationOffset;
          rotationOffset = idx;
          staggerPresetIdx = (staggerPresetIdx + 1) % STAGGER_PRESETS.length;
          renderGames(forward ? "next" : "prev");
        });
        dotsWrap.appendChild(dot);
      });
    }
  }

  function rotateGames(delta) {
    const games = state.favoriteGames || [];
    if (games.length <= 1) return;
    rotationOffset = (rotationOffset + delta + games.length) % games.length;
    staggerPresetIdx = (staggerPresetIdx + 1) % STAGGER_PRESETS.length;
    renderGames(delta >= 0 ? "next" : "prev");
  }

  function shuffleGames() {
    const games = state.favoriteGames || [];
    if (games.length > 1) {
      for (let i = games.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [games[i], games[j]] = [games[j], games[i]];
      }
      rotationOffset = 0;
      saveConfig(state);
    }
    staggerPresetIdx = (staggerPresetIdx + 1) % STAGGER_PRESETS.length;
    renderGames("shuffle");
  }

  function copyDiscordHandle(handle) {
    const val = handle || state.discord.username || "rawxst";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(
        () => showToast(`Copied @${val}`),
        () => showToast(`Discord: @${val}`)
      );
    } else {
      showToast(`Discord: @${val}`);
    }
  }

  function parseAppleMusicUrl(rawUrl) {
    const trimmed = (rawUrl || "").trim();
    if (!trimmed) return null;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
      const host = parsed.hostname.toLowerCase();
      if (host !== "music.apple.com" && host !== "embed.music.apple.com") return null;

      const embedUrl = new URL(parsed.toString());
      embedUrl.protocol = "https:";
      embedUrl.hostname = "embed.music.apple.com";
      if (!embedUrl.searchParams.has("theme")) {
        embedUrl.searchParams.set("theme", "dark");
      }

      const openUrl = new URL(parsed.toString());
      openUrl.protocol = "https:";
      openUrl.hostname = "music.apple.com";

      const isSingleTrack =
        embedUrl.searchParams.has("i") || /\/song\//i.test(embedUrl.pathname);

      // Extract country code & Apple ID for iTunes Lookup metadata (song cover/title/artist)
      const pathParts = embedUrl.pathname.split("/").filter(Boolean);
      const country = /^[a-z]{2}$/i.test(pathParts[0] || "") ? pathParts[0].toLowerCase() : "us";
      const trackParamId = embedUrl.searchParams.get("i");
      const pathNumericId = [...pathParts].reverse().find((seg) => /^\d{5,}$/.test(seg));
      const lookupId = trackParamId || (pathParts.includes("playlist") ? null : pathNumericId);

      return {
        embedUrl: embedUrl.toString(),
        openUrl: openUrl.toString(),
        country,
        lookupId,
        isTall: !isSingleTrack && /\/(album|playlist|station)\//i.test(embedUrl.pathname),
      };
    } catch (_) {
      return null;
    }
  }

  function renderMusicCover() {
    const img = document.getElementById("music-cover-img");
    const cover = (state.music.coverUrl || "").trim();
    if (!cover) {
      img.classList.add("hidden");
      img.removeAttribute("src");
      return;
    }
    img.onload = () => img.classList.remove("hidden");
    img.onerror = () => img.classList.add("hidden");
    img.src = cover;
  }

  function fetchItunesJsonp(url) {
    return new Promise((resolve, reject) => {
      const cbName = `__rawxstItunesCb_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
      const script = document.createElement("script");
      const cleanup = () => {
        delete window[cbName];
        script.remove();
      };
      const timer = setTimeout(() => {
        cleanup();
        reject(new Error("iTunes JSONP timeout"));
      }, 6000);

      window[cbName] = (data) => {
        clearTimeout(timer);
        cleanup();
        resolve(data);
      };

      script.src = `${url}&callback=${encodeURIComponent(cbName)}`;
      script.onerror = () => {
        clearTimeout(timer);
        cleanup();
        reject(new Error("iTunes JSONP failed"));
      };
      document.head.appendChild(script);
    });
  }

  let lastAppleLookupKey = "";
  async function syncAppleMusicMetadata(parsed, forceUpdateText = false) {
    if (!parsed || !parsed.lookupId) return;
    const key = `${parsed.country}:${parsed.lookupId}`;
    if (key === lastAppleLookupKey && state.music.coverUrl && !forceUpdateText) return;
    lastAppleLookupKey = key;

    const lookupUrl = `https://itunes.apple.com/lookup?id=${encodeURIComponent(parsed.lookupId)}&country=${encodeURIComponent(parsed.country)}`;
    try {
      let json = null;
      try {
        const res = await fetch(lookupUrl);
        if (res.ok) json = await res.json();
      } catch (_) {
        json = await fetchItunesJsonp(lookupUrl);
      }

      const item = json?.results?.[0];
      if (!item) return;

      const hiResArtwork = (item.artworkUrl100 || item.artworkUrl60 || "").replace(
        /\/\d+x\d+bb\./i,
        "/600x600bb."
      );
      if (hiResArtwork) {
        state.music.coverUrl = hiResArtwork;
      }
      if (forceUpdateText || !state.music.title || state.music.title === "Twilight Pines") {
        state.music.title = item.trackName || item.collectionName || state.music.title;
      }
      if (forceUpdateText || !state.music.artist || state.music.artist === "rawxst radio") {
        state.music.artist = item.artistName || state.music.artist;
      }

      saveConfig(state);
      renderMusicCover();
      musicEngine.title = state.music.title;
      musicEngine.artist = state.music.artist;
      if (item.previewUrl && !state.music.audioUrl && !appleEmbedExpanded) {
        const shouldResume = musicEngine.isPlaying;
        musicEngine.configure({
          ...state.music,
          audioUrl: item.previewUrl,
        });
        if (shouldResume) {
          musicEngine.play();
        }
      } else {
        musicEngine.emitState();
      }
    } catch (_) {}
  }

  let appleEmbedExpanded = false;
  function renderAppleMusic(forceMetadata = false) {
    const wrap = document.getElementById("apple-music-wrap");
    const iframe = document.getElementById("apple-music-iframe");
    const openLink = document.getElementById("apple-music-open-link");
    const toggleBtn = document.getElementById("apple-music-toggle-embed-btn");
    const clearBtn = document.getElementById("apple-music-clear-btn");
    const parsed = parseAppleMusicUrl(state.music.appleMusicUrl);

    if (!parsed) {
      appleEmbedExpanded = false;
      wrap.classList.add("hidden");
      openLink.classList.add("hidden");
      toggleBtn.classList.add("hidden");
      clearBtn.classList.add("hidden");
      iframe.removeAttribute("src");
      renderMusicCover();
      return;
    }

    openLink.href = parsed.openUrl;
    openLink.classList.remove("hidden");
    toggleBtn.classList.remove("hidden");
    clearBtn.classList.remove("hidden");
    wrap.classList.toggle("hidden", !appleEmbedExpanded);
    iframe.classList.toggle("tall", parsed.isTall);

    if (appleEmbedExpanded && iframe.src !== parsed.embedUrl) {
      iframe.src = parsed.embedUrl;
    }
    renderMusicCover();
    syncAppleMusicMetadata(parsed, forceMetadata);
  }

  // =========================================================
  // Customize Modal
  // =========================================================
  const modal = document.getElementById("customize-modal");
  const form = document.getElementById("customize-form");

  function renderModalGamesList() {
    const wrap = document.getElementById("modal-games-list");
    const games = state.favoriteGames || [];
    if (games.length === 0) {
      wrap.innerHTML = '<p class="hint-text">No games yet.</p>';
      return;
    }
    wrap.innerHTML = "";
    games.forEach((g, idx) => {
      const row = document.createElement("div");
      row.className = "modal-game-row";
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(g.title)}</strong>
          <small>${escapeHtml(g.meta || g.note || "")}</small>
        </div>
      `;
      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "remove-game-btn";
      rm.textContent = "Remove";
      rm.addEventListener("click", () => {
        state.favoriteGames.splice(idx, 1);
        saveConfig(state);
        renderGames();
        renderModalGamesList();
      });
      row.appendChild(rm);
      wrap.appendChild(row);
    });
  }

  function switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === tabId);
    });
  }

  function populateModal() {
    form.profileName.value = state.profile.name || "";
    form.profilePronouns.value = state.profile.pronouns || "";
    form.profileTagline.value = state.profile.tagline || "";
    form.profileAvatarUrl.value = state.profile.avatarUrl || "";
    form.backgroundUrl.value = state.theme.backgroundUrl || "";
    form.glassStyle.value = state.theme.glassStyle || "translucent";
    form.enable3D.checked = state.theme.enable3D !== false;
    const appleSocial = (state.profile.socials || []).find((s) => s.icon === "applemusic");
    form.appleMusicSocialUrl.value = appleSocial?.url || "";

    form.lanyardUserId.value = state.discord.lanyardUserId || "";
    form.discordDisplayName.value = state.discord.displayName || "";
    form.discordUsername.value = state.discord.username || "";
    form.discordStatus.value = state.discord.status || "dnd";
    form.discordStatusLine.value = state.discord.statusLine || "";

    form.appleMusicUrl.value = state.music.appleMusicUrl || "";
    form.musicAudioUrl.value = state.music.audioUrl || "";
    form.musicCoverUrl.value = state.music.coverUrl || "";
    form.musicTitle.value = state.music.title || "";
    form.musicArtist.value = state.music.artist || "";
    const parsedStart = window.MusicEngine.parseTimestamp(state.music.startTime || 0);
    const parsedEnd = window.MusicEngine.parseTimestamp(state.music.endTime || 0);
    form.musicStartTime.value = parsedStart > 0 ? formatTime(parsedStart) : "";
    form.musicEndTime.value = parsedEnd > 0 ? formatTime(parsedEnd) : "";
    const volPct = Math.round((state.music.defaultVolume ?? 0.45) * 100);
    document.getElementById("modal-volume-range").value = volPct;
    document.getElementById("modal-vol-val").textContent = volPct;

    renderModalGamesList();
  }

  function openModal(tabId = "tab-profile") {
    populateModal();
    switchTab(tabId);
    modal.classList.remove("hidden");
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  document.getElementById("open-customize-btn").addEventListener("click", () => openModal("tab-profile"));
  document.getElementById("add-game-quick-btn").addEventListener("click", () => {
    openModal("tab-games");
    setTimeout(() => document.getElementById("new-game-title")?.focus(), 60);
  });
  document.getElementById("shuffle-games-btn").addEventListener("click", shuffleGames);
  document.getElementById("rotate-prev-btn").addEventListener("click", () => rotateGames(-1));
  document.getElementById("rotate-next-btn").addEventListener("click", () => rotateGames(1));
  document.getElementById("open-timespan-btn").addEventListener("click", () => {
    openModal("tab-music");
    setTimeout(() => form.musicStartTime?.focus(), 60);
  });

  let wheelLock = false;
  document.getElementById("games-stage").addEventListener("wheel", (e) => {
    if ((state.favoriteGames || []).length <= getVisibleGameCount()) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 18) {
      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      rotateGames(e.deltaX > 0 ? 1 : -1);
      setTimeout(() => {
        wheelLock = false;
      }, 360);
    }
  }, { passive: false });

  window.addEventListener("resize", () => renderGames());
  document.getElementById("add-apple-music-btn").addEventListener("click", () => {
    openModal("tab-music");
    setTimeout(() => form.appleMusicUrl?.focus(), 60);
  });
  document.getElementById("apple-music-toggle-embed-btn").addEventListener("click", () => {
    appleEmbedExpanded = !appleEmbedExpanded;
    if (appleEmbedExpanded) {
      musicEngine.pause();
    }
    renderAppleMusic();
  });
  document.getElementById("apple-music-clear-btn").addEventListener("click", () => {
    state.music.appleMusicUrl = "";
    lastAppleLookupKey = "";
    if (/mzstatic\.com/i.test(state.music.coverUrl || "")) {
      state.music.coverUrl = "";
    }
    saveConfig(state);
    musicEngine.configure(state.music);
    renderAppleMusic();
    renderMusicCover();
    showToast("Cleared Apple Music link");
  });
  document.getElementById("close-modal-btn").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("modal-volume-range").addEventListener("input", (e) => {
    const val = Number(e.target.value);
    document.getElementById("modal-vol-val").textContent = val;
    musicEngine.setVolume(val / 100);
  });

  const LOCAL_GAME_COVERS = {
    valorant: "./assets/game-valorant.jpg",
    "elden ring": "./assets/game-elden.jpg",
    minecraft: "./assets/game-minecraft.jpg",
  };

  function checkImageLoads(url, timeoutMs = 3500) {
    return new Promise((resolve) => {
      if (!url) return resolve(false);
      const img = new Image();
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(ok);
      };
      const timer = setTimeout(() => done(false), timeoutMs);
      img.onload = () => done(true);
      img.onerror = () => done(false);
      img.src = url;
    });
  }

  async function fetchWikipediaCover(query) {
    const endpoint =
      "https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrlimit=5&prop=pageimages&pilicense=any&piprop=original|thumbnail&pithumbsize=700&format=json&origin=*&gsrsearch=" +
      encodeURIComponent(query);
    const res = await fetch(endpoint);
    if (!res.ok) return null;
    const json = await res.json();
    const pages = Object.values(json?.query?.pages || {}).sort((a, b) => (a.index ?? 99) - (b.index ?? 99));

    const candidates = [];
    for (const p of pages) {
      const src = p.original?.source || p.thumbnail?.source || "";
      if (!src) continue;
      const isSvg = /\.svg(\?|$)/i.test(src);
      const isLogoWord = /logo|wordmark|icon/i.test(src);
      candidates.push({ src, title: p.title || "", score: (isSvg ? -4 : 2) + (isLogoWord ? -2 : 2) });
    }
    candidates.sort((a, b) => b.score - a.score);
    return candidates[0]?.src || null;
  }

  async function lookupGameCover(rawTitle) {
    const clean = (rawTitle || "").trim();
    if (!clean) return "";

    const lower = clean.toLowerCase();
    if (LOCAL_GAME_COVERS[lower]) {
      return LOCAL_GAME_COVERS[lower];
    }

    // 1. Try CheapShark -> Steam vertical portrait cover
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2600);
      const res = await fetch(
        `https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(clean)}&limit=4`,
        { signal: controller.signal }
      );
      clearTimeout(timer);
      if (res.ok) {
        const list = await res.json();
        const match =
          list.find((g) => (g.external || "").toLowerCase() === lower && g.steamAppID) ||
          list.find((g) => g.steamAppID);
        if (match?.steamAppID) {
          const portraitUrl = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${match.steamAppID}/library_600x900_2x.jpg`;
          if (await checkImageLoads(portraitUrl)) return portraitUrl;
          const headerUrl = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${match.steamAppID}/header.jpg`;
          if (await checkImageLoads(headerUrl)) return headerUrl;
        }
        if (list[0]?.thumb) return list[0].thumb;
      }
    } catch (_) {}

    // 2. Try Wikipedia box art (exact title first, then "<title> video game")
    try {
      const exactCover = await fetchWikipediaCover(clean);
      if (exactCover && !/\.svg(\?|$)/i.test(exactCover)) return exactCover;

      const vgCover = await fetchWikipediaCover(`${clean} video game`);
      if (vgCover) return vgCover;
      if (exactCover) return exactCover;
    } catch (_) {}

    return "";
  }

  const newGameTitleInput = document.getElementById("new-game-title");
  const newGameCoverInput = document.getElementById("new-game-cover");
  const newGameCoverPreview = document.getElementById("new-game-cover-preview");
  const newGameCoverEmpty = document.getElementById("new-game-cover-empty");
  const newGameCoverStatus = document.getElementById("new-game-cover-status");
  let coverAutoMode = true;
  let gameLookupSeq = 0;
  let gameLookupTimer = null;

  function setCoverPreview(url, statusText) {
    if (statusText) newGameCoverStatus.textContent = statusText;
    if (!url) {
      newGameCoverPreview.classList.add("hidden");
      newGameCoverPreview.removeAttribute("src");
      newGameCoverEmpty.classList.remove("hidden");
      return;
    }
    newGameCoverPreview.onload = () => {
      newGameCoverPreview.classList.remove("hidden");
      newGameCoverEmpty.classList.add("hidden");
    };
    newGameCoverPreview.onerror = () => {
      newGameCoverPreview.classList.add("hidden");
      newGameCoverEmpty.classList.remove("hidden");
    };
    newGameCoverPreview.src = url;
  }

  newGameCoverInput.addEventListener("input", () => {
    const val = newGameCoverInput.value.trim();
    coverAutoMode = val === "";
    setCoverPreview(val, val ? "custom cover URL" : "auto-fetches as you type");
  });

  newGameTitleInput.addEventListener("input", () => {
    clearTimeout(gameLookupTimer);
    const title = newGameTitleInput.value.trim();
    if (!title) {
      if (coverAutoMode) {
        newGameCoverInput.value = "";
        setCoverPreview("", "auto-fetches as you type");
      }
      return;
    }
    if (!coverAutoMode) return;

    newGameCoverStatus.textContent = "searching cover...";
    const seq = ++gameLookupSeq;
    gameLookupTimer = setTimeout(async () => {
      const url = await lookupGameCover(title);
      if (seq !== gameLookupSeq || !coverAutoMode) return;
      if (url) {
        newGameCoverInput.value = url;
        setCoverPreview(url, "cover found automatically");
      } else {
        newGameCoverInput.value = "";
        setCoverPreview("", "no cover found — optional URL");
      }
    }, 450);
  });

  document.getElementById("modal-add-game-btn").addEventListener("click", async () => {
    const addBtn = document.getElementById("modal-add-game-btn");
    const title = newGameTitleInput.value.trim();
    if (!title) {
      showToast("Enter a game title first");
      return;
    }

    let coverUrl = newGameCoverInput.value.trim();
    if (!coverUrl) {
      addBtn.disabled = true;
      addBtn.textContent = "Fetching cover...";
      coverUrl = await lookupGameCover(title);
      addBtn.disabled = false;
      addBtn.textContent = "+ Add Favorite Game";
    }

    state.favoriteGames.push({
      title,
      meta: document.getElementById("new-game-meta").value.trim(),
      coverUrl,
      note: document.getElementById("new-game-note").value.trim(),
    });
    const newIndex = state.favoriteGames.length - 1;
    const vis = getVisibleGameCount();
    // Rotate so the newly added game enters into the featured right/center slot
    rotationOffset = state.favoriteGames.length > vis
      ? (newIndex - Math.floor(vis / 2) + state.favoriteGames.length) % state.favoriteGames.length
      : 0;
    staggerPresetIdx = (staggerPresetIdx + 1) % STAGGER_PRESETS.length;
    saveConfig(state);
    renderModalGamesList();

    newGameTitleInput.value = "";
    document.getElementById("new-game-meta").value = "";
    newGameCoverInput.value = "";
    document.getElementById("new-game-note").value = "";
    coverAutoMode = true;
    setCoverPreview("", "auto-fetches as you type");

    closeModal();
    renderGames("next", newIndex);
    showToast(`Rotated "${title}" into Favorite Games`);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    state.profile.name = form.profileName.value.trim() || "rawxst";
    state.profile.pronouns = form.profilePronouns.value.trim();
    state.profile.tagline = form.profileTagline.value.trim();
    state.profile.avatarUrl = form.profileAvatarUrl.value.trim();
    state.theme.backgroundUrl = form.backgroundUrl.value.trim() || "./assets/bg.jpg";
    state.theme.glassStyle = form.glassStyle.value || "translucent";
    state.theme.enable3D = Boolean(form.enable3D.checked);
    const appleSocialInput = form.appleMusicSocialUrl.value.trim();
    const socials = state.profile.socials || [];
    const existingApple = socials.find((s) => s.icon === "applemusic");
    if (existingApple) {
      existingApple.url = appleSocialInput;
    } else if (appleSocialInput) {
      socials.splice(1, 0, {
        label: "Apple Music",
        url: appleSocialInput,
        icon: "applemusic",
        color: "#fa586a",
      });
    }

    state.discord.lanyardUserId = form.lanyardUserId.value.trim();
    state.discord.displayName = form.discordDisplayName.value.trim() || "rawxst";
    state.discord.username = form.discordUsername.value.trim() || "rawxst";
    state.discord.status = form.discordStatus.value;
    state.discord.statusLine = form.discordStatusLine.value.trim();

    const prevAudio = state.music.audioUrl;
    const prevApple = state.music.appleMusicUrl;
    let rawAppleUrl = form.appleMusicUrl.value.trim();
    let rawAudioUrl = form.musicAudioUrl.value.trim();
    if (!rawAppleUrl && parseAppleMusicUrl(rawAudioUrl)) {
      rawAppleUrl = rawAudioUrl;
      rawAudioUrl = "";
    }
    if (rawAppleUrl && !parseAppleMusicUrl(rawAppleUrl)) {
      showToast("Enter a valid https://music.apple.com/... link");
      return;
    }

    state.music.appleMusicUrl = rawAppleUrl;
    state.music.audioUrl = rawAudioUrl;
    state.music.coverUrl = form.musicCoverUrl.value.trim();
    if (rawAppleUrl !== prevApple && !state.music.coverUrl) {
      lastAppleLookupKey = "";
    }
    state.music.title = form.musicTitle.value.trim() || "Twilight Pines";
    state.music.artist = form.musicArtist.value.trim() || "rawxst radio";
    const prevStart = window.MusicEngine.parseTimestamp(state.music.startTime || 0);
    const prevEnd = window.MusicEngine.parseTimestamp(state.music.endTime || 0);
    const nextStart = window.MusicEngine.parseTimestamp(form.musicStartTime.value);
    const nextEnd = window.MusicEngine.parseTimestamp(form.musicEndTime.value);
    state.music.startTime = nextStart;
    state.music.endTime = nextEnd > nextStart ? nextEnd : 0;
    state.music.defaultVolume = Number(document.getElementById("modal-volume-range").value) / 100;

    saveConfig(state);
    applyThemeAnd3D();
    renderBackground();
    renderProfile();
    syncDiscord();
    renderAppleMusic(rawAppleUrl !== prevApple);
    renderMusicCover();
    updateTimespanLabel();
    renderGames();

    if (!state.music.appleMusicUrl && (prevAudio !== state.music.audioUrl || state.music.audioUrl)) {
      const wasPlaying = musicEngine.isPlaying;
      musicEngine.configure(state.music);
      if (wasPlaying) musicEngine.play();
    } else {
      musicEngine.title = state.music.title;
      musicEngine.artist = state.music.artist;
      musicEngine.setTimespan(
        state.music.startTime,
        state.music.endTime,
        state.music.startTime !== prevStart || state.music.endTime !== prevEnd
      );
    }

    closeModal();
    showToast("Saved!");
  });

  document.getElementById("reset-config-btn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = deepClone(window.RAWXST_CONFIG);
    applyThemeAnd3D();
    renderBackground();
    renderProfile();
    syncDiscord();
    renderAppleMusic();
    renderMusicCover();
    updateTimespanLabel();
    renderGames();
    musicEngine.configure(state.music);
    populateModal();
    showToast("Reset to defaults");
  });

  document.getElementById("export-config-btn").addEventListener("click", () => {
    const content = `window.RAWXST_CONFIG = ${JSON.stringify(state, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "config.js";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded config.js");
  });

  // =========================================================
  // Audio, Copy & Entry Gate
  // =========================================================
  document.getElementById("music-play-btn").addEventListener("click", () => musicEngine.toggle());
  document.getElementById("top-audio-btn").addEventListener("click", () => musicEngine.toggle());
  document.getElementById("music-mute-btn").addEventListener("click", () => musicEngine.toggleMute());
  document.getElementById("music-progress").addEventListener("input", (e) => {
    musicEngine.seek(Number(e.target.value));
    const dur = musicEngine.getDuration();
    if (dur > 0) {
      document.getElementById("music-current-time").textContent = formatTime((Number(e.target.value) / 100) * dur);
    }
  });
  document.getElementById("use-current-time-btn").addEventListener("click", () => {
    const cur = musicEngine.getCurrentTime();
    form.musicStartTime.value = formatTime(cur);
    showToast(`Start time set to ${formatTime(cur)}`);
  });
  document.getElementById("music-file-input").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) {
      musicEngine.loadLocalFile(file);
      showToast(`Playing: ${file.name}`);
    }
  });
  document.getElementById("copy-discord-btn").addEventListener("click", () => {
    copyDiscordHandle(state.discord.username);
  });

  const entryGate = document.getElementById("entry-gate");
  const mainStage = document.getElementById("main-stage");

  function dismissGate() {
    if (entryGate.classList.contains("dismissed")) return;
    entryGate.classList.add("dismissed");
    mainStage.classList.add("visible");
    if (state.music.autoplayOnEnter) {
      musicEngine.play();
    }
  }

  entryGate.addEventListener("click", dismissGate);
  entryGate.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      dismissGate();
    }
  });

  // =========================================================
  // 3D Depth Particle Field, Parallax & Interactive Card Tilt
  // =========================================================
  function init3DEffects() {
    const canvas = document.getElementById("fx-canvas");
    if (canvas) {
      const ctx = canvas.getContext("2d");
      let w = window.innerWidth;
      let h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const count = 90;
      const stars = Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        z: Math.random() * 1.4 + 0.15,
        speed: 0.0008 + Math.random() * 0.0014,
      }));
      let mouseX = 0;
      let mouseY = 0;
      let targetX = 0;
      let targetY = 0;

      const resize = () => {
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);

      window.addEventListener("pointermove", (e) => {
        if (state.theme.enable3D === false) return;
        targetX = (e.clientX / Math.max(1, w) - 0.5) * 2;
        targetY = (e.clientY / Math.max(1, h) - 0.5) * 2;
      });

      const tick = () => {
        mouseX += (targetX - mouseX) * 0.05;
        mouseY += (targetY - mouseY) * 0.05;

        if (state.theme.enable3D !== false) {
          document.documentElement.style.setProperty("--bg-x", `${(-mouseX * 16).toFixed(1)}px`);
          document.documentElement.style.setProperty("--bg-y", `${(-mouseY * 12).toFixed(1)}px`);

          ctx.clearRect(0, 0, w, h);
          const cx = w * 0.5;
          const cy = h * 0.5;
          const focal = Math.min(w, h) * 0.65;

          for (const s of stars) {
            s.z -= s.speed;
            if (s.z <= 0.08) {
              s.x = (Math.random() - 0.5) * 2;
              s.y = (Math.random() - 0.5) * 2;
              s.z = 1.5;
            }
            const px = cx + ((s.x - mouseX * 0.14) / s.z) * focal;
            const py = cy + ((s.y - mouseY * 0.14) / s.z) * focal;
            if (px < -10 || px > w + 10 || py < -10 || py > h + 10) continue;

            const depthAlpha = Math.max(0.08, Math.min(0.65, (1.55 - s.z) * 0.45));
            const radius = Math.max(0.7, (1.6 - s.z) * 1.5);
            ctx.fillStyle = `rgba(225, 238, 255, ${depthAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(px, py, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          document.documentElement.style.setProperty("--bg-x", "0px");
          document.documentElement.style.setProperty("--bg-y", "0px");
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    if (!window.matchMedia("(pointer: coarse)").matches) {
      document.addEventListener("pointermove", (e) => {
        if (state.theme.enable3D === false) return;
        const card = e.target.closest(".glass-card, .game-tile");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
        const rx = (0.5 - ny) * 11;
        const ry = (nx - 0.5) * 11;

        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        card.style.setProperty("--tz", "8px");
        card.style.setProperty("--glare-x", `${(nx * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-y", `${(ny * 100).toFixed(1)}%`);
      });

      document.addEventListener(
        "pointerout",
        (e) => {
          const card = e.target.closest?.(".glass-card, .game-tile");
          if (!card) return;
          if (!card.contains(e.relatedTarget)) {
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
            card.style.setProperty("--tz", "0px");
          }
        },
        true
      );
    }
  }

  // Boot
  applyThemeAnd3D();
  renderBackground();
  renderProfile();
  syncDiscord();
  renderAppleMusic();
  renderMusicCover();
  updateTimespanLabel();
  renderGames();
  musicEngine.configure(state.music);
  init3DEffects();

  if (!state.theme.clickToEnter) {
    entryGate.classList.add("dismissed");
    mainStage.classList.add("visible");
  }
})();
