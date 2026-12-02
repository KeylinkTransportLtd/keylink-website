/* =========================================================
   KEYLINK TRANSPORT — main.js
   GSAP + ScrollTrigger scroll animations + UI interactions
   ========================================================= */

(function () {
  'use strict';

  // ---- MOBILE PERF: don't decode the section background videos on phones.
  // Strip their sources so they fall back to their static poster (first frame).
  // Decoding these as they scroll into view is what stalls the mobile scroll. ----
  if (window.innerWidth <= 768) {
    document.querySelectorAll(
      'video.video-duo-bg, video.proc__bg-video, video.erp-media__video, video.careers-strip__video'
    ).forEach(function (v) {
      try {
        v.autoplay = false;
        v.removeAttribute('autoplay');
        v.pause();
        v.preload = 'none';
        while (v.firstChild) { v.removeChild(v.firstChild); } // drop <source>s
        v.removeAttribute('src');
        v.load(); // reset to the poster image
      } catch (e) {}
    });
  }

  // Respect reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- ENTRANCE ANIMATION (runs after preloader exits) ----
  function runEntranceAnimation() {
    if (!document.body.classList.contains('js-loading')) {
      return;
    }

    if (prefersReducedMotion) {
      document.body.classList.remove('js-loading');
      return;
    }

    // Lock starting positions via GSAP *before* removing the CSS hiding class,
    // so there is zero flash between CSS releasing control and GSAP taking over.
    gsap.set('#mainNav',            { opacity: 0 });
    gsap.set('.nav__logo',          { x: -18, opacity: 0 });
    gsap.set('.nav__links li',      { y: -14, opacity: 0 });
    gsap.set('.nav__phone',         { x: 18,  opacity: 0 });
    gsap.set('.nav__actions .btn',  { x: 18,  opacity: 0 });
    gsap.set('.svh__status',        { y: 22,  opacity: 0 });
    gsap.set('.svh__title-line',    { y: 36,  opacity: 0 });
    gsap.set('.svh__sub',           { y: 22,  opacity: 0 });
    gsap.set('.svh__actions',       { y: 22,  opacity: 0 });
    gsap.set('.svh__scroll-hint',   { opacity: 0 });

    // CSS hiding can now be released — GSAP owns every element's state
    document.body.classList.remove('js-loading');

    gsap.timeline({ defaults: { ease: 'power3.out' } })

      // 1 — Nav bar shell fades in (no movement — just the frosted glass background)
      .to('#mainNav', {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
      }, 0)

      // 2 — Logo glides in from the left
      .to('.nav__logo', {
        x: 0, opacity: 1,
        duration: 0.65,
        ease: 'power2.out'
      }, 0.1)

      // 3 — Nav links drop in one by one from above
      .to('.nav__links li', {
        y: 0, opacity: 1,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out'
      }, 0.2)

      // 4 — Phone number + CTA slide in from the right
      .to(['.nav__phone', '.nav__actions .btn'], {
        x: 0, opacity: 1,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out'
      }, 0.38)

      // 5 — Status pill rises up (hero)
      .to('.svh__status', {
        y: 0, opacity: 1,
        duration: 0.7
      }, 0.45)

      // 6 — Headline lines stagger up
      .to('.svh__title-line', {
        y: 0, opacity: 1,
        duration: 0.9,
        stagger: 0.13
      }, 0.6)

      // 7 — Subtitle
      .to('.svh__sub', {
        y: 0, opacity: 1,
        duration: 0.7
      }, 0.92)

      // 8 — CTA buttons with a soft spring
      .to('.svh__actions', {
        y: 0, opacity: 1,
        duration: 0.7,
        ease: 'back.out(1.4)'
      }, 1.05)

      // 9 — Scroll hint: fade in immediately on load
      .to('.svh__scroll-hint', {
        opacity: 1,
        duration: 0.3
      }, 0.1);
  }

  // Run entrance animation immediately (no preloader)
  runEntranceAnimation();

  // ---- NAVBAR SCROLL ----
  const nav = document.getElementById('mainNav');
  const svhSection = document.getElementById('svh');

  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- SCROLL VIDEO HERO — video scrubbing ----
  const heroVideo = document.getElementById('heroVideo');
  const svhProgressBar = document.getElementById('svhProgressBar');
  const svhScrollHint = document.getElementById('svhScrollHint');
  const svhStatusText  = document.getElementById('svhStatusText');
  const svhTitleSwap   = document.getElementById('svhTitleSwap');
  const svhLabelText   = svhScrollHint ? svhScrollHint.querySelector('.svh__scroll-label-text') : null;
  let   svhLabelPhase  = 0; // 0 = "Scroll to explore", 1 = "Keep scrolling"

  // Headline second-line phrases tied to scroll progress
  const TITLE_STAGES = [
    { at: 0.0,  text: 'No Surprises.' },
    { at: 0.33, text: 'No Delays.'    },
    { at: 0.66, text: 'No Hassle.'    },
  ];
  let lastTitleIndex = -1;

  // Status labels that change as truck empties
  const STATUS_STAGES = [
    { at: 0.0,  label: 'Loading Up',       dotColor: '#F0A820' },  // gold — doors open, freight in
    { at: 0.33, label: 'Securing Load',    dotColor: '#22a092' },  // teal — loading
    { at: 0.66, label: 'Sealed & Checked', dotColor: '#22a092' },  // teal — doors closing
    { at: 0.9,  label: 'Ready to Roll ✓',  dotColor: '#2DBD6E' },  // green — ready to depart
  ];
  let lastStageIndex = -1;

  if (svhSection && heroVideo) {
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      // Mobile: autoplay loop — scroll-scrubbing video is too heavy on phones
      // (it janks the whole page scroll / causes hard stops), so loop instead
      heroVideo.loop = true;
      heroVideo.muted = true;
      heroVideo.setAttribute('playsinline', '');
      heroVideo.play().catch(() => {});
    } else {
      // Desktop: scroll-scrub the video
      heroVideo.muted = true;
      heroVideo.preload = 'auto';
      heroVideo.pause();

      let videoReady  = false;
      let targetTime  = 0;
      let currentTime = 0;
      let rafId       = null;
      let seeking     = false;

      function onReady() {
        if (videoReady) return;
        videoReady = true;
        heroVideo.pause();
        scrubVideo(); // sync to current scroll on load
        if (!rafId) rafId = requestAnimationFrame(lerpLoop);
      }

      heroVideo.addEventListener('loadedmetadata', onReady);
      heroVideo.addEventListener('canplay', onReady);
      heroVideo.addEventListener('canplaythrough', onReady);

      // Force load in Chrome
      heroVideo.load();

      // Lerp loop — runs every frame, eases currentTime toward targetTime
      function lerpLoop() {
        rafId = requestAnimationFrame(lerpLoop);
        if (!videoReady || seeking) return;
        const diff = targetTime - currentTime;
        if (Math.abs(diff) < 0.005) return;
        currentTime += diff * 0.1;
        seeking = true;
        heroVideo.currentTime = currentTime;
        heroVideo.addEventListener('seeked', () => { seeking = false; }, { once: true });
      }

      // Cache hero geometry — avoids getBoundingClientRect on every scroll tick
      let _svhTop = 0, _svhScrollable = 1;
      function cacheSvhGeometry() {
        _svhTop = svhSection.getBoundingClientRect().top + window.scrollY;
        _svhScrollable = Math.max(1, svhSection.offsetHeight - window.innerHeight);
      }
      cacheSvhGeometry();
      window.addEventListener('resize', cacheSvhGeometry, { passive: true });

      function scrubVideo() {
        const progress = Math.max(0, Math.min(1, (window.scrollY - _svhTop) / _svhScrollable));

        if (videoReady && heroVideo.duration) {
          targetTime = progress * heroVideo.duration;
        }

        // Progress bar — scaleX is GPU-composited, avoids layout reflow
        if (svhProgressBar) {
          svhProgressBar.style.transform = 'scaleX(' + progress + ')';
        }

        // Scroll hint visibility
        if (svhScrollHint) {
          svhScrollHint.classList.toggle('hidden', progress >= 1);
        }

        // Scroll hint label swap at 50%
        if (svhLabelText) {
          const newPhase = progress >= 0.5 ? 1 : 0;
          if (newPhase !== svhLabelPhase) {
            svhLabelPhase = newPhase;
            const nextText = newPhase === 1 ? 'Keep scrolling' : 'Scroll to explore';
            svhLabelText.classList.remove('roll-in');
            svhLabelText.classList.add('roll-out');
            setTimeout(function () {
              svhLabelText.textContent = nextText;
              svhLabelText.classList.remove('roll-out');
              svhLabelText.classList.add('roll-in');
            }, 300);
          }
        }

        // Headline second line — scroll-ticker swap at each threshold
        if (svhTitleSwap && !svhTitleSwap._animating) {
          let titleIndex = 0;
          for (let i = TITLE_STAGES.length - 1; i >= 0; i--) {
            if (progress >= TITLE_STAGES[i].at) { titleIndex = i; break; }
          }
          if (titleIndex !== lastTitleIndex) {
            lastTitleIndex = titleIndex;
            svhTitleSwap._animating = true;
            // Exit: slide upward out
            svhTitleSwap.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
            svhTitleSwap.style.transform = 'translateY(-28px)';
            svhTitleSwap.style.opacity = '0';
            setTimeout(() => {
              // Instantly reposition below, swap text
              svhTitleSwap.style.transition = 'none';
              svhTitleSwap.textContent = TITLE_STAGES[titleIndex].text;
              svhTitleSwap.style.transform = 'translateY(28px)';
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  // Enter: slide up into position
                  svhTitleSwap.style.transition = 'transform 0.35s ease, opacity 0.35s ease';
                  svhTitleSwap.style.transform = 'translateY(0)';
                  svhTitleSwap.style.opacity = '1';
                  setTimeout(() => { svhTitleSwap._animating = false; }, 350);
                });
              });
            }, 260);
          }
        }

        // Live status badge — swap label at each threshold
        if (svhStatusText) {
          let stageIndex = 0;
          for (let i = STATUS_STAGES.length - 1; i >= 0; i--) {
            if (progress >= STATUS_STAGES[i].at) { stageIndex = i; break; }
          }
          if (stageIndex !== lastStageIndex) {
            lastStageIndex = stageIndex;
            const stage = STATUS_STAGES[stageIndex];
            svhStatusText.textContent = stage.label;
            // Animate the swap
            svhStatusText.style.opacity = '0';
            svhStatusText.style.transform = 'translateY(6px)';
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                svhStatusText.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                svhStatusText.style.opacity = '1';
                svhStatusText.style.transform = 'translateY(0)';
              });
            });
            // Dot color
            const dot = svhStatusText.previousElementSibling;
            if (dot) dot.style.background = stage.dotColor;
          }
        }
      }

      window.addEventListener('scroll', scrubVideo, { passive: true });
      scrubVideo();
    }
  }

  // ---- MOBILE MENU ----
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  const mobileOverlay = document.getElementById('mobileOverlay');

  function getDrawerFocusables() {
    if (!mobileMenu) return [];
    return Array.from(
      mobileMenu.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
  }

  function openMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('open');
    if (mobileOverlay) mobileOverlay.classList.add('open');
    if (hamburger) {
      hamburger.classList.add('open');
      hamburger.setAttribute('aria-expanded', 'true');
    }
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      const target = mobileClose || getDrawerFocusables()[0];
      if (target) target.focus({ preventScroll: true });
    });
  }

  function closeMenu(restoreFocus) {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    if (mobileOverlay) mobileOverlay.classList.remove('open');
    if (hamburger) {
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
    if (restoreFocus && hamburger && hamburger.getClientRects().length > 0) {
      hamburger.focus({ preventScroll: true });
    }
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.contains('open') ? closeMenu(true) : openMenu();
    });
  }

  if (mobileClose) mobileClose.addEventListener('click', () => closeMenu(true));
  if (mobileOverlay) mobileOverlay.addEventListener('click', () => closeMenu(true));

  if (mobileMenu) {
    // Mark the current page in the phone menu, same link the desktop nav marks
    const cur = document.querySelector('.nav__links a[aria-current="page"]');
    if (cur) mobileMenu.querySelectorAll('.nav__mobile-links a').forEach(a => {
      if (a.getAttribute('href') === cur.getAttribute('href')) a.setAttribute('aria-current', 'page');
    });
    document.addEventListener('keydown', e => {
      if (!mobileMenu.classList.contains('open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getDrawerFocusables();
        if (!focusables.length) { e.preventDefault(); return; }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !mobileMenu.contains(active)) {
            e.preventDefault();
            last.focus({ preventScroll: true });
          }
        } else {
          if (active === last || !mobileMenu.contains(active)) {
            e.preventDefault();
            first.focus({ preventScroll: true });
          }
        }
      }
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => closeMenu(false));
    });
    const desktopMq = window.matchMedia('(min-width: 1260px)');
    const onDesktopSwitch = e => {
      if (e.matches && mobileMenu.classList.contains('open')) closeMenu(false);
    };
    if (desktopMq.addEventListener) desktopMq.addEventListener('change', onDesktopSwitch);
    else if (desktopMq.addListener) desktopMq.addListener(onDesktopSwitch);
  }

  // ---- OFFICE MOVE BANNER ----
  const officeBanner = document.getElementById('officeBanner');
  const officeBannerClose = document.getElementById('officeBannerClose');
  const officeBannerTab = document.getElementById('officeBannerTab');

  if (officeBanner && officeBannerClose && officeBannerTab) {
    officeBanner.style.display = 'none';

    const isMobile = () => window.matchMedia('(max-width: 768px)').matches;
    // Layout pass 2026-11: one bottom layer at a time. The office notice waits
    // for the cookie choice, then tells the floating CTA to re-evaluate.
    const cookiePending = () => { try { return !localStorage.getItem('cookieConsent'); } catch (e) { return false; } };
    const layersChanged = () => window.dispatchEvent(new Event('kl:layers'));
    let heroDone = false, revealed = false;

    function maybeReveal() {
      if (!heroDone || revealed || cookiePending()) return;
      revealed = true;
      revealBanner();
      layersChanged();
    }
    window.addEventListener('kl:cookie-done', maybeReveal);

    function revealBanner() {
      officeBanner.style.display = '';
      // On mobile, reveal as the collapsed tab so it doesn't pop open over the
      // page; the user taps the tab to expand. Desktop still opens fully.
      if (isMobile()) {
        officeBanner.classList.add('collapsed');
      } else {
        officeBanner.classList.remove('collapsed');
      }
    }

    // Phone: the collapsed tab would sit over the hero stats, so it steps aside
    // while the hero is on screen (CSS: html.kl-in-hero).
    if (svhSection && 'IntersectionObserver' in window) {
      new IntersectionObserver(e => {
        document.documentElement.classList.toggle('kl-in-hero', e[0].intersectionRatio >= 0.15);
      }, { threshold: [0, 0.15] }).observe(svhSection);
    }

    if (svhSection) {
      function onHeroScroll() {
        if (window.scrollY >= svhSection.offsetHeight - window.innerHeight) {
          heroDone = true;
          maybeReveal();
          window.removeEventListener('scroll', onHeroScroll);
        }
      }
      window.addEventListener('scroll', onHeroScroll, { passive: true });
      onHeroScroll();
    } else {
      heroDone = true;
      maybeReveal();
    }

    officeBannerClose.addEventListener('click', () => {
      officeBanner.classList.add('collapsed');
      layersChanged();
    });

    officeBannerTab.addEventListener('click', () => {
      officeBanner.classList.remove('collapsed');
      layersChanged();
    });
  }

  // ---- FLOATING CTA ----
  const floatingCTA = document.getElementById('floatingCTA');
  if (floatingCTA) {
    const siteFooter = document.querySelector('.footer');
    let floatingVisible = false;
    const heroEl = document.getElementById('svh');
    const ob = document.getElementById('officeBanner');
    const cb = () => document.getElementById('cookieBanner');
    // Any notice open (cookie banner, or the expanded office notice)?
    const noticeOpen = () => {
      const c = cb();
      if (c && !c.classList.contains('cb-hiding')) return true;
      return !!ob && ob.style.display !== 'none' && !ob.classList.contains('collapsed');
    };
    const toggleFloating = () => {
      // Hidden while the home hero is still mostly on screen
      const pastHero = heroEl
        ? heroEl.getBoundingClientRect().bottom < window.innerHeight * 0.5
        : window.scrollY > window.innerHeight * 0.6;
      let inFooter = false;
      if (siteFooter) {
        const footerTop = siteFooter.getBoundingClientRect().top;
        inFooter = footerTop < window.innerHeight;
      }
      const show = pastHero && !inFooter && !noticeOpen();
      if (show === floatingVisible) return;
      floatingVisible = show;
      if (show) {
        floatingCTA.classList.add('visible');
        requestAnimationFrame(() => { floatingCTA.style.opacity = '1'; });
      } else {
        floatingCTA.style.opacity = '0';
        setTimeout(() => { floatingCTA.classList.remove('visible'); }, 400);
      }
    };
    // Mobile tooltip — shows once at halfway point, auto-dismisses
    const tooltip = document.getElementById('floatingTooltip');
    let tooltipShown = false;
    const checkTooltip = () => {
      if (tooltipShown || !tooltip || window.innerWidth > 768) return;
      const halfway = document.documentElement.scrollHeight / 2;
      if (window.scrollY >= halfway - window.innerHeight) {
        tooltipShown = true;
        tooltip.classList.add('visible');
        setTimeout(() => {
          tooltip.style.transition = 'opacity 0.4s ease';
          tooltip.style.opacity = '0';
          setTimeout(() => { tooltip.classList.remove('visible'); tooltip.style.opacity = ''; }, 400);
        }, 4000);
      }
    };

    // Auto-hide while actively scrolling on mobile so the buttons never sit
    // over a service-card CTA; slide back in shortly after scrolling stops.
    let scrollHideTimer = null;
    const onFloatScroll = () => {
      if (window.innerWidth <= 768 && floatingVisible) {
        floatingCTA.classList.add('is-scrolling');
        clearTimeout(scrollHideTimer);
        scrollHideTimer = setTimeout(function () {
          floatingCTA.classList.remove('is-scrolling');
        }, 220);
      }
    };

    window.addEventListener('scroll', () => { toggleFloating(); checkTooltip(); onFloatScroll(); }, { passive: true });
    window.addEventListener('kl:layers', toggleFloating);
    toggleFloating();
  }

  // ---- GSAP ANIMATIONS ----
  // All three scripts (gsap, ScrollTrigger, main.js) share the same `defer`
  // queue — GSAP is already loaded when this line runs. Do NOT wait for
  // window.load; that leaves every element at opacity:0 for the whole load gap.
  (function initGSAP() {
    // Sub-pages (no scroll-video hero): headings and body text are static; only blocks that hold a photo
    // or video keep their reveal (vibe fix #18, 2026-11-20). The homepage keeps its motion.
    if (!document.getElementById('svh')) {
      document.querySelectorAll('.gsap-reveal, .gsap-reveal-left, .gsap-reveal-right, .gsap-scale').forEach(el => {
        if (el.querySelector('img, video, picture')) return;
        el.classList.remove('gsap-reveal', 'gsap-reveal-left', 'gsap-reveal-right', 'gsap-scale');
        el.style.opacity = '1'; el.style.transform = 'none';
      });
    }
    const showAll = () => {
      document.querySelectorAll('.gsap-reveal, .gsap-reveal-left, .gsap-reveal-right, .gsap-scale').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      // Testimonials slider is also hidden in critical CSS — ensure it's shown
      document.querySelectorAll('.testimonials-slider').forEach(el => {
        el.style.opacity = '1';
      });
    };

    if (typeof gsap === 'undefined') { showAll(); return; }

    gsap.registerPlugin(ScrollTrigger);

    if (prefersReducedMotion) { showAll(); return; }

    // Shared trigger config — fires just before element enters viewport
    const triggerCfg = (el, offset) => ({
      trigger: el,
      start: 'top ' + (offset || '95%'),
      toggleActions: 'play none none none',
      once: true
    });

    // ---- Hero stagger (sub-pages with .hero__title) ----
    const heroTitle = document.querySelectorAll('.hero__title .gsap-reveal');
    if (heroTitle.length) {
      gsap.fromTo(heroTitle,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.13, delay: 0.3 }
      );
    }

    // ---- Generic reveal (fade + rise) ----
    gsap.utils.toArray('.gsap-reveal').forEach(el => {
      if (el.closest('.hero__title')) return;
      gsap.fromTo(el,
        { opacity: 0, y: 22 },
        {
          opacity: 1, y: 0,
          duration: 0.5, ease: 'power2.out',
          scrollTrigger: triggerCfg(el),
          delay: parseFloat(el.style.transitionDelay) || 0
        }
      );
    });

    // ---- Slide from left ----
    gsap.utils.toArray('.gsap-reveal-left').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, x: -28 },
        { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out', scrollTrigger: triggerCfg(el) }
      );
    });

    // ---- Slide from right ----
    gsap.utils.toArray('.gsap-reveal-right').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, x: 28 },
        { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out', scrollTrigger: triggerCfg(el) }
      );
    });

    // ---- Scale-in cards (desktop only) ----
    gsap.utils.toArray('.gsap-scale').forEach(el => {
      if (window.innerWidth <= 768) { el.style.opacity = '1'; el.style.transform = 'none'; return; }
      gsap.fromTo(el,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out', scrollTrigger: triggerCfg(el) }
      );
    });

    // ---- Video duo parallax ----
    const videoDuoBg = document.querySelector('.video-duo-bg');
    if (videoDuoBg) {
      gsap.fromTo(videoDuoBg,
        { y: '0%' },
        {
          y: '20%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.video-duo-wrapper',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }

    // Value cards — static, no animation

    // ---- Route pills stagger ----
    const routePills = document.querySelectorAll('.route-pill');
    if (routePills.length) {
      gsap.fromTo(routePills,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power1.out',
          stagger: 0.05,
          scrollTrigger: {
            trigger: '.coverage-routes',
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    }

    // ---- Coverage map image: entrance + scroll parallax ----
    const corridorImg = document.querySelector('.corridor-map-img');
    if (corridorImg) {
      // Entrance: scale up from slightly smaller, fade in
      gsap.fromTo(corridorImg,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: corridorImg,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Subtle scroll-linked upward drift as user scrolls past the section
      gsap.to(corridorImg, {
        y: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: '.coverage-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.8
        }
      });
    }

    // ---- Parallax on hero visual ----
    const heroVisual = document.querySelector('.hero__visual');
    if (heroVisual) {
      gsap.to(heroVisual, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    }

    // ---- SVG map route draw animation ----
    const mapLines = document.querySelectorAll('.coverage-map line');
    if (mapLines.length) {
      mapLines.forEach(line => {
        const length = line.getTotalLength ? line.getTotalLength() : 200;
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.coverage-map',
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true
          }
        });
      });
    }

    // Testimonials: GSAP fade-in on scroll (carousel logic lives below, outside GSAP guard)
    (function() {
      var testiEl = document.querySelector('.testi-carousel');
      if (!testiEl) return;
      gsap.fromTo(testiEl, { opacity: 0 }, {
        opacity: 1, duration: 0.6, ease: 'power1.out',
        scrollTrigger: { trigger: testiEl, start: 'top 90%', toggleActions: 'play none none none', once: true }
      });
    })();

    // Refresh positions once images/fonts finish loading (fixes offset errors)
    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    }

    // Re-refresh on resize. Width only: iPhone Safari fires resize every time its toolbar
    // shows or hides, and a refresh mid-scroll makes the page jump (iPhone report 2026-11-20)
    let resizeTimer, lastW = window.innerWidth;
    window.addEventListener('resize', () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
  })();

  // ---- CAROUSELS: initialized independently of GSAP so they work even when GSAP CDN is blocked ----

  // Testimonials carousel
  (function() {
    var carousel  = document.querySelector('.testi-carousel');
    var track     = document.getElementById('testimonialsSlider');
    if (!carousel || !track) return;

    // If GSAP is unavailable (e.g. blocked by Safari content filters), reveal slider now
    if (typeof gsap === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      carousel.style.opacity = '1';
    }

    var cards   = track.querySelectorAll('.testimonial-card');
    var dots    = document.querySelectorAll('.testi-dot');
    var prevBtn = document.getElementById('prevTestimonial');
    var nextBtn = document.getElementById('nextTestimonial');
    var total   = cards.length;
    var current = 0;
    var timer   = null;

    function goTo(idx) {
      current = ((idx % total) + total) % total;
      var prevIdx = (current - 1 + total) % total;
      var nextIdx = (current + 1) % total;
      cards.forEach(function(c, i) {
        c.classList.remove('is-active', 'is-prev', 'is-next');
        if (i === current)       c.classList.add('is-active');
        else if (i === prevIdx)  c.classList.add('is-prev');
        else if (i === nextIdx)  c.classList.add('is-next');
      });
      dots.forEach(function(d, i) { d.classList.toggle('is-active', i === current); });
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function startTimer() { timer = setInterval(next, 2000); }
    function stopTimer()  { clearInterval(timer); timer = null; }

    if (prevBtn) prevBtn.addEventListener('click', function() { stopTimer(); prev(); startTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', function() { stopTimer(); next(); startTimer(); });

    dots.forEach(function(d) {
      d.addEventListener('click', function() {
        stopTimer();
        goTo(parseInt(d.getAttribute('data-idx'), 10));
        startTimer();
      });
    });

    carousel.addEventListener('mouseenter', stopTimer);
    carousel.addEventListener('mouseleave', startTimer);

    var touchStartX = 0;
    carousel.addEventListener('touchstart', function(e) {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    carousel.addEventListener('touchend', function(e) {
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        stopTimer();
        dx < 0 ? next() : prev();
        startTimer();
      }
    }, { passive: true });

    goTo(0);
    startTimer();
  })();

  // ---- HOW-IT-WORKS carousel: drum + card stack ----
  (function() {
    var section   = document.querySelector('.proc');
    if (!section) return;

    var drumBtns  = Array.from(section.querySelectorAll('.proc__drum-btn'));
    var cards     = Array.from(section.querySelectorAll('.proc__stack-card'));
    var counterEl = document.getElementById('procStepNum');
    var total     = cards.length;
    var current   = 0;
    var ITEM_H    = 65;
    var timer     = null;
    var started   = false;

    function positionDrum(active) {
      drumBtns.forEach(function(btn, i) {
        var diff = i - active;
        if (diff >  total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        var y       = diff * ITEM_H;
        var opacity = Math.max(0.08, 1 - Math.abs(diff) * 0.28);
        btn.style.transform = 'translateY(calc(-50% + ' + y + 'px))';
        btn.style.opacity   = opacity;
        btn.classList.toggle('is-active', i === active);
      });
    }

    function updateCards(active) {
      cards.forEach(function(card, i) {
        var diff = i - active;
        if (diff >  total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        card.classList.remove('is-active', 'is-prev', 'is-next');
        if      (diff === 0)  card.classList.add('is-active');
        else if (diff === -1) card.classList.add('is-prev');
        else if (diff === 1)  card.classList.add('is-next');
      });
      if (counterEl) {
        counterEl.textContent = String(active + 1).padStart(2, '0');
      }
      section.querySelectorAll('.proc__mobile-dot').forEach(function(dot, i) {
        dot.classList.toggle('is-active', i === active);
      });
    }

    function goTo(idx) {
      current = ((idx % total) + total) % total;
      positionDrum(current);
      updateCards(current);
    }

    function next() { goTo(current + 1); }

    function startAutoplay() {
      if (timer) return;
      timer = setInterval(next, 2500);
    }

    function stopAutoplay() {
      clearInterval(timer);
      timer = null;
    }

    drumBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var idx = parseInt(btn.getAttribute('data-goto'), 10);
        stopAutoplay();
        goTo(idx);
        startAutoplay();
      });
    });

    var mPrev = document.getElementById('procMobilePrev');
    var mNext = document.getElementById('procMobileNext');
    if (mPrev) mPrev.addEventListener('click', function() { stopAutoplay(); goTo(current - 1); startAutoplay(); });
    if (mNext) mNext.addEventListener('click', function() { stopAutoplay(); goTo(current + 1); startAutoplay(); });

    section.querySelectorAll('.proc__mobile-dot').forEach(function(dot) {
      dot.addEventListener('click', function() {
        stopAutoplay();
        goTo(parseInt(dot.getAttribute('data-dot'), 10));
        startAutoplay();
      });
    });

    section.addEventListener('mouseenter', stopAutoplay);
    section.addEventListener('mouseleave', startAutoplay);

    var touchX = 0;
    section.addEventListener('touchstart', function(e) {
      touchX = e.touches[0].clientX;
    }, { passive: true });
    section.addEventListener('touchend', function(e) {
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) {
        stopAutoplay();
        goTo(dx < 0 ? current + 1 : current - 1);
        startAutoplay();
      }
    }, { passive: true });

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && !started) {
          started = true;
          goTo(0);
          startAutoplay();
          observer.disconnect();
        }
      });
    }, { threshold: 0.15 });
    observer.observe(section);
  })();

  // ---- MOBILE HOW-IT-WORKS CARD SLIDER ----
  (function() {
    var slider = document.getElementById('pmSlider');
    if (!slider) return;
    var cards   = Array.from(slider.querySelectorAll('.pms-card'));
    var dots    = Array.from(document.querySelectorAll('.pms-dot'));
    var total   = cards.length;
    var current = 0;
    var timer   = null;

    function goTo(idx) {
      current = ((idx % total) + total) % total;
      cards.forEach(function(c, i) { c.classList.toggle('pms-card--active', i === current); });
      dots.forEach(function(d, i)  { d.classList.toggle('pms-dot--active',  i === current); });
    }
    function next() { goTo(current + 1); }
    function startTimer() { if (!timer) timer = setInterval(next, 3200); }
    function stopTimer()  { clearInterval(timer); timer = null; }

    var prevBtn = document.getElementById('pmPrev');
    var nextBtn = document.getElementById('pmNext');
    if (prevBtn) prevBtn.addEventListener('click', function() { stopTimer(); goTo(current - 1); startTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', function() { stopTimer(); goTo(current + 1); startTimer(); });

    dots.forEach(function(d) {
      d.addEventListener('click', function() {
        stopTimer();
        goTo(parseInt(d.getAttribute('data-dot'), 10));
        startTimer();
      });
    });

    var touchX = 0;
    slider.addEventListener('touchstart', function(e) { touchX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', function(e) {
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) { stopTimer(); goTo(dx < 0 ? current + 1 : current - 1); startTimer(); }
    }, { passive: true });

    goTo(0);
    if (window.innerWidth <= 640) startTimer();
    window.addEventListener('resize', function() {
      if (window.innerWidth <= 640) { if (!timer) startTimer(); }
      else stopTimer();
    });
  })();

  // ---- STAT COUNTER ANIMATION ----
  // Runs without GSAP for robustness
  const counters = document.querySelectorAll('.counter');
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const duration = 1800;
      const start = performance.now();

      const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = current.toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target.toLocaleString();
      };

      requestAnimationFrame(update);
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = 'true';
          if (!prefersReducedMotion) {
            animateCounter(entry.target);
          }
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // ---- SMOOTH ANCHOR SCROLL ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // nav height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ---- SPECIALIZATIONS TEXT ROTATE ----
  (function initSpecRotate() {
    var container = document.getElementById('specTextRotate');
    if (!container) return;

    var TEXTS = [
      'Nursery Products',
      'Fresh Fish',
      'Bakery Goods',
      'Fresh Produce',
      'Lumber',
      'Frozen Foods',
      'Fresh Berries',
      'Cedar & Trees',
      'All Freight'
    ];

    var current = 0;
    var isAnimating = false;

    function buildWords(text) {
      var frag = document.createDocumentFragment();
      var words = text.split(' ');
      words.forEach(function(word, wi) {
        var wordEl = document.createElement('span');
        wordEl.className = 'tr-word';
        Array.from(word).forEach(function(ch, ci) {
          var charEl = document.createElement('span');
          charEl.className = 'tr-char';
          charEl.textContent = ch;
          // stagger: each word starts after previous word's last char
          var wordOffset = 0;
          for (var w = 0; w < wi; w++) wordOffset += words[w].length;
          charEl.style.transitionDelay = ((wordOffset + ci) * 0.015) + 's';
          wordEl.appendChild(charEl);
        });
        frag.appendChild(wordEl);
        if (wi < words.length - 1) {
          var sp = document.createElement('span');
          sp.className = 'tr-space';
          frag.appendChild(sp);
        }
      });
      return frag;
    }

    function show(text) {
      container.innerHTML = '';
      container.appendChild(buildWords(text));
      // Force reflow so initial state is applied before transition
      void container.offsetHeight;
      Array.from(container.querySelectorAll('.tr-char')).forEach(function(c) {
        c.classList.add('tr-char--in');
      });
    }

    function hide() {
      var chars = Array.from(container.querySelectorAll('.tr-char'));
      var maxDelay = 0;
      chars.forEach(function(c, i) {
        var delay = i * 0.010;
        maxDelay = delay;
        c.style.transitionDelay = delay + 's';
        c.classList.remove('tr-char--in');
        c.classList.add('tr-char--out');
      });
      return Math.min((maxDelay + 0.4) * 1000, 700);
    }

    function rotate() {
      if (isAnimating) return;
      isAnimating = true;
      var wait = hide();
      setTimeout(function() {
        current = (current + 1) % TEXTS.length;
        show(TEXTS[current]);
        isAnimating = false;
      }, wait);
    }

    if (prefersReducedMotion) {
      // Show all text static — pick first
      show(TEXTS[0]);
    } else {
      show(TEXTS[0]);
      setInterval(rotate, 1600);
    }
  })();

  // ---- FORM: quick quote redirect ----
  const ctaForm = document.querySelector('.cta-form');
  if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const from = ctaForm.querySelector('[name="from"]')?.value || '';
      const to = ctaForm.querySelector('[name="to"]')?.value || '';
      window.location.href = `contact.html?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;
    });
  }

  // ---- STANDARDS SCROLL EXPANSION ----
  (function () {
    var wrapper  = document.getElementById('standardsWrapper');
    var bgEl     = document.getElementById('standardsBg');
    var mediaEl  = document.getElementById('standardsMedia');
    var dimmer   = document.getElementById('standardsDimmer');
    var titleL   = document.getElementById('standardsTitleL');
    var titleR   = document.getElementById('standardsTitleR');
    var hintEl   = document.getElementById('standardsHint');
    var splitCta = document.getElementById('standardsSplitCta');

    if (!wrapper) return;

    var isMobile = window.innerWidth < 768;
    window.addEventListener('resize', function () {
      isMobile = window.innerWidth < 768;
    }, { passive: true });

    function applyProgress(p) {
      // Background fades to black
      bgEl.style.opacity = 1 - p;

      // Image expands
      var growW = isMobile ? 650 : 1250;
      var growH = isMobile ? 200 : 400;
      var w = Math.min(300 + p * growW, window.innerWidth  * 0.95);
      var h = Math.min(400 + p * growH, window.innerHeight * 0.85);
      mediaEl.style.width  = w + 'px';
      mediaEl.style.height = h + 'px';

      // Dark overlay on image fades as image grows
      dimmer.style.opacity = Math.max(0, 0.7 - p * 0.3);

      // Title words slide off to opposite sides
      var tx = p * (isMobile ? 80 : 150);
      titleL.style.transform = 'translateX(-' + tx + 'vw)';
      titleR.style.transform = 'translateX('  + tx + 'vw)';

      // Hint fades quickly
      hintEl.style.opacity   = Math.max(0, 1 - p * 4);
      hintEl.style.transform = 'translateX(' + tx + 'vw)';

      // CTA button fades in as titles split
      if (splitCta) {
        var ctaOpacity = Math.min(1, Math.max(0, (p - 0.4) / 0.35));
        var ctaY = 12 - ctaOpacity * 12;
        splitCta.style.opacity = ctaOpacity;
        splitCta.style.transform = 'translateY(' + ctaY + 'px)';
        splitCta.classList.toggle('visible', ctaOpacity > 0.1);
      }
    }

    // Cache wrapper geometry — avoids getBoundingClientRect on every scroll tick
    var _stdTop = 0, _stdSpace = 1;
    function cacheStdGeometry() {
      _stdTop   = wrapper.getBoundingClientRect().top + window.scrollY;
      _stdSpace = Math.max(1, wrapper.offsetHeight - window.innerHeight);
    }
    cacheStdGeometry();
    window.addEventListener('resize', cacheStdGeometry, { passive: true });

    function onScroll() {
      var p = Math.min(1, Math.max(0, (window.scrollY - _stdTop) / _stdSpace));
      applyProgress(p);
    }

    applyProgress(0);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load in case section is already in view
  })();

  // ---- COOKIE CONSENT BANNER ----
  (function () {

    // If the user has already chosen, never show the banner again
    if (localStorage.getItem('cookieConsent')) return;

    const banner = document.createElement('div');
    banner.id = 'cookieBanner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML =
      '<span class="cb-icon" aria-hidden="true">🍪</span>' +
      '<div class="cb-body">' +
        '<h4>We use cookies</h4>' +
        '<p>We use cookies to improve your experience, remember preferences, and analyze traffic. ' +
        'See our <a href="/privacy.html">Privacy Policy</a> for details.</p>' +
      '</div>' +
      '<div class="cb-actions">' +
        '<button class="cb-decline" id="cbDecline" type="button">Decline</button>' +
        '<button class="cb-accept"  id="cbAccept"  type="button">Accept All</button>' +
      '</div>';

    document.body.appendChild(banner);

    // Slide in after a beat so it doesn't compete with page entrance animation
    var showTimer = setTimeout(function () {
      banner.classList.add('cb-visible');
    }, 1200);
    window.dispatchEvent(new Event('kl:layers'));

    function dismiss(choice) {
      localStorage.setItem('cookieConsent', choice);
      clearTimeout(showTimer);
      banner.classList.remove('cb-visible');
      banner.classList.add('cb-hiding');
      setTimeout(function () { banner.remove(); }, 600);
      window.dispatchEvent(new Event('kl:layers'));
      window.dispatchEvent(new Event('kl:cookie-done'));
    }

    document.getElementById('cbAccept').addEventListener('click', function () { dismiss('accepted'); });
    document.getElementById('cbDecline').addEventListener('click', function () { dismiss('declined'); });
  })();

})();

/* Cursor-following hero glow removed (vibe fix #19, 2026-11-20). */
