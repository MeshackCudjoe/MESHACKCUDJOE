/* ============================================================
   home.js — Hero Particles, Typing Effect
   ============================================================ */

(function () {
  "use strict";

  /* ── Typing Effect ─────────────────────────────────────── */
  const typeEl = document.getElementById("typing-text");
  if (typeEl) {
    const roles = [
      "Graphic Designer",
      "UI/UX Designer",
      "Front-End Developer",
      "Full Stack Developer",
      "Brand Identity Designer",
    ];
    let ri = 0,
      ci = 0,
      deleting = false;
    const TYPING_SPEED = 85;
    const DELETING_SPEED = 45;
    const PAUSE = 2000;

    function type() {
      const current = roles[ri];
      if (!deleting) {
        typeEl.textContent = current.slice(0, ++ci);
        if (ci === current.length) {
          deleting = true;
          setTimeout(type, PAUSE);
          return;
        }
      } else {
        typeEl.textContent = current.slice(0, --ci);
        if (ci === 0) {
          deleting = false;
          ri = (ri + 1) % roles.length;
        }
      }
      setTimeout(type, deleting ? DELETING_SPEED : TYPING_SPEED);
    }
    setTimeout(type, 1200);
  }

  /* ── Particle Canvas ───────────────────────────────────── */
  const canvas = document.getElementById("hero-particles");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let W,
    H,
    particles = [];
  const COUNT = 70;
  const isDark = () =>
    document.documentElement.getAttribute("data-theme") !== "light";

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.5 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.a = Math.random() * 0.5 + 0.1;
      this.color =
        Math.random() > 0.5
          ? "99,102,241"
          : Math.random() > 0.5
            ? "168,85,247"
            : "6,182,212";
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.a})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  // Connect nearby particles
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99,102,241,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
})();
