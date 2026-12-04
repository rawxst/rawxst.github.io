/**
 * React Bits-inspired Creative Effects Engine for rawxst.
 * Includes Background Studio modes (Aurora, Silk Waves, Topography),
 * Texture Lab overlays, ClickSpark, Magnetic buttons, and Sound Lab UI SFX.
 */

(function () {
  class StudioEffects {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.bgMode = "photo"; // "photo" | "aurora" | "silk" | "topography"
      this.enable3D = true;
      this.enableClickSpark = true;
      this.enableUiSounds = true;

      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.time = 0;

      this.mouseX = 0;
      this.mouseY = 0;
      this.targetX = 0;
      this.targetY = 0;

      this.stars = Array.from({ length: 85 }, () => ({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        z: Math.random() * 1.4 + 0.15,
        speed: 0.0007 + Math.random() * 0.0013,
      }));

      this.sparks = [];
      this.sfxCtx = null;

      this.resize();
      this.bindEvents();
      this.loop();
    }

    configure({ bgMode, textureMode, enable3D, clickSpark, uiSounds }) {
      this.bgMode = bgMode || "photo";
      this.enable3D = enable3D !== false;
      this.enableClickSpark = clickSpark !== false;
      this.enableUiSounds = uiSounds !== false;

      document.documentElement.dataset.bgMode = this.bgMode;
      document.documentElement.dataset.texture = textureMode || "none";
      document.body.classList.toggle("fx-3d", this.enable3D);
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    playUiSound(kind = "tap") {
      if (!this.enableUiSounds) return;
      try {
        if (!this.sfxCtx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          this.sfxCtx = new AudioCtx();
        }
        if (this.sfxCtx.state === "suspended") {
          this.sfxCtx.resume();
        }
        const now = this.sfxCtx.currentTime;
        const osc = this.sfxCtx.createOscillator();
        const gain = this.sfxCtx.createGain();

        if (kind === "whoosh") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(240, now);
          osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
          gain.gain.setValueAtTime(0.035, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
          osc.connect(gain);
          gain.connect(this.sfxCtx.destination);
          osc.start(now);
          osc.stop(now + 0.12);
        } else {
          osc.type = "triangle";
          osc.frequency.setValueAtTime(620, now);
          osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);
          gain.gain.setValueAtTime(0.025, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
          osc.connect(gain);
          gain.connect(this.sfxCtx.destination);
          osc.start(now);
          osc.stop(now + 0.055);
        }
      } catch (_) {}
    }

    spawnSparks(x, y) {
      if (!this.enableClickSpark) return;
      const count = 8;
      const baseAngle = Math.random() * Math.PI;
      for (let i = 0; i < count; i++) {
        const angle = baseAngle + (i / count) * Math.PI * 2;
        this.sparks.push({
          x,
          y,
          angle,
          dist: 4,
          speed: 2.2 + Math.random() * 1.4,
          life: 1,
        });
      }
    }

    bindEvents() {
      window.addEventListener("resize", () => this.resize());

      window.addEventListener("pointermove", (e) => {
        if (!this.enable3D) return;
        this.targetX = (e.clientX / Math.max(1, this.width) - 0.5) * 2;
        this.targetY = (e.clientY / Math.max(1, this.height) - 0.5) * 2;
      });

      document.addEventListener("pointerdown", (e) => {
        this.spawnSparks(e.clientX, e.clientY);
        if (e.target.closest("button, a, label")) {
          this.playUiSound("tap");
        }
      });

      // Magnetic hover + 3D card tilt + glare
      if (!window.matchMedia("(pointer: coarse)").matches) {
        document.addEventListener("pointermove", (e) => {
          if (!this.enable3D) return;

          const card = e.target.closest(".glass-card, .game-tile");
          if (card) {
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
          }

          const magnet = e.target.closest(".social-circle, .side-action-btn, .circle-ctrl");
          if (magnet) {
            const r = magnet.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
            const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
            magnet.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
            magnet.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
          }
        });

        document.addEventListener(
          "pointerout",
          (e) => {
            const card = e.target.closest?.(".glass-card, .game-tile");
            if (card && !card.contains(e.relatedTarget)) {
              card.style.setProperty("--rx", "0deg");
              card.style.setProperty("--ry", "0deg");
              card.style.setProperty("--tz", "0px");
            }
            const magnet = e.target.closest?.(".social-circle, .side-action-btn, .circle-ctrl");
            if (magnet && !magnet.contains(e.relatedTarget)) {
              magnet.style.setProperty("--mag-x", "0px");
              magnet.style.setProperty("--mag-y", "0px");
            }
          },
          true
        );
      }
    }

    drawAurora(ctx, w, h, t) {
      ctx.fillStyle = "#060910";
      ctx.fillRect(0, 0, w, h);

      const blobs = [
        { cx: 0.25, cy: 0.35, r: 0.55, color: "rgba(56, 189, 248, 0.19)", speed: 0.0005, ph: 0 },
        { cx: 0.72, cy: 0.32, r: 0.6, color: "rgba(99, 102, 241, 0.20)", speed: 0.00042, ph: 2.1 },
        { cx: 0.48, cy: 0.68, r: 0.52, color: "rgba(16, 185, 129, 0.13)", speed: 0.00055, ph: 4.2 },
      ];
      for (const b of blobs) {
        const x = w * b.cx + Math.cos(t * b.speed + b.ph) * (w * 0.12) - this.mouseX * 30;
        const y = h * b.cy + Math.sin(t * b.speed * 0.8 + b.ph) * (h * 0.1) - this.mouseY * 22;
        const rad = Math.max(w, h) * b.r;
        const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, b.color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawSilkWaves(ctx, w, h, t) {
      ctx.fillStyle = "#070b12";
      ctx.fillRect(0, 0, w, h);

      const ribbons = 7;
      for (let r = 0; r < ribbons; r++) {
        ctx.beginPath();
        const baseY = h * (0.18 + r * 0.11);
        for (let x = 0; x <= w; x += 28) {
          const wave =
            Math.sin(x * 0.0035 + t * 0.0012 + r * 0.7) * 48 +
            Math.cos(x * 0.007 - t * 0.0009 + r) * 24 +
            this.mouseY * (r - 3) * 8;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        const alpha = 0.045 + (r / ribbons) * 0.04;
        ctx.fillStyle = `rgba(147, 197, 253, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    drawTopography(ctx, w, h, t) {
      ctx.fillStyle = "#06090f";
      ctx.fillRect(0, 0, w, h);

      const lines = 14;
      ctx.lineWidth = 1.1;
      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        const baseY = (h / (lines + 1)) * (i + 1);
        for (let x = 0; x <= w; x += 22) {
          const offset =
            Math.sin(x * 0.0045 + t * 0.0008 + i * 0.55) * 32 +
            Math.cos(x * 0.009 - t * 0.0006 + i * 0.35) * 16 +
            this.mouseX * 14 * Math.sin(i * 0.4);
          const y = baseY + offset;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(190, 214, 244, ${(0.07 + (i % 3) * 0.03).toFixed(2)})`;
        ctx.stroke();
      }
    }

    draw3DStars(ctx, w, h) {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const focal = Math.min(w, h) * 0.65;

      for (const s of this.stars) {
        s.z -= s.speed;
        if (s.z <= 0.08) {
          s.x = (Math.random() - 0.5) * 2;
          s.y = (Math.random() - 0.5) * 2;
          s.z = 1.5;
        }
        const px = cx + ((s.x - this.mouseX * 0.14) / s.z) * focal;
        const py = cy + ((s.y - this.mouseY * 0.14) / s.z) * focal;
        if (px < -10 || px > w + 10 || py < -10 || py > h + 10) continue;

        const depthAlpha = Math.max(0.08, Math.min(0.6, (1.55 - s.z) * 0.42));
        const radius = Math.max(0.7, (1.6 - s.z) * 1.45);
        ctx.fillStyle = `rgba(225, 238, 255, ${depthAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawSparks(ctx) {
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const sp = this.sparks[i];
        sp.dist += sp.speed;
        sp.life -= 0.055;
        if (sp.life <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }
        const x1 = sp.x + Math.cos(sp.angle) * sp.dist;
        const y1 = sp.y + Math.sin(sp.angle) * sp.dist;
        const x2 = sp.x + Math.cos(sp.angle) * (sp.dist + 8 * sp.life);
        const y2 = sp.y + Math.sin(sp.angle) * (sp.dist + 8 * sp.life);

        ctx.strokeStyle = `rgba(225, 240, 255, ${(sp.life * 0.75).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }

    loop() {
      this.time += 16;
      this.mouseX += (this.targetX - this.mouseX) * 0.055;
      this.mouseY += (this.targetY - this.mouseY) * 0.055;

      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      if (this.enable3D) {
        document.documentElement.style.setProperty("--bg-x", `${(-this.mouseX * 16).toFixed(1)}px`);
        document.documentElement.style.setProperty("--bg-y", `${(-this.mouseY * 12).toFixed(1)}px`);
      } else {
        document.documentElement.style.setProperty("--bg-x", "0px");
        document.documentElement.style.setProperty("--bg-y", "0px");
      }

      if (this.bgMode === "aurora") {
        this.drawAurora(ctx, w, h, this.time);
      } else if (this.bgMode === "silk") {
        this.drawSilkWaves(ctx, w, h, this.time);
      } else if (this.bgMode === "topography") {
        this.drawTopography(ctx, w, h, this.time);
      } else {
        ctx.clearRect(0, 0, w, h);
      }

      if (this.enable3D) {
        this.draw3DStars(ctx, w, h);
      }

      if (this.sparks.length > 0) {
        this.drawSparks(ctx);
      }

      requestAnimationFrame(() => this.loop());
    }
  }

  window.StudioEffects = StudioEffects;
})();
