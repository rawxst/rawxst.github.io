/**
 * ============================================================
 *  rawxst — Personal Website Configuration
 * ============================================================
 */

window.RAWXST_CONFIG = {
  profile: {
    name: "rawxst",
    pronouns: "he/him",
    tagline: "late nights, good music & favorite games.",
    avatarUrl: "", // Blank uses the connected Discord avatar.
    socials: [
      { label: "Discord", value: "rawxst", action: "copy", icon: "discord", color: "#818cf8" },
      { label: "Apple Music", url: "https://music.apple.com/in/playlist/wivvu/pl.u-NpXmzaVILlxKld9", icon: "applemusic", color: "#fa586a" },
      { label: "Instagram", url: "https://www.instagram.com/raw.xst/", icon: "instagram", color: "#f472b6" },
      { label: "Steam", url: "https://steamcommunity.com/profiles/76561199470731101/", icon: "steam", color: "#e2e8f0" },
      { label: "GitHub", url: "https://github.com/rawxst", icon: "github", color: "#cbd5e1" },
    ],
  },

  theme: {
    backgroundUrl: "./assets/alpine-dusk.jpg",
    bgMode: "photo", // "photo" | "aurora" | "silk" | "topography" (React Bits Background Studio styles)
    textureMode: "none", // "none" | "reeded" | "grain" | "dots" (React Bits Texture Lab styles)
    glassStyle: "translucent", // "translucent" | "crystal" | "frosted"
    enable3D: true,
    clickSpark: false,
    uiSounds: false,
    clickToEnter: false,
    enterPrompt: "click anywhere to enter",
  },

  discord: {
    // Lanyard reads the public profile and presence for this Discord user ID.
    lanyardUserId: "803447834211778580",
    displayName: "rawxst",
    username: "rawxst",
    status: "dnd", // "online" | "idle" | "dnd" | "offline"
    statusLine: "vibing on discord • dm's open",
    avatarUrl: "https://cdn.discordapp.com/avatars/803447834211778580/3ccbcc4eef534fa1a93b627743dce027.png?size=256",
  },

  music: {
    youtubeUrl: "https://www.youtube.com/watch?v=HYHZoOB7a2s",
    appleMusicUrl: "https://music.apple.com/in/album/before-you-go/6800871785?i=6800871790",
    coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c2/79/65/c2796545-90bc-a06a-938c-b721d94c9bad/859744043084_cover.jpg/600x600bb.jpg",
    audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f0/84/80/f08480d5-8ac2-8cf3-b6eb-6338dc26d993/mzaf_15608382341752265795.plus.aac.p.m4a",
    title: "before you go",
    artist: "Ailey Rain",
    startTime: 0,
    endTime: 0,
    defaultVolume: 0.45,
    autoplayOnEnter: true,
  },

  favoriteGames: [
    {
      title: "Valorant",
      meta: "Tactical FPS • Midnight Comps",
      note: "High-tension clutches and late-night five-stack queues.",
      coverUrl: "./assets/game-valorant.jpg",
    },
    {
      title: "Elden Ring",
      meta: "Action RPG • 240+ hrs",
      note: "Unmatched dark fantasy atmosphere and unforgettable bosses.",
      coverUrl: "./assets/game-elden.jpg",
    },
    {
      title: "Minecraft",
      meta: "Sandbox • Late Night Worlds",
      note: "Chill building sessions under volumetric shaders.",
      coverUrl: "./assets/game-minecraft.jpg",
    },
    {
      title: "Phantom Blade",
      meta: "Action RPG • Wuxia",
      note: "Phantom Blade Zero blends wuxia martial arts with dark fantasy.",
      coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4115450/7f882f889630270d3d3fb93825ac6f55b55e7a6c/header.jpg?t=1793261976",
    },
  ],
};
