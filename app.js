/**
 * rawxst — Personal Profile Application Logic
 */

(function () {
  const STORAGE_KEY = "rawxst_alpine_v3";
  const isEditMode = location.protocol === "file:" ||
    ["127.0.0.1", "localhost", "[::1]"].includes(location.hostname) ||
    new URLSearchParams(location.search).get("edit") === "1";
  document.body.classList.toggle("is-live", !isEditMode);
  const byId = (id) => document.getElementById(id);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  const SOCIAL_ICONS = {
    discord:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
    applemusic:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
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
        const result = mergeDeep(base, JSON.parse(saved));
        if (result.theme.backgroundUrl === "./assets/alpine-dusk.png") {
          result.theme.backgroundUrl = "./assets/alpine-dusk.jpg";
        }
        return result;
      }
      // Update saved social links once while carrying forward unrelated settings.
      const previousV2 = localStorage.getItem("rawxst_alpine_v2");
      const previousAlpine = previousV2 || localStorage.getItem("rawxst_alpine_v1");
      const previous = JSON.parse(previousAlpine || localStorage.getItem("rawxst_profile_v5"));
      if (previous) {
        const upgraded = mergeDeep(base, previous);
        if (!previousAlpine) {
          if (upgraded.theme.backgroundUrl === "./assets/bg.jpg") {
            upgraded.theme.backgroundUrl = base.theme.backgroundUrl;
          }
          upgraded.theme.clickToEnter = base.theme.clickToEnter;
        }
        if (upgraded.theme.backgroundUrl === "./assets/alpine-dusk.png") {
          upgraded.theme.backgroundUrl = "./assets/alpine-dusk.jpg";
        }
        if (!previousV2) {
          const phantomBlade = base.favoriteGames.find((game) => game.title === "Phantom Blade");
          const hasPhantomBlade = upgraded.favoriteGames.some((game) =>
            /^phantom blade(?: zero)?$/i.test(game.title?.trim()));
          if (phantomBlade && !hasPhantomBlade) upgraded.favoriteGames.push(phantomBlade);
        }
        const updatedIcons = ["applemusic", "instagram", "steam", "github"];
        const updatedLinks = new Map(base.profile.socials
          .filter(({ icon }) => updatedIcons.includes(icon))
          .map((social) => [social.icon, social]));
        upgraded.profile.socials = (upgraded.profile.socials || []).flatMap((social) => {
          const icon = social.icon === "spotify" ? "instagram" : social.icon;
          if (!updatedIcons.includes(icon)) return [social];
          const replacement = updatedLinks.get(icon);
          updatedLinks.delete(icon);
          return replacement ? [replacement] : [];
        });
        upgraded.profile.socials.push(...updatedLinks.values());
        saveConfig(upgraded);
        return upgraded;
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
  let toastTimer = null;

  // Build 6-bar subtle visualizer
  const visualizerEl = byId("visualizer");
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
      byId("music-title").textContent = m.title;
      byId("music-artist").textContent = m.artist;

      byId("play-icon").classList.toggle("hidden", m.isPlaying || m.onLoading);
      byId("pause-icon").classList.toggle("hidden", !m.isPlaying || m.onLoading);
      byId("music-spinner").classList.toggle("hidden", !m.onLoading);
      const label = m.onLoading ? "Cancel loading" : m.isPlaying ? "Pause" : "Play";
      byId("music-play-btn").setAttribute("aria-label", label);
      byId("music-play-btn").title = label;
      byId("player-volume").value = m.muted ? 0 : Math.round(m.volume * 100);
      const muted = m.muted || m.volume === 0;
      byId("music-mute-btn").title = muted ? "Unmute" : "Mute";
      byId("music-mute-btn").setAttribute("aria-label", byId("music-mute-btn").title);
      visualizerEl.classList.toggle("playing", m.isPlaying);
      const isApple = m.mode === "file" && m.artist !== "Local Audio" && !!parseAppleMusicUrl(state.music.appleMusicUrl);
      byId("music-mark").innerHTML = isApple ? SOCIAL_ICONS.applemusic : "";
      byId("music-source").textContent = isApple ? "Music" : m.mode === "synth" ? "Ambient music" : "Music";
      byId("music-cover").classList.toggle("unavailable", m.mode === "synth" || m.artist === "Local Audio");

      byId("vol-on-icon").classList.toggle("hidden", m.muted || m.volume === 0);
      byId("vol-off-icon").classList.toggle("hidden", !m.muted && m.volume > 0);
      byId("music-seek-row").classList.toggle("hidden", m.mode === "synth");
    },
    onProgress: ({ current, duration, percent, isSynth }) => {
      if (isSynth) return;
      const slider = byId("music-progress");
      if (!slider.matches(":active")) {
        slider.value = String(Number((percent || 0).toFixed(1)));
      }
      slider.style.setProperty("--progress", slider.value + "%");
      slider.setAttribute("aria-valuetext", formatTime(current) + " of " + formatTime(duration));
      byId("music-current-time").textContent = formatTime(current);
      byId("music-duration").textContent = duration > 0 ? formatTime(duration) : "–:––";
      slider.disabled = duration <= 0;
    },
    onVisualizer: (levels) => {
      if (motion.matches) return;
      visBars.forEach((bar, idx) => {
        const lvl = levels[idx * 2] ?? 0.16;
        bar.style.height = `${Math.round(lvl * 100)}%`;
      });
    },
  });

  function showToast(msg) {
    const toast = byId("customize-modal").open ? byId("settings-message") : byId("toast");
    document.querySelectorAll(".toast.show, #settings-message.show").forEach(el => el.classList.remove("show"));
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  const studioFx = new window.StudioEffects(byId("fx-canvas"));

  function applyThemeAnd3D() {
    const glassStyle = state.theme.glassStyle || "translucent";
    document.documentElement.dataset.glass = glassStyle;
    const is3D = state.theme.enable3D !== false;
    studioFx.configure({
      bgMode: state.theme.bgMode || "photo",
      textureMode: state.theme.textureMode || "none",
      enable3D: is3D,
      clickSpark: state.theme.clickSpark !== false,
      uiSounds: state.theme.uiSounds !== false,
    });
  }

  function updateTimespanLabel() {
    const startSec = window.MusicEngine.parseTimestamp(state.music.startTime || 0);
    const endSec = window.MusicEngine.parseTimestamp(state.music.endTime || 0);
    const el = byId("timespan-pill-label");
    if (!el) return;
    if (startSec > 0 && endSec > startSec) {
      el.textContent = `${formatTime(startSec)}–${formatTime(endSec)}`;
    } else if (startSec > 0) {
      el.textContent = `From ${formatTime(startSec)}`;
    } else if (endSec > 0) {
      el.textContent = `Until ${formatTime(endSec)}`;
    } else {
      el.textContent = "";
    }
  }

  function updateVideoMotion() {
    const video = document.querySelector("#bg-media-wrap video");
    if (!video) return;
    if (motion.matches) video.pause();
    else video.play().catch(() => {});
  }
  motion.addEventListener("change", updateVideoMotion);

  function renderBackground() {
    const wrap = byId("bg-media-wrap");
    const url = (state.theme.backgroundUrl || window.RAWXST_CONFIG.theme.backgroundUrl).trim();
    wrap.innerHTML = "";
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
      const video = document.createElement("video");
      video.src = url;
      video.autoplay = !motion.matches;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      wrap.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = url;
      img.alt = "";
      img.fetchPriority = "high";
      img.onerror = () => { img.onerror = null; img.src = "./assets/bg.jpg"; };
      wrap.appendChild(img);
    }
  }

  function renderAvatar(container, url) {
    const src = url?.trim() || "./assets/portrait.jpg";
    if (container.dataset.avatar === src) return;
    container.dataset.avatar = src;
    const img = new Image();
    img.alt = "";
    img.onload = () => {
      if (container.dataset.avatar === src) container.replaceChildren(img);
    };
    img.onerror = () => container.dataset.avatar === src && container.replaceChildren();
    img.src = src;
  }

  function renderProfile() {
    const p = state.profile;
    const name = p.name || "rawxst";
    const displayTitle = name.endsWith(".") ? name : `${name}.`;
    document.title = name;

    byId("entry-title").innerHTML =
      `${escapeHtml(displayTitle)}<br /><span class="entry-subline">stay awhile.</span>`;
    byId("entry-tagline").textContent = p.tagline || "";
    byId("entry-prompt").textContent = state.theme.enterPrompt || "click anywhere to enter";

    byId("profile-name").textContent = displayTitle;
    byId("profile-pronouns").textContent = p.pronouns || "";
    byId("profile-pronouns").classList.toggle("hidden", !p.pronouns);
    byId("profile-tagline").textContent = p.tagline || "";
    byId("profile-name").parentElement.classList.toggle("long", name.length > 12 || (p.pronouns || "").length > 10);

    const socialRow = byId("social-row");
    socialRow.innerHTML = "";
    (p.socials || []).forEach((s) => {
      const iconSvg = SOCIAL_ICONS[s.icon] || SOCIAL_ICONS.link;
      if (s.action === "copy") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "social-circle";
        btn.setAttribute("aria-label", "Copy Discord username");
        btn.style.setProperty("--brand", s.color || "#fff");
        btn.innerHTML = `${iconSvg}<span class="social-tooltip">${escapeHtml(s.label)}</span>`;
        btn.addEventListener("click", () => copyDiscordHandle(currentHandle || s.value));
        socialRow.appendChild(btn);
      } else if (s.url) {
        const a = document.createElement("a");
        a.className = "social-circle";
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", s.label);
        a.style.setProperty("--brand", s.color || "#fff");
        a.innerHTML = `${iconSvg}<span class="social-tooltip">${escapeHtml(s.label)}</span>`;
        socialRow.appendChild(a);
      }
    });
  }

  const discordStatuses = {
    online: "Online",
    idle: "Idle",
    dnd: "Do not disturb",
    offline: "Offline",
  };
  const activityLabels = ["Playing", "Streaming", "Listening to", "Watching", "", "Competing in"];
  const discordIdPattern = /^[1-9][0-9]{16,19}$/;
  let currentHandle;
  let subscribedDiscordId;
  let stopDiscordSync;
  let discordSnapshot;

  byId("discord-mark").innerHTML = SOCIAL_ICONS.discord;

  function getDiscordAvatar(user) {
    if (!user || !discordIdPattern.test(user.id)) return "";
    if (user.avatar === null) {
      const index = /^[0-9]{4}$/.test(user.discriminator) && user.discriminator !== "0000"
        ? Number(user.discriminator) % 5
        : Number((BigInt(user.id) >> 22n) % 6n);
      return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
    }
    if (!/^(a_)?[a-f0-9]{32}$/i.test(user.avatar)) return "";
    const animated = user.avatar.startsWith("a_") && !motion.matches;
    return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.webp?size=256${animated ? "&animated=true" : ""}`;
  }

  function getHeroAvatarOverride() {
    const url = state.profile.avatarUrl?.trim() || "";
    const oldDefault = window.RAWXST_CONFIG.discord.avatarUrl;
    // Earlier saves copied the Discord fallback into the main portrait field.
    return url.split("?")[0] === oldDefault?.split("?")[0] ? "" : url;
  }

  function getDiscordActivity(presence) {
    const activities = Array.isArray(presence.activities) ? presence.activities : [];
    const custom = activities.find((activity) => activity?.type === 4);
    const customStatus = [custom?.emoji?.id ? "" : custom?.emoji?.name, custom?.state]
      .filter(Boolean).join(" ");
    const activity = activities.find((item) => item?.name && activityLabels[item.type]);
    const spotify = presence.listening_to_spotify ? presence.spotify : null;

    if (spotify?.song) {
      return [spotify.song, [spotify.artist, "Spotify", customStatus].filter(Boolean).join(" • ")];
    }
    if (activity) {
      const name = activity.type === 1 ? activity.details || activity.name : activity.name;
      const details = activity.details !== name ? activity.details : "";
      return [`${activityLabels[activity.type]} ${name}`, [details, customStatus].filter(Boolean).join(" • ")];
    }
    return [customStatus || "No activity shared", ""];
  }

  function renderDiscord() {
    const saved = state.discord;
    const { presence, connection } = discordSnapshot || {};
    const current = presence?.discord_user;
    const connected = connection === "live" || connection === "polling";
    const status = connected ? presence?.discord_status : connection ? "" : saved.status;
    const statusLabel = discordStatuses[status] || (connection === "connecting" ? "Connecting…" : "Sync unavailable");
    const statusClass = discordStatuses[status] ? status : "offline";
    const avatarOverride = getHeroAvatarOverride();
    const discordAvatar = getDiscordAvatar(current) || saved.avatarUrl || avatarOverride;
    currentHandle = current?.username || saved.username || "rawxst";

    renderAvatar(byId("discord-avatar"), discordAvatar);
    renderAvatar(byId("hero-avatar"), avatarOverride || discordAvatar);
    byId("discord-display-name").textContent = current?.global_name || current?.username || saved.displayName || currentHandle;
    byId("discord-username").textContent = `@${currentHandle}`;
    byId("copy-discord-btn").setAttribute("aria-label", `Copy @${currentHandle}`);
    byId("hero-status-dot").className = `status-dot ${statusClass}`;
    byId("hero-status-dot").title = statusLabel;
    byId("discord-status-dot").className = `discord-status-dot ${statusClass}`;
    const badge = byId("discord-live-badge");
    if (badge.textContent !== statusLabel) badge.textContent = statusLabel;
    badge.title = connection === "live" ? "Live Discord presence"
      : connection === "polling" ? "Discord status checked every 30 seconds" : statusLabel;

    let activity = saved.statusLine || "No activity shared";
    let detail = "";
    if (connected && presence) {
      [activity, detail] = status === "offline" ? ["No activity shared", ""] : getDiscordActivity(presence);
    } else if (presence) {
      activity = "Live activity unavailable";
    }
    byId("discord-status-line").textContent = activity;
    byId("discord-status-sub").textContent = detail;
  }

  function syncDiscord() {
    const id = (state.discord.lanyardUserId || "").trim();
    if (id !== subscribedDiscordId) {
      stopDiscordSync?.();
      subscribedDiscordId = id;
      discordSnapshot = undefined;
      if (discordIdPattern.test(id)) {
        stopDiscordSync = window.subscribeDiscordPresence(id, (snapshot) => {
          discordSnapshot = snapshot;
          renderDiscord();
        });
      } else {
        stopDiscordSync = undefined;
      }
    }
    renderDiscord();
  }

  motion.addEventListener("change", renderDiscord);

  const grid = byId("games-grid");
  const gameDialog = byId("game-detail");

  function showGame(game) {
    const art = byId("game-art");
    art.replaceChildren();
    if (game.coverUrl) {
      const img = new Image();
      img.alt = "";
      img.onerror = () => img.remove();
      img.src = game.coverUrl;
      art.append(img);
    }
    byId("game-title").textContent = game.title;
    byId("game-meta").textContent = game.meta || "";
    byId("game-note").textContent = game.note || "";
    gameDialog.showModal();
  }

  gameDialog.querySelector("button").addEventListener("click", () => gameDialog.close());
  gameDialog.addEventListener("click", (e) => {
    if (e.target === gameDialog) gameDialog.close();
  });

  function updateShelfControls() {
    const canScroll = grid.scrollWidth > grid.clientWidth + 2;
    byId("rotate-prev-btn").hidden = !canScroll;
    byId("rotate-next-btn").hidden = !canScroll;
  }

  new ResizeObserver(updateShelfControls).observe(grid);

  function renderGames(animation = "", highlightIndex = -1) {
    const games = state.favoriteGames || [];
    grid.replaceChildren();
    byId("shuffle-games-btn").hidden = games.length < 2;
    if (!games.length) {
      const hint = document.createElement("p");
      hint.className = "empty";
      hint.textContent = isEditMode ? "No favorites yet. Use the add button to choose a game." : "No favorite games have been added yet.";
      grid.append(hint);
    }
    games.forEach((game, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "game-tile";
      card.setAttribute("aria-haspopup", "dialog");
      if (game.coverUrl?.trim()) {
        const img = new Image();
        img.alt = "";
        img.loading = i < 3 ? "eager" : "lazy";
        img.onerror = () => img.remove();
        img.src = game.coverUrl.trim();
        if (game.coverUrl.includes("game-valorant.jpg")) img.style.objectPosition = "50% 12%";
        if (game.coverUrl.includes("game-minecraft.jpg")) img.style.objectPosition = "50% 62%";
        card.append(img);
      }
      const caption = document.createElement("span");
      caption.className = "game-caption";
      caption.innerHTML = `<strong>${escapeHtml(game.title)}</strong><span>${escapeHtml(game.meta || "")}</span>`;
      card.append(caption);
      card.addEventListener("click", () => showGame(game));
      grid.append(card);
      if (animation && !motion.matches && (i < 3 || i === highlightIndex)) {
        card.animate([
          { opacity: .3, transform: "perspective(800px) rotateY(-7deg) scale(.96)" },
          { opacity: 1, transform: "none" }
        ], { duration: 340, delay: (i % 3) * 40, fill: "backwards", easing: "cubic-bezier(.2,.7,.1,1)" });
      }
    });
    grid.scrollLeft = highlightIndex >= 0 ? grid.scrollWidth : 0;
    updateShelfControls();
  }

  function rotateGames(direction) {
    if (grid.children.length < 2) return;
    const step = grid.children[1].offsetLeft - grid.children[0].offsetLeft;
    const max = grid.scrollWidth - grid.clientWidth;
    let left = grid.scrollLeft + direction * step;
    if (direction > 0 && grid.scrollLeft >= max - 2) left = 0;
    if (direction < 0 && grid.scrollLeft < 2) left = max;
    grid.scrollTo({ left, behavior: motion.matches ? "instant" : "smooth" });
    studioFx.playUiSound("whoosh");
  }

  function shuffleGames() {
    const games = state.favoriteGames;
    const first = games[0];
    for (let i = games.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [games[i], games[j]] = [games[j], games[i]];
    }
    if (games[0] === first) games.push(games.shift());
    if (isEditMode) saveConfig(state);
    studioFx.playUiSound("whoosh");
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
    const holder = byId("music-cover");
    const cover = (state.music.coverUrl || "").trim();
    if (holder.dataset.cover === cover) return;
    holder.dataset.cover = cover;
    holder.querySelector("img")?.remove();
    if (!cover) return;
    const img = new Image();
    img.alt = "";
    img.onload = () => {
      if (holder.dataset.cover === cover) holder.append(img);
    };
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
      if (!item || key !== lastAppleLookupKey || musicEngine.artist === "Local Audio") return;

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
      if (item.previewUrl && !state.music.audioUrl && !state.music.youtubeUrl && !appleEmbedExpanded) {
        const shouldResume = musicEngine.isPlaying || musicEngine.isLoading;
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
    const wrap = byId("apple-music-wrap");
    const iframe = byId("apple-music-iframe");
    const openLink = byId("apple-music-open-link");
    const toggleBtn = byId("apple-music-toggle-embed-btn");
    const clearBtn = byId("apple-music-clear-btn");
    const parsed = parseAppleMusicUrl(state.music.appleMusicUrl);

    if (!parsed) {
      lastAppleLookupKey = "";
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

    toggleBtn.textContent = appleEmbedExpanded ? "Hide Apple Music player" : "Show Apple Music player";
    toggleBtn.setAttribute("aria-expanded", String(appleEmbedExpanded));
    if (!appleEmbedExpanded) iframe.removeAttribute("src");
    if (appleEmbedExpanded && iframe.src !== parsed.embedUrl) {
      iframe.src = parsed.embedUrl;
    }
    renderMusicCover();
    syncAppleMusicMetadata(parsed, forceMetadata);
  }

  // =========================================================
  // Customize Modal
  // =========================================================
  const modal = byId("customize-modal");
  const form = byId("customize-form");

  function renderModalGamesList() {
    const wrap = byId("modal-games-list");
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
      b.setAttribute("aria-pressed", String(b.dataset.tab === tabId));
      b.setAttribute("aria-controls", b.dataset.tab);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === tabId);
    });
  }

  function populateModal() {
    form.profileName.value = state.profile.name || "";
    form.profilePronouns.value = state.profile.pronouns || "";
    form.profileTagline.value = state.profile.tagline || "";
    form.profileAvatarUrl.value = getHeroAvatarOverride();
    form.backgroundUrl.value = state.theme.backgroundUrl || "";
    updateWallpaperButtons();
    form.clickToEnter.checked = !!state.theme.clickToEnter;
    form.bgMode.value = state.theme.bgMode || "photo";
    form.textureMode.value = state.theme.textureMode || "none";
    form.glassStyle.value = state.theme.glassStyle || "translucent";
    form.enable3D.checked = state.theme.enable3D !== false;
    form.clickSpark.checked = state.theme.clickSpark !== false;
    form.uiSounds.checked = state.theme.uiSounds !== false;
    const appleSocial = (state.profile.socials || []).find((s) => s.icon === "applemusic");
    form.appleMusicSocialUrl.value = appleSocial?.url || "";

    form.lanyardUserId.value = state.discord.lanyardUserId || "";
    form.discordDisplayName.value = state.discord.displayName || "";
    form.discordUsername.value = state.discord.username || "";
    form.discordStatus.value = state.discord.status || "dnd";
    form.discordStatusLine.value = state.discord.statusLine || "";

    form.youtubeUrl.value = state.music.youtubeUrl || "";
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
    byId("modal-volume-range").value = volPct;
    byId("modal-vol-val").textContent = volPct;

    renderModalGamesList();
  }

  function openModal(tabId = "tab-profile") {
    if (options.open) summary.focus();
    options.open = false;
    populateModal();
    switchTab(tabId);
    byId("settings-message").classList.remove("show");
    modal.showModal();
    form.scrollTop = 0;
    modal.querySelector(".tab-btn.active").focus();
  }

  function closeModal() {
    modal.close();
  }

  function updateWallpaperButtons() {
    document.querySelectorAll("[data-wallpaper]").forEach((button) => {
      button.setAttribute("aria-pressed", String(form.backgroundUrl.value === button.dataset.wallpaper));
    });
  }

  form.backgroundUrl.addEventListener("input", updateWallpaperButtons);
  document.querySelectorAll("[data-wallpaper]").forEach((button) => {
    button.addEventListener("click", () => {
      form.backgroundUrl.value = button.dataset.wallpaper;
      form.bgMode.value = "photo";
      updateWallpaperButtons();
    });
  });

  const options = document.querySelector(".music-options");
  const summary = options.querySelector("summary");
  byId("player-volume").addEventListener("input", (event) => {
    musicEngine.setVolume(Number(event.target.value) / 100);
  });
  byId("restart-music-btn").addEventListener("click", () => {
    if (appleEmbedExpanded) {
      appleEmbedExpanded = false;
      renderAppleMusic();
    }
    musicEngine.restart();
  });
  byId("choose-audio").addEventListener("click", () => byId("music-file-input").click());
  document.addEventListener("click", (e) => {
    if (!options.open || e.target.closest("summary")) return;
    if (e.target.closest(".options-list button, .options-list a")) {
      options.open = false;
      if (!modal.open) summary.focus();
    } else if (!options.contains(e.target)) options.open = false;
  });
  options.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      options.open = false;
      summary.focus();
    }
  });
  options.addEventListener("focusout", (e) => {
    if (e.relatedTarget && !options.contains(e.relatedTarget)) options.open = false;
  });

  byId("open-customize-btn").addEventListener("click", () => openModal("tab-profile"));
  byId("add-game-quick-btn").addEventListener("click", () => {
    openModal("tab-games");
    setTimeout(() => byId("new-game-title")?.focus(), 60);
  });
  byId("shuffle-games-btn").addEventListener("click", shuffleGames);
  byId("rotate-prev-btn").addEventListener("click", () => rotateGames(-1));
  byId("rotate-next-btn").addEventListener("click", () => rotateGames(1));
  byId("open-timespan-btn").addEventListener("click", () => {
    openModal("tab-music");
    setTimeout(() => form.musicStartTime?.focus(), 60);
  });


  byId("add-apple-music-btn").addEventListener("click", () => {
    openModal("tab-music");
    setTimeout(() => form.appleMusicUrl?.focus(), 60);
  });
  byId("apple-music-toggle-embed-btn").addEventListener("click", () => {
    appleEmbedExpanded = !appleEmbedExpanded;
    if (appleEmbedExpanded) {
      musicEngine.pause();
      byId("youtube-player").hidden = true;
    }
    renderAppleMusic();
  });
  byId("apple-music-clear-btn").addEventListener("click", () => {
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
  byId("close-modal-btn").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  byId("modal-volume-range").addEventListener("input", (e) => {
    const val = Number(e.target.value);
    byId("modal-vol-val").textContent = val;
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

  const newGameTitleInput = byId("new-game-title");
  const newGameCoverInput = byId("new-game-cover");
  const newGameCoverPreview = byId("new-game-cover-preview");
  const newGameCoverEmpty = byId("new-game-cover-empty");
  const newGameCoverStatus = byId("new-game-cover-status");
  let coverAutoMode = true;
  let gameLookupSeq = 0;
  let gameLookupTimer = null;

  function setCoverPreview(url, statusText) {
    newGameCoverStatus.textContent = statusText;
    newGameCoverPreview.replaceChildren();
    newGameCoverPreview.classList.add("hidden");
    newGameCoverEmpty.classList.remove("hidden");
    if (!url) return;
    const image = new Image();
    image.alt = "Game cover preview";
    image.onload = () => {
      if (image.parentElement !== newGameCoverPreview) return;
      newGameCoverPreview.classList.remove("hidden");
      newGameCoverEmpty.classList.add("hidden");
    };
    image.src = url;
    newGameCoverPreview.append(image);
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

  byId("modal-add-game-btn").addEventListener("click", async () => {
    const addBtn = byId("modal-add-game-btn");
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
      meta: byId("new-game-meta").value.trim(),
      coverUrl,
      note: byId("new-game-note").value.trim(),
    });
    const newIndex = state.favoriteGames.length - 1;
    saveConfig(state);
    renderModalGamesList();

    newGameTitleInput.value = "";
    byId("new-game-meta").value = "";
    newGameCoverInput.value = "";
    byId("new-game-note").value = "";
    coverAutoMode = true;
    setCoverPreview("", "auto-fetches as you type");

    closeModal();
    renderGames("next", newIndex);
    showToast(`Added ${title} to favorites`);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const discordId = form.lanyardUserId.value.trim();
    if (discordId && !discordIdPattern.test(discordId)) {
      switchTab("tab-discord");
      form.lanyardUserId.focus();
      showToast("Enter a Discord user ID with 17 to 20 digits.");
      return;
    }
    const prevAudio = state.music.audioUrl;
    const prevYoutube = state.music.youtubeUrl || "";
    const youtubeUrl = form.youtubeUrl.value.trim();
    if (youtubeUrl && !window.MusicEngine.parseYoutubeId(youtubeUrl)) {
      switchTab("tab-music");
      form.youtubeUrl.focus();
      showToast("Enter a valid YouTube video link.");
      return;
    }
    const prevApple = state.music.appleMusicUrl;
    let rawAppleUrl = form.appleMusicUrl.value.trim();
    let rawAudioUrl = form.musicAudioUrl.value.trim();
    if (!rawAppleUrl && parseAppleMusicUrl(rawAudioUrl)) {
      rawAppleUrl = rawAudioUrl;
      rawAudioUrl = "";
    }
    if (rawAppleUrl && !parseAppleMusicUrl(rawAppleUrl)) {
      switchTab("tab-music");
      form.appleMusicUrl.focus();
      showToast("Enter a valid https://music.apple.com/... link");
      return;
    }

    const appleChanged = rawAppleUrl !== prevApple;
    if (appleChanged && rawAudioUrl === prevAudio) rawAudioUrl = "";
    const sourceChanged = appleChanged || rawAudioUrl !== prevAudio || youtubeUrl !== prevYoutube;
    if (appleChanged) appleEmbedExpanded = false;

    state.profile.name = form.profileName.value.trim() || "rawxst";
    state.profile.pronouns = form.profilePronouns.value.trim();
    state.profile.tagline = form.profileTagline.value.trim();
    state.profile.avatarUrl = form.profileAvatarUrl.value.trim();
    state.theme.backgroundUrl = form.backgroundUrl.value.trim() || window.RAWXST_CONFIG.theme.backgroundUrl;
    state.theme.clickToEnter = form.clickToEnter.checked;
    state.theme.bgMode = form.bgMode.value || "photo";
    state.theme.textureMode = form.textureMode.value || "none";
    state.theme.glassStyle = form.glassStyle.value || "translucent";
    state.theme.enable3D = Boolean(form.enable3D.checked);
    state.theme.clickSpark = Boolean(form.clickSpark.checked);
    state.theme.uiSounds = Boolean(form.uiSounds.checked);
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

    state.discord.lanyardUserId = discordId;
    state.discord.displayName = form.discordDisplayName.value.trim() || "rawxst";
    state.discord.username = form.discordUsername.value.trim() || "rawxst";
    state.discord.status = form.discordStatus.value;
    state.discord.statusLine = form.discordStatusLine.value.trim();

    state.music.youtubeUrl = youtubeUrl;
    state.music.appleMusicUrl = rawAppleUrl;
    state.music.audioUrl = rawAudioUrl;
    const cover = form.musicCoverUrl.value.trim();
    state.music.coverUrl = appleChanged && cover === state.music.coverUrl ? "" : cover;
    state.music.title = form.musicTitle.value.trim() || "Twilight Pines";
    state.music.artist = form.musicArtist.value.trim() || "rawxst radio";
    const prevStart = window.MusicEngine.parseTimestamp(state.music.startTime || 0);
    const prevEnd = window.MusicEngine.parseTimestamp(state.music.endTime || 0);
    const previousVolume = state.music.defaultVolume;
    const nextStart = window.MusicEngine.parseTimestamp(form.musicStartTime.value);
    const nextEnd = window.MusicEngine.parseTimestamp(form.musicEndTime.value);
    state.music.startTime = nextStart;
    state.music.endTime = nextEnd > nextStart ? nextEnd : 0;
    state.music.defaultVolume = Number(byId("modal-volume-range").value) / 100;

    saveConfig(state);
    applyThemeAnd3D();
    renderBackground();
    renderProfile();
    syncDiscord();
    renderMusicCover();
    updateTimespanLabel();
    renderGames();

    if (sourceChanged) {
      const wasPlaying = musicEngine.isPlaying || musicEngine.isLoading;
      musicEngine.configure(state.music);
      if (wasPlaying && (state.music.youtubeUrl || state.music.audioUrl || !state.music.appleMusicUrl)) musicEngine.play();
    } else {
      if (musicEngine.artist !== "Local Audio") {
        musicEngine.title = state.music.title;
        musicEngine.artist = state.music.artist;
      }
      if (state.music.defaultVolume !== previousVolume) musicEngine.setVolume(state.music.defaultVolume);
      musicEngine.setTimespan(
        state.music.startTime,
        state.music.endTime,
        state.music.startTime !== prevStart || state.music.endTime !== prevEnd
      );
    }

    renderAppleMusic(appleChanged);
    closeModal();
    showToast("Changes saved");
  });

  byId("reset-config-btn").addEventListener("click", () => {
    if (!window.confirm("Reset this browser’s profile, games and music to their original settings?")) return;
    state = deepClone(window.RAWXST_CONFIG);
    saveConfig(state);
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

  byId("export-config-btn").addEventListener("click", () => {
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
  byId("music-play-btn").addEventListener("click", () => {
    if (appleEmbedExpanded) {
      appleEmbedExpanded = false;
      renderAppleMusic();
    }
    musicEngine.toggle();
  });
  byId("music-mute-btn").addEventListener("click", () => musicEngine.toggleMute());
  byId("music-progress").addEventListener("input", (e) => {
    e.target.style.setProperty("--progress", e.target.value + "%");
    musicEngine.seek(Number(e.target.value));
    const dur = musicEngine.getDuration();
    if (dur > 0) {
      byId("music-current-time").textContent = formatTime((Number(e.target.value) / 100) * dur);
    }
  });
  byId("use-current-time-btn").addEventListener("click", () => {
    const cur = musicEngine.getCurrentTime();
    form.musicStartTime.value = formatTime(cur);
    showToast(`Start time set to ${formatTime(cur)}`);
  });
  byId("music-file-input").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (appleEmbedExpanded) {
        appleEmbedExpanded = false;
        renderAppleMusic();
      }
      musicEngine.loadLocalFile(file);
      e.target.value = "";
      showToast(`Playing: ${file.name}`);
    }
  });
  byId("copy-discord-btn").addEventListener("click", () => {
    copyDiscordHandle(currentHandle);
  });

  const entryGate = byId("entry-gate");
  const mainStage = byId("main-stage");

  function setWelcome(open) {
    entryGate.classList.toggle("hidden", !open);
    mainStage.inert = open;
    document.querySelector(".top-controls").inert = open;
    if (open) entryGate.focus();
  }

  entryGate.addEventListener("click", () => {
    setWelcome(false);
    byId("profile-name").focus();
    if (state.music.autoplayOnEnter) musicEngine.play();
  });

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

  setWelcome(state.theme.clickToEnter);
})();
