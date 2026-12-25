/**
 * ============================================================================
 *  AYESHA & SHAKIB — ROYAL ISLAMIC WEDDING INVITATION LOGIC
 *  Strict Date Privacy: Date, Time, Islamic Date & Countdown are rendered
 *  ONLY after the visitor scratches >= 65% of the scratch card.
 * ============================================================================
 */
(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);
  let countdownInterval = null;

  /* --------------------------------------------------------------------------
   * 1. HYDRATE NON-DATE CONTENT FROM CENTRAL CONFIG
   * -------------------------------------------------------------------------- */
  function hydrateFromConfig() {
    // Opening overlay
    $("gateBismillah").textContent = cfg.opening.bismillah;
    $("gateTagline").textContent = cfg.opening.tagline;
    $("openInvitationBtn").textContent = cfg.opening.buttonLabel;

    // Hero (STRICT: No date or time)
    $("bismillahText").textContent = cfg.opening.bismillah;
    $("heroBrideName").textContent = cfg.bride.titleCase;
    $("heroGroomName").textContent = cfg.groom.titleCase;
    $("heroBrideHindi").textContent = cfg.bride.hindiName;
    $("heroGroomHindi").textContent = cfg.groom.hindiName;
    $("heroVenueShort").textContent = `${cfg.venue.name}, ${cfg.venue.taluka}, ${cfg.venue.district}, ${cfg.venue.state}`;

    // Bride & Groom
    $("brideFullName").textContent = cfg.bride.displayName;
    $("brideHindiName").textContent = cfg.bride.hindiName;
    $("brideFather").textContent = cfg.bride.fatherName;
    $("brideFatherHindi").textContent = cfg.bride.fatherNameHindi;
    $("brideResidence").textContent = cfg.bride.residence;

    $("groomFullName").textContent = cfg.groom.displayName;
    $("groomHindiName").textContent = cfg.groom.hindiName;
    $("groomFather").textContent = cfg.groom.fatherName;
    $("groomFatherHindi").textContent = cfg.groom.fatherNameHindi;
    $("groomResidence").textContent = cfg.groom.residence;
    if (cfg.groom.residencePending) {
      $("groomResidencePendingBadge").hidden = false;
    }

    // Scratch card pre-reveal headings (No date/time)
    $("scratchPreUrdu").textContent = cfg.scratchCard.preRevealUrdu;
    $("scratchPreTitle").textContent = cfg.scratchCard.preRevealTitle;
    $("scratchPreSubtitle").textContent = cfg.scratchCard.preRevealSubtitle;

    // Original Card (with graceful fallback SVG — no date/time)
    const cardImg = $("originalCardImg");
    cardImg.alt = cfg.originalCard.altText;
    cardImg.src = cfg.originalCard.imagePath;
    cardImg.addEventListener("error", function onCardError() {
      cardImg.removeEventListener("error", onCardError);
      cardImg.src = cfg.originalCard.fallbackPath;
    });
    $("originalCardCaption").textContent = cfg.originalCard.caption;

    // Family Invitation
    $("familyIntroHindi").textContent = cfg.family.invitationIntroHindi;
    $("familyIntroEnglish").textContent = cfg.family.invitationIntroEnglish;

    $("tanaawulTitleEnglish").textContent = cfg.family.tanaawul.titleEnglish;
    $("tanaawulTitleUrdu").textContent = cfg.family.tanaawul.titleUrdu;
    $("tanaawulDetails").textContent = cfg.family.tanaawul.details;
    $("tanaawulNote").textContent = cfg.family.tanaawul.note;
    if (cfg.family.tanaawul.pending) {
      $("tanaawulPendingBadge").hidden = false;
    }

    $("alMuntazireenTitleEnglish").textContent = cfg.family.alMuntazireen.titleEnglish;
    $("alMuntazireenTitleHindi").textContent = cfg.family.alMuntazireen.titleHindi;
    const list = $("muntazireenList");
    list.innerHTML = "";
    if (cfg.family.alMuntazireen.members.length > 0) {
      cfg.family.alMuntazireen.members.forEach((m) => {
        const li = document.createElement("li");
        li.textContent = m.relation ? `${m.name} (${m.relation})` : m.name;
        list.appendChild(li);
      });
    }
    $("muntazireenNote").textContent = cfg.family.alMuntazireen.note;
    if (cfg.family.alMuntazireen.pending || cfg.family.alMuntazireen.members.length === 0) {
      $("muntazireenPendingBadge").hidden = false;
    }

    // Gallery
    renderGallery();

    // Venue (No date/time)
    $("venueName").textContent = cfg.venue.name;
    $("venueFullAddress").textContent = cfg.venue.fullAddress;
    $("venuePlusCode").textContent = cfg.venue.plusCode;
    $("getDirectionsBtn").href = cfg.venue.mapsUrl;

    // Contacts (clickable tel: links)
    const contactGrid = $("contactGrid");
    contactGrid.innerHTML = "";
    cfg.contacts.forEach((c) => {
      const a = document.createElement("a");
      a.className = "contact-card";
      a.href = `tel:${c.tel}`;
      a.innerHTML = `
        <span class="contact-label">${escapeHtml(c.label)}</span>
        <span class="contact-number">${escapeHtml(c.display)}</span>
        <span class="contact-tap">Tap to call</span>
      `;
      contactGrid.appendChild(a);
    });

    // Dynamic WhatsApp Share Link (STRICT: NEVER contains date or time)
    const currentUrl = cfg.siteUrl || window.location.href.split("#")[0];
    const message = cfg.whatsapp.buildMessage(currentUrl);
    $("whatsappShareBtn").href = `https://wa.me/?text=${encodeURIComponent(message)}`;

    // Closing (No date/time)
    $("closingArabic").textContent = cfg.closing.arabic;
    $("closingTitle").textContent = cfg.closing.title;
    $("closingMessage").textContent = cfg.closing.message;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* --------------------------------------------------------------------------
   * 2. OPENING ENVELOPE ANIMATION
   * -------------------------------------------------------------------------- */
  function initEnvelope() {
    const overlay = $("envelopeOverlay");
    const card = $("envelopeCard");
    const openBtn = $("openInvitationBtn");
    const sealBtn = $("sealBtn");

    function triggerOpen() {
      card.classList.add("is-opening");
      setTimeout(() => {
        overlay.classList.add("is-hidden");
        document.body.classList.remove("locked");
        revealVisibleElements();
      }, 920);
    }

    openBtn.addEventListener("click", triggerOpen);
    sealBtn.addEventListener("click", triggerOpen);
  }

  /* --------------------------------------------------------------------------
   * 3. SCROLL REVEAL OBSERVER
   * -------------------------------------------------------------------------- */
  function revealVisibleElements() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
   * 4. INTERACTIVE SCRATCH CARD (>= 65% THRESHOLD) & GATED COUNTDOWN
   *    Date/time DOM nodes are NOT present in the DOM until threshold is met.
   * -------------------------------------------------------------------------- */
  function initScratchCard() {
    const canvas = $("scratchCanvas");
    const container = $("scratchCardInner");
    const revealedBox = $("scratchRevealedContent");
    const eventPanel = $("revealedEventPanel");
    const progressFill = $("scratchProgressFill");
    const progressText = $("scratchProgressText");
    const hintNote = $("scratchHintNote");
    const resetBtn = $("resetScratchBtn");
    const ctx = canvas.getContext("2d");

    const threshold = cfg.scratchCard.thresholdPercent || 65;
    let isDrawing = false;
    let isUnlocked = false;
    let strokeCount = 0;

    function clearSecretDom() {
      revealedBox.innerHTML = "";
      eventPanel.innerHTML = "";
      eventPanel.hidden = true;
      container.classList.remove("is-unlocked");
      resetBtn.hidden = true;
      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }
      progressFill.style.width = "0%";
      progressText.textContent = "0% revealed";
      hintNote.textContent = "Keep scratching gently with your finger or mouse to unlock the wedding date & countdown.";
    }

    function injectSecretDetails() {
      const ev = cfg.scratchCard.event;

      revealedBox.innerHTML = `
        <span class="reveal-eyebrow">${escapeHtml(cfg.scratchCard.revealedHeading)}</span>
        <strong class="reveal-date">${escapeHtml(ev.englishDate)}</strong>
        <p class="reveal-islamic">${escapeHtml(ev.islamicDate)}</p>
        <p class="reveal-day-time">${escapeHtml(ev.dayEnglish)} (${escapeHtml(ev.dayHindi)}) • ${escapeHtml(ev.time)}</p>
      `;

      eventPanel.innerHTML = `
        <h3 class="revealed-hindi-title">${escapeHtml(ev.headingHindi)}</h3>
        <div class="revealed-meta-grid">
          <div class="revealed-meta-box">
            <span>English Date</span>
            <strong>${escapeHtml(ev.englishDate)}</strong>
          </div>
          <div class="revealed-meta-box">
            <span>Islamic Date</span>
            <strong>${escapeHtml(ev.islamicDate)}</strong>
          </div>
          <div class="revealed-meta-box">
            <span>Day</span>
            <strong>${escapeHtml(ev.dayEnglish)} (${escapeHtml(ev.dayHindi)})</strong>
          </div>
          <div class="revealed-meta-box">
            <span>Time</span>
            <strong>${escapeHtml(ev.time)}</strong>
          </div>
        </div>
        <p class="countdown-label" id="cdStatusText">${escapeHtml(cfg.scratchCard.countdownHeading)}</p>
        <div class="countdown-grid">
          <div class="cd-item"><span class="cd-num" id="cdDays">00</span><span class="cd-unit">Days</span></div>
          <div class="cd-item"><span class="cd-num" id="cdHours">00</span><span class="cd-unit">Hours</span></div>
          <div class="cd-item"><span class="cd-num" id="cdMinutes">00</span><span class="cd-unit">Minutes</span></div>
          <div class="cd-item"><span class="cd-num" id="cdSeconds">00</span><span class="cd-unit">Seconds</span></div>
        </div>
      `;
      eventPanel.hidden = false;
      startCountdown(ev.isoDateTime);
    }

    function startCountdown(isoString) {
      const target = new Date(isoString).getTime();
      const pad = (n) => String(n).padStart(2, "0");

      function tick() {
        const dEl = $("cdDays");
        const hEl = $("cdHours");
        const mEl = $("cdMinutes");
        const sEl = $("cdSeconds");
        const stEl = $("cdStatusText");
        if (!dEl) return;

        const diff = target - Date.now();
        if (diff <= 0) {
          dEl.textContent = "00";
          hEl.textContent = "00";
          mEl.textContent = "00";
          sEl.textContent = "00";
          if (stEl) stEl.textContent = "Alhamdulillah — Today is the blessed Nikah day!";
          return;
        }

        dEl.textContent = pad(Math.floor(diff / (1000 * 60 * 60 * 24)));
        hEl.textContent = pad(Math.floor((diff / (1000 * 60 * 60)) % 24));
        mEl.textContent = pad(Math.floor((diff / (1000 * 60)) % 60));
        sEl.textContent = pad(Math.floor((diff / 1000) % 60));
      }

      tick();
      countdownInterval = setInterval(tick, 1000);
    }

    function drawFoil() {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#d4b060");
      grad.addColorStop(0.28, "#f3e2b3");
      grad.addColorStop(0.62, "#be933f");
      grad.addColorStop(1, "#ebd396");

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle diagonal shimmer texture
      ctx.strokeStyle = "rgba(255,255,255,0.25)";
      ctx.lineWidth = 1;
      for (let i = -h; i < w + h; i += 22) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - h * 0.6, h);
        ctx.stroke();
      }

      // Inner ornamental frame
      ctx.strokeStyle = "rgba(11, 61, 46, 0.35)";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(12, 12, w - 24, h - 24);

      // Foil text (NO date/time)
      ctx.fillStyle = "#083024";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.font = "600 20px 'Cormorant Garamond', Georgia, serif";
      ctx.fillText("Scratch Here to Reveal", w / 2, h / 2 - 14);

      ctx.fillStyle = "rgba(8, 48, 36, 0.82)";
      ctx.font = "600 11px 'Montserrat', sans-serif";
      ctx.fillText("✦  THE WEDDING DETAILS  ✦", w / 2, h / 2 + 16);

      canvas.classList.remove("is-cleared");
      isUnlocked = false;
      strokeCount = 0;
      clearSecretDom();
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    function scratchAt(x, y) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.fill();
    }

    function measureProgress() {
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;

      const data = ctx.getImageData(0, 0, w, h).data;
      let cleared = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 64) {
        total++;
        if (data[i] < 128) cleared++;
      }

      const pct = total > 0 ? Math.min(100, Math.round((cleared / total) * 100)) : 0;
      progressFill.style.width = `${pct}%`;
      progressText.textContent = `${pct}% revealed`;

      if (pct >= threshold && !isUnlocked) {
        unlockCard();
      }
    }

    function unlockCard() {
      isUnlocked = true;
      canvas.classList.add("is-cleared");
      container.classList.add("is-unlocked");
      progressFill.style.width = "100%";
      progressText.textContent = "Unlocked!";
      hintNote.textContent = "Mubarak! Wedding date & countdown unlocked below.";
      resetBtn.hidden = false;
      injectSecretDetails();
      fireGoldenSparkles();
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (isUnlocked) return;
      isDrawing = true;
      canvas.setPointerCapture(e.pointerId);
      const pos = getPos(e);
      scratchAt(pos.x, pos.y);
      strokeCount++;
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || isUnlocked) return;
      const pos = getPos(e);
      scratchAt(pos.x, pos.y);
      strokeCount++;
      if (strokeCount % 8 === 0) measureProgress();
    });

    canvas.addEventListener("pointerup", () => {
      if (!isDrawing) return;
      isDrawing = false;
      if (!isUnlocked) measureProgress();
    });

    resetBtn.addEventListener("click", drawFoil);

    window.addEventListener("load", drawFoil);
    setTimeout(drawFoil, 180);
  }

  /* --------------------------------------------------------------------------
   * 5. GOLDEN CONFETTI / SPARKLE BURST ON UNLOCK
   * -------------------------------------------------------------------------- */
  function fireGoldenSparkles() {
    const canvas = $("confettiCanvas");
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);

    const colors = ["#f2dfa8", "#e5cb8b", "#c49a47", "#ffffff", "#1e6e54"];
    const pieces = Array.from({ length: 75 }, () => ({
      x: w / 2 + (Math.random() - 0.5) * 180,
      y: h * 0.42,
      vx: (Math.random() - 0.5) * 11,
      vy: -5 - Math.random() * 8,
      size: 4 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    }));

    let frameCount = 0;
    function step() {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.rot += p.vrot;
        p.alpha -= 0.011;
        if (p.alpha <= 0) continue;
        alive = true;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
      frameCount++;
      if (alive && frameCount < 140) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, w, h);
    }

    requestAnimationFrame(step);
  }

  /* --------------------------------------------------------------------------
   * 6. INTERACTIVE GALLERY & LIGHTBOX
   * -------------------------------------------------------------------------- */
  function renderGallery() {
    const grid = $("galleryGrid");
    grid.innerHTML = "";

    cfg.gallery.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-card";
      btn.setAttribute("aria-label", `View ${item.title}`);

      const ornament = document.createElement("div");
      ornament.className = "gallery-fallback-ornament";
      ornament.innerHTML = `<span>${escapeHtml(item.placeholderTag)}</span><strong>${escapeHtml(item.title)}</strong>`;

      const img = document.createElement("img");
      img.src = item.imagePath;
      img.alt = item.title;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        img.remove();
      });

      const overlay = document.createElement("div");
      overlay.className = "gallery-overlay";
      overlay.innerHTML = `<strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.caption)}</span>`;

      btn.appendChild(ornament);
      btn.appendChild(img);
      btn.appendChild(overlay);

      btn.addEventListener("click", () => {
        if (btn.querySelector("img")) {
          openLightbox(item.imagePath, `${item.title} — ${item.caption}`);
        }
      });

      grid.appendChild(btn);
    });
  }

  function openLightbox(src, caption) {
    const modal = $("lightboxModal");
    $("lightboxImg").src = src;
    $("lightboxImg").alt = caption;
    $("lightboxCaption").textContent = caption;
    modal.hidden = false;
  }

  function initLightbox() {
    const modal = $("lightboxModal");
    const closeBtn = $("closeLightboxBtn");

    $("openCardModalBtn").addEventListener("click", () => {
      const img = $("originalCardImg");
      openLightbox(img.currentSrc || img.src, cfg.originalCard.caption);
    });

    const close = () => {
      modal.hidden = true;
    };
    closeBtn.addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) close();
    });
  }

  /* --------------------------------------------------------------------------
   * 7. COPY VENUE ADDRESS (No date/time)
   * -------------------------------------------------------------------------- */
  function initCopyAddress() {
    const btn = $("copyAddressBtn");
    const feedback = $("copyFeedback");

    btn.addEventListener("click", async () => {
      const text = `${cfg.venue.fullAddress} Plus Code: ${cfg.venue.plusCode}`;
      try {
        await navigator.clipboard.writeText(text);
        feedback.textContent = "Address copied to clipboard.";
      } catch {
        feedback.textContent = "Please copy: " + text;
      }
      setTimeout(() => {
        feedback.textContent = "";
      }, 3500);
    });
  }

  /* --------------------------------------------------------------------------
   * 8. MANUAL BACKGROUND MUSIC CONTROL (STRICT: NO AUTOPLAY)
   * -------------------------------------------------------------------------- */
  function initAudio() {
    const btn = $("musicToggleBtn");
    const audio = $("bgAudio");
    audio.src = cfg.audio.src;

    let isPlaying = false;
    let useSynth = false;
    let synthCtx = null;
    let synthTimer = null;

    function updateUi(playing) {
      isPlaying = playing;
      btn.classList.toggle("is-playing", playing);
      btn.setAttribute("aria-pressed", String(playing));
      btn.setAttribute("aria-label", playing ? "Pause background music" : "Play background music");
    }

    function startGentleChime() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!synthCtx) synthCtx = new AudioContextClass();
      if (synthCtx.state === "suspended") synthCtx.resume();

      const notes = [293.66, 369.99, 440.0, 554.37, 440.0, 369.99];
      let step = 0;

      function playNote() {
        const now = synthCtx.currentTime;
        const osc = synthCtx.createOscillator();
        const gain = synthCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(notes[step % notes.length], now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.04, now + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
        osc.connect(gain);
        gain.connect(synthCtx.destination);
        osc.start(now);
        osc.stop(now + 2.0);
        step++;
      }

      playNote();
      synthTimer = setInterval(playNote, 1800);
      updateUi(true);
    }

    function stopGentleChime() {
      if (synthTimer) {
        clearInterval(synthTimer);
        synthTimer = null;
      }
      updateUi(false);
    }

    audio.addEventListener("error", () => {
      useSynth = true;
    });

    btn.addEventListener("click", async () => {
      if (isPlaying) {
        if (useSynth) stopGentleChime();
        else {
          audio.pause();
          updateUi(false);
        }
        return;
      }
      if (useSynth) {
        startGentleChime();
        return;
      }
      try {
        await audio.play();
        updateUi(true);
      } catch {
        useSynth = true;
        startGentleChime();
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 9. SUBTLE FLOATING GOLD PARTICLES
   * -------------------------------------------------------------------------- */
  function initAmbientParticles() {
    const canvas = $("ambientCanvas");
    const ctx = canvas.getContext("2d");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    const particles = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    function seed() {
      particles.length = 0;
      for (let i = 0; i < 24; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.4 + Math.random() * 2.6,
          vy: 0.16 + Math.random() * 0.3,
          vx: (Math.random() - 0.5) * 0.2,
          alpha: 0.2 + Math.random() * 0.36
        });
      }
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx;
        if (p.y > h + 10) {
          p.y = -10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 203, 139, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }

    resize();
    seed();
    frame();
    window.addEventListener("resize", resize);
  }

  /* --------------------------------------------------------------------------
   * BOOT
   * -------------------------------------------------------------------------- */
  hydrateFromConfig();
  initEnvelope();
  initScratchCard();
  initLightbox();
  initCopyAddress();
  initAudio();
  initAmbientParticles();
})();
