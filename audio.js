/**
 * Music Player & Ambient Synth Engine for rawxst.
 * Supports custom MP3/WAV/OGG files (via URL or local file picker)
 * AND includes a lush built-in Web Audio ambient synth loop fallback.
 */

(function () {
  class MusicEngine {
    constructor(options = {}) {
      this.onStateChange = options.onStateChange || (() => {});
      this.onProgress = options.onProgress || (() => {});
      this.onVisualizer = options.onVisualizer || (() => {});

      this.mode = "synth"; // "youtube" | "file" | "synth"
      this.videoId = null;
      this.videoPlayer = null;
      this.videoReady = false;
      this.videoProgressTimer = null;
      this.videoLoadTimer = null;
      this.isPlaying = false;
      this.isLoading = false;
      this.playRequest = 0;
      this.volume = 0.45;
      this.lastVolume = this.volume;
      this.muted = false;
      this.title = "Midnight Drift (Ambient Loop)";
      this.artist = "rawxst radio";
      this.startTime = 0;
      this.endTime = 0;
      this.pendingStartSeek = false;

      this.ctx = null;
      this.masterGain = null;
      this.analyser = null;
      this.fileSourceNode = null;
      this.synthTimer = null;
      this.activeNodes = [];
      this.chordIndex = 0;
      this.objectUrl = null;
      this.rafId = null;

      this.createAudioElement();
    }

    static parseYoutubeId(rawUrl) {
      const str = String(rawUrl || "").trim();
      if (!str) return null;
      try {
        const u = new URL(str);
        if (u.protocol !== "https:" && u.protocol !== "http:") return null;
        const host = u.hostname.toLowerCase();
        if (host === "youtu.be") {
          const id = u.pathname.split("/").filter(Boolean)[0];
          return /^[a-zA-Z0-9_-]{11}$/.test(id || "") ? id : null;
        }
        if (host === "youtube.com" || host === "www.youtube.com" || host === "m.youtube.com" ||
            host === "www.youtube-nocookie.com" || host === "music.youtube.com") {
          const v = u.searchParams.get("v");
          if (/^[a-zA-Z0-9_-]{11}$/.test(v || "")) return v;
          const parts = u.pathname.split("/").filter(Boolean);
          const idx = parts.findIndex((p) => p === "embed" || p === "shorts" || p === "live");
          if (idx !== -1 && /^[a-zA-Z0-9_-]{11}$/.test(parts[idx + 1] || "")) {
            return parts[idx + 1];
          }
        }
      } catch (_) {}
      return null;
    }

    static parseTimestamp(val) {
      if (typeof val === "number" && Number.isFinite(val)) {
        return Math.max(0, val);
      }
      const str = String(val || "").trim();
      if (!str) return 0;
      if (/^\d+(\.\d+)?s?$/i.test(str)) {
        return Math.max(0, parseFloat(str));
      }
      const parts = str.split(":").map((p) => Number(p));
      if (parts.some((n) => !Number.isFinite(n) || n < 0)) return 0;
      if (parts.length === 2) return parts[0] * 60 + parts[1];
      if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
      return 0;
    }

    getClampedStartTime() {
      const dur = this.getDuration();
      if (Number.isFinite(dur) && dur > 1) {
        return Math.min(this.startTime, Math.max(0, dur - 0.5));
      }
      return Math.max(0, this.startTime);
    }

    applyStartTime() {
      if (this.mode === "youtube") {
        this.pendingStartSeek = !this.videoReady;
        if (this.videoReady) this.videoPlayer.seekTo(this.getClampedStartTime(), true);
        return;
      }
      if (this.mode !== "file") return;
      const target = this.getClampedStartTime();
      if (this.audioEl.readyState >= 1) {
        this.audioEl.currentTime = target;
        this.pendingStartSeek = false;
        const duration = this.audioEl.duration || 0;
        this.onProgress({
          current: target,
          duration,
          percent: duration > 0 ? (target / duration) * 100 : 0,
        });
      } else {
        this.pendingStartSeek = true;
      }
    }

    createAudioElement() {
      const audio = new Audio();
      this.audioEl = audio;
      audio.preload = "auto";
      audio.addEventListener("loadedmetadata", () => {
        if (audio !== this.audioEl || this.mode !== "file") return;
        if (this.pendingStartSeek || this.startTime > 0) {
          this.applyStartTime();
        } else {
          const duration = this.audioEl.duration || 0;
          this.onProgress({ current: 0, duration, percent: 0 });
        }
      });

      audio.addEventListener("timeupdate", () => {
        if (audio !== this.audioEl || this.mode !== "file") return;
        const current = this.audioEl.currentTime || 0;
        const duration = this.audioEl.duration || 0;
        if (!audio.ended && this.endTime > this.startTime && current >= this.endTime) {
          this.applyStartTime();
          return;
        }
        this.onProgress({
          current,
          duration,
          percent: duration > 0 ? (current / duration) * 100 : 0,
        });
      });

      audio.addEventListener("ended", () => {
        if (audio !== this.audioEl || this.mode !== "file" || !audio.ended) return;
        this.applyStartTime();
        if (this.isPlaying) {
          this.isPlaying = false;
          this.play();
        }
      });

      audio.addEventListener("error", () => {
        if (audio !== this.audioEl || this.mode !== "file" || audio.error?.code === 1) return;
        this.fallbackToSynth();
      });
    }

    fallbackToSynth() {
      const resume = this.isPlaying || this.isLoading;
      this.configure({ title: "Midnight Drift (Ambient Fallback)", artist: "rawxst radio" });
      if (resume) this.play();
    }

    ensureAudioContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 64;
        this.analyser.smoothingTimeConstant = 0.82;

        this.masterGain.gain.value = this.muted ? 0 : this.volume;
        this.masterGain.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    }

    configure({ audioUrl, youtubeUrl, title, artist, defaultVolume, startTime, endTime }) {
      const videoId = location.protocol === "file:" ? null : MusicEngine.parseYoutubeId(youtubeUrl);
      const source = audioUrl?.trim() || "";
      const sourceChanged = source !== (this.audioEl.getAttribute("src") || "") || videoId !== this.videoId;
      if (sourceChanged) {
        this.stopPlayback();
        this.destroyVideo();
        this.videoId = videoId;
        // A local analyser stays connected to its element. Use a fresh one for
        // the next track so cross-origin streams can still play normally.
        this.fileSourceNode?.disconnect();
        this.fileSourceNode = null;
        this.audioEl.removeAttribute("src");
        this.audioEl.load();
        if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
        this.objectUrl = null;
        this.createAudioElement();
        this.onProgress({ current: 0, duration: 0, percent: 0 });
      }
      if (typeof defaultVolume === "number") {
        this.volume = Math.max(0, Math.min(1, defaultVolume));
        if (this.volume > 0) this.lastVolume = this.volume;
      }
      if (startTime !== undefined) {
        this.startTime = MusicEngine.parseTimestamp(startTime);
      }
      if (endTime !== undefined) {
        this.endTime = MusicEngine.parseTimestamp(endTime);
      }
      this.title = title || "Midnight Drift (Ambient Loop)";
      this.artist = artist || "rawxst radio";

      if (source || videoId) {
        this.mode = videoId ? "youtube" : "file";
        this.pendingStartSeek = true;
        if (sourceChanged && source) {
          this.audioEl.src = source;
        } else {
          this.applyStartTime();
        }
      } else {
        this.mode = "synth";
        this.pendingStartSeek = false;
      }
      this.applyVolume();
      this.emitState();
    }

    loadLocalFile(file) {
      if (!file) return;
      const source = URL.createObjectURL(file);
      this.configure({
        audioUrl: source,
        title: file.name.replace(/\.[^/.]+$/, "") || "Custom Track",
        artist: "Local Audio",
      });
      this.objectUrl = source;
      this.play();
    }

    setTimespan(startVal, endVal, jumpNow = false) {
      this.startTime = MusicEngine.parseTimestamp(startVal);
      this.endTime = MusicEngine.parseTimestamp(endVal);
      if (jumpNow && this.mode !== "synth") {
        this.applyStartTime();
      }
      this.emitState();
    }

    async play() {
      if (this.isPlaying || this.isLoading) return;
      if (this.mode === "youtube") return this.playVideo();
      const request = ++this.playRequest;
      this.ensureAudioContext();

      if (this.mode === "file") {
        this.isLoading = true;
        this.emitState();
        try {
          if (!this.fileSourceNode && !this.audioEl.src.startsWith("http")) {
            // Connect local/blob/relative audio to analyser when CORS allows
            try {
              this.fileSourceNode = this.ctx.createMediaElementSource(this.audioEl);
              this.fileSourceNode.connect(this.analyser);
            } catch (_) {
              // Ignore if already connected or restricted
            }
          }
          if (this.pendingStartSeek) {
            this.applyStartTime();
          }
          this.audioEl.volume = this.muted ? 0 : this.volume;
          await this.audioEl.play();
          if (request !== this.playRequest) return;
          this.isLoading = false;
        } catch (err) {
          // A pause or source replacement can reject an older play promise.
          if (request !== this.playRequest) return;
          if (err.name === "AbortError" || err.name === "NotAllowedError") {
            this.pause();
          } else {
            this.fallbackToSynth();
          }
          return;
        }
      } else {
        this.startSynth();
      }

      this.isPlaying = true;
      this.startVisualizerLoop();
      this.emitState();
    }

    stopPlayback() {
      this.playRequest++;
      this.isLoading = false;
      this.isPlaying = false;
      this.audioEl.pause();
      if (this.videoReady) this.videoPlayer.pauseVideo();
      clearTimeout(this.videoLoadTimer);
      clearInterval(this.videoProgressTimer);
      this.stopSynth();
    }

    pause() {
      this.stopPlayback();
      this.emitState();
    }

    restart() {
      if (this.mode !== "synth") this.applyStartTime();
      else {
        this.stopPlayback();
        this.chordIndex = 0;
      }
      return this.play();
    }

    toggle() {
      if (this.isPlaying || this.isLoading) {
        this.pause();
      } else {
        this.play();
      }
    }

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, val));
      if (this.volume > 0) {
        this.lastVolume = this.volume;
        this.muted = false;
      }
      this.applyVolume();
      this.emitState();
    }

    toggleMute() {
      if (this.volume === 0) return this.setVolume(this.lastVolume);
      this.muted = !this.muted;
      this.applyVolume();
      this.emitState();
    }

    applyVolume() {
      const effective = this.muted ? 0 : this.volume;
      this.audioEl.muted = effective === 0;
      this.audioEl.volume = effective;
      if (this.videoReady) {
        this.videoPlayer.setVolume(Math.round(effective * 100));
        if (effective > 0) this.videoPlayer.unMute();
        else this.videoPlayer.mute();
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(effective, this.ctx.currentTime, 0.04);
      }
    }

    seek(percent) {
      if (this.mode === "youtube" && this.videoReady) {
        this.videoPlayer.seekTo(this.getDuration() * Math.max(0, Math.min(100, percent)) / 100, true);
        this.pendingStartSeek = false;
        this.reportVideoProgress();
      } else if (this.mode === "file" && this.audioEl.duration) {
        const target = (Math.max(0, Math.min(100, percent)) / 100) * this.audioEl.duration;
        this.audioEl.currentTime = target;
        this.pendingStartSeek = false;
      }
    }

    getCurrentTime() {
      if (this.mode === "youtube" && this.videoReady) return this.videoPlayer.getCurrentTime() || 0;
      return this.mode === "file" ? this.audioEl.currentTime || 0 : 0;
    }

    getDuration() {
      if (this.mode === "youtube" && this.videoReady) return this.videoPlayer.getDuration() || 0;
      return this.mode === "file" && Number.isFinite(this.audioEl.duration)
        ? this.audioEl.duration
        : 0;
    }

    async playVideo() {
      const host = document.getElementById("youtube-player");
      const id = this.videoId;
      this.isLoading = true;
      this.emitState();
      host.hidden = false;
      clearTimeout(this.videoLoadTimer);
      this.videoLoadTimer = setTimeout(() => this.useAudioFallback(), 12_000);
      if (this.videoReady) {
        this.videoPlayer.playVideo();
        return;
      }

      const request = ++this.playRequest;
      if (this.videoPlayer) return;

      try {
        await MusicEngine.loadVideoApi();
        if (request !== this.playRequest || this.videoId !== id) return;
        const mount = document.createElement("div");
        host.replaceChildren(mount);
        this.videoPlayer = new window.YT.Player(mount, {
          videoId: id,
          width: "100%",
          height: "100%",
          playerVars: { origin: location.origin, playsinline: 1 },
          events: {
            onReady: ({ target }) => {
              if (this.videoPlayer !== target) return;
              this.videoReady = true;
              this.applyVolume();
              if (this.isLoading) {
                this.applyStartTime();
                target.playVideo();
              }
            },
            onStateChange: ({ target, data }) => {
              if (this.videoPlayer !== target) return;
              const status = window.YT.PlayerState;
              if (data === status.PLAYING || data === status.PAUSED) {
                this.isPlaying = data === status.PLAYING;
                this.isLoading = false;
                clearTimeout(this.videoLoadTimer);
                clearInterval(this.videoProgressTimer);
                this.reportVideoProgress();
                if (this.isPlaying) {
                  this.videoProgressTimer = setInterval(() => this.reportVideoProgress(), 250);
                  this.startVisualizerLoop();
                }
                this.emitState();
              } else if (data === status.ENDED) {
                this.applyStartTime();
                if (this.isPlaying) target.playVideo();
              }
            },
            onAutoplayBlocked: ({ target }) => {
              if (this.videoPlayer !== target) return;
              clearTimeout(this.videoLoadTimer);
              this.isLoading = false;
              this.emitState();
            },
            onError: ({ target }) => {
              if (this.videoPlayer === target) this.useAudioFallback();
            },
          },
        });
      } catch (_) {
        if (request === this.playRequest) this.useAudioFallback();
      }
    }

    static loadVideoApi() {
      if (window.YT?.Player) return Promise.resolve();
      if (MusicEngine.videoApi) return MusicEngine.videoApi;
      MusicEngine.videoApi = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        const timeout = setTimeout(fail, 8_000);
        function fail() {
          clearTimeout(timeout);
          script.remove();
          reject(new Error("YouTube player did not load"));
        }
        window.onYouTubeIframeAPIReady = () => {
          clearTimeout(timeout);
          resolve();
        };
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.onerror = fail;
        document.head.appendChild(script);
      }).catch((error) => {
        MusicEngine.videoApi = null;
        throw error;
      });
      return MusicEngine.videoApi;
    }

    reportVideoProgress() {
      const current = this.getCurrentTime();
      const duration = this.getDuration();
      if (this.isPlaying && this.endTime > this.startTime && current >= this.endTime) {
        this.applyStartTime();
        return;
      }
      this.onProgress({ current, duration, percent: duration ? (current / duration) * 100 : 0 });
    }

    destroyVideo() {
      const player = this.videoPlayer;
      this.videoReady = false;
      this.videoPlayer = null;
      player?.destroy();
      const host = document.getElementById("youtube-player");
      host.hidden = true;
      host.replaceChildren();
    }

    useAudioFallback() {
      const resume = this.isPlaying || this.isLoading;
      this.configure({
        audioUrl: this.audioEl.getAttribute("src"),
        title: this.title,
        artist: this.artist,
      });
      if (resume) this.play();
    }

    startSynth() {
      this.stopSynth();
      this.ensureAudioContext();
      this.applyVolume();

      // Dreamy dark lo-fi chord progression (Cm9 -> Abmaj7 -> Fm9 -> Gm7)
      const chords = [
        [130.81, 155.56, 196.0, 233.08, 293.66],
        [103.83, 155.56, 196.0, 246.94, 311.13],
        [87.31, 130.81, 174.61, 207.65, 261.63],
        [98.0, 146.83, 174.61, 233.08, 293.66],
      ];

      const playChord = () => {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const chord = chords[this.chordIndex % chords.length];
        this.chordIndex += 1;

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(520, now);
        filter.frequency.exponentialRampToValueAtTime(980, now + 2.2);
        filter.frequency.exponentialRampToValueAtTime(420, now + 4.8);
        filter.connect(this.masterGain);

        chord.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = i === 0 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(freq, now);
          osc.detune.setValueAtTime((i % 2 === 0 ? 1 : -1) * 4, now);

          const peak = i === 0 ? 0.14 : 0.07;
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(peak, now + 1.1);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);

          osc.connect(gain);
          gain.connect(filter);
          osc.start(now);
          osc.stop(now + 5.3);

          this.activeNodes.push(osc);
        });

        // Cleanup old oscillator refs
        if (this.activeNodes.length > 30) {
          this.activeNodes = this.activeNodes.slice(-15);
        }
      };

      playChord();
      this.synthTimer = setInterval(playChord, 4400);
    }

    stopSynth() {
      if (this.synthTimer) {
        clearInterval(this.synthTimer);
        this.synthTimer = null;
      }
      this.activeNodes.forEach((node) => {
        try {
          node.stop();
        } catch (_) {}
      });
      this.activeNodes = [];
    }

    startVisualizerLoop() {
      if (this.rafId) return;
      const bins = new Uint8Array(32);

      const tick = () => {
        if (!this.isPlaying) {
          this.onVisualizer(new Array(16).fill(0.08));
          this.rafId = null;
          return;
        }

        const bars = [];
        if (this.analyser && (this.mode === "synth" || this.fileSourceNode)) {
          this.analyser.getByteFrequencyData(bins);
          for (let i = 0; i < 16; i++) {
            const val = bins[i] / 255;
            bars.push(Math.max(0.1, val));
          }
        } else {
          // Gentle procedural animation if CORS blocks analyser on external audio URL
          const t = performance.now() * 0.004;
          for (let i = 0; i < 16; i++) {
            const wave = 0.35 + 0.35 * Math.sin(t + i * 0.55) + 0.2 * Math.cos(t * 1.4 - i);
            bars.push(Math.max(0.12, Math.min(0.95, wave)));
          }
        }

        if (this.mode === "synth") {
          const fakePct = ((performance.now() * 0.015) % 100);
          this.onProgress({ current: 0, duration: 0, percent: fakePct, isSynth: true });
        }

        this.onVisualizer(bars);
        this.rafId = requestAnimationFrame(tick);
      };

      this.rafId = requestAnimationFrame(tick);
    }

    emitState() {
      this.onStateChange({
        isPlaying: this.isPlaying,
        onLoading: this.isLoading,
        mode: this.mode,
        title: this.title,
        artist: this.artist,
        volume: this.volume,
        muted: this.muted,
      });
    }
  }

  window.MusicEngine = MusicEngine;
})();
