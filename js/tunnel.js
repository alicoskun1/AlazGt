/* ==========================================================================
   ALAZ GT — HorizonX GalleryRing 3D Yörünge Vitrini (Saf Vanilla JS + CSS 3D)
   4 Düzen + 360°: Flat · Tilt · Ring · Galeri · Video kare tarama
   ========================================================================== */

window.ALAZ_TUNNEL = (() => {
  function init() {
    const stageEl = document.getElementById('ringStage');
    const wrapEl = document.getElementById('ringWrap');
    const galleryEl = document.getElementById('ringGalleryGrid');
    const spinViewer = document.getElementById('ringSpinViewer');
    const spinVideo = document.getElementById('ringSpinVideo');
    const spinStatus = document.getElementById('ringSpinStatus');
    const spinStatusText = document.getElementById('ringSpinStatusText');
    const spinRetry = document.getElementById('ringSpinRetry');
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

    let layout = 'tilt'; // flat | tilt | ring | gallery | spin360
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
    let spinAngle = 0;
    let dragStartSpinAngle = 0;
    let spinReady = false;
    let spinLoaded = false;
    let spinSeekFrame = null;
    let lastSpinProgress = -10;
    let animationFrame = null;
    let last = 0;

    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const normalizeAngle = (angle) => ((angle % 360) + 360) % 360;

    function setSpinStatus(message, failed = false) {
      if (!spinStatus || !spinStatusText) return;
      spinStatus.hidden = !message;
      spinStatusText.textContent = message;
      if (spinRetry) spinRetry.hidden = !failed;
    }

    function queueSpinSeek() {
      if (
        !spinVideo ||
        !spinReady ||
        !Number.isFinite(spinVideo.duration) ||
        spinVideo.duration <= 0 ||
        spinSeekFrame !== null
      ) {
        return;
      }

      spinSeekFrame = requestAnimationFrame(() => {
        spinSeekFrame = null;
        const time = (spinAngle / 360) * spinVideo.duration;
        if (Math.abs(spinVideo.currentTime - time) > 0.02) spinVideo.currentTime = time;
      });
    }

    function loadSpinVideo() {
      if (!spinVideo || spinLoaded) return;
      const source = spinVideo.dataset.src;
      if (!source) {
        setSpinStatus('360° video kaynağı bulunamadı.', true);
        return;
      }

      if (spinVideo.dataset.poster) spinVideo.poster = spinVideo.dataset.poster;
      spinVideo.preload = 'auto';
      spinReady = false;
      lastSpinProgress = -10;
      setSpinStatus('360° görünüm hazırlanıyor…');
      spinLoaded = true;
      spinVideo.src = source;
    }

    function markSpinReady() {
      if (!spinVideo || spinReady) return;
      spinReady = true;
      setSpinStatus('');
      queueSpinSeek();
    }

    function updateSpinProgress() {
      if (
        !spinVideo ||
        !spinLoaded ||
        spinReady ||
        !Number.isFinite(spinVideo.duration) ||
        spinVideo.duration <= 0 ||
        !spinVideo.buffered.length
      ) {
        return;
      }

      let bufferedEnd = 0;
      for (let i = 0; i < spinVideo.buffered.length; i += 1) {
        bufferedEnd = Math.max(bufferedEnd, spinVideo.buffered.end(i));
      }
      const percent = Math.floor(
        (Math.min(bufferedEnd, spinVideo.duration) / spinVideo.duration) * 100
      );
      if (percent >= 99) {
        markSpinReady();
        return;
      }

      const progressBand = Math.floor(percent / 10) * 10;
      if (progressBand > lastSpinProgress) {
        lastSpinProgress = progressBand;
        setSpinStatus(`360° görünüm yükleniyor · ${progressBand}%`);
      }
    }

    if (spinVideo) {
      spinVideo.addEventListener('progress', updateSpinProgress);
      spinVideo.addEventListener('canplaythrough', markSpinReady);
      spinVideo.addEventListener('error', () => {
        spinReady = false;
        setSpinStatus('360° görünüm yüklenemedi. Bağlantını kontrol edip yeniden dene.', true);
      });
    }
    if (spinRetry && spinVideo) {
      spinRetry.addEventListener('click', () => {
        spinVideo.pause();
        spinVideo.removeAttribute('src');
        spinLoaded = false;
        spinReady = false;
        loadSpinVideo();
      });
    }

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
      const isGallery = layout === 'gallery';
      const isSpin = layout === 'spin360';

      stageEl.classList.toggle('is-grab', !isGallery);
      stageEl.classList.toggle('is-perspective', layout === 'ring');
      stageEl.classList.toggle('is-spin360', isSpin);
      stageEl.setAttribute(
        'aria-label',
        isSpin ? 'ALAZ GT 360 derece araç görünümü' : 'ALAZ GT etkileşimli 3D yörünge galerisi'
      );

      wrapEl.hidden = isGallery || isSpin;
      galleryEl.hidden = !isGallery;
      if (spinViewer) spinViewer.hidden = !isSpin;
      if (controlsEl) controlsEl.hidden = isSpin;

      if (isGallery) {
        galleryEl.style.setProperty('--cw', `${cardW}px`);
        galleryEl.style.setProperty('--ch', `${cardH}px`);
      } else if (!isSpin) {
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
        rotSlider.disabled = isGallery || isSpin;
      }
      if (sizeVal) sizeVal.textContent = `${cardSize.toFixed(2)}×`;
      if (radiusVal) radiusVal.textContent = `${radiusScale.toFixed(2)}×`;
      if (hintEl) {
        hintEl.textContent =
          isGallery
            ? 'Seçili Stüdyo Açıları'
            : isSpin
              ? 'Sürükle · Kaydır · ← → ile 360° döndür'
              : 'Sürükle, Kaydır veya Yön Tuşlarıyla Döndür';
      }
    }

    // Düzen Sekmeleri ve isteğe bağlı 360° araç görünümü
    document.querySelectorAll('[data-ring-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        layout = btn.dataset.ringLayout;
        if (layout === 'spin360') loadSpinVideo();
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
      if (layout === 'gallery' || (layout === 'spin360' && !spinReady)) return;
      if (
        e.target &&
        e.target.closest &&
        e.target.closest('.ring-layout-switch, .ring-controls, .ring-spin360__status')
      ) {
        return;
      }
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      stageEl.classList.add('is-dragging');
      dragStartX = e.clientX;
      if (layout === 'spin360') dragStartSpinAngle = spinAngle;
      else dragStartRot = rotation;
      stageEl.setPointerCapture && stageEl.setPointerCapture(e.pointerId);
      updateAnimation();
    });

    stageEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      if (layout === 'spin360') {
        const width = Math.max(stageW, 1);
        spinAngle = normalizeAngle(dragStartSpinAngle + ((e.clientX - dragStartX) / width) * 360);
        queueSpinSeek();
      } else {
        rotation = dragStartRot + (e.clientX - dragStartX) * 0.35;
      }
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
        if (
          e.target &&
          e.target.closest &&
          e.target.closest('.ring-controls, .ring-spin360__status')
        ) {
          return;
        }
        if (layout === 'spin360') {
          if (!spinReady) return;
          spinAngle = normalizeAngle(spinAngle + e.deltaY * 0.12);
          queueSpinSeek();
        } else {
          rotation += e.deltaY * 0.12;
        }
        render();
      },
      { passive: true }
    );

    stageEl.addEventListener('keydown', (e) => {
      if (layout === 'gallery') return;
      if (layout === 'spin360') {
        if (!spinReady) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          spinAngle = normalizeAngle(spinAngle + (e.key === 'ArrowRight' ? 10 : -10));
          queueSpinSeek();
          render();
        }
        return;
      }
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
      inViewport &&
      !document.hidden &&
      !reduced &&
      !hovering &&
      !dragging &&
      layout !== 'gallery' &&
      layout !== 'spin360';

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
