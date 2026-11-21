(function () {
  'use strict';

  const deck = document.querySelector('.svc-deck');
  const ticker = document.querySelector('.trust-ticker');
  if (!deck || !ticker || !('IntersectionObserver' in window)) return;

  const phone = matchMedia('(max-width: 768px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = deck.querySelector('.svc-deck__stage');
  const cards = [...stage.children];
  const bars = [...deck.querySelectorAll('.svc-deck__bar')];
  const links = cards.map(card => card.querySelector('.svc-deck__link'));
  const media = cards.map(card => card.querySelector('.svc-deck__media'));
  const videos = media.map(frame => frame.querySelector('video'));
  const count = deck.querySelector('.svc-deck__count b');
  const [previousButton, nextButton] = deck.querySelectorAll('.svc-deck__nav button');
  const size = cards.length;

  let active = 0;
  let interacted = false;
  let deckInView = false;
  let transitionTimer = 0;
  let drag = null;
  let suppressClickUntil = 0;
  const frameInView = media.map(() => false);
  const wrap = index => (index + size) % size;
  const depth = index => wrap(index - active);
  const auto = () => phone.matches && !reduced.matches && !interacted;
  const onScreen = () => phone.matches && !document.hidden;

  function wantsVideo(index) {
    return onScreen() && !reduced.matches && index === active && frameInView[index];
  }

  function syncMedia() {
    videos.forEach((video, index) => {
      if (!wantsVideo(index)) {
        video.pause();
        media[index].classList.remove('is-playing');
      }
    });
    if (!wantsVideo(active)) return;

    const video = videos[active];
    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    if (video.paused) video.play().catch(() => {});
  }

  videos.forEach((video, index) => {
    video.addEventListener('playing', () => {
      if (!wantsVideo(index)) {
        video.pause();
        return;
      }
      video.classList.add('has-played');
      media[index].classList.add('is-playing');
    });
    video.addEventListener('pause', () => media[index].classList.remove('is-playing'));
  });

  function syncProgress() {
    deck.classList.toggle('is-off', !onScreen() || !deckInView);
    bars.forEach((bar, index) => {
      bar.classList.toggle('is-running', auto() && index === active);
      bar.classList.toggle('is-done', auto() && index < active);
    });
  }

  function stopAuto() {
    if (interacted) return;
    interacted = true;
    syncProgress();
  }

  function place(card, position, lift = 0) {
    const distance = Math.max(0, position - lift);
    card.style.transform = `translate3d(0,${15 * distance}px,0) scale(${1 - .06 * distance})`;
    card.style.zIndex = size - position;
    card.style.setProperty('--deck-dim', .2 * distance);
  }

  function positionCards(animate) {
    cards.forEach((card, index) => {
      card.classList.toggle('is-moving', animate);
      card.style.opacity = 1;
      place(card, depth(index));
    });
  }

  function settle(animate) {
    positionCards(animate);
    cards.forEach((card, index) => {
      const current = index === active;
      card.toggleAttribute('inert', !current);
      links[index].tabIndex = current ? 0 : -1;
      if (current) card.removeAttribute('aria-hidden');
      else card.setAttribute('aria-hidden', 'true');
      if (current) bars[index].setAttribute('aria-current', 'true');
      else bars[index].removeAttribute('aria-current');
    });
    count.textContent = active + 1;
    syncProgress();
    syncMedia();
  }

  const offLeft = () => `translate3d(-${stage.clientWidth + 60}px,0,0) rotate(-9deg)`;

  function select(index, pulledIn = false) {
    if (transitionTimer || drag || index === active) return;
    const leaving = cards[active];
    const incoming = cards[index];
    const backwards = depth(index) > 1;
    const animate = !reduced.matches;
    if (leaving.contains(document.activeElement)) bars[index].focus({ preventScroll: true });

    if (animate && backwards && !pulledIn) {
      incoming.classList.remove('is-moving');
      incoming.style.transform = offLeft();
      incoming.getBoundingClientRect();
    }

    active = index;
    settle(animate);
    if (!animate) return;

    if (backwards) {
      incoming.style.zIndex = size + 1;
      transitionTimer = window.setTimeout(() => {
        place(incoming, 0);
        transitionTimer = 0;
      }, 420);
    } else {
      leaving.style.zIndex = size + 1;
      leaving.style.setProperty('--deck-dim', 0);
      leaving.style.transform = offLeft();
      transitionTimer = window.setTimeout(() => {
        leaving.classList.remove('is-moving');
        leaving.style.opacity = 0;
        place(leaving, size - 1);
        leaving.getBoundingClientRect();
        leaving.classList.add('is-moving');
        leaving.style.opacity = 1;
        transitionTimer = 0;
      }, 380);
    }
  }

  bars.forEach((bar, index) => bar.addEventListener('click', () => {
    stopAuto();
    select(index);
  }));
  previousButton.addEventListener('click', () => {
    stopAuto();
    select(wrap(active - 1));
  });
  nextButton.addEventListener('click', () => {
    stopAuto();
    select(wrap(active + 1));
  });
  deck.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    let target;
    switch (event.key) {
      case 'ArrowLeft': target = wrap(active - 1); break;
      case 'ArrowRight': target = wrap(active + 1); break;
      case 'Home': target = 0; break;
      case 'End': target = size - 1; break;
      default: return;
    }
    event.preventDefault();
    stopAuto();
    select(target);
    if (bars.includes(event.target)) bars[active].focus();
  });
  deck.addEventListener('animationend', event => {
    if (event.animationName === 'svcDeckProgress' && auto() && deckInView && onScreen()) {
      select(wrap(active + 1));
    }
  });
  deck.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') stopAuto();
  });

  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || transitionTimer) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, t: event.timeStamp, dx: 0, vx: 0, locked: false };
    suppressClickUntil = 0;
  });
  stage.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.locked) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      drag.locked = true;
      stage.setPointerCapture(event.pointerId);
      stopAuto();
    }
    drag.vx = (dx - drag.dx) / Math.max(1, event.timeStamp - drag.t);
    drag.dx = dx;
    drag.t = event.timeStamp;

    if (reduced.matches) return;
    const front = cards[active];
    const last = cards[wrap(active - 1)];
    const travel = stage.clientWidth + 60;
    positionCards(false);
    if (dx <= 0) {
      const lift = Math.min(1, -dx / (stage.clientWidth * .55));
      front.style.transform = `translate3d(${dx}px,0,0) rotate(${dx * .035}deg)`;
      cards.forEach((card, index) => {
        if (card !== front) place(card, depth(index), lift);
      });
    } else {
      const x = Math.min(0, -travel + dx * 1.35);
      last.style.zIndex = size + 1;
      last.style.setProperty('--deck-dim', 0);
      last.style.transform = `translate3d(${x}px,0,0) rotate(${9 * x / travel}deg)`;
      front.style.transform = `translate3d(${dx * .12}px,0,0)`;
    }
  });

  function endDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const { locked, dx, vx, t } = drag;
    drag = null;
    if (!locked) return;
    suppressClickUntil = performance.now() + 350;
    const flick = Math.abs(dx) >= 18 && event.timeStamp - t < 100 && Math.abs(vx) > .45 && dx * vx > 0;
    if (event.type === 'pointerup' && (Math.abs(dx) > 70 || flick)) {
      select(wrap(active + (dx < 0 ? 1 : -1)), dx > 0);
    } else if (dx > 0 && !reduced.matches) {
      const last = cards[wrap(active - 1)];
      cards[active].classList.add('is-moving');
      place(cards[active], 0);
      last.classList.add('is-moving');
      last.style.transform = offLeft();
      transitionTimer = window.setTimeout(() => {
        positionCards(false);
        transitionTimer = 0;
      }, 300);
    } else {
      positionCards(!reduced.matches);
    }
  }
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);
  stage.addEventListener('lostpointercapture', event => {
    // A touch target loses implicit capture when the stage takes over.
    if (event.target === stage) endDrag(event);
  });
  stage.addEventListener('click', event => {
    if (!event.detail || performance.now() > suppressClickUntil) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  const tickerTrack = ticker.firstElementChild;
  const duplicate = tickerTrack.firstElementChild.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  duplicate.querySelectorAll('a').forEach(link => { link.tabIndex = -1; });
  tickerTrack.append(duplicate);

  let tickerInView = false;
  function syncTicker() {
    ticker.toggleAttribute('data-flow', phone.matches && !reduced.matches);
    ticker.classList.toggle('is-off', !onScreen() || !tickerInView);
  }
  ticker.addEventListener('touchstart', () => ticker.classList.add('is-held'), { passive: true });
  function releaseTicker(event) {
    if (!event.touches.length) ticker.classList.remove('is-held');
  }
  document.addEventListener('touchend', releaseTicker, { passive: true });
  document.addEventListener('touchcancel', releaseTicker, { passive: true });
  ticker.addEventListener('focusin', event => {
    if (duplicate.contains(event.target)) return;
    if (!CSS.supports('selector(:focus-visible)') || event.target.matches(':focus-visible')) {
      ticker.classList.add('is-keyboard');
    }
  });
  ticker.addEventListener('focusout', event => {
    if (!ticker.contains(event.relatedTarget)) ticker.classList.remove('is-keyboard');
  });

  const visibility = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.target === deck) deckInView = entry.isIntersecting;
      else if (entry.target === ticker) tickerInView = entry.isIntersecting;
      else frameInView[media.indexOf(entry.target)] = entry.intersectionRatio >= .35;
    });
    syncProgress();
    syncMedia();
    syncTicker();
  }, { threshold: [0, .35] });

  function syncPreferences() {
    clearTimeout(transitionTimer);
    transitionTimer = 0;
    drag = null;
    settle(false);
    syncTicker();
  }
  [phone, reduced].forEach(query => query.addEventListener('change', syncPreferences));
  document.addEventListener('visibilitychange', () => {
    syncProgress();
    syncMedia();
    syncTicker();
  });

  deck.setAttribute('data-ready', '');
  syncPreferences();
  [deck, ticker, ...media].forEach(element => visibility.observe(element));
})();
