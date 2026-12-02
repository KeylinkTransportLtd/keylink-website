/* ============================================================
   Home Services Selector (>= 769px; Layout C)
   - In-view reveal, tab switching, roving tabindex, inert panels
   - Auto-advance every 2.5s via CSS progress bar, paused on hover/focus/
     off-screen/hidden tab, stopped permanently after manual interaction
   - Syncs aria-hidden + inert between desktop selector and mobile cards
   ============================================================ */
(function () {
  'use strict';

  var sec = document.getElementById('home-services');
  if (!sec) return;

  var sel = sec.querySelector('.svc-sel');
  var grid = sec.querySelector('.svc-grid');
  if (!sel) return;

  var list = sel.querySelector('[role="tablist"]');
  var tabs = list ? Array.prototype.slice.call(list.querySelectorAll('[role="tab"]')) : [];
  if (!list || !tabs.length) return;

  var panels = tabs.map(function (t) {
    return document.getElementById(t.getAttribute('aria-controls'));
  });
  var videos = Array.prototype.slice.call(sel.querySelectorAll('.svc-sel__media video'));

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mqDesktop = window.matchMedia('(min-width: 769px)');

  /* ---- Orchestrated in-view reveal ---- */
  if (reduced || !('IntersectionObserver' in window)) {
    sec.classList.add('is-in');
  } else {
    var revealIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          sec.classList.add('is-in');
          revealIo.disconnect();
        }
      });
    }, { threshold: 0.15 });
    revealIo.observe(sec);
  }

  /* ---- Reduced motion: show poster frames only, no playback ---- */
  if (reduced) {
    videos.forEach(function (v) {
      try {
        v.removeAttribute('autoplay');
        v.autoplay = false;
        v.pause();
        if (v.currentTime > 0) v.load();
      } catch (e) {}
    });
  }

  function nudgeVideos() {
    if (reduced || !mqDesktop.matches) return;
    videos.forEach(function (v) {
      if (v.paused) {
        v.play().catch(function () {});
      }
    });
  }

  function pauseVideos() {
    videos.forEach(function (v) {
      try {
        if (!v.paused) v.pause();
      } catch (e) {}
    });
  }

  function select(index, focus) {
    tabs.forEach(function (t, j) {
      var on = index === j;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (panels[j]) {
        panels[j].classList.toggle('is-active', on);
        panels[j].inert = !on;
      }
      var desc = t.querySelector('.svc-sel__more > span');
      if (desc) {
        if (on) desc.removeAttribute('aria-hidden');
        else desc.setAttribute('aria-hidden', 'true');
      }
    });
    if (focus) tabs[index].focus();
    /* Keep hidden panel clips playing without touching currentTime */
    nudgeVideos();
  }

  var auto = {
    stopped: reduced,
    hover: false,
    focus: false,
    inView: false,
    hidden: document.hidden,
    desktop: mqDesktop.matches
  };

  function applyAuto() {
    if (auto.stopped || !auto.desktop) {
      list.removeAttribute('data-auto');
      return;
    }
    var paused = auto.hover || auto.focus || !auto.inView || auto.hidden;
    list.setAttribute('data-auto', paused ? 'paused' : 'on');
  }

  function stopAuto() {
    auto.stopped = true;
    applyAuto();
  }

  function current() {
    return tabs.findIndex(function (t) {
      return t.getAttribute('aria-selected') === 'true';
    });
  }

  function syncBreakpoint() {
    var isDesktop = mqDesktop.matches;
    auto.desktop = isDesktop;
    if (isDesktop) {
      sel.removeAttribute('aria-hidden');
      sel.inert = false;
      if (grid) {
        grid.setAttribute('aria-hidden', 'true');
        grid.inert = true;
      }
      nudgeVideos();
    } else {
      sel.setAttribute('aria-hidden', 'true');
      sel.inert = true;
      if (grid) {
        grid.removeAttribute('aria-hidden');
        grid.inert = false;
      }
      pauseVideos();
    }
    applyAuto();
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      stopAuto();
      select(i);
    });
    t.addEventListener('keydown', function (e) {
      var next = null;
      var k = e.key;
      if (k === 'ArrowDown' || k === 'ArrowRight') next = (i + 1) % tabs.length;
      else if (k === 'ArrowUp' || k === 'ArrowLeft') next = (i + tabs.length - 1) % tabs.length;
      else if (k === 'Home') next = 0;
      else if (k === 'End') next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        stopAuto();
        select(next, true);
      }
    });
    t.addEventListener('animationend', function (e) {
      if (
        e.animationName === 'svcTabProgress' &&
        e.target === t &&
        t.getAttribute('aria-selected') === 'true' &&
        !auto.stopped &&
        auto.desktop &&
        list.getAttribute('data-auto') === 'on'
      ) {
        var idx = current();
        select((idx + 1) % tabs.length);
      }
    });
  });

  if (!reduced) {
    if (window.matchMedia('(hover: hover)').matches) {
      sec.addEventListener('pointerenter', function () {
        auto.hover = true;
        applyAuto();
      });
      sec.addEventListener('pointerleave', function () {
        auto.hover = false;
        applyAuto();
      });
    }
    sec.addEventListener('focusin', function (e) {
      if (e.target && e.target.closest('[role="tab"],[role="tabpanel"]')) {
        auto.focus = true;
        applyAuto();
      }
    });
    sec.addEventListener('focusout', function (e) {
      if (!e.relatedTarget || !e.relatedTarget.closest('[role="tab"],[role="tabpanel"]')) {
        auto.focus = false;
        applyAuto();
      }
    });
    document.addEventListener('visibilitychange', function () {
      auto.hidden = document.hidden;
      applyAuto();
    });
    if ('IntersectionObserver' in window) {
      var autoIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          auto.inView = entry.isIntersecting;
          applyAuto();
        });
      }, { threshold: 0.3 });
      autoIo.observe(sec);
    } else {
      auto.inView = true;
    }
  }

  if (mqDesktop.addEventListener) {
    mqDesktop.addEventListener('change', syncBreakpoint);
  } else if (mqDesktop.addListener) {
    mqDesktop.addListener(syncBreakpoint);
  }

  syncBreakpoint();
})();
