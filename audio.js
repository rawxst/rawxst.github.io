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

      this.mode = "synth"; // "file" | "synth"
      this.isPlaying = false;
      this.volume = 0.45;
      this.muted = false;
      this.title = "Midnight Drift (Ambient Loop)";
      this.artist = "rawxst radio";
      this.startTime = 0;
      this.endTime = 0;
      this.pendingStartSeek = false;

      this.audioEl = new Audio();
      this.audioEl.loop = false;
      this.audioEl.preload = "auto";

      this.ctx = null;
      this.masterGain = null;
      this.analyser = null;
      this.fileSourceNode = null;
      this.synthTimer = null;
      this.activeNodes = [];
      this.chordIndex = 0;
      this.objectUrl = null;
      this.rafId = null;

      this.bindAudioElementEvents();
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
      const dur = this.audioEl.duration;
      if (Number.isFinite(dur) && dur > 1) {
        return Math.min(this.startTime, Math.max(0, dur - 0.5));
      }
      return Math.max(0, this.startTime);
    }

    applyStartTime() {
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

    bindAudioElementEvents() {
      this.audioEl.addEventListener("loadedmetadata", () => {
        if (this.mode !== "file") return;
        if (this.pendingStartSeek || this.startTime > 0) {
          this.applyStartTime();
        } else {
          const duration = this.audioEl.duration || 0;
          this.onProgress({ current: 0, duration, percent: 0 });
        }
      });

      this.audioEl.addEventListener("timeupdate", () => {
        if (this.mode !== "file") return;
        const current = this.audioEl.currentTime || 0;
        const duration = this.audioEl.duration || 0;
        if (this.endTime > this.startTime && current >= this.endTime) {
          this.applyStartTime();
          return;
        }
        this.onProgress({
          current,
          duration,
          percent: duration > 0 ? (current / duration) * 100 : 0,
        });
      });

      this.audioEl.addEventListener("ended", () => {
        if (this.mode !== "file") return;
        this.applyStartTime();
        if (this.isPlaying) {
          this.audioEl.play().catch(() => {});
        }
      });

      this.audioEl.addEventListener("error", () => {
        if (this.mode === "file") {
          console.warn("Custom audio failed to load; falling back to ambient synth.");
          this.mode = "synth";
          this.title = "Midnight Drift (Ambient Fallback)";
          this.artist = "rawxst radio";
          if (this.isPlaying) {
            this.startSynth();
          }
          this.emitState();
        }
      });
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

    configure({ audioUrl, title, artist, defaultVolume, startTime, endTime }) {
      if (typeof defaultVolume === "number") {
        this.volume = Math.max(0, Math.min(1, defaultVolume));
      }
      if (startTime !== undefined) {
        this.startTime = MusicEngine.parseTimestamp(startTime);
      }
      if (endTime !== undefined) {
        this.endTime = MusicEngine.parseTimestamp(endTime);
      }
      this.title = title || "Midnight Drift (Ambient Loop)";
      this.artist = artist || "rawxst radio";

      if (audioUrl && audioUrl.trim()) {
        this.mode = "file";
        this.stopSynth();
        const nextSrc = audioUrl.trim();
        this.pendingStartSeek = true;
        if (this.audioEl.getAttribute("src") !== nextSrc) {
          this.audioEl.src = nextSrc;
        } else {
          this.applyStartTime();
        }
        this.audioEl.volume = this.muted ? 0 : this.volume;
      } else {
        this.mode = "synth";
        this.pendingStartSeek = false;
        this.audioEl.pause();
        this.audioEl.removeAttribute("src");
      }
      this.emitState();
    }

    loadLocalFile(file) {
      if (!file) return;
      if (this.objectUrl) {
        URL.revokeObjectURL(this.objectUrl);
      }
      this.objectUrl = URL.createObjectURL(file);
      this.mode = "file";
      this.stopSynth();
      this.pendingStartSeek = this.startTime > 0;
      this.audioEl.src = this.objectUrl;
      this.audioEl.volume = this.muted ? 0 : this.volume;

      const cleanName = file.name.replace(/\.[^/.]+$/, "");
      this.title = cleanName || "Custom Track";
      this.artist = "Local Audio";
      this.play();
    }

    setTimespan(startVal, endVal, jumpNow = false) {
      this.startTime = MusicEngine.parseTimestamp(startVal);
      this.endTime = MusicEngine.parseTimestamp(endVal);
      if (jumpNow && this.mode === "file") {
        this.applyStartTime();
      }
      this.emitState();
    }

    async play() {
      this.ensureAudioContext();

      if (this.mode === "file") {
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
          this.isPlaying = true;
        } catch (err) {
          console.warn("Audio playback blocked or failed, switching to synth:", err);
          this.mode = "synth";
          this.startSynth();
          this.isPlaying = true;
        }
      } else {
        this.startSynth();
        this.isPlaying = true;
      }

      this.startVisualizerLoop();
      this.emitState();
    }

    pause() {
      this.isPlaying = false;
      if (this.mode === "file") {
        this.audioEl.pause();
      } else {
        this.stopSynth();
      }
      this.emitState();
    }

    toggle() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.play();
      }
    }

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, val));
      if (this.volume > 0 && this.muted) {
        this.muted = false;
      }
      this.applyVolume();
      this.emitState();
    }

    toggleMute() {
      this.muted = !this.muted;
      this.applyVolume();
      this.emitState();
    }

    applyVolume() {
      const effective = this.muted ? 0 : this.volume;
      this.audioEl.volume = effective;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(effective, this.ctx.currentTime, 0.04);
      }
    }

    seek(percent) {
      if (this.mode === "file" && this.audioEl.duration) {
        const target = (Math.max(0, Math.min(100, percent)) / 100) * this.audioEl.duration;
        this.audioEl.currentTime = target;
        this.pendingStartSeek = false;
      }
    }

    getCurrentTime() {
      return this.mode === "file" ? this.audioEl.currentTime || 0 : 0;
    }

    getDuration() {
      return this.mode === "file" && Number.isFinite(this.audioEl.duration)
        ? this.audioEl.duration
        : 0;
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
