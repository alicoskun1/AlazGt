/* ==========================================================================
   ALAZ GT — 21st.dev + HorizonX Hareket Motoru
   (Blur-Reveal, Spotlight Bento, Yüzen Magnetic Dock, Scroll Progress)
   ========================================================================== */

window.ALAZ_MOTION = (() => {
  const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFine = () =>
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function initBlurHeadline() {
    document.querySelectorAll('[data-blur-words]').forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words
        .map((w, i) => `<span class="blur-word" style="--wd:${i * 55}ms">${w}</span>`)
        .join(' ');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-blur-ready')));
    });
  }

  function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    const header = document.getElementById('siteHeader');
    let ticking = false;
    const update = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(Math.max(top / max, 0), 1) : 0;
      if (bar) bar.style.transform = `scaleX(${ratio})`;
      if (header) header.classList.toggle('is-scrolled', top > 40);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  function initReveal() {
    const els = document.querySelectorAll('[data-reveal], [data-curtain]');
    if (!els.length) return;
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-revealed'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-revealed');
            o.unobserve(en.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );
    els.forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.top < window.innerHeight + 100 && r.bottom > -100) {
        e.classList.add('is-revealed');
      } else {
        obs.observe(e);
      }
    });
  }

  /* Apex Roadster Tarzı Katmanlı Paralaks Manifesto */
  function initParallaxFloats() {
    if (prefersReduced()) return;
    const band = document.getElementById('manifesto');
    const items = Array.from(document.querySelectorAll('[data-parallax-speed]'));
    if (!band || !items.length) return;

    let ticking = false;
    const update = () => {
      if (window.innerWidth <= 768) {
        items.forEach((el) => {
          el.style.transform = '';
        });
        ticking = false;
        return;
      }
      const r = band.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (r.bottom > 0 && r.top < vh) {
        const progress = (vh - r.top) / (vh + r.height) - 0.5;
        items.forEach((el) => {
          const speed = parseFloat(el.dataset.parallaxSpeed) || 0;
          el.style.transform = `translate3d(0, ${(progress * speed).toFixed(1)}px, 0)`;
        });
      }
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /* Apex Tarzı Bağlamsal Özel İmleç (Yalnızca fareli masaüstü cihazlarda) */
  function initCustomCursor() {
    if (prefersReduced() || !isFine()) return;
    const root = document.getElementById('apexCursor');
    const ring = document.getElementById('apexCursorRing');
    const dot = document.getElementById('apexCursorDot');
    const label = document.getElementById('apexCursorLabel');
    const trailRoot = document.getElementById('apexCursorTrail');
    const trails = trailRoot ? Array.from(trailRoot.children) : [];
    if (!root || !ring || !dot || !label) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    const trailX = trails.map(() => x);
    const trailY = trails.map(() => y);
    const trailFollow = [0.55, 0.38, 0.25];
    let visible = false;
    let cursorRaf = null;

    const tickCursor = () => {
      cursorRaf = null;
      const dx = x - rx;
      const dy = y - ry;
      rx += dx * 0.18;
      ry += dy * 0.18;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      let unsettled = Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25;
      trails.forEach((trail, index) => {
        trailX[index] += (x - trailX[index]) * trailFollow[index];
        trailY[index] += (y - trailY[index]) * trailFollow[index];
        const trailDx = x - trailX[index];
        const trailDy = y - trailY[index];
        const angle = Math.atan2(trailDy, trailDx) * (180 / Math.PI);
        trail.style.transform = `translate3d(${trailX[index].toFixed(1)}px, ${trailY[index].toFixed(1)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg)`;
        if (Math.abs(trailDx) > 0.35 || Math.abs(trailDy) > 0.35) unsettled = true;
      });
      if (unsettled) {
        cursorRaf = requestAnimationFrame(tickCursor);
      }
    };

    const kickCursor = () => {
      if (cursorRaf === null) cursorRaf = requestAnimationFrame(tickCursor);
    };

    window.addEventListener(
      'mousemove',
      (e) => {
        x = e.clientX;
        y = e.clientY;
        if (!visible) {
          visible = true;
          rx = x;
          ry = y;
          root.style.opacity = '1';
          if (trailRoot) trailRoot.style.opacity = '1';
          trails.forEach((trail, index) => {
            trailX[index] = x;
            trailY[index] = y;
          });
        }
        const t = e.target;
        const labelEl = t && t.closest ? t.closest('[data-cursor-label]') : null;
        const interactive = t && t.closest ? t.closest('a, button, summary, input, select') : null;

        if (labelEl) {
          root.classList.add('has-label');
          root.classList.remove('is-active');
          label.textContent = labelEl.dataset.cursorLabel || '';
        } else if (interactive) {
          root.classList.add('is-active');
          root.classList.remove('has-label');
        } else {
          root.classList.remove('is-active', 'has-label');
        }
        kickCursor();
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      visible = false;
      root.style.opacity = '0';
      if (trailRoot) trailRoot.style.opacity = '0';
      if (cursorRaf !== null) {
        cancelAnimationFrame(cursorRaf);
        cursorRaf = null;
      }
    });
  }

  /* 21st.dev Spotlight Bento Takibi */
  function initSpotlights() {
    if (prefersReduced() || !isFine()) return;
    document.querySelectorAll('[data-spotlight]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
        card.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
      });
    });
  }

  /* 21st.dev Yüzen Cam Magnetic Dock (Gauss Parabolik Büyüme) */
  function initFloatingDock() {
    const dock = document.getElementById('floatingDock');
    if (!dock || prefersReduced() || !isFine()) return;
    const items = Array.from(dock.querySelectorAll('.dock-item'));

    dock.addEventListener('mousemove', (e) => {
      const rects = items.map((item) => item.getBoundingClientRect());
      items.forEach((item, index) => {
        const r = rects[index];
        const center = r.left + r.width / 2;
        const dx = e.clientX - center;
        const scale = 1 + 0.42 * Math.exp(-(dx * dx) / 2600);
        const lift = (scale - 1) * -14;
        item.style.transform = `translateY(${lift.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      });
    });

    dock.addEventListener('mouseleave', () => {
      items.forEach((item) => {
        item.style.transform = 'translateY(0) scale(1)';
      });
    });
  }

  function animateNumber(el, target, opts = {}) {
    if (!el) return;
    const { prefix = '', suffix = '', decimals = 0, duration = 420 } = opts;
    const fmt = new Intl.NumberFormat('tr-TR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    if (el._raf) cancelAnimationFrame(el._raf);
    if (prefersReduced()) {
      el.textContent = prefix + fmt.format(target) + suffix;
      el.dataset.val = String(target);
      return;
    }
    const start = parseFloat(el.dataset.val || String(target)) || 0;
    const diff = target - start;
    if (Math.abs(diff) < 0.01) {
      el.textContent = prefix + fmt.format(target) + suffix;
      el.dataset.val = String(target);
      return;
    }
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      const cur = start + diff * eased;
      el.textContent = prefix + fmt.format(cur) + suffix;
      el.dataset.val = String(cur);
      if (p < 1) el._raf = requestAnimationFrame(tick);
      else {
        el.textContent = prefix + fmt.format(target) + suffix;
        el.dataset.val = String(target);
      }
    };
    el._raf = requestAnimationFrame(tick);
  }

  /* Manyetik CTA Butonları (Yalnızca masaüstü ince işaretçilerde) */
  function initMagneticButtons() {
    if (prefersReduced() || !isFine()) return;
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 6;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 5;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* Aktif Bölüm Takibi (Navigasyon + Yüzen Dock) */
  function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.main-nav__link, .dock-item'));
    if (!sections.length || !navLinks.length) return;

    let ticking = false;
    const update = () => {
      const mid = window.scrollY + window.innerHeight * 0.36;
      let activeId = sections[0].id;
      for (const sec of sections) {
        if (sec.offsetTop <= mid) activeId = sec.id;
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('is-active', href === `#${activeId}`);
      });
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  return {
    initBlurHeadline,
    initScrollProgress,
    initReveal,
    initParallaxFloats,
    initCustomCursor,
    initSpotlights,
    initFloatingDock,
    initMagneticButtons,
    initScrollSpy,
    animateNumber
  };
})();
