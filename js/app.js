/* ==========================================================================
   ALAZ GT — Uygulama Mantığı (Konfigüratör, Garaj, Süreç, Fiyat, SSS, Form)
   ========================================================================== */

(() => {
  const DATA = window.ALAZ_DATA;
  const MOTION = window.ALAZ_MOTION;
  const TUNNEL = window.ALAZ_TUNNEL;
  if (!DATA || !MOTION) return;

  const STORAGE_KEY = 'alaz_garage_v1';
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3400);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWrite(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Sessiz devam et
    }
  }

  /* 1. Tema */
  function initTheme() {
    const btn = document.getElementById('themeToggle');
    let saved = 'dark';
    try {
      saved = localStorage.getItem('alaz_theme') || 'dark';
    } catch {
      saved = 'dark';
    }
    applyTheme(saved);
    if (btn) {
      btn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
        try {
          localStorage.setItem('alaz_theme', next);
        } catch {
          // Sessiz devam et
        }
        showToast(next === 'light' ? 'Açık Galeri Modu açıldı.' : 'Obsidyen Stüdyo Modu açıldı.');
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.setAttribute('aria-pressed', String(theme === 'light'));
      btn.setAttribute(
        'aria-label',
        theme === 'light' ? 'Koyu stüdyo moduna geç' : 'Açık galeri moduna geç'
      );
    }
  }

  /* 2. Mobil Menü */
  function initDrawer() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;
    const close = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      drawer.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  /* 3. İmza Modül: ALAZ GT Fotogerçekçi Canlı Araç Konfigüratörü */
  const cfg = {
    paint: 'copper',
    drivetrain: 'performance',
    wheel: 'turbine',
    driveMode: 'sport',
    nightLight: false,
    viewAngle: 'front',
    doorOpen: false,
    camYaw: 0,
    camPitch: 0,
    cockpitPov: 'driver',
    activeHotspot: 'led',
    activeCockpitHotspot: 'yoke',
    garage: safeRead(STORAGE_KEY, [])
  };

  function initConfigurator() {
    // 4 gerçek boya fotoğrafını önceden önbelleğe al (anlık geçiş için)
    Object.values(DATA.paints).forEach((p) => {
      const pre = new Image();
      pre.src = p.img;
    });

    const paintWrap = document.getElementById('paintChoices');
    if (paintWrap) {
      paintWrap.innerHTML = Object.entries(DATA.paints)
        .map(
          ([k, p]) => `
          <button type="button" class="paint-btn" role="radio" data-paint="${k}" aria-checked="${k === cfg.paint}">
            <span class="paint-dot" style="background:${p.dot}"></span>
            <span>${p.name}</span>
          </button>`
        )
        .join('');

      paintWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-paint]');
        if (!btn) return;
        cfg.paint = btn.dataset.paint;
        cfg.viewAngle = 'front';
        paintWrap.querySelectorAll('[data-paint]').forEach((b) =>
          b.setAttribute('aria-checked', String(b.dataset.paint === cfg.paint))
        );
        document.querySelectorAll('[data-car-view]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b.dataset.carView === 'front'))
        );
        updateCarUI(true);
      });
    }

    document.querySelectorAll('[data-drivetrain]').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.drivetrain = b.dataset.drivetrain;
        document.querySelectorAll('[data-drivetrain]').forEach((x) =>
          x.setAttribute('aria-pressed', String(x === b))
        );
        updateCarUI(false, true);
      });
    });

    document.querySelectorAll('[data-wheel]').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.wheel = b.dataset.wheel;
        document.querySelectorAll('[data-wheel]').forEach((x) =>
          x.setAttribute('aria-pressed', String(x === b))
        );
        updateCarUI(false, true);
      });
    });

    // Sürüş Modu (Konfor / Spor / Pist)
    document.querySelectorAll('[data-drive-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.driveMode = b.dataset.driveMode;
        document.querySelectorAll('[data-drive-mode]').forEach((x) =>
          x.setAttribute('aria-pressed', String(x === b))
        );
        updateCarUI(false, true);
      });
    });

    // Gece Stüdyosu Işığı
    const nightBtn = document.getElementById('toggleNightBtn');
    if (nightBtn) {
      nightBtn.addEventListener('click', () => {
        cfg.nightLight = !cfg.nightLight;
        nightBtn.setAttribute('aria-pressed', String(cfg.nightLight));
        updateCarUI(false);
      });
    }

    // Stüdyo Açı Seçici (Ön 3/4 · Arka 3/4 · Rüzgâr Tüneli · Kokpit)
    document.querySelectorAll('[data-car-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cfg.viewAngle = btn.dataset.carView;
        if (cfg.viewAngle !== 'front') cfg.doorOpen = false;
        document.querySelectorAll('[data-car-view]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        );
        updateCarUI(true);
      });
    });

    // Kapıyı Aç / Kapat & İç Mekândan Kokpite Geçiş
    const toggleDoor = (forceState) => {
      if (cfg.viewAngle !== 'front') {
        cfg.viewAngle = 'front';
        document.querySelectorAll('[data-car-view]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b.dataset.carView === 'front'))
        );
        updateCarUI(true);
      }
      cfg.doorOpen = typeof forceState === 'boolean' ? forceState : !cfg.doorOpen;
      syncDoorState();
      renderHotspotCard(true);
    };

    const enterCockpit = () => {
      const vp = document.getElementById('studioViewport');
      if (vp) vp.classList.add('is-entering-cockpit');
      setTimeout(() => {
        cfg.doorOpen = false;
        cfg.camYaw = -72;
        cfg.camPitch = 0;
        cfg.viewAngle = 'cockpit';
        cfg.activeCockpitHotspot = 'yoke';
        document.querySelectorAll('[data-car-view]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b.dataset.carView === 'cockpit'))
        );
        syncDoorState();
        updateCarUI(true);
        animateCockpitTo(0, 0, 820);
        if (vp) vp.classList.remove('is-entering-cockpit');
      }, 280);
    };

    const doorPin = document.getElementById('doorHotspotPin');
    const doorBtn = document.getElementById('doorToggleBtn');
    const doorCabin = document.getElementById('doorPortalCabin');
    const enterBtn = document.getElementById('enterCockpitBtn');
    const exitBtn = document.getElementById('exitCockpitBtn');

    if (doorPin) doorPin.addEventListener('click', () => toggleDoor());
    if (doorBtn) doorBtn.addEventListener('click', () => toggleDoor());
    if (doorCabin) doorCabin.addEventListener('click', enterCockpit);
    if (enterBtn) enterBtn.addEventListener('click', enterCockpit);
    if (exitBtn) {
      exitBtn.addEventListener('click', () => {
        cfg.viewAngle = 'front';
        cfg.doorOpen = false;
        cfg.camYaw = 0;
        document.querySelectorAll('[data-car-view]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b.dataset.carView === 'front'))
        );
        syncDoorState();
        applyCockpitYaw(0);
        updateCarUI(true);
      });
    }

    // 180° Kokpit Kamerası (easeInOutCubic 720ms + Sürükle + Kaydırıcı + Klavye + Dokunmatik)
    const povBtn = document.getElementById('cockpitPovBtn');
    const autoBtn = document.getElementById('cockpitAutoBtn');
    const cockpitVid = document.getElementById('cockpitVideo');
    if (povBtn) {
      povBtn.addEventListener('click', () => {
        cfg.cockpitPov = cfg.cockpitPov === 'driver' ? 'studio' : 'driver';
        animateCockpitTo(0, 0, COCKPIT_CAM.ANIM_DURATION_MS);
        updateCarUI(true);
      });
    }
    if (autoBtn && cockpitVid) {
      autoBtn.addEventListener('click', () => {
        const vp = document.getElementById('studioViewport');
        if (cockpitVid.paused) {
          cancelCockpitAnim();
          if (vp) vp.classList.add('is-touring');
          cockpitVid.play().catch(() => {});
          autoBtn.setAttribute('aria-pressed', 'true');
          autoBtn.classList.add('is-active');
          autoBtn.textContent = 'Duraklat';
        } else {
          cockpitVid.pause();
          if (vp) vp.classList.remove('is-touring');
          autoBtn.setAttribute('aria-pressed', 'false');
          autoBtn.classList.remove('is-active');
          autoBtn.textContent = 'Tur ▶';
        }
      });

      cockpitVid.addEventListener('timeupdate', () => {
        if (cockpitVid.paused || cfg.viewAngle !== 'cockpit') return;
        const dur = cockpitVid.duration || 8;
        const pct = Math.min(1, Math.max(0, cockpitVid.currentTime / dur));
        const deg = Math.round(-90 + pct * 180);
        const range = document.getElementById('cockpitYawRange');
        const readout = document.getElementById('cockpitYawValue');
        const zoneLabel = document.getElementById('cockpitZoneLabel');
        if (range) range.value = String(deg);
        if (readout) readout.textContent = `${deg > 0 ? '+' : ''}${deg}°`;
        if (zoneLabel) {
          zoneLabel.textContent =
            deg <= -35
              ? 'SOL · DİREKSİYON & OLED'
              : deg >= 35
                ? 'SAĞ · YOLCU KOLTUĞU & KABİN'
                : 'MERKEZ · ORTA KONSOL & CAM TAVAN';
        }
      });
    }
    const yawRange = document.getElementById('cockpitYawRange');
    const vpCam = document.getElementById('studioViewport');
    if (yawRange) {
      yawRange.addEventListener('input', () => {
        cancelCockpitAnim();
        applyCockpitYaw(Number(yawRange.value), cfg.camPitch);
      });
    }
    document.querySelectorAll('[data-cam-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        animateCockpitTo(Number(btn.dataset.camPreset), 0, COCKPIT_CAM.ANIM_DURATION_MS);
      });
    });
    if (vpCam) {
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let startYaw = 0;
      let startPitch = 0;
      vpCam.addEventListener('pointerdown', (e) => {
        if (cfg.viewAngle !== 'cockpit') return;
        if (e.target.closest('button, input, .cockpit-cam-hud')) return;
        cancelCockpitAnim();
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        startYaw = cfg.camYaw;
        startPitch = cfg.camPitch;
        vpCam.classList.add('is-dragging');
        if (vpCam.setPointerCapture) vpCam.setPointerCapture(e.pointerId);
      });
      vpCam.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const zoom = cfg.cockpitPov === 'driver' ? COCKPIT_CAM.ZOOM_DRIVER : COCKPIT_CAM.ZOOM_STUDIO;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const deltaYaw = -(dx / Math.max(220, vpCam.clientWidth)) * (210 / zoom);
        const deltaPitch = (dy / Math.max(160, vpCam.clientHeight)) * (26 / zoom);
        applyCockpitYaw(startYaw + deltaYaw, startPitch + deltaPitch);
      });
      const stopDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        vpCam.classList.remove('is-dragging');
        if (e && vpCam.releasePointerCapture && vpCam.hasPointerCapture && vpCam.hasPointerCapture(e.pointerId)) {
          vpCam.releasePointerCapture(e.pointerId);
        }
      };
      vpCam.addEventListener('pointerup', stopDrag);
      vpCam.addEventListener('pointercancel', stopDrag);
    }

    document.addEventListener('keydown', (e) => {
      if (cfg.viewAngle !== 'cockpit') return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.id !== 'cockpitYawRange') return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        animateCockpitTo(cfg.camYaw - COCKPIT_CAM.KEY_STEP_DEG, cfg.camPitch, 420);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        animateCockpitTo(cfg.camYaw + COCKPIT_CAM.KEY_STEP_DEG, cfg.camPitch, 420);
      }
    });

    // Kokpit İçi Eklenti Noktaları
    document.querySelectorAll('[data-cockpit-hotspot]').forEach((pin) => {
      pin.addEventListener('click', () => {
        const key = pin.dataset.cockpitHotspot;
        cfg.activeCockpitHotspot = cfg.activeCockpitHotspot === key ? null : key;
        renderHotspotCard(true);
      });
    });

    // Fotoğraf Üzeri Mühendislik Noktaları (Hotspots)
    document.querySelectorAll('[data-hotspot]').forEach((pin) => {
      pin.addEventListener('click', () => {
        cfg.doorOpen = false;
        syncDoorState();
        const key = pin.dataset.hotspot;
        cfg.activeHotspot = cfg.activeHotspot === key ? null : key;
        renderHotspotCard(true);
      });
    });

    const closeHs = document.getElementById('closeHotspotBtn');
    if (closeHs) {
      closeHs.addEventListener('click', () => {
        if (cfg.viewAngle === 'cockpit') {
          cfg.activeCockpitHotspot = null;
        } else {
          cfg.doorOpen = false;
          cfg.activeHotspot = null;
          syncDoorState();
        }
        renderHotspotCard(true);
      });
    }

    const saveBtn = document.getElementById('saveCarBtn');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const p = DATA.paints[cfg.paint];
        const d = DATA.drivetrains[cfg.drivetrain];
        const w = DATA.wheels[cfg.wheel];
        const m = DATA.driveModes[cfg.driveMode] || DATA.driveModes.sport;
        const total = d.priceCash + w.priceDelta;
        const priceStr = (total / 1000000).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const entry = {
          id: 'g-' + Date.now(),
          paint: cfg.paint,
          drivetrain: cfg.drivetrain,
          wheel: cfg.wheel,
          driveMode: cfg.driveMode,
          title: `${p.name} · ${d.label}`,
          sub: `${w.label} · ${m.label} · ${priceStr}M ₺`
        };
        cfg.garage = [entry, ...cfg.garage].slice(0, 6);
        safeWrite(STORAGE_KEY, cfg.garage);
        renderGarage();
        showToast(`“${p.name} ALAZ GT” garajına kaydedildi!`);
      });
    }

    updateCarUI(false);
    renderHotspotCard();
    renderGarage();
  }

  // 180° Kokpit Kamera Sabit Ayarları (Kolayca düzenlenebilir)
  const COCKPIT_CAM = {
    FOV_PERSPECTIVE: 440,
    ZOOM_DRIVER: 1.88,
    ZOOM_STUDIO: 1.38,
    MIN_YAW: -90,
    MAX_YAW: 90,
    MIN_PITCH: -8,
    MAX_PITCH: 8,
    ANIM_DURATION_MS: 720,
    KEY_STEP_DEG: 24
  };

  let cockpitRaf = null;
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function cancelCockpitAnim() {
    if (cockpitRaf) {
      cancelAnimationFrame(cockpitRaf);
      cockpitRaf = null;
    }
  }

  function animateCockpitTo(targetYaw, targetPitch = 0, duration = COCKPIT_CAM.ANIM_DURATION_MS) {
    cancelCockpitAnim();
    const clampedTargetYaw = Math.max(COCKPIT_CAM.MIN_YAW, Math.min(COCKPIT_CAM.MAX_YAW, targetYaw));
    const clampedTargetPitch = Math.max(COCKPIT_CAM.MIN_PITCH, Math.min(COCKPIT_CAM.MAX_PITCH, targetPitch));
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyCockpitYaw(clampedTargetYaw, clampedTargetPitch);
      return;
    }
    const startYaw = cfg.camYaw;
    const startPitch = cfg.camPitch;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / Math.max(120, duration));
      const eased = easeInOutCubic(progress);
      applyCockpitYaw(
        startYaw + (clampedTargetYaw - startYaw) * eased,
        startPitch + (clampedTargetPitch - startPitch) * eased
      );
      if (progress < 1) {
        cockpitRaf = requestAnimationFrame(step);
      } else {
        cockpitRaf = null;
      }
    };
    cockpitRaf = requestAnimationFrame(step);
  }

  function applyCockpitYaw(deg, pitchDeg = cfg.camPitch) {
    const clamped = Math.max(COCKPIT_CAM.MIN_YAW, Math.min(COCKPIT_CAM.MAX_YAW, deg));
    const clampedPitch = Math.max(COCKPIT_CAM.MIN_PITCH, Math.min(COCKPIT_CAM.MAX_PITCH, pitchDeg));
    const rounded = Math.round(clamped);
    cfg.camYaw = clamped;
    cfg.camPitch = clampedPitch;

    const vp = document.getElementById('studioViewport');
    const range = document.getElementById('cockpitYawRange');
    const readout = document.getElementById('cockpitYawValue');
    if (vp) {
      const isDriver = cfg.cockpitPov === 'driver';
      const norm = clamped / COCKPIT_CAM.MAX_YAW;
      const panX = isDriver ? (norm <= 0 ? 13 - norm * 13 : 13 - norm * 40) : -norm * 14;
      const panY = (isDriver ? 3 - Math.abs(norm) * 2.2 : 0) + clampedPitch * 0.35;
      const rotY = norm * (isDriver ? 32 : 14);
      const originX = isDriver ? 50 + norm * 20 : 50;
      vp.style.setProperty('--cam-fov', `${COCKPIT_CAM.FOV_PERSPECTIVE}px`);
      vp.style.setProperty('--cam-zoom', String(isDriver ? COCKPIT_CAM.ZOOM_DRIVER : COCKPIT_CAM.ZOOM_STUDIO));
      vp.style.setProperty('--cam-origin-x', `${originX.toFixed(1)}%`);
      vp.style.setProperty('--cam-x', `${panX.toFixed(2)}%`);
      vp.style.setProperty('--cam-y', `${panY.toFixed(2)}%`);
      vp.style.setProperty('--cam-yaw', `${rotY.toFixed(2)}deg`);
      vp.style.setProperty('--cam-pitch', `${(-clampedPitch * 0.7).toFixed(2)}deg`);
      vp.style.setProperty('--cam-hud-x', `${(-norm * 14).toFixed(1)}px`);
    }
    const cockpitVid = document.getElementById('cockpitVideo');
    const autoBtn = document.getElementById('cockpitAutoBtn');
    if (vp) vp.classList.remove('is-touring');
    if (cockpitVid && cfg.viewAngle === 'cockpit') {
      if (!cockpitVid.paused) {
        cockpitVid.pause();
        if (autoBtn) {
          autoBtn.setAttribute('aria-pressed', 'false');
          autoBtn.classList.remove('is-active');
          autoBtn.textContent = 'Tur ▶';
        }
      }
      if (cockpitVid.readyState >= 1) {
        const targetTime = 0.25 + ((clamped + 90) / 180) * 4.95;
        if (Math.abs(cockpitVid.currentTime - targetTime) > 0.04) {
          cockpitVid.currentTime = targetTime;
        }
      }
    }
    const zoneLabel = document.getElementById('cockpitZoneLabel');
    if (zoneLabel) {
      zoneLabel.textContent =
        rounded <= -35
          ? 'SOL · SÜRÜCÜ KAPISI & AYNA'
          : rounded >= 35
            ? 'SAĞ · YOLCU KOLTUĞU & KAPI'
            : 'MERKEZ · DİREKSİYON & OLED';
    }
    if (range) range.value = String(rounded);
    if (readout) readout.textContent = `${rounded > 0 ? '+' : ''}${rounded}°`;
    document.querySelectorAll('[data-cam-preset]').forEach((b) =>
      b.classList.toggle('is-active', Math.abs(Number(b.dataset.camPreset) - rounded) <= 2)
    );
  }

  function syncDoorState() {
    const vp = document.getElementById('studioViewport');
    const portal = document.getElementById('doorPortal');
    const doorBtn = document.getElementById('doorToggleBtn');
    const doorPin = document.getElementById('doorHotspotPin');
    const enterBtn = document.getElementById('enterCockpitBtn');
    const doorCabin = document.getElementById('doorPortalCabin');
    const open = cfg.viewAngle === 'front' && cfg.doorOpen;

    if (vp) vp.classList.toggle('is-door-open', open);
    if (portal) portal.setAttribute('aria-hidden', String(!open));
    if (doorBtn) {
      doorBtn.setAttribute('aria-pressed', String(open));
      doorBtn.textContent = open ? 'Kapıyı Kapat' : 'Kapıyı Aç';
    }
    if (doorPin) doorPin.setAttribute('aria-pressed', String(open));
    if (enterBtn) enterBtn.tabIndex = open ? 0 : -1;
    if (doorCabin) doorCabin.tabIndex = open ? 0 : -1;
  }

  function renderHotspotCard(animateSwap = false) {
    const vp = document.getElementById('studioViewport');
    const card = document.getElementById('hotspotCard');
    const layer = document.getElementById('hotspotLayer');
    const cockpitLayer = document.getElementById('cockpitHotspotLayer');
    const camHud = document.getElementById('cockpitCamHud');
    const exitBtn = document.getElementById('exitCockpitBtn');
    const closeBtn = document.getElementById('closeHotspotBtn');
    const isFront = cfg.viewAngle === 'front';
    const isCockpit = cfg.viewAngle === 'cockpit';
    const isDriverPov = isCockpit && cfg.cockpitPov === 'driver';
    const povBtn = document.getElementById('cockpitPovBtn');

    if (vp) {
      vp.classList.toggle('is-cockpit', isCockpit);
      vp.classList.toggle('is-driver-pov', isDriverPov);
      if (isCockpit) {
        vp.removeAttribute('data-cursor-label');
      } else {
        vp.setAttribute('data-cursor-label', 'İncele');
      }
    }
    if (layer) layer.hidden = !isFront;
    if (cockpitLayer) {
      cockpitLayer.hidden = !isCockpit;
      cockpitLayer.classList.toggle('is-driver-pov', isDriverPov);
    }
    if (povBtn) {
      povBtn.setAttribute('aria-pressed', String(isDriverPov));
      povBtn.textContent = isDriverPov ? 'Sürücü Koltuğu' : 'Stüdyo Kokpit';
    }
    if (camHud) camHud.hidden = !isCockpit;
    if (exitBtn) exitBtn.hidden = !isCockpit;
    const cockpitVid = document.getElementById('cockpitVideo');
    const autoBtn = document.getElementById('cockpitAutoBtn');
    if (cockpitVid) {
      cockpitVid.hidden = !isCockpit;
      if (!isCockpit) {
        if (vp) vp.classList.remove('is-touring');
        if (!cockpitVid.paused) {
          cockpitVid.pause();
          if (autoBtn) {
            autoBtn.setAttribute('aria-pressed', 'false');
            autoBtn.classList.remove('is-active');
            autoBtn.textContent = 'Tur ▶';
          }
        }
      }
    }
    syncDoorState();

    document.querySelectorAll('[data-hotspot]').forEach((p) =>
      p.setAttribute('aria-pressed', String(!cfg.doorOpen && p.dataset.hotspot === cfg.activeHotspot))
    );
    document.querySelectorAll('[data-cockpit-hotspot]').forEach((p) =>
      p.setAttribute('aria-pressed', String(p.dataset.cockpitHotspot === cfg.activeCockpitHotspot))
    );

    if (!card) return;

    let hs = null;
    if (isFront && cfg.doorOpen) {
      hs = {
        k: 'KABİN ÖNİZLEMESİ · AÇIK KAPI',
        title: 'Kelebek Kapı Açıldı · İç Mekâna Geç',
        desc: 'Açılan pencereye veya “Kokpite Gir →” butonuna tıklayarak 34” OLED kokpite ve iç eklentilere geçebilirsin.'
      };
    } else if (isFront && cfg.activeHotspot && DATA.hotspots[cfg.activeHotspot]) {
      hs = DATA.hotspots[cfg.activeHotspot];
    } else if (isCockpit && cfg.activeCockpitHotspot && DATA.cockpitHotspots[cfg.activeCockpitHotspot]) {
      hs = DATA.cockpitHotspots[cfg.activeCockpitHotspot];
    }

    if (!hs) {
      card.classList.remove('is-open');
      card.setAttribute('aria-hidden', 'true');
      if (closeBtn) closeBtn.tabIndex = -1;
      return;
    }

    const wasOpen = card.classList.contains('is-open');
    document.getElementById('hotspotK').textContent = hs.k;
    document.getElementById('hotspotTitle').textContent = hs.title;
    document.getElementById('hotspotDesc').textContent = hs.desc;
    card.classList.add('is-open');
    card.setAttribute('aria-hidden', 'false');
    if (closeBtn) closeBtn.tabIndex = 0;

    if (animateSwap && wasOpen) {
      card.classList.remove('is-switching');
      void card.offsetWidth;
      card.classList.add('is-switching');
    }
  }

  function pulseTelemetryTiles() {
    const strip = document.getElementById('specStrip');
    if (!strip) return;
    const tiles = strip.querySelectorAll('.spec-tile');
    tiles.forEach((tile, i) => {
      clearTimeout(tile._pulseStart);
      clearTimeout(tile._pulseEnd);
      tile.classList.remove('is-pulsing');
      tile._pulseStart = setTimeout(() => {
        void tile.offsetWidth;
        tile.classList.add('is-pulsing');
        tile._pulseEnd = setTimeout(() => tile.classList.remove('is-pulsing'), 460);
      }, i * 38);
    });
  }

  let swapTimer = null;

  function updateCarUI(animateSwap = false, pulseTelemetry = false) {
    const p = DATA.paints[cfg.paint] || DATA.paints.copper;
    const d = DATA.drivetrains[cfg.drivetrain];
    const w = DATA.wheels[cfg.wheel];
    const m = DATA.driveModes[cfg.driveMode] || DATA.driveModes.sport;

    const viewport = document.getElementById('studioViewport');
    const specStrip = document.getElementById('specStrip');
    const photo = document.getElementById('studioPhoto');
    const angleKey = cfg.viewAngle === 'cockpit' && cfg.cockpitPov === 'driver' ? 'driverPov' : cfg.viewAngle;
    const angle = DATA.studioAngles[angleKey] || DATA.studioAngles.front;
    const targetSrc = angle.dynamicPaint ? p.img : angle.img;
    const targetAlt = angle.dynamicPaint ? `ALAZ GT ${p.name} stüdyo ön 3/4 görünümü` : angle.alt;

    if (viewport) {
      viewport.classList.toggle('is-night', cfg.nightLight);
      viewport.style.setProperty('--mode-color', m.color);
    }
    if (specStrip) {
      specStrip.style.setProperty('--mode-color', m.color);
    }

    if (photo && photo.getAttribute('src') !== targetSrc) {
      clearTimeout(swapTimer);
      if (animateSwap && viewport) {
        viewport.classList.add('is-swapping');
        swapTimer = setTimeout(() => {
          photo.src = targetSrc;
          photo.alt = targetAlt;
          viewport.classList.remove('is-swapping');
        }, 140);
      } else {
        photo.src = targetSrc;
        photo.alt = targetAlt;
        if (viewport) viewport.classList.remove('is-swapping');
      }
    }

    renderHotspotCard(false);

    const liveHp = Math.round(d.hp * m.hpMult);
    const liveZero = Number((d.zeroTo100 + m.zeroDelta).toFixed(1));
    const liveRange = d.range + w.rangeDelta + m.rangeDelta;

    const badge = document.getElementById('carPaintLabel');
    if (badge) badge.textContent = `${p.name.toUpperCase()} · ${m.label.toUpperCase()} · ${liveHp} HP`;

    if (pulseTelemetry) pulseTelemetryTiles();

    MOTION.animateNumber(document.getElementById('specHp'), liveHp, { suffix: ' HP' });
    MOTION.animateNumber(document.getElementById('specZero'), liveZero, { suffix: ' sn', decimals: 1 });
    MOTION.animateNumber(document.getElementById('specRange'), liveRange, { suffix: ' km' });
    const priceM = (d.priceCash + w.priceDelta) / 1000000;
    MOTION.animateNumber(document.getElementById('specPrice'), priceM, { suffix: 'M ₺', decimals: 2 });
  }

  function renderGarage() {
    const wrap = document.getElementById('garageList');
    if (!wrap) return;
    if (!cfg.garage.length) {
      wrap.innerHTML = `<p style="font-size:0.84rem; color:var(--text-muted);">Henüz garajında kayıtlı araç yok. Rengi ve motoru seçip yukarıdan kaydedebilirsin.</p>`;
      return;
    }
    wrap.innerHTML = cfg.garage
      .map((item) => {
        const p = DATA.paints[item.paint] || DATA.paints.copper;
        return `
          <div class="garage-card">
            <div style="display:flex; align-items:center; gap:0.5rem; font-weight:700; font-size:0.88rem;">
              <span class="paint-dot" style="background:${p.dot}; width:13px; height:13px;"></span>
              <span>${escapeHTML(item.title)}</span>
            </div>
            <span class="mono" style="font-size:0.75rem; color:var(--text-muted);">${escapeHTML(item.sub)}</span>
            <div style="display:flex; gap:0.45rem; margin-top:0.25rem;">
              <button type="button" class="btn btn--outline btn--sm" data-load-car="${item.id}">Yükle</button>
              <button type="button" class="btn btn--outline btn--sm" data-del-car="${item.id}">Sil</button>
            </div>
          </div>`;
      })
      .join('');

    wrap.querySelectorAll('[data-load-car]').forEach((b) => {
      b.addEventListener('click', () => {
        const f = cfg.garage.find((g) => g.id === b.dataset.loadCar);
        if (!f) return;
        cfg.paint = f.paint;
        cfg.drivetrain = f.drivetrain;
        cfg.wheel = f.wheel;
        cfg.driveMode = f.driveMode || 'sport';
        cfg.viewAngle = 'front';
        document.querySelectorAll('[data-paint]').forEach((x) =>
          x.setAttribute('aria-checked', String(x.dataset.paint === cfg.paint))
        );
        document.querySelectorAll('[data-drivetrain]').forEach((x) =>
          x.setAttribute('aria-pressed', String(x.dataset.drivetrain === cfg.drivetrain))
        );
        document.querySelectorAll('[data-wheel]').forEach((x) =>
          x.setAttribute('aria-pressed', String(x.dataset.wheel === cfg.wheel))
        );
        document.querySelectorAll('[data-drive-mode]').forEach((x) =>
          x.setAttribute('aria-pressed', String(x.dataset.driveMode === cfg.driveMode))
        );
        document.querySelectorAll('[data-car-view]').forEach((x) =>
          x.setAttribute('aria-pressed', String(x.dataset.carView === 'front'))
        );
        updateCarUI(true, true);
        showToast('Garajdaki araç yapılandırması yüklendi.');
      });
    });

    wrap.querySelectorAll('[data-del-car]').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.garage = cfg.garage.filter((g) => g.id !== b.dataset.delCar);
        safeWrite(STORAGE_KEY, cfg.garage);
        renderGarage();
      });
    });
  }

  /* 4. HorizonX 3 Adımlı İnteraktif Süreç & ⌘K Komut Paleti */
  function initProcess() {
    const list = document.getElementById('processList');
    const cmdQuery = document.getElementById('cmdQueryText');
    const cmdRows = document.getElementById('cmdResults');
    if (!list || !cmdRows) return;

    let currentStep = 0;
    let cmdImgTimer = null;
    const cmdPreviewBox = document.getElementById('cmdPreviewBox');
    const cmdPreviewImg = document.getElementById('cmdPreviewImg');
    const cmdPreviewCaption = document.getElementById('cmdPreviewCaption');

    const selectStep = (idx) => {
      const step = DATA.processSteps[idx];
      if (!step) return;
      currentStep = idx;
      list.querySelectorAll('.step-btn').forEach((b, i) => b.classList.toggle('is-active', i === idx));
      if (cmdQuery) cmdQuery.textContent = step.cmdQuery;
      cmdRows.innerHTML = step.rows
        .map(
          (r, rowIdx) => `
          <div class="cmd-row ${r.selected ? 'is-selected' : ''}" style="--row-d:${rowIdx * 45}ms;">
            <span style="font-weight:600;">${escapeHTML(r.name)}</span>
            <span class="mono" style="font-size:0.75rem; color:var(--accent-text);">${escapeHTML(r.meta)}</span>
          </div>`
        )
        .join('');

      if (cmdPreviewImg && step.img) {
        clearTimeout(cmdImgTimer);
        if (cmdPreviewBox) cmdPreviewBox.classList.add('is-swapping');
        cmdImgTimer = setTimeout(() => {
          cmdPreviewImg.src = step.img;
          cmdPreviewImg.alt = step.imgAlt || step.title;
          if (cmdPreviewCaption) cmdPreviewCaption.textContent = step.imgCaption || '';
          if (cmdPreviewBox) cmdPreviewBox.classList.remove('is-swapping');
        }, 120);
      }
    };

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const next = (currentStep + 1) % DATA.processSteps.length;
        selectStep(next);
        showToast(`⌘K Komut Paleti: Adım 0${next + 1} seçildi.`);
      }
    });

    list.innerHTML = DATA.processSteps
      .map(
        (s, i) => `
        <button type="button" class="step-btn ${i === 0 ? 'is-active' : ''}" data-step-idx="${i}">
          <span class="mono" style="font-size:0.74rem; color:var(--accent-text);">ADIM ${s.num}</span>
          <strong style="font-size:1rem;">${escapeHTML(s.title)}</strong>
          <span style="font-size:0.86rem; color:var(--text-secondary);">${escapeHTML(s.desc)}</span>
        </button>`
      )
      .join('');

    list.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-step-idx]');
      if (btn) selectStep(Number(btn.dataset.stepIdx));
    });
    selectStep(0);
  }

  /* 5. Marquee, Paketler & SSS */
  function initMarqueeAndTiers() {
    const mTrack = document.getElementById('reviewMarquee');
    if (mTrack) {
      const items = [...DATA.reviews, ...DATA.reviews];
      mTrack.innerHTML = items
        .map(
          (r) => `
          <article class="quote-card">
            <div style="color:var(--accent-copper); font-size:0.85rem;">★★★★★</div>
            <p style="font-size:0.88rem; color:var(--text-primary);">“${escapeHTML(r.quote)}”</p>
            <div class="mono" style="font-size:0.74rem; color:var(--text-muted); margin-top:auto;">${escapeHTML(r.name)} · ${escapeHTML(r.role)}</div>
          </article>`
        )
        .join('');
    }

    let billing = 'monthly'; // monthly | cash
    const renderPricing = () => {
      const grid = document.getElementById('pricingGrid');
      if (!grid) return;
      grid.innerHTML = DATA.tiers
        .map((t) => {
          const val = billing === 'monthly'
            ? `${t.monthly.toLocaleString('tr-TR')} ₺`
            : `${(t.cash / 1000000).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}M ₺`;
          const unit = billing === 'monthly' ? '/ ay (48 ay)' : 'anahtar teslim';
          return `
            <article class="price-card ${t.popular ? 'price-card--popular' : ''}">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <h3>${escapeHTML(t.name)}</h3>
                  ${t.popular ? `<span class="eyebrow" style="padding:0.22rem 0.6rem;">En Popüler</span>` : ''}
                </div>
                <p style="font-size:0.86rem; margin-top:0.35rem;">${escapeHTML(t.desc)}</p>
                <div style="margin-top:1.15rem;">
                  <div class="price-val tabular">${val}</div>
                  <div class="mono" style="font-size:0.74rem; color:var(--text-muted);">${unit}</div>
                </div>
                <ul style="margin-top:1.2rem; display:flex; flex-direction:column; gap:0.5rem; font-size:0.88rem; color:var(--text-secondary);">
                  ${t.features.map((f) => `<li>✓ ${escapeHTML(f)}</li>`).join('')}
                </ul>
              </div>
              <a href="#randevu" class="btn ${t.popular ? 'btn--primary' : 'btn--outline'}" style="width:100%;">Test Sürüşü Ayırt</a>
            </article>`;
        })
        .join('');
    };

    document.querySelectorAll('[data-billing]').forEach((b) => {
      b.addEventListener('click', () => {
        billing = b.dataset.billing;
        document.querySelectorAll('[data-billing]').forEach((x) =>
          x.setAttribute('aria-pressed', String(x === b))
        );
        renderPricing();
      });
    });
    renderPricing();

    const faqWrap = document.getElementById('faqList');
    if (faqWrap) {
      faqWrap.innerHTML = DATA.faqs
        .map(
          (f, i) => `
          <details class="faq-item" ${i === 0 ? 'open' : ''}>
            <summary><span>${escapeHTML(f.q)}</span><span class="mono" style="color:var(--accent-text);">+</span></summary>
            <div class="faq-item__body">${escapeHTML(f.a)}</div>
          </details>`
        )
        .join('');
    }
  }

  /* 6. Test Sürüşü Randevu Formu */
  function initForm() {
    const form = document.getElementById('driveForm');
    const confirm = document.getElementById('driveConfirm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('driveName').value.trim();
      const email = document.getElementById('driveEmail').value.trim();
      const city = document.getElementById('driveCity').value;
      const err = document.getElementById('driveError');

      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        err.textContent = 'Lütfen adınızı ve geçerli bir e-posta adresinizi girin.';
        return;
      }
      err.textContent = '';
      const code = `ALZ-${Math.floor(1000 + Math.random() * 9000)}`;
      form.style.display = 'none';
      if (confirm) {
        confirm.hidden = false;
        confirm.innerHTML = `
          <span class="eyebrow">RANDEVU ONAYLANDI · ${code}</span>
          <h3 style="margin-top:0.75rem;">Pistte Görüşürüz, ${escapeHTML(name)}</h3>
          <p style="margin-top:0.4rem; font-size:0.9rem;"><strong>${escapeHTML(city)}</strong> deneyim pisti için davetiye özeti <strong>${escapeHTML(email)}</strong> adresine iletildi.</p>
          <div style="margin-top:0.9rem;"><button type="button" class="btn btn--outline btn--sm" id="resetDriveFormBtn">Yeni Randevu Oluştur</button></div>
        `;
        const resetBtn = document.getElementById('resetDriveFormBtn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            form.reset();
            form.style.display = '';
            confirm.hidden = true;
          });
        }
      }
      showToast(`Test sürüşü talebin alındı! Kod: ${code}`);
    });
  }

  /* 7. Kaydırmalı Aero Karşılaştırma & 800V Canlı Şarj Widget'ı */
  function initCompareAndEvWidget() {
    const stage = document.getElementById('compareStage');
    const pctLabel = document.getElementById('comparePctLabel');
    if (stage) {
      let split = 52;
      let dragging = false;

      const applySplit = (val) => {
        split = Math.max(5, Math.min(95, Math.round(val)));
        stage.style.setProperty('--split', `${split}%`);
        stage.setAttribute('aria-valuenow', String(split));
        if (pctLabel) pctLabel.textContent = `%${split} / %${100 - split}`;
      };

      const updateFromClientX = (clientX) => {
        const r = stage.getBoundingClientRect();
        if (r.width <= 0) return;
        applySplit(((clientX - r.left) / r.width) * 100);
      };

      stage.addEventListener('pointerdown', (e) => {
        dragging = true;
        stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      });
      stage.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        updateFromClientX(e.clientX);
      });
      const stop = () => {
        dragging = false;
      };
      stage.addEventListener('pointerup', stop);
      stage.addEventListener('pointercancel', stop);

      stage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          applySplit(split - 5);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          applySplit(split + 5);
        }
      });

      applySplit(52);
    }

    // 800V EV Drive Widget + 81 İl Türkiye Rota Planlayıcısı
    const slider = document.getElementById('evSocSlider');
    const socVal = document.getElementById('evSocVal');
    const rangeBadge = document.getElementById('evRangeBadge');
    const barFill = document.getElementById('evBarFill');
    const routeBox = document.getElementById('evRouteBox');
    const routeTag = document.getElementById('evRouteTag');
    const routeTitle = document.getElementById('evRouteTitle');
    const routeSub = document.getElementById('evRouteSub');
    const chargeBtn = document.getElementById('evChargeBtn');
    const lowTestBtn = document.getElementById('evLowTestBtn');
    const fromSelect = document.getElementById('routeFromSelect');
    const toSelect = document.getElementById('routeToSelect');
    const swapBtn = document.getElementById('routeSwapBtn');

    if (!slider) return;
    let chargeTimer = null;

    const cities = Array.isArray(DATA.trCities) ? DATA.trCities : [];
    const cityMap = new Map(cities.map((c) => [c[0], { code: c[0], name: c[1], lat: c[2], lon: c[3] }]));

    if (fromSelect && toSelect && cities.length) {
      const optsHtml = cities
        .map((c) => `<option value="${c[0]}">${c[0]} · ${escapeHTML(c[1])}</option>`)
        .join('');
      fromSelect.innerHTML = optsHtml;
      toSelect.innerHTML = optsHtml;
      fromSelect.value = '23'; // Elazığ
      toSelect.value = '27';   // Gaziantep (318 km)
    }

    const getCityDistanceKm = (aCode, bCode) => {
      if (!aCode || !bCode || aCode === bCode) return 0;
      const key = aCode < bCode ? `${aCode}-${bCode}` : `${bCode}-${aCode}`;
      if (DATA.trRoadKm && DATA.trRoadKm[key]) return DATA.trRoadKm[key];
      const a = cityMap.get(aCode);
      const b = cityMap.get(bCode);
      if (!a || !b) return 0;
      const toRad = (d) => (d * Math.PI) / 180;
      const dLat = toRad(b.lat - a.lat);
      const dLon = toRad(b.lon - a.lon);
      const h =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
      const airKm = 6371 * 2 * Math.asin(Math.sqrt(h));
      return Math.round(airKm * 1.24);
    };

    const updateEv = (soc) => {
      const pct = Math.max(6, Math.min(100, Math.round(soc)));
      const km = Math.round((pct / 100) * 620);
      const color = pct < 22 ? '#EF4444' : pct < 45 ? '#E07A42' : '#22C55E';

      if (socVal) socVal.textContent = `%${pct}`;
      if (rangeBadge) rangeBadge.textContent = `${km} km menzil`;
      if (barFill) {
        barFill.style.setProperty('--ev-pct', `${pct}%`);
        barFill.style.setProperty('--ev-color', color);
      }

      const fromCity = fromSelect ? cityMap.get(fromSelect.value) : null;
      const toCity = toSelect ? cityMap.get(toSelect.value) : null;
      const fromName = fromCity ? fromCity.name : 'Elazığ';
      const toName = toCity ? toCity.name : 'Gaziantep';
      const routeKm = getCityDistanceKm(fromSelect && fromSelect.value, toSelect && toSelect.value);
      const routeStr = routeKm.toLocaleString('tr-TR');

      const needsCharge = pct < 22 || (routeKm > 0 && km < routeKm + 35);
      if (routeBox) routeBox.classList.toggle('is-reroute', needsCharge);

      if (routeKm === 0) {
        if (routeTag) routeTag.textContent = `ŞEHİR İÇİ · ${fromName.toUpperCase()} (0 KM)`;
        if (routeTitle) routeTitle.textContent = 'Şehirlerarası Rota İçin Farklı Bir Varış İli Seç';
        if (routeSub) routeSub.textContent = `Mevcut batarya (%${pct}) ile ${km} km kesintisiz sürüş menzilin hazır.`;
        return;
      }

      if (!needsCharge) {
        const arrivalPct = Math.max(6, Math.round(((km - routeKm) / 620) * 100));
        if (routeTag) routeTag.textContent = `DİREKT ROTA · ${fromName.toUpperCase()} → ${toName.toUpperCase()} · ${routeStr} KM`;
        if (routeTitle) routeTitle.textContent = `Menzil Yeterli — Kesintisiz Sürüş (${routeStr} km)`;
        if (routeSub) routeSub.textContent = `Mevcut menzil: ${km} km · Varışta tahmini kalan şarj: %${arrivalPct} · 350 kW istasyon ağı hazır.`;
      } else {
        const deficit = Math.max(40, routeKm + 35 - km);
        const stops = Math.max(1, Math.ceil(deficit / 434));
        const mins = stops * 14;
        if (routeTag) routeTag.textContent = `800V ŞARJ ROTASI · ${fromName.toUpperCase()} → ${toName.toUpperCase()} · ${routeStr} KM`;
        if (routeTitle) {
          routeTitle.textContent =
            pct < 22 && km >= routeKm + 35
              ? 'Düşük Batarya Uyarısı — En Yakın 350 kW İstasyon Eklendi'
              : `${stops} Adet 350 kW Şarj Molası Planlandı (~${mins} dk)`;
        }
        if (routeSub) {
          routeSub.textContent = `Mevcut menzil (${km} km), ${routeStr} km rota için ${stops}×14 dk (%80) ultra hızlı şarj durağı gerektirir.`;
        }
      }
    };

    if (fromSelect) fromSelect.addEventListener('change', () => updateEv(Number(slider.value)));
    if (toSelect) toSelect.addEventListener('change', () => updateEv(Number(slider.value)));
    if (swapBtn && fromSelect && toSelect) {
      swapBtn.addEventListener('click', () => {
        const tmp = fromSelect.value;
        fromSelect.value = toSelect.value;
        toSelect.value = tmp;
        updateEv(Number(slider.value));
      });
    }

    slider.addEventListener('input', () => {
      clearInterval(chargeTimer);
      updateEv(Number(slider.value));
    });

    if (lowTestBtn) {
      lowTestBtn.addEventListener('click', () => {
        clearInterval(chargeTimer);
        slider.value = '12';
        updateEv(12);
        showToast('Düşük şarj algılandı — en yakın 350 kW şarj noktası rotaya eklendi!');
      });
    }

    if (chargeBtn) {
      chargeBtn.addEventListener('click', () => {
        clearInterval(chargeTimer);
        let cur = Number(slider.value);
        if (cur >= 80) cur = 12;
        showToast('800V ultra hızlı şarj başlatıldı...');
        chargeTimer = setInterval(() => {
          cur += 2;
          slider.value = String(Math.min(80, cur));
          updateEv(Math.min(80, cur));
          if (cur >= 80) {
            clearInterval(chargeTimer);
            showToast('Şarj %80 seviyesine ulaştı (+496 km menzil hazır)!');
          }
        }, 45);
      });
    }

    updateEv(78);
  }

  /* 0. Hero Flow Videosu Oynat / Duraklat & Hareket Hassasiyeti Koruması */
  function initHeroVideo() {
    const vid = document.getElementById('heroVideo');
    const btn = document.getElementById('heroVideoToggle');
    if (!vid) return;

    const source = vid.dataset.src;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const connection = navigator.connection;
    const saveData = connection && (
      connection.saveData ||
      ['slow-2g', '2g', '3g'].includes(connection.effectiveType)
    );
    let loadRequested = false;
    let autoStarted = false;
    let userPaused = false;
    let pageLoaded = document.readyState === 'complete';
    let heroVisible = !('IntersectionObserver' in window);
    let idleId = null;
    let fallbackTimer = null;

    const syncBtn = () => {
      if (!btn) return;
      const isPaused = vid.paused;
      btn.textContent = isPaused ? 'Videoyu Oynat' : 'Videoyu Duraklat';
      btn.setAttribute('aria-pressed', String(isPaused));
    };

    const loadAndPlay = () => {
      if (!loadRequested && source) {
        loadRequested = true;
        vid.src = source;
        vid.load();
      }
      if (vid.paused) vid.play().catch(() => {});
    };

    const cancelAutoplay = () => {
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
        idleId = null;
      }
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    };

    const scheduleAutoplay = () => {
      if (reduced || saveData || !pageLoaded || !heroVisible || document.hidden || loadRequested ||
          idleId !== null || fallbackTimer !== null) return;
      const start = () => {
        idleId = null;
        fallbackTimer = null;
        if (!document.hidden && heroVisible) {
          autoStarted = true;
          loadAndPlay();
        }
      };
      fallbackTimer = setTimeout(() => {
        fallbackTimer = null;
        if ('requestIdleCallback' in window) {
          idleId = window.requestIdleCallback(start, { timeout: 1800 });
        } else {
          start();
        }
      }, 500);
    };

    vid.addEventListener('play', syncBtn);
    vid.addEventListener('pause', syncBtn);

    if (reduced) {
      vid.pause();
    }
    syncBtn();

    if (!pageLoaded) {
      window.addEventListener('load', () => {
        pageLoaded = true;
        scheduleAutoplay();
      }, { once: true });
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        heroVisible = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.25);
        if (heroVisible) {
          if (autoStarted && !userPaused) vid.play().catch(() => {});
          else scheduleAutoplay();
        } else {
          cancelAutoplay();
          if (autoStarted && !userPaused) vid.pause();
        }
      }, { threshold: 0.25 });
      observer.observe(document.getElementById('hero') || vid);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAutoplay();
        if (autoStarted && !userPaused) vid.pause();
      } else if (heroVisible) {
        if (autoStarted && !userPaused) vid.play().catch(() => {});
        else scheduleAutoplay();
      }
    });

    if (btn) {
      btn.addEventListener('click', () => {
        cancelAutoplay();
        if (vid.paused) {
          userPaused = false;
          loadAndPlay();
        } else {
          userPaused = true;
          vid.pause();
        }
      });
    }
  }

  /* 0B. Üst Menü Arka Plan Müziği Aç / Kapat (5 Dk Kesintisiz Fon + Yumuşak Fade) */
  function initBgAudio() {
    const btn = document.getElementById('audioToggle');
    const audio = document.getElementById('bgAudio');
    if (!btn || !audio) return;

    audio.volume = 0;
    let fadeTimer = null;
    const targetVol = 0.7;

    const fadeTo = (dest, onDone) => {
      clearInterval(fadeTimer);
      fadeTimer = setInterval(() => {
        const diff = dest - audio.volume;
        if (Math.abs(diff) <= 0.05) {
          audio.volume = dest;
          clearInterval(fadeTimer);
          if (onDone) onDone();
        } else {
          audio.volume = Math.max(0, Math.min(1, audio.volume + (diff > 0 ? 0.06 : -0.06)));
        }
      }, 30);
    };

    btn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().then(() => {
          btn.setAttribute('aria-pressed', 'true');
          btn.setAttribute('aria-label', 'Arka plan müziğini kapat');
          fadeTo(targetVol);
          showToast('Stüdyo arka plan müziği açıldı.');
        }).catch(() => {
          showToast('Tarayıcı sesi başlatamadı, lütfen tekrar tıklayın.');
        });
      } else {
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', 'Arka plan müziğini aç');
        fadeTo(0, () => audio.pause());
        showToast('Arka plan müziği kapatıldı.');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroVideo();
    initBgAudio();
    initTheme();
    initDrawer();
    if (TUNNEL) TUNNEL.init();
    initConfigurator();
    initProcess();
    initMarqueeAndTiers();
    initCompareAndEvWidget();
    initForm();

    MOTION.initBlurHeadline();
    MOTION.initScrollProgress();
    MOTION.initReveal();
    MOTION.initParallaxFloats();
    MOTION.initCustomCursor();
    MOTION.initSpotlights();
    MOTION.initFloatingDock();
    MOTION.initMagneticButtons();
    MOTION.initScrollSpy();
  });
})();
