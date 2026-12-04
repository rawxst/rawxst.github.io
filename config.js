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
    avatarUrl: "",
    socials: [
      { label: "Discord", value: "rawxst", action: "copy", icon: "discord", color: "#818cf8" },
      { label: "Apple Music", url: "https://music.apple.com/", icon: "applemusic", color: "#fa586a" },
      { label: "Spotify", url: "https://open.spotify.com/", icon: "spotify", color: "#4ade80" },
      { label: "Steam", url: "https://steamcommunity.com/", icon: "steam", color: "#e2e8f0" },
      { label: "GitHub", url: "https://github.com/", icon: "github", color: "#cbd5e1" },
    ],
  },

  theme: {
    backgroundUrl: "./assets/bg.jpg",
    clickToEnter: true,
    enterPrompt: "click anywhere to enter",
  },

  discord: {
    // Optional: Add your Discord User ID and join https://discord.gg/lanyard
    // to sync your live Discord status, avatar, and Spotify/Game activity.
    lanyardUserId: "",
    displayName: "rawxst",
    username: "rawxst",
    status: "dnd", // "online" | "idle" | "dnd" | "offline"
    statusLine: "vibing on discord • dm's open",
    avatarUrl: "",
  },

  music: {
    // Paste any Apple Music song, album, or playlist link (e.g. "https://music.apple.com/us/album/...?i=...")
    // to automatically pull the song cover/info and embed the Apple Music player.
    appleMusicUrl: "",
    // Optional custom cover image URL for local MP3 / ambient loop (leave "" for default cover art)
    coverUrl: "",
    // Set to "./assets/music.mp3" or any direct audio URL,
    // or click "+ MP3" on the site. Leave "" for built-in ambient synth.
    audioUrl: "",
    title: "Twilight Pines",
    artist: "rawxst radio",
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
  ],
};
