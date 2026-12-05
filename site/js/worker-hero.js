/* =========================================================
   KEYLINK TRANSPORT — worker-hero.js
   Cursor-driven worker hero (frames 0-84 @24fps) + soft spot
   ========================================================= */
(function () {
  'use strict';

  // Motion runs frames 0-84 of 168 @24fps (rest is near-static). Face sits at 75% of the video width at frame 0.
  var F0 = 0;
  var F1 = 84;
  var FPS = 24;
  var A = F0 / FPS;
  var B = F1 / FPS;
  var FACE = 0.75;
  var headX = 0;

  var card = document.getElementById('svh');
  var v = document.getElementById('heroWorker');
  var spot = document.getElementById('heroSpot');
  if (!card || !v || !spot) return;

  var isPhone = window.matchMedia('(max-width: 768px)').matches;
  v.poster = isPhone ? 'assets/worker-phone-poster.jpg' : 'assets/worker-turn-v3-poster.jpg';

  // Phones (<=768px, even with a mouse) and touch devices: play once and stop on the last frame (owner 2026-12-01).
  // iPhone shows a blank box when an unplayed video is seeked every frame, so phones never scrub.
  if (isPhone || window.matchMedia('(hover: none)').matches) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; // reduced motion: poster only
    var p = v.play();
    if (p && p.catch) p.catch(function () {}); // autoplay blocked (Low Power Mode): poster stays
    return;
  }

  // Desktop follows the mouse even with Reduce motion on: the motion only happens when the visitor moves the mouse (owner 2026-12-04).
  function measure() {
    var s = v.parentNode.getBoundingClientRect();
    var c = card.getBoundingClientRect();
    var k = Math.max(s.width / 1280, s.height / 720);
    var rw = 1280 * k;
    var px = parseFloat(getComputedStyle(v).objectPosition) / 100;
    if (isNaN(px)) px = 1;
    headX = (s.left - c.left) + FACE * rw - (rw - s.width) * px;
  }

  window.addEventListener('resize', measure, { passive: true });
  v.addEventListener('loadedmetadata', measure);
  measure();

  var touch = false;
  var target = 0;
  var cur = 0;
  var sx = 0;
  var sy = 0;
  var tx = 0;
  var ty = 0;
  var visible = true;
  var lastTime = -1;

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
    }).observe(card);
  }

  window.addEventListener('mousemove', function (e) {
    var r = card.getBoundingClientRect();
    if (headX > 0) {
      target = Math.min(1, Math.max(0, (headX - (e.clientX - r.left)) / headX));
    }
    tx = e.clientX - r.left;
    ty = e.clientY - r.top;
    card.classList.toggle(
      'in',
      e.clientY >= r.top && e.clientY <= r.bottom && e.clientX >= r.left && e.clientX <= r.right
    );
  }, { passive: true });

  card.addEventListener('mouseleave', function () {
    card.classList.remove('in');
  });

  function tick(t) {
    if (touch && visible && !document.hidden) {
      target = (Math.sin(t / 3200 - Math.PI / 2) + 1) / 2; // ~10s ping-pong
    }
    cur += (target - cur) * 0.12;
    sx += (tx - sx) * 0.2;
    sy += (ty - sy) * 0.2;
    spot.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
    if (v.readyState >= 1 && visible && !document.hidden) {
      var nextTime = A + (B - A) * cur;
      if (Math.abs(nextTime - lastTime) > 0.001) {
        v.currentTime = nextTime;
        lastTime = nextTime;
      }
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
