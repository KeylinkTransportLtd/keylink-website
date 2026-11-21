(() => {
  const section = document.getElementById('routes');
  const map = section?.querySelector('.lanes-map');
  if (!map) return;

  const lanes = Array.from(map.querySelectorAll('.lanes-map__lane'), path => {
    const id = path.dataset.lane;
    return {
      id,
      path,
      traveler: map.querySelector(`.lanes-map__traveler[data-lane="${id}"]`),
      pin: map.querySelector(`.lanes-map__pin[data-lane="${id}"]`),
      length: path.getTotalLength(),
      drawn: false,
    };
  });
  const origin = map.querySelector('.lanes-map__pin--origin');

  // Match by destination so hover follows the card even if the grid is reordered.
  const hover = matchMedia('(any-hover: hover)');
  section.querySelectorAll('.route-card').forEach(card => {
    const id = card.querySelector('.route-card__to')?.textContent.trim().toLowerCase();
    const lane = lanes.find(lane => lane.id === id);
    if (!lane) return;

    function setHighlight(active) {
      map.classList.toggle('has-focus', active);
      lane.path.classList.toggle('is-focus', active);
      lane.pin.classList.toggle('is-focus', active);
    }

    card.addEventListener('pointerenter', event => {
      if (hover.matches && event.pointerType !== 'touch') setHighlight(true);
    });
    card.addEventListener('pointerleave', () => setHighlight(false));
  });

  if (!('IntersectionObserver' in window)) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const drawTime = 2000;
  const drawStagger = 300;
  const loopStart = drawTime + (lanes.length - 1) * drawStagger + 1200;
  const loopPeriod = 6000;
  const loopStagger = 1500;
  const maxLength = Math.max(...lanes.map(lane => lane.length));
  lanes.forEach(lane => { lane.travelTime = 1400 + 1800 * lane.length / maxLength; });

  const ease = progress => progress < 0.5
    ? 4 * progress ** 3
    : 1 - (-2 * progress + 2) ** 3 / 2;

  function placeTraveler(lane, progress, opacity) {
    const point = lane.path.getPointAtLength(progress * lane.length);
    lane.traveler.setAttribute('transform', `translate(${point.x.toFixed(3)} ${point.y.toFixed(3)})`);
    lane.traveler.style.opacity = opacity;
  }

  let elapsed = 0;
  let lastFrame = 0;
  let frameId = 0;
  let started = false;
  let inView = false;
  let intersectionRatio = 0;

  function frame(now) {
    elapsed += Math.min(50, now - lastFrame);
    lastFrame = now;

    lanes.forEach((lane, index) => {
      if (!lane.drawn) {
        const progress = Math.min(1, Math.max(0, (elapsed - index * drawStagger) / drawTime));
        const position = ease(progress);
        lane.path.style.strokeDashoffset = 1 - position;
        placeTraveler(lane, position, Number(progress > 0 && progress < 1));
        if (progress === 1) {
          lane.drawn = true;
          lane.pin.classList.add('is-on');
        }
        return;
      }

      const loopElapsed = elapsed - loopStart - index * loopStagger;
      const phase = loopElapsed % loopPeriod;
      if (loopElapsed >= 0 && phase < lane.travelTime) {
        const position = ease(phase / lane.travelTime);
        placeTraveler(lane, position, Math.min(1, position / 0.12, (1 - position) / 0.12));
      } else if (lane.traveler.style.opacity !== '0') {
        lane.traveler.style.opacity = '0';
      }
    });

    frameId = requestAnimationFrame(frame);
  }

  function sync() {
    const motionAllowed = !reducedMotion.matches;
    map.classList.toggle('is-armed', motionAllowed);
    if (motionAllowed && !started && intersectionRatio >= 0.35 && !document.hidden) {
      started = true;
      origin.classList.add('is-on');
    }

    const live = motionAllowed && started && inView && !document.hidden;
    map.classList.toggle('is-live', live);
    if (live && !frameId) {
      // Restart the clock without counting time spent off screen or in a hidden tab.
      lastFrame = performance.now();
      frameId = requestAnimationFrame(frame);
    } else if (!live && frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    intersectionRatio = entry.intersectionRatio;
    sync();
  }, { threshold: [0, 0.35] }).observe(map);
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);
  sync();
})();
