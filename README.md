# rawxst — Personal Profile Website

Static profile site for **rawxst** with an alpine wallpaper, glass controls, and a game shelf.

## Features

- **Profile** shows the name, pronouns, tagline, and social links as soon as the page opens. The welcome screen is optional.
- **Discord** follows your presence, activity, username, and avatar in real time through [Lanyard](https://github.com/Phineas/lanyard). The site checks periodically if the live connection drops.
- **Music** plays the full track through YouTube on the published site, with a preview fallback. It supports seeking, restarting, volume, Apple Music, local audio, and an ambient fallback.
- **Favorite games** opens notes from each cover. Swipe the shelf or use the arrow buttons when more covers are available.

Open **Customize profile** from a local preview or add `?edit=1` to the site URL. Settings are saved in the current browser. Use **Export settings** to download a `config.js` for your own deployment.

For Discord sync, the configured user needs to be in the [Lanyard Discord server](https://discord.gg/lanyard), which makes the user's shared presence available through its public API. The Discord ID is already set in `config.js`. Leave the custom avatar URL blank to use the Discord profile picture for the main portrait.

## Quick Start
Open `index.html` directly in your browser, or run a local server from this folder:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080`.
