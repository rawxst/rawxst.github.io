# rawxst — Personal Profile Website

An original dark frosted-glass editorial bio website for **rawxst**, inspired by moody twilight photography and serif + sans typography.

## Features
- **Centered Entry Gate**: Minimal frosted card over the misty twilight pine lake backdrop (`./assets/bg.jpg`) that smoothly fades in the main layout and unlocks audio autoplay.
- **Identity Header**: Editorial `rawxst` serif display name, pronouns, tagline, bio, location, tags, and circular social icons with hover tooltips.
- **Discord Profile Card**: Displays your status indicator, clickable `@rawxst` handle, About Me, and current activity (with optional live sync via [Lanyard](https://github.com/Phineas/lanyard)).
- **Background Music Card**: Built-in audio player with 16-bar frequency visualizer, play/pause, seek bar, volume slider, **Add MP3** local file picker, and a Web Audio ambient synth fallback.
- **Favorite Games Spotlight**: Interactive game spotlight showing genre, platform, hours/rank, personal note, and a **+ Add Game** / **Customize** modal (persists to `localStorage` with `config.js` export).

## Quick Start
Open `index.html` directly in your browser, or run a local server from this folder:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080`.
