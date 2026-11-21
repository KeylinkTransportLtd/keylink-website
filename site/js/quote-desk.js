/* =========================================================
   KEYLINK TRANSPORT — quote-desk.js
   Interactive Quote Desk console + mobile 4-stage stepper
   ========================================================= */
(function () {
  'use strict';

  var desk = document.querySelector('[data-desk]');
  if (!desk) return;

  var matchBox = desk.querySelector('[data-match]');
  var svg = matchBox.querySelector('.match__beams');
  var hub = matchBox.querySelector('[data-hub]');
  var hubSub = matchBox.querySelector('[data-hub-sub]');
  var matchStatus = desk.querySelector('[data-match-status]');
  var compStatus = desk.querySelector('[data-comp-status]');
  var destEl = desk.querySelector('[data-dest]');
  var distEl = desk.querySelector('[data-dist]');
  var corridorPill = desk.querySelector('[data-corridor-pill]');
  var corridorText = desk.querySelector('[data-corridor-text]');
  var specsEl = desk.querySelector('[data-specs]');
  var outQuote = desk.querySelector('[data-out="quote"]');
  var outTrack = desk.querySelector('[data-out="track"]');
  var loadPanel = desk.querySelector('[data-panel="load"]');
  var matchPanel = desk.querySelector('[data-panel="match"]');
  var compPanel = desk.querySelector('[data-panel="comp"]');
  var outPanel = desk.querySelector('[data-panel="out"]');
  var stagePanels = [loadPanel, matchPanel, compPanel, outPanel];
  var mSteps = [].slice.call(desk.querySelectorAll('[data-m-step]'));
  var mDestEl = desk.querySelector('[data-m-dest]');
  var mDistEl = desk.querySelector('[data-m-dist]');
  var rmEquipEl = desk.querySelector('[data-rm-equip]');
  var rmCompEl = desk.querySelector('[data-rm-comp]');
  var tabs = [].slice.call(desk.querySelectorAll('[data-lane]'));
  var rows = {
    dryvan: matchBox.querySelector('[data-carrier="dryvan"]'),
    reefer: matchBox.querySelector('[data-carrier="reefer"]'),
    straight: matchBox.querySelector('[data-carrier="straight"]')
  };
  var compItems = {};
  desk.querySelectorAll('[data-comp]').forEach(function (el) {
    compItems[el.getAttribute('data-comp')] = el;
  });

  var LANES = [
    {
      dest: 'California',
      dist: '~1,920 km',
      corridor: 'Cross-border I-5 corridor',
      isBorder: true,
      carrier: 'reefer',
      hubLabel: 'Reefer lane locked',
      mobileHide: 'straight',
      rmEquip: '53-foot reefer \u00B7 -25\u00B0C to +15\u00B0C',
      rmCompHtml: '<abbr class="acr">USDOT</abbr> <span class="num">2832041</span> &middot; <abbr class="acr">MC</abbr> <span class="num">946449</span> &middot; <span class="num">$750K</span> <abbr class="acr">ICBC</abbr> &middot; <abbr class="acr">FAST</abbr> &middot; Customs &middot; <abbr class="acr">FSMA</abbr>',
      specs: [
        { k: 'Equipment', v: '53-foot reefer', cls: 'num' },
        { k: 'Temperature', v: '-25\u00B0C to +15\u00B0C \u00B7 Pre\u2011cooled', cls: 'num', reefer: true },
        { k: 'Freight', v: 'Produce & seafood' },
        { k: 'Drops', v: 'Single or multiple drops' }
      ],
      checks: ['usdot', 'mc', 'icbc', 'fast', 'customs', 'fsma']
    },
    {
      dest: 'Toronto',
      dist: '~4,400 km',
      corridor: 'National long-haul corridor',
      isBorder: false,
      carrier: 'dryvan',
      hubLabel: 'Dry van lane locked',
      mobileHide: 'straight',
      rmEquip: '53-foot dry van \u00B7 20\u201326 pallets',
      rmCompHtml: '<abbr class="acr">USDOT</abbr> <span class="num">2832041</span> &middot; <abbr class="acr">MC</abbr> <span class="num">946449</span> &middot; <span class="num">$750K</span> <abbr class="acr">ICBC</abbr> insured',
      specs: [
        { k: 'Equipment', v: '53-foot dry van', cls: 'num' },
        { k: 'Pallets', v: '20\u201326 pallets', cls: 'num' },
        { k: 'Loading', v: 'No co-loading' },
        { k: 'Drops', v: 'Single or multiple drops' }
      ],
      checks: ['usdot', 'mc', 'icbc']
    },
    {
      dest: 'Seattle',
      dist: '~230 km',
      corridor: 'Border run via Peace Arch',
      isBorder: true,
      carrier: 'straight',
      hubLabel: 'Straight truck locked',
      mobileHide: 'reefer',
      rmEquip: 'Straight truck \u00B7 5 & 10 ton \u00B7 Railgates',
      rmCompHtml: '<abbr class="acr">USDOT</abbr> <span class="num">2832041</span> &middot; <abbr class="acr">MC</abbr> <span class="num">946449</span> &middot; <span class="num">$750K</span> <abbr class="acr">ICBC</abbr> &middot; <abbr class="acr">FAST</abbr> &middot; Customs',
      specs: [
        { k: 'Equipment', v: 'Straight truck' },
        { k: 'Capacity', v: '5 & 10 ton', cls: 'num' },
        { k: 'Lift', v: 'Railgates & tailgates' },
        { k: 'Service', v: 'Local & long haul' }
      ],
      checks: ['usdot', 'mc', 'icbc', 'fast', 'customs']
    },
    {
      dest: 'Alberta',
      dist: '~970 km',
      corridor: 'Trans-Canada domestic run',
      isBorder: false,
      carrier: 'reefer',
      hubLabel: 'Reefer lane locked',
      mobileHide: 'dryvan',
      rmEquip: '53-foot reefer \u00B7 -25\u00B0C to +15\u00B0C',
      rmCompHtml: '<abbr class="acr">USDOT</abbr> <span class="num">2832041</span> &middot; <abbr class="acr">MC</abbr> <span class="num">946449</span> &middot; <span class="num">$750K</span> <abbr class="acr">ICBC</abbr> &middot; <abbr class="acr">FSMA</abbr>-trained',
      specs: [
        { k: 'Equipment', v: '53-foot reefer', cls: 'num' },
        { k: 'Temperature', v: '-25\u00B0C to +15\u00B0C \u00B7 Pre\u2011cooled', cls: 'num', reefer: true },
        { k: 'Freight', v: 'Nursery stock & frozen goods' },
        { k: 'Drops', v: 'Single or multiple drops' }
      ],
      checks: ['usdot', 'mc', 'icbc', 'fsma']
    }
  ];

  var ORDER = ['dryvan', 'reefer', 'straight'];
  var ALL_COMPS = ['usdot', 'mc', 'icbc', 'fast', 'customs', 'fsma'];
  var NS = 'http://www.w3.org/2000/svg';
  var TEAL = '#22a092';
  var GOLD = '#F0A820';
  var MINT = '#7fe3d4';
  var LEN = 0.36;

  var DESKTOP_TIMINGS = {
    cycle: 10.4,
    matchStart: 1.05,
    checkBase: 1.12,
    checkStep: 0.28,
    resolveBase: 2.15,
    hubLock: 2.85,
    beamLoopStart: 3.15,
    compStart: 3.35,
    tickBase: 3.45,
    tickStep: 0.22,
    quoteAt: 5.4,
    trackAt: 5.85,
    reduceT: 7.2
  };
  var MOBILE_TIMINGS = {
    cycle: 12.6,
    bounds: [0, 2.6, 5.9, 8.7, 12.6],
    stageStart: [0.05, 2.65, 5.95, 8.75],
    stageSettled: [1.2, 5.72, 7.6, 10.5],
    matchStart: 2.6,
    checkBase: 2.85,
    checkStep: 0.25,
    resolveBase: 3.85,
    hubLock: 4.55,
    beamLoopStart: 4.75,
    compStart: 5.9,
    tickBase: 6.1,
    tickStep: 0.24,
    quoteAt: 8.8,
    trackAt: 9.2,
    reduceT: 10.5
  };

  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mobileQuery = window.matchMedia('(max-width: 768px)');
  var reduce = reduceQuery.matches;
  var isMobile = mobileQuery.matches;
  var mobileManualStage = -1;

  function getTimings() {
    return isMobile ? MOBILE_TIMINGS : DESKTOP_TIMINGS;
  }

  function svgEl(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  var defs = svgEl('defs', {});
  var glowFilter = svgEl('filter', { id: 'qd-beam-glow', filterUnits: 'userSpaceOnUse', x: -2000, y: -2000, width: 6000, height: 6000 });
  glowFilter.appendChild(svgEl('feGaussianBlur', { stdDeviation: 3 }));
  defs.appendChild(glowFilter);
  svg.appendChild(defs);

  var BEAMS_SPEC = {
    dryvan: { cw: 26, cs: -18 },
    reefer: { cw: 0, cs: 0 },
    straight: { cw: -26, cs: 18 }
  };

  var beams = ORDER.map(function (key, idx) {
    var g = svgEl('linearGradient', { id: 'qd-beam-g' + idx, gradientUnits: 'userSpaceOnUse' });
    g.appendChild(svgEl('stop', { offset: '0%', 'stop-color': TEAL, 'stop-opacity': 0 }));
    g.appendChild(svgEl('stop', { offset: '35%', 'stop-color': TEAL }));
    g.appendChild(svgEl('stop', { offset: '100%', 'stop-color': GOLD }));
    defs.appendChild(g);

    var rest = svgEl('path', { class: 'beam-rest' });
    var glow = svgEl('path', { class: 'beam-glow', stroke: 'url(#qd-beam-g' + idx + ')', filter: 'url(#qd-beam-glow)', pathLength: 1 });
    var pulse = svgEl('path', { class: 'beam-pulse', stroke: 'url(#qd-beam-g' + idx + ')', pathLength: 1 });
    svg.appendChild(rest);
    svg.appendChild(glow);
    svg.appendChild(pulse);

    return {
      key: key,
      from: rows[key],
      to: hub,
      cw: BEAMS_SPEC[key].cw,
      cs: BEAMS_SPEC[key].cs,
      g: g,
      rest: rest,
      glow: glow,
      pulse: pulse,
      len: 0,
      visible: true,
      a: [0, 0],
      z: [0, 0]
    };
  });

  function boxOffsets(node) {
    var x = 0;
    var y = 0;
    var n = node;
    while (n && n !== matchBox) {
      x += n.offsetLeft;
      y += n.offsetTop;
      n = n.offsetParent;
    }
    return { x: x, y: y, w: node.offsetWidth, h: node.offsetHeight };
  }

  function layout() {
    var stacked = getComputedStyle(matchBox).getPropertyValue('--stacked').trim() === '1';
    svg.setAttribute('viewBox', '0 0 ' + matchBox.offsetWidth + ' ' + matchBox.offsetHeight);
    var hb = boxOffsets(hub);
    beams.forEach(function (b) {
      if (b.from.offsetWidth === 0 || b.from.offsetHeight === 0 || b.to.offsetWidth === 0) {
        b.visible = false;
        b.rest.style.display = 'none';
        b.glow.style.display = 'none';
        b.pulse.style.display = 'none';
        return;
      }
      b.visible = true;
      b.rest.style.display = '';
      b.glow.style.display = '';
      b.pulse.style.display = '';

      var fb = boxOffsets(b.from);
      var a = stacked
        ? [fb.x + fb.w / 2, fb.y + fb.h - 10]
        : [fb.x + fb.w - (isMobile ? 8 : 12), fb.y + fb.h / 2];
      var z = stacked
        ? [hb.x + hb.w / 2, hb.y + 14]
        : [hb.x + (isMobile ? 8 : 14), hb.y + hb.h / 2];

      var dx = z[0] - a[0];
      var dy = z[1] - a[1];
      var l = Math.hypot(dx, dy) || 1;
      var c = stacked ? b.cs : (isMobile ? (a[1] < z[1] ? 10 : -10) : b.cw);
      var cx = (a[0] + z[0]) / 2 + (dy / l) * c;
      var cy = (a[1] + z[1]) / 2 - (dx / l) * c;
      var d = 'M ' + a[0].toFixed(1) + ',' + a[1].toFixed(1) + ' Q ' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + z[0].toFixed(1) + ',' + z[1].toFixed(1);
      b.rest.setAttribute('d', d);
      b.glow.setAttribute('d', d);
      b.pulse.setAttribute('d', d);
      b.len = b.rest.getTotalLength();
      b.a = a;
      b.z = z;
    });
    renderAt(currentLane, currentT);
  }

  function setGrad(b, p, q, headColor) {
    b.g.setAttribute('x1', p.x);
    b.g.setAttribute('y1', p.y);
    b.g.setAttribute('x2', q.x);
    b.g.setAttribute('y2', q.y);
    b.g.lastChild.setAttribute('stop-color', headColor);
  }

  function easeInOut(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }

  function renderSpecDOM(lane) {
    destEl.textContent = lane.dest;
    distEl.textContent = lane.dist;
    corridorText.textContent = lane.corridor;
    corridorPill.setAttribute('data-border', lane.isBorder ? 'true' : 'false');
    if (mDestEl) mDestEl.textContent = lane.dest;
    if (mDistEl) mDistEl.textContent = lane.dist;
    if (rmEquipEl) rmEquipEl.textContent = lane.rmEquip;
    if (rmCompEl) rmCompEl.innerHTML = lane.rmCompHtml;

    specsEl.innerHTML = '';
    lane.specs.forEach(function (sp) {
      var box = document.createElement('div');
      box.className = 'spec';
      if (sp.reefer) box.setAttribute('data-reefer', 'true');
      var k = document.createElement('span');
      k.className = 'spec__k';
      k.textContent = sp.k;
      var v = document.createElement('span');
      v.className = 'spec__v' + (sp.cls ? ' ' + sp.cls : '');
      v.textContent = sp.v;
      box.appendChild(k);
      box.appendChild(v);
      specsEl.appendChild(box);
    });

    ORDER.forEach(function (key) {
      rows[key].classList.toggle('is-mobile-hide', key === lane.mobileHide);
    });
    ALL_COMPS.forEach(function (key) {
      var active = lane.checks.indexOf(key) !== -1;
      compItems[key].classList.toggle('is-na', !active);
    });
    tabs.forEach(function (btn, idx) {
      btn.setAttribute('aria-selected', idx === currentLane ? 'true' : 'false');
    });
    layout();
  }

  function setBadge(row, state) {
    row.setAttribute('data-state', state);
    var badge = row.querySelector('[data-badge]');
    if (state === 'matched') {
      badge.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>Matched';
    } else if (state === 'checking') {
      badge.innerHTML = '<span class="carrier-badge__dot" aria-hidden="true"></span>Checking';
    } else if (state === 'skipped') {
      badge.textContent = 'Skipped';
    } else {
      badge.textContent = 'Queued';
    }
  }

  var currentLane = 0;
  var currentT = reduce ? getTimings().reduceT : 0;

  function activeMobileStage(t) {
    if (reduce) return mobileManualStage >= 0 ? mobileManualStage : 3;
    var b = MOBILE_TIMINGS.bounds;
    if (t < b[1]) return 0;
    if (t < b[2]) return 1;
    if (t < b[3]) return 2;
    return 3;
  }

  function renderAt(laneIdx, t) {
    var lane = LANES[laneIdx];
    var tm = getTimings();
    var isFinal = reduce || t >= tm.quoteAt;
    desk.classList.toggle('is-reduced', reduce);

    // Mobile in-place 4-stage deck + stepper progress
    var stageIdx = activeMobileStage(t);
    var bounds = MOBILE_TIMINGS.bounds;
    stagePanels.forEach(function (panel, idx) {
      panel.setAttribute('data-m-pos', idx === stageIdx ? 'active' : (idx < stageIdx ? 'past' : 'next'));
    });
    mSteps.forEach(function (btn, idx) {
      var st = idx < stageIdx ? 'done' : (idx === stageIdx ? 'active' : 'todo');
      btn.setAttribute('data-step-state', st);
      btn.setAttribute('aria-selected', idx === stageIdx ? 'true' : 'false');
      var fill = btn.querySelector('.m-step__fill');
      if (fill) {
        var frac = idx < stageIdx ? 1 : (idx > stageIdx ? 0 : (reduce ? 1 : clamp01((t - bounds[idx]) / (bounds[idx + 1] - bounds[idx]))));
        fill.style.transform = 'scaleX(' + frac.toFixed(3) + ')';
      }
    });

    // Stage 1: Load Request
    loadPanel.classList.toggle('is-active', t >= 0 || reduce);

    // Stage 2: Partner-Carrier Matching
    var matchActive = reduce || t >= tm.matchStart;
    matchPanel.classList.toggle('is-active', matchActive);

    ORDER.forEach(function (key, i) {
      var checkStart = tm.checkBase + i * tm.checkStep;
      var resolveAt = tm.resolveBase + i * tm.checkStep;
      var state = 'queued';
      if (reduce || t >= resolveAt) {
        state = key === lane.carrier ? 'matched' : 'skipped';
      } else if (t >= checkStart) {
        state = 'checking';
      }
      setBadge(rows[key], state);
    });

    var hubLocked = reduce || t >= tm.hubLock;
    hub.classList.toggle('is-locked', hubLocked);
    if (hubLocked) {
      hubSub.textContent = lane.hubLabel;
      matchStatus.textContent = 'Partner matched';
      matchStatus.className = 'stage-status is-ok';
    } else if (t >= tm.matchStart) {
      hubSub.textContent = 'Matching network\u2026';
      matchStatus.textContent = isMobile ? 'Checking lane' : 'Checking lane & equipment';
      matchStatus.className = 'stage-status is-live';
    } else {
      hubSub.textContent = 'Quote desk';
      matchStatus.textContent = 'Queued';
      matchStatus.className = 'stage-status';
    }

    // Beams
    beams.forEach(function (b, i) {
      if (!b.visible) return;
      var isWinner = b.key === lane.carrier;
      var resolved = reduce || t >= (tm.resolveBase + i * tm.checkStep);
      b.rest.classList.toggle('is-matched', resolved && isWinner);
      b.rest.classList.toggle('is-skipped', resolved && !isWinner);

      if (reduce) {
        b.pulse.style.strokeDasharray = isWinner ? 'none' : '0.36 3';
        b.pulse.style.strokeDashoffset = 0;
        b.pulse.style.opacity = isWinner ? 0.72 : 0;
        b.glow.style.opacity = 0;
        if (isWinner) setGrad(b, { x: b.a[0], y: b.a[1] }, { x: b.z[0], y: b.z[1] }, MINT);
        return;
      }

      b.pulse.style.strokeDasharray = '0.36 3';
      var probeStart = tm.checkBase + i * tm.checkStep;
      var probeDur = 1.1;
      var activeLocal = -1;
      var headColor = GOLD;

      if (t >= probeStart && t <= probeStart + probeDur) {
        activeLocal = (t - probeStart) / probeDur;
        headColor = isWinner ? MINT : GOLD;
      } else if (isWinner && t > tm.beamLoopStart) {
        var loopPos = (t - tm.beamLoopStart) % 2.9;
        if (loopPos <= 1.85) {
          activeLocal = loopPos / 1.85;
          headColor = MINT;
        }
      }

      if (activeLocal >= 0 && activeLocal <= 1 && b.len > 0) {
        var head = easeInOut(activeLocal) * (1 + LEN);
        var tail = head - LEN;
        b.pulse.style.strokeDashoffset = -tail;
        b.glow.style.strokeDashoffset = -tail;
        b.pulse.style.opacity = isWinner ? 1 : 0.72;
        b.glow.style.opacity = isWinner ? 0.55 : 0.25;
        setGrad(
          b,
          b.rest.getPointAtLength(clamp01(tail) * b.len),
          b.rest.getPointAtLength(clamp01(head) * b.len),
          headColor
        );
      } else {
        b.pulse.style.opacity = 0;
        b.glow.style.opacity = 0;
      }
    });

    // Stage 3: Compliance Checklist
    var compActive = reduce || t >= tm.compStart;
    compPanel.classList.toggle('is-active', compActive);
    var activeIdx = 0;
    var checkedCount = 0;
    ALL_COMPS.forEach(function (key) {
      var el = compItems[key];
      if (lane.checks.indexOf(key) === -1) {
        el.setAttribute('data-state', 'na');
        return;
      }
      var tickAt = tm.tickBase + activeIdx * tm.tickStep;
      activeIdx++;
      if (reduce || t >= tickAt) {
        el.setAttribute('data-state', 'checked');
        checkedCount++;
      } else {
        el.setAttribute('data-state', 'pending');
      }
    });

    if (reduce || checkedCount === lane.checks.length) {
      compStatus.textContent = 'Verified';
      compStatus.className = 'stage-status is-ok';
    } else if (t >= tm.compStart) {
      compStatus.textContent = 'Verifying authority';
      compStatus.className = 'stage-status is-live';
    } else {
      compStatus.textContent = 'Waiting on match';
      compStatus.className = 'stage-status';
    }

    // Stage 4: Result + Tracking Hand-Off
    outQuote.classList.toggle('is-ready', isFinal);
    outTrack.classList.toggle('is-ready', reduce || t >= tm.trackAt);
  }

  var switchTimer = 0;
  function selectLane(idx, timeSec, animateSwitch) {
    currentLane = ((idx % LANES.length) + LANES.length) % LANES.length;
    currentT = typeof timeSec === 'number' ? timeSec : (reduce ? getTimings().reduceT : 0);
    if (animateSwitch && !reduce) {
      clearTimeout(switchTimer);
      desk.classList.add('is-switching');
      switchTimer = setTimeout(function () {
        renderSpecDOM(LANES[currentLane]);
        renderAt(currentLane, currentT);
        desk.classList.remove('is-switching');
      }, 150);
    } else {
      desk.classList.remove('is-switching');
      renderSpecDOM(LANES[currentLane]);
      renderAt(currentLane, currentT);
    }
  }

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = parseInt(btn.getAttribute('data-lane'), 10);
      mobileManualStage = reduce ? 3 : -1;
      selectLane(idx, reduce ? getTimings().reduceT : 0.05, false);
      sync();
    });
  });

  mSteps.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var stepIdx = parseInt(btn.getAttribute('data-m-step'), 10);
      if (reduce) {
        mobileManualStage = stepIdx;
        renderAt(currentLane, getTimings().reduceT);
      } else {
        mobileManualStage = -1;
        currentT = MOBILE_TIMINGS.stageStart[stepIdx] || 0.05;
        renderAt(currentLane, currentT);
        sync();
      }
      if (stepIdx === 1) layout();
    });
  });

  // Playback loop (only runs while visible on screen, tab active, and motion allowed)
  var raf = 0;
  var lastTs = 0;
  var onScreen = false;

  function tick(ts) {
    if (lastTs) {
      var dt = Math.min((ts - lastTs) / 1000, 0.1);
      currentT += dt;
      if (currentT >= getTimings().cycle) {
        selectLane(currentLane + 1, 0, true);
      } else {
        renderAt(currentLane, currentT);
      }
    }
    lastTs = ts;
    raf = requestAnimationFrame(tick);
  }

  function sync() {
    var shouldRun = onScreen && !document.hidden && !reduce;
    desk.classList.toggle('is-paused', !shouldRun);
    if (shouldRun && !raf) {
      lastTs = 0;
      raf = requestAnimationFrame(tick);
    } else if (!shouldRun && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[entries.length - 1].isIntersecting;
      sync();
    }).observe(desk);
  } else {
    onScreen = true;
  }

  document.addEventListener('visibilitychange', sync);
  if ('ResizeObserver' in window) {
    new ResizeObserver(layout).observe(matchBox);
  } else {
    window.addEventListener('resize', layout, { passive: true });
  }
  window.addEventListener('load', layout);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(layout);
  }

  if (typeof reduceQuery.addEventListener === 'function') {
    reduceQuery.addEventListener('change', function (e) {
      reduce = e.matches;
      mobileManualStage = -1;
      if (reduce) {
        currentT = getTimings().reduceT;
        renderAt(currentLane, currentT);
      }
      sync();
    });
  }

  if (typeof mobileQuery.addEventListener === 'function') {
    mobileQuery.addEventListener('change', function (e) {
      isMobile = e.matches;
      mobileManualStage = -1;
      if (reduce) currentT = getTimings().reduceT;
      else currentT = Math.min(currentT, getTimings().cycle - 0.05);
      layout();
    });
  }

  // Initial setup
  selectLane(0, reduce ? getTimings().reduceT : 0, false);
  sync();

  // QA hook for deterministic frame capture & geometry verification
  window.__desk = {
    setState: function (laneIdx, timeSec) {
      reduce = false;
      mobileManualStage = -1;
      cancelAnimationFrame(raf);
      raf = 0;
      selectLane(laneIdx, timeSec, false);
      layout();
    },
    setMobileStage: function (laneIdx, stageIdx) {
      var s = Math.max(0, Math.min(3, stageIdx | 0));
      reduce = false;
      mobileManualStage = -1;
      cancelAnimationFrame(raf);
      raf = 0;
      selectLane(laneIdx, MOBILE_TIMINGS.stageSettled[s], false);
      layout();
    },
    setReduced: function (enabled) {
      reduce = !!enabled;
      mobileManualStage = -1;
      if (reduce) currentT = getTimings().reduceT;
      renderAt(currentLane, currentT);
      sync();
    },
    pause: function () {
      cancelAnimationFrame(raf);
      raf = 0;
      desk.classList.add('is-paused');
    },
    resume: function () {
      reduce = reduceQuery.matches;
      sync();
    },
    layout: layout,
    metrics: function () {
      var boxRect = matchBox.getBoundingClientRect();
      var hubRect = hub.getBoundingClientRect();
      var beamStats = beams.map(function (b) {
        if (!b.visible) return { key: b.key, visible: false };
        var fromRect = b.from.getBoundingClientRect();
        var p0 = b.rest.getPointAtLength(0);
        var p1 = b.rest.getPointAtLength(b.len);
        return {
          key: b.key,
          visible: true,
          len: b.len,
          startInFrom:
            p0.x >= fromRect.left - boxRect.left - 1 &&
            p0.x <= fromRect.right - boxRect.left + 1 &&
            p0.y >= fromRect.top - boxRect.top - 1 &&
            p0.y <= fromRect.bottom - boxRect.top + 1,
          endInHub:
            p1.x >= hubRect.left - boxRect.left - 1 &&
            p1.x <= hubRect.right - boxRect.left + 1 &&
            p1.y >= hubRect.top - boxRect.top - 1 &&
            p1.y <= hubRect.bottom - boxRect.top + 1
        };
      });
      return {
        lane: currentLane,
        time: currentT,
        activeStage: activeMobileStage(currentT),
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        deskHeight: desk.offsetHeight,
        beams: beamStats
      };
    }
  };
})();
