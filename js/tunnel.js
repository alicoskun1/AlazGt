/* ==========================================================================
   ALAZ GT — HorizonX GalleryRing 3D Yörünge Vitrini (Saf Vanilla JS + CSS 3D)
   4 Mod: Flat (Elips) · Tilt (Derin Disk) · Ring (3D Silindir) · Galeri
   ========================================================================== */

window.ALAZ_TUNNEL = (() => {
  function init() {
    const stageEl = document.getElementById('ringStage');
    const wrapEl = document.getElementById('ringWrap');
    const galleryEl = document.getElementById('ringGalleryGrid');
    const hintEl = document.getElementById('ringHint');
    const controlsEl = document.getElementById('ringControls');
    const controlsToggle = document.getElementById('ringControlsToggle');
    const controlsBody = document.getElementById('ringControlsBody');
    const sizeSlider = document.getElementById('ringSizeSlider');
    const radiusSlider = document.getElementById('ringRadiusSlider');
    const rotSlider = document.getElementById('ringRotSlider');
    const sizeVal = document.getElementById('ringSizeVal');
    const radiusVal = document.getElementById('ringRadiusVal');
    const rotVal = document.getElementById('ringRotVal');
    const resetBtn = document.getElementById('ringResetBtn');
    const DATA = window.ALAZ_DATA;
    if (!stageEl || !wrapEl || !galleryEl || !DATA) return;

    const slides = DATA.tunnelSlides || [];
    const n = slides.length;
    const step = n ? 360 / n : 0;

    let layout = 'tilt'; // flat | tilt | ring | gallery
    let cardSize = 1;
    let radiusScale = 1;
    let rotation = 0;
    let stageW = stageEl.clientWidth || 1000;
    let stageH = stageEl.clientHeight || 560;
    let hovering = false;
    let dragging = false;
    let inViewport = !('IntersectionObserver' in window);
    let dragStartX = 0;
    let dragStartRot = 0;
    let animationFrame = null;
    let last = 0;

    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    // Kart DOM elemanlarını oluştur
    wrapEl.innerHTML = slides
      .map(
        (s, i) => `
        <div class="r-card" data-ring-card="${i}">
          <img src="${s.img}" alt="${s.title}" loading="${i < 4 ? 'eager' : 'lazy'}" draggable="false">
          <div class="r-card__cap">${s.title}</div>
        </div>`
      )
      .join('');

    galleryEl.innerHTML = slides
      .map(
        (s, i) => `
        <div class="g-card">
          <img src="${s.img}" alt="${s.title}" loading="${i < 4 ? 'eager' : 'lazy'}" draggable="false">
          <div class="r-card__cap">${s.title}</div>
        </div>`
      )
      .join('');

    const cards = Array.from(wrapEl.querySelectorAll('.r-card'));

    function render() {
      const fit = clamp(stageW / 1140, 0.56, 1.12);
      const cardW = Math.round(170 * cardSize * fit);
      const cardH = Math.round(135 * cardSize * fit);
      const rx = Math.round(Math.max(cardW * 1.35, stageW * 0.31) * radiusScale);
      const ry = Math.round(Math.max(cardH * 0.65, stageH * 0.27) * radiusScale);
      const cylR = Math.round(
        Math.max(cardW * 1.25, ((cardW * n) / (2 * Math.PI)) * 1.08) * radiusScale
      );

      stageEl.classList.toggle('is-grab', layout !== 'gallery');
      stageEl.classList.toggle('is-perspective', layout === 'ring');

      wrapEl.hidden = layout === 'gallery';
      galleryEl.hidden = layout !== 'gallery';

      if (layout === 'gallery') {
        galleryEl.style.setProperty('--cw', `${cardW}px`);
        galleryEl.style.setProperty('--ch', `${cardH}px`);
      } else {
        wrapEl.style.transform = layout === 'ring' ? `rotateY(${rotation.toFixed(2)}deg)` : 'none';

        cards.forEach((card, i) => {
          card.style.width = `${cardW}px`;
          card.style.height = `${cardH}px`;
          card.style.marginLeft = `${-cardW / 2}px`;
          card.style.marginTop = `${-cardH / 2}px`;

          if (layout === 'ring') {
            const eff = (((i * step + rotation) % 360) + 360) % 360;
            const facing = Math.cos((eff * Math.PI) / 180);
            const opacity = (0.3 + 0.7 * (facing * 0.5 + 0.5)).toFixed(3);
            card.style.transform = `rotateY(${i * step}deg) translateZ(${cylR}px)`;
            card.style.opacity = opacity;
            card.style.zIndex = String(Math.round(facing * 100));
            return;
          }

          const a = ((i * step + rotation) * Math.PI) / 180;
          const x = rx * Math.sin(a);
          const y = -ry * Math.cos(a);
          const depth = Math.cos(a);
          const d01 = depth * 0.5 + 0.5;
          let scale;
          let opacity;
          let extra = '';
          if (layout === 'tilt') {
            scale = 0.72 + 0.44 * d01;
            opacity = (0.36 + 0.64 * d01).toFixed(3);
          } else {
            scale = 0.92 + 0.1 * d01;
            opacity = (0.82 + 0.18 * d01).toFixed(3);
            extra = ` rotate(${((x / (rx || 1)) * 8).toFixed(2)}deg)`;
          }
          card.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})${extra}`;
          card.style.opacity = opacity;
          card.style.zIndex = String(Math.round(depth * 100));
        });
      }

      const rotDeg = Math.round(((rotation % 360) + 360) % 360);
      if (rotVal) rotVal.textContent = `${rotDeg}°`;
      if (rotSlider) {
        rotSlider.value = String(rotDeg);
        rotSlider.disabled = layout === 'gallery';
      }
      if (sizeVal) sizeVal.textContent = `${cardSize.toFixed(2)}×`;
      if (radiusVal) radiusVal.textContent = `${radiusScale.toFixed(2)}×`;
      if (hintEl) {
        hintEl.textContent =
          layout === 'gallery' ? 'Seçili Stüdyo Açıları' : 'Sürükle, Kaydır veya Yön Tuşlarıyla Döndür';
      }
    }

    // Düzen Sekmeleri (Flat / Tilt / Ring / Galeri)
    document.querySelectorAll('[data-ring-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        layout = btn.dataset.ringLayout;
        document.querySelectorAll('[data-ring-layout]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        render();
        updateAnimation();
      });
    });

    // Kontroller Paneli
    if (controlsToggle && controlsEl && controlsBody) {
      controlsToggle.addEventListener('click', () => {
        const open = controlsEl.classList.toggle('is-open');
        controlsBody.hidden = !open;
        controlsToggle.setAttribute('aria-expanded', String(open));
      });
    }
    if (sizeSlider) {
      sizeSlider.addEventListener('input', () => {
        cardSize = parseFloat(sizeSlider.value);
        render();
      });
    }
    if (radiusSlider) {
      radiusSlider.addEventListener('input', () => {
        radiusScale = parseFloat(radiusSlider.value);
        render();
      });
    }
    if (rotSlider) {
      rotSlider.addEventListener('input', () => {
        rotation = parseFloat(rotSlider.value);
        render();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        cardSize = 1;
        radiusScale = 1;
        rotation = 0;
        if (sizeSlider) sizeSlider.value = '1';
        if (radiusSlider) radiusSlider.value = '1';
        render();
      });
    }

    // Sürükleme, Pasif Scroll ve Klavye Ok Tuşları
    stageEl.addEventListener('pointerdown', (e) => {
      if (layout === 'gallery') return;
      if (e.target && e.target.closest && e.target.closest('.ring-layout-switch, .ring-controls')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      stageEl.classList.add('is-dragging');
      dragStartX = e.clientX;
      dragStartRot = rotation;
      stageEl.setPointerCapture && stageEl.setPointerCapture(e.pointerId);
      updateAnimation();
    });

    stageEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      rotation = dragStartRot + (e.clientX - dragStartX) * 0.35;
      render();
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      stageEl.classList.remove('is-dragging');
      stageEl.releasePointerCapture && stageEl.releasePointerCapture(e.pointerId);
      updateAnimation();
    };
    stageEl.addEventListener('pointerup', endDrag);
    stageEl.addEventListener('pointercancel', endDrag);

    stageEl.addEventListener(
      'wheel',
      (e) => {
        if (layout === 'gallery') return;
        if (e.target && e.target.closest && e.target.closest('.ring-controls')) return;
        rotation += e.deltaY * 0.12;
        render();
      },
      { passive: true }
    );

    stageEl.addEventListener('keydown', (e) => {
      if (layout === 'gallery') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        rotation += 22;
        render();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        rotation -= 22;
        render();
      }
    });

    stageEl.addEventListener('mouseenter', () => {
      hovering = true;
      updateAnimation();
    });
    stageEl.addEventListener('mouseleave', () => {
      hovering = false;
      updateAnimation();
    });

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver((entries) => {
        const r = entries[0] && entries[0].contentRect;
        if (r) {
          stageW = r.width || stageW;
          stageH = r.height || stageH;
          render();
        }
      });
      ro.observe(stageEl);
    }

    const canAnimate = () =>
      inViewport && !document.hidden && !reduced && !hovering && !dragging && layout !== 'gallery';

    function tick(t) {
      animationFrame = null;
      if (!canAnimate()) {
        last = 0;
        return;
      }
      const dt = last ? t - last : 16;
      last = t;
      rotation += (dt / 1000) * 6.5;
      render();
      animationFrame = requestAnimationFrame(tick);
    }

    function updateAnimation() {
      if (canAnimate()) {
        if (animationFrame === null) animationFrame = requestAnimationFrame(tick);
      } else if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
        last = 0;
      }
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        inViewport = entries.some((entry) => entry.isIntersecting);
        updateAnimation();
      });
      observer.observe(stageEl);
    }

    render();
    document.addEventListener('visibilitychange', updateAnimation);
    updateAnimation();
  }

  return { init };
})();
