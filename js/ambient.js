/* ==========================================================================
   isoka.dev — Subtle Ambient Canvas Particles per Theme
   - washi: drifting soft forest leaves
   - night: gentle amber & moss fireflies (hotaru)
   - zen: quiet empty canvas
   ========================================================================== */

(function (global) {
  'use strict';

  function initAmbientCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = global.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    let activeTheme = document.documentElement.getAttribute('data-theme') || 'washi';

    function resize() {
      dpr = Math.min(global.devicePixelRatio || 1, 2);
      width = global.innerWidth;
      height = global.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createLeaves(count) {
      const palette = ['rgba(47, 98, 73, 0.24)', 'rgba(108, 150, 116, 0.26)', 'rgba(194, 70, 58, 0.14)'];
      return Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 5 + Math.random() * 6,
        vy: 0.28 + Math.random() * 0.42,
        vx: -0.15 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.018,
        angle: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)]
      }));
    }

    function createFireflies(count) {
      const palette = ['rgba(232, 184, 109, ', 'rgba(99, 176, 136, '];
      return Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.6 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.22,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.02,
        baseColor: palette[Math.floor(Math.random() * palette.length)]
      }));
    }

    function rebuildParticles() {
      if (activeTheme === 'washi') {
        particles = createLeaves(16);
      } else if (activeTheme === 'night') {
        particles = createFireflies(22);
      } else {
        particles = [];
      }
    }

    function drawLeaf(p) {
      p.phase += 0.015;
      p.x += p.vx + Math.sin(p.phase) * 0.32;
      p.y += p.vy;
      p.angle += p.spin;

      if (p.y > height + 20) {
        p.y = -15;
        p.x = Math.random() * width;
      }
      if (p.x > width + 20) p.x = -15;
      if (p.x < -20) p.x = width + 15;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawFirefly(p) {
      p.phase += p.speed;
      p.x += p.vx + Math.cos(p.phase * 0.7) * 0.14;
      p.y += p.vy + Math.sin(p.phase * 0.6) * 0.14;

      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      const alpha = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(p.phase));
      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 5.2);
      glow.addColorStop(0, p.baseColor + alpha.toFixed(2) + ')');
      glow.addColorStop(1, p.baseColor + '0)');

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 5.2, 0, Math.PI * 2);
      ctx.fill();
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);

      if (activeTheme === 'washi') {
        for (let i = 0; i < particles.length; i++) drawLeaf(particles[i]);
      } else if (activeTheme === 'night') {
        for (let i = 0; i < particles.length; i++) drawFirefly(particles[i]);
      }

      if (particles.length > 0 && !motionQuery.matches && !document.hidden) {
        rafId = global.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function start() {
      if (rafId) {
        global.cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, width, height);
      if (motionQuery.matches || document.hidden || activeTheme === 'zen') return;
      rafId = global.requestAnimationFrame(tick);
    }

    global.addEventListener('resize', () => {
      resize();
      rebuildParticles();
    });

    document.addEventListener('isoka:themechange', (ev) => {
      activeTheme = (ev.detail && ev.detail.theme) || 'washi';
      rebuildParticles();
      start();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) {
          global.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        start();
      }
    });

    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', start);
    }

    resize();
    rebuildParticles();
    start();
  }

  global.ISOKA_AMBIENT = { initAmbientCanvas };
})(window);
