/**
 * New Year touches for the homepage: a countdown to 1 January 2027, a one-time confetti burst and a shimmer on the
 * "2027" section. Everything switches itself off after 15 January 2027 (no clean-up needed). To retire it earlier,
 * delete this file, its <script> tag in index.html, the .ny-* / html.ny-on rules in editorial.css and the
 * data-ny-count element in the 2027 section.
 */
(function () {
  'use strict';
  var NEW_YEAR = new Date(2027, 0, 1);      // local midnight, 1 January 2027
  var UNTIL = new Date(2027, 0, 16);        // switch off after 15 January 2027
  var now = new Date();
  var active = now < UNTIL;
  var days = Math.ceil((NEW_YEAR - now) / 864e5);
  var text = days > 1 ? days + ' days to go' : days === 1 ? '1 day to go' : 'Happy New Year 2027';
  window.NY = { active: active, text: active ? text : '' };
  if (!active) return;

  document.documentElement.classList.add('ny-on');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function chip() {
    var el = document.querySelector('[data-ny-count]');
    if (!el) return;
    el.textContent = days > 1 ? days + ' days to 2027' : days === 1 ? '1 day to 2027' : 'Happy New Year 2027';
    el.hidden = false;
  }

  // ---- confetti: one short burst on a canvas that ignores the pointer and removes itself
  var COLORS = ['#26801f', '#56b11b', '#9ad66b', '#e3b341', '#f4d57a', '#ffffff'];
  function burst(originX, originY) {
    if (reduced) return;
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483000;pointer-events:none';
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = innerWidth, h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    var ox = originX == null ? w / 2 : originX, oy = originY == null ? h * 0.32 : originY;
    var parts = [], n = w < 600 ? 60 : 100;
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1, v = 5 + Math.random() * 8;
      parts.push({ x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 4 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: COLORS[i % COLORS.length], round: i % 3 === 0 });
    }
    var start = performance.now();
    (function frame(t) {
      var life = (t - start) / 2800;
      ctx.clearRect(0, 0, w, h);
      parts.forEach(function (p) {
        p.vy += 0.22; p.vx *= 0.992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.globalAlpha = Math.max(0, 1 - Math.pow(life, 2.2)); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.s / 2, 0, 6.283); ctx.fill(); } else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        ctx.restore();
      });
      if (life < 1) requestAnimationFrame(frame); else canvas.remove();
    })(start);
  }
  window.NY.burst = burst;

  function firstVisit() {
    var KEY = 'ny-confetti-2027';
    try { if (localStorage.getItem(KEY)) return; localStorage.setItem(KEY, '1'); } catch (e) {}
    setTimeout(function () { burst(); }, 1100);
  }

  // a smaller burst from the button when someone starts booking
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.p27-nudge-btn, .plan-2027 [data-book]');
    if (!a) return;
    var r = a.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top);
  });

  function init() { chip(); firstVisit(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
