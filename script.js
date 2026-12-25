/* ==========================================================================
   ALL ABOUT — LARGE-BALL SPORTS
   Pure HTML + CSS + JavaScript (no external libraries).
   Features:
   - Infinite carousel with 3D holographic tilt & 3D card flip transition
   - Detail modal with RPG typewriter, sound typing & stats grid
   - VS Battle Mode (Stat Comparison with animated bars)
   - Quick Quiz mini-game (6 questions, coin/buzz SFX, shake, rank badge)
   - Stamp Collector achievement HUD (localStorage persistence + 6/6 banner)
   - CRT / Arcade Mode visual filter toggle
   - Pixel confetti burst canvas & hero floating particles canvas
   - Scroll reveal animations (IntersectionObserver) for all sections
   - Interactive creator speech bubbles & 8-bit Web Audio SFX engine
   ========================================================================== */
(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     DATA
     ------------------------------------------------------------------------ */
  const SPORTS = [
    {
      id: "volley",
      card: "VOLLEY",
      title: "VOLLEYBALL",
      img: "assets/volley.png",
      w: 516,
      h: 700,
      alt: "Volleyball player jumping to spike a blue and yellow ball",
      text:
        "DICIPTAKAN PADA TAHUN 1895 DI AS OLEH WILLIAM G. MORGAN DENGAN NAMA ASLI \"MINTONETTE\", OLAHRAGA INI DIRANCANG SEBAGAI ALTERNATIF BOLA BASKET DALAM RUANGAN YANG TIDAK TERLALU MENGURAS TENAGA UNTUK ORANG DEWASA YANG LEBIH TUA.",
      stats: [
        ["ORIGIN", "USA, 1895"],
        ["TEAM", "6 PLAYERS"],
        ["BALL", "260-280 G"],
        ["NET", "2.43 M"]
      ],
      cmp: {
        team: 6,
        teamLabel: "6 PLAYERS",
        ball: 270,
        ballLabel: "260-280 G",
        duration: 75,
        durationLabel: "~75 MIN (EST)",
        year: 1895
      }
    },
    {
      id: "soccer",
      card: "SOCCER",
      title: "SOCCER",
      img: "assets/soccer.png",
      w: 463,
      h: 700,
      alt: "Soccer player in a navy kit dribbling a football",
      text:
        "SEPAK BOLA MODERN DIMULAI DI INGGRIS PADA TAHUN 1863 SETELAH ATURAN RESMINYA DIPISAHKAN DARI RUGBI. KIPER PADA MASA AWAL BAHKAN TIDAK MEMAKAI SARUNG TANGAN!\n\n" +
        "BOLA SEPAK AWAL TERBUAT DARI KULIT JAHIT YANG MEMBUNGKUS KANDUNG KEMIH BABI YANG DITIUP, SEHINGGA BERAT DAN PENYOK SAAT BASAH. POLA HITAM-PUTIH IKONIKNYA BARU DIPERKENALKAN ADIDAS PADA PIALA DUNIA 1970 AGAR LEBIH MUDAH TERLIHAT DI LAYAR TV HITAM-PUTIH!",
      stats: [
        ["ORIGIN", "ENGLAND, 1863"],
        ["TEAM", "11 PLAYERS"],
        ["BALL", "410-450 G"],
        ["MATCH", "2 X 45 MIN"]
      ],
      cmp: {
        team: 11,
        teamLabel: "11 PLAYERS",
        ball: 430,
        ballLabel: "410-450 G",
        duration: 90,
        durationLabel: "90 MIN",
        year: 1863
      }
    },
    {
      id: "basket",
      card: "BASKET",
      title: "BASKETBALL",
      img: "assets/basket.png",
      w: 510,
      h: 700,
      alt: "Basketball player dribbling an orange ball",
      text:
        "DICIPTAKAN PADA TAHUN 1891 OLEH JAMES NAISMITH DI SPRINGFIELD, MASSACHUSETTS, AS. IA MEMBUTUHKAN PERMAINAN DALAM RUANGAN AGAR MURID-MURIDNYA TETAP AKTIF SELAMA MUSIM DINGIN, SEHINGGA IA MEMAKUKAN DUA KERANJANG PERSIK KE DINDING BALKON.",
      stats: [
        ["ORIGIN", "USA, 1891"],
        ["TEAM", "5 PLAYERS"],
        ["BALL", "600-650 G"],
        ["RIM", "3.05 M"]
      ],
      cmp: {
        team: 5,
        teamLabel: "5 PLAYERS",
        ball: 625,
        ballLabel: "600-650 G",
        duration: 48,
        durationLabel: "48 MIN (NBA)",
        year: 1891
      }
    },
    {
      id: "rugby",
      card: "RUGBY",
      title: "RUGBY",
      img: "assets/rugby.png",
      w: 440,
      h: 700,
      alt: "Rugby player running with an oval ball",
      text:
        "DIMULAI PADA TAHUN 1823 DI INGGRIS KETIKA SEORANG SISWA BERNAMA WILLIAM WEBB ELLIS MELANGGAR ATURAN SEPAK BOLA DENGAN MENGAMBIL BOLA DAN BERLARI MEMBAWANYA.",
      stats: [
        ["ORIGIN", "ENGLAND, 1823"],
        ["TEAM", "15 PLAYERS"],
        ["BALL", "410-460 G"],
        ["MATCH", "2 X 40 MIN"]
      ],
      cmp: {
        team: 15,
        teamLabel: "15 PLAYERS",
        ball: 435,
        ballLabel: "410-460 G",
        duration: 80,
        durationLabel: "80 MIN",
        year: 1823
      }
    },
    {
      id: "handball",
      card: "HANDBALL",
      title: "HANDBALL",
      img: "assets/handball.png",
      w: 2000,
      h: 2000,
      cardArtScale: 1.5,
      alt: "Handball player preparing to shoot the ball",
      text:
        "HANDBALL MODERN BERKEMBANG DI EROPA PADA AKHIR ABAD KE-19. ATURAN PERMAINAN MODERN DITERBITKAN DI DENMARK PADA 1906. SETIAP TIM MEMAINKAN 7 PEMAIN DI LAPANGAN DAN BERUSAHA MENCETAK GOL KE GAWANG LAWAN.\n\n" +
        "PEMAIN BOLEH MEMEGANG BOLA SELAMA MAKSIMAL 3 DETIK ATAU MELANGKAH 3 LANGKAH SEBELUM MENGOPER, MENGGIRING, ATAU MENEMBAK.",
      stats: [
        ["ORIGIN", "EUROPE, 1906"],
        ["TEAM", "7 PLAYERS"],
        ["BALL", "425-475 G"],
        ["MATCH", "2 X 30 MIN"]
      ],
      cmp: {
        team: 7,
        teamLabel: "7 PLAYERS",
        ball: 450,
        ballLabel: "425-475 G",
        duration: 60,
        durationLabel: "60 MIN",
        year: 1906
      }
    },
    {
      id: "waterpolo",
      card: "WATER POLO",
      title: "WATER POLO",
      img: "assets/water-polo.png",
      w: 2000,
      h: 2000,
      cardArtScale: 1.4,
      alt: "Water polo player throwing a ball while treading water",
      text:
        "WATER POLO BERKEMBANG DI INGGRIS DAN SKOTLANDIA PADA AKHIR ABAD KE-19. CABANG INI MENJADI OLAHRAGA TIM PERTAMA YANG DIPERTANDINGKAN DI OLIMPIADE MODERN, PADA TAHUN 1900.\n\n" +
        "SETIAP TIM MEMAINKAN 7 PEMAIN DI KOLAM. PEMAIN HARUS TERUS MENGAPUNG SAMBIL MENGOPER DAN MENEMBAK BOLA KE GAWANG LAWAN.",
      stats: [
        ["ORIGIN", "EUROPE, 1870S"],
        ["TEAM", "7 PLAYERS"],
        ["BALL", "400-450 G"],
        ["MATCH", "4 X 8 MIN"]
      ],
      cmp: {
        team: 7,
        teamLabel: "7 PLAYERS",
        ball: 425,
        ballLabel: "400-450 G",
        duration: 32,
        durationLabel: "32 MIN",
        year: 1870
      }
    }
  ];

  const QUIZ_QUESTIONS = [
    {
      q: "Olahraga mana yang awalnya bernama \"Mintonette\" saat diciptakan tahun 1895?",
      answer: "volley",
      fact: "Betul! William G. Morgan memberi nama asli Mintonette."
    },
    {
      q: "Olahraga mana yang berawal saat William Webb Ellis mengambil bola lalu berlari membawanya?",
      answer: "rugby",
      fact: "Mantap! Itu momen ikonik lahirnya Rugby tahun 1823."
    },
    {
      q: "Olahraga mana yang awalnya memakai dua keranjang buah persik yang dipakukan ke dinding balkon?",
      answer: "basket",
      fact: "Keren! James Naismith memakainya di Springfield tahun 1891."
    },
    {
      q: "Pola bola hitam-putih olahraga mana yang dibuat Adidas di Piala Dunia 1970 agar jelas di TV hitam-putih?",
      answer: "soccer",
      fact: "Goal! Bola ikonik Telstar dibuat agar mudah terlihat di layar TV."
    },
    {
      q: "Dalam handball, berapa langkah maksimal pemain boleh berjalan sambil memegang bola?",
      answer: "handball",
      fact: "Benar! Pemain boleh melangkah maksimal 3 langkah sebelum mengoper, menggiring, atau menembak."
    },
    {
      q: "Olahraga air mana yang menjadi cabang olahraga tim pertama di Olimpiade modern tahun 1900?",
      answer: "waterpolo",
      fact: "Tepat! Water polo menjadi olahraga tim pertama yang dipertandingkan di Olimpiade modern."
    }
  ];

  const CREATOR_QUOTES = {
    nadeenn: [
      "Halo, aku yang bikin konsep!",
      "Coba buka semua 6 kartu ya!",
      "Siapa menang di Battle Mode?"
    ],
    hafiza: [
      "Siap eksekusi kode!",
      "HTML + CSS + JS murni nih!",
      "Cobain mode CRT di bawah!"
    ]
  };

  const STAMP_KEY = "lbs_unlocked_stamps_v1";
  const CRT_KEY = "lbs_crt_mode_v1";
  // Keep lively animations active as requested by user (never silently freeze on Windows)
  const reduceMotion = { matches: false };
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     1. 8-BIT SFX ENGINE (Web Audio API, tanpa file eksternal)
     ------------------------------------------------------------------------ */
  const sfxToggle = $("#sfxToggle");
  const SFX_VOLUME_BOOST = 10;
  let sfxEnabled = true;
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => { });
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.08, type = "square", volume = 0.04, endFreq = null, delay = 0) {
    if (!sfxEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(Math.min(volume * SFX_VOLUME_BOOST, 1), now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  const sfx = {
    hover: () => playTone(680, 0.025, "square", 0.012, 760),
    blip: () => playTone(520, 0.055, "square", 0.03, 740),
    flip: () => {
      playTone(300, 0.09, "triangle", 0.04, 620);
      playTone(540, 0.09, "square", 0.025, 860, 0.07);
    },
    open: () => {
      playTone(440, 0.07, "square", 0.032, 660);
      playTone(660, 0.11, "square", 0.032, 880, 0.065);
    },
    close: () => playTone(480, 0.08, "triangle", 0.038, 240),
    type: () => playTone(760 + Math.random() * 140, 0.022, "square", 0.011),
    talk: () => {
      playTone(600, 0.055, "square", 0.028, 920);
      playTone(840, 0.06, "square", 0.022, 1080, 0.055);
    },
    ring: () => {
      playTone(880, 0.06, "square", 0.026);
      playTone(1174, 0.06, "square", 0.026, null, 0.07);
      playTone(880, 0.06, "square", 0.026, null, 0.14);
      playTone(1174, 0.09, "square", 0.026, null, 0.21);
    },
    coin: () => {
      playTone(987.77, 0.075, "square", 0.038);
      playTone(1318.51, 0.24, "square", 0.038, null, 0.075);
    },
    wrong: () => {
      playTone(185, 0.16, "sawtooth", 0.04, 130);
      playTone(145, 0.2, "sawtooth", 0.04, 105, 0.13);
    },
    levelup: (grand = false) => {
      const notes = grand
        ? [523.25, 659.25, 783.99, 1046.5, 1318.51]
        : [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        playTone(n, i === notes.length - 1 ? 0.28 : 0.085, "square", 0.035, null, i * 0.085);
      });
    },
    compare: () => {
      playTone(220, 0.1, "sawtooth", 0.035, 440);
      playTone(440, 0.14, "square", 0.032, 660, 0.08);
    }
  };

  if (sfxToggle) {
    sfxToggle.addEventListener("click", () => {
      sfxEnabled = !sfxEnabled;
      sfxToggle.setAttribute("aria-pressed", String(sfxEnabled));
      const icon = $(".sfx-toggle__icon", sfxToggle);
      const label = $(".sfx-toggle__label", sfxToggle);
      if (icon) icon.textContent = sfxEnabled ? "🔊" : "🔇";
      if (label) label.textContent = sfxEnabled ? "SFX ON" : "SFX OFF";
      if (sfxEnabled) sfx.blip();
    });
  }

  /* ------------------------------------------------------------------------
     2. PIXEL CONFETTI BURST (<canvas>)
     ------------------------------------------------------------------------ */
  const confettiCanvas = $("#confettiCanvas");
  const confettiCtx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
  const CONFETTI_COLORS = ["#f2a144", "#db8b2d", "#fff8ee", "#ffca8c", "#5fa8ff", "#8fd0ff"];
  const confettiParticles = [];
  let confettiRaf = 0;

  function resizeConfetti() {
    if (!confettiCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = Math.floor(window.innerWidth * dpr);
    confettiCanvas.height = Math.floor(window.innerHeight * dpr);
    confettiCanvas.style.width = window.innerWidth + "px";
    confettiCanvas.style.height = window.innerHeight + "px";
    if (confettiCtx) confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeConfetti();
  window.addEventListener("resize", resizeConfetti);

  function tickConfetti() {
    if (!confettiCtx) return;
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.vy += p.gravity;
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      p.life -= p.decay;

      if (p.life <= 0) {
        confettiParticles.splice(i, 1);
        continue;
      }

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      confettiCtx.restore();
    }

    if (confettiParticles.length > 0) {
      confettiRaf = requestAnimationFrame(tickConfetti);
    } else {
      confettiRaf = 0;
    }
  }

  function spawnConfetti(x, y, count = 18) {
    if (!confettiCtx || reduceMotion.matches) return;
    const cx = typeof x === "number" ? x : window.innerWidth / 2;
    const cy = typeof y === "number" ? y : window.innerHeight / 2;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 2.8 + Math.random() * 5.8;
      confettiParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        gravity: 0.19 + Math.random() * 0.08,
        size: 5 + Math.floor(Math.random() * 6),
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        life: 1,
        decay: 0.015 + Math.random() * 0.014
      });
    }

    if (!confettiRaf) confettiRaf = requestAnimationFrame(tickConfetti);
  }

  /* ------------------------------------------------------------------------
     3. CRT / ARCADE MODE TOGGLE
     ------------------------------------------------------------------------ */
  const crtToggle = $("#crtToggle");

  function setCrtMode(on) {
    document.body.classList.toggle("is-crt", on);
    if (crtToggle) {
      crtToggle.classList.toggle("is-active", on);
      crtToggle.setAttribute("aria-pressed", String(on));
      const label = $(".hud-btn__label", crtToggle);
      if (label) label.textContent = on ? "CRT ON" : "CRT OFF";
    }
    try {
      localStorage.setItem(CRT_KEY, on ? "1" : "0");
    } catch (_) { }
  }

  try {
    if (localStorage.getItem(CRT_KEY) === "1") setCrtMode(true);
  } catch (_) { }

  if (crtToggle) {
    crtToggle.addEventListener("click", () => {
      const next = !document.body.classList.contains("is-crt");
      setCrtMode(next);
      sfx.blip();
    });
  }

  /* ------------------------------------------------------------------------
     4. ACHIEVEMENT / STAMP COLLECTOR (localStorage)
     ------------------------------------------------------------------------ */
  const stampCountEl = $("#stampCount");
  const stampEls = $$(".stamp");
  const unlockBanner = $("#unlockBanner");
  const unlockBannerClose = $("#unlockBannerClose");
  let bannerTimer = 0;

  function loadStamps() {
    try {
      const raw = localStorage.getItem(STAMP_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr.filter((id) => SPORTS.some((s) => s.id === id)) : []);
    } catch (_) {
      return new Set();
    }
  }

  const unlockedStamps = loadStamps();

  function saveStamps() {
    try {
      localStorage.setItem(STAMP_KEY, JSON.stringify(Array.from(unlockedStamps)));
    } catch (_) { }
  }

  function renderStamps(justUnlockedId = null) {
    if (stampCountEl) {
      stampCountEl.textContent = unlockedStamps.size + "/" + SPORTS.length;
    }

    stampEls.forEach((el) => {
      const id = el.dataset.stamp;
      const unlocked = unlockedStamps.has(id);
      el.classList.toggle("is-unlocked", unlocked);
      if (id === justUnlockedId) {
        el.classList.remove("is-just-unlocked");
        void el.offsetWidth;
        el.classList.add("is-just-unlocked");
      }
    });

    $$(".card").forEach((card) => {
      card.classList.toggle("is-unlocked", unlockedStamps.has(card.dataset.sport));
    });
  }

  function showUnlockBanner() {
    if (!unlockBanner) return;
    unlockBanner.classList.add("is-visible");
    unlockBanner.setAttribute("aria-hidden", "false");
    spawnConfetti(window.innerWidth * 0.3, window.innerHeight * 0.25, 22);
    spawnConfetti(window.innerWidth * 0.7, window.innerHeight * 0.25, 22);

    if (bannerTimer) clearTimeout(bannerTimer);
    bannerTimer = window.setTimeout(hideUnlockBanner, 5800);
  }

  function hideUnlockBanner() {
    if (!unlockBanner) return;
    unlockBanner.classList.remove("is-visible");
    unlockBanner.setAttribute("aria-hidden", "true");
    if (bannerTimer) {
      clearTimeout(bannerTimer);
      bannerTimer = 0;
    }
  }

  if (unlockBannerClose) {
    unlockBannerClose.addEventListener("click", () => {
      hideUnlockBanner();
      sfx.blip();
    });
  }

  function unlockStamp(sportId) {
    if (unlockedStamps.has(sportId)) return;
    unlockedStamps.add(sportId);
    saveStamps();
    renderStamps(sportId);

    if (unlockedStamps.size === SPORTS.length) {
      sfx.levelup(true);
      window.setTimeout(showUnlockBanner, 420);
      window.setTimeout(() => { if (typeof showGlint === "function") showGlint(9000); }, 2200);
    } else {
      sfx.levelup(false);
    }
  }

  /* ------------------------------------------------------------------------
     5. TITLE — split into floating letters
     ------------------------------------------------------------------------ */
  $$(".hero__line").forEach((line) => {
    const base = parseFloat(line.dataset.split || "0");
    const chars = Array.from(line.textContent);

    line.textContent = "";
    line.setAttribute("aria-hidden", "true");

    chars.forEach((ch, i) => {
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = ch;
      span.style.setProperty("--cd", (base + i * 0.038).toFixed(3) + "s");
      span.style.setProperty("--wd", (i * 0.075).toFixed(3) + "s");
      line.appendChild(span);
    });
  });

  /* ------------------------------------------------------------------------
     6. SCROLL / LOAD REVEALS (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initReveals() {
    const targets = $$("[data-reveal], .hero__line");
    const vh = window.innerHeight;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = el.dataset.delay || "0";
        el.style.setProperty("--d", delay + "s");
        el.classList.add("in-view");
        io.unobserve(el);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -4% 0px" });

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      el.dataset.mode = rect.top < vh * 0.94 && rect.bottom > 0 ? "load" : "scroll";
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     7. CAROUSEL + 3D HOLOGRAPHIC TILT + 3D FLIP OPEN
     ------------------------------------------------------------------------ */
  const carousel = $("#carousel");
  const track = $("#track");
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");
  const openBtn = $("#openBtn");
  const compareBtn = $("#compareBtn");
  const quizBtn = $("#quizBtn");
  const statusEl = $("#status");

  const N = SPORTS.length;
  const COPIES = 3;
  const START = N + 1;
  const SETTLE_MS = 450;
  const cards = [];

  for (let k = 0; k < N * COPIES; k++) {
    const sport = SPORTS[k % N];
    const isClone = k < N || k >= N * 2;

    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.dataset.index = k;
    card.dataset.sport = sport.id;

    const flipper = document.createElement("span");
    flipper.className = "card__flipper";

    const inner = document.createElement("span");
    inner.className = "card__inner";
    inner.style.setProperty("--bob", (-((k * 0.83) % 5.4)).toFixed(2) + "s");
    inner.innerHTML =
      '<span class="card__stamp-dot" aria-hidden="true">★</span>' +
      '<span class="card__art' + (sport.cardArtScale ? " card__art--zoom" : "") + '" style="--art-scale:' + (sport.cardArtScale || 1) + '"><img src="' + sport.img + '" alt="" width="' + sport.w + '" height="' + sport.h + '" decoding="async" draggable="false"></span>' +
      '<span class="card__label' + (sport.card.length > 7 ? " card__label--long" : "") + '">' + sport.card + "</span>" +
      '<span class="card__holo" aria-hidden="true"></span>';

    const back = document.createElement("span");
    back.className = "card__back";
    back.setAttribute("aria-hidden", "true");
    back.innerHTML =
      '<span class="card__back-badge">?</span>' +
      '<span class="card__back-text">' + sport.card + "</span>";

    flipper.appendChild(inner);
    flipper.appendChild(back);
    card.appendChild(flipper);

    if (isClone) {
      card.tabIndex = -1;
      card.setAttribute("aria-hidden", "true");
    }

    track.appendChild(card);
    cards.push(card);
  }

  let current = START;
  let currentX = 0;
  let animTimer = 0;
  let announce = false;
  let isFlipping = false;

  const cardCenter = (i) => cards[i].offsetLeft + cards[i].offsetWidth / 2;
  const targetXFor = (i) => carousel.clientWidth / 2 - cardCenter(i);

  function moveTrack(x, animate) {
    currentX = x;
    track.classList.toggle("is-animated", !!animate && !reduceMotion.matches);
    track.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)";
  }

  function updateActive() {
    cards.forEach((card, i) => {
      const active = i === current;
      card.classList.toggle("is-active", active);
      if (!active) {
        card.classList.remove("is-tilting");
        card.style.removeProperty("--rx");
        card.style.removeProperty("--ry");
      }
      if (card.getAttribute("aria-hidden") !== "true") {
        const title = SPORTS[i % N].title;
        card.setAttribute("aria-label", active ? title + ": open card" : title + ": bring to center");
      }
    });

    if (announce && statusEl) {
      statusEl.textContent = SPORTS[current % N].title + " selected";
    }
  }

  function wrapIfNeeded() {
    let next = current;
    if (next >= N * 2) next -= N;
    else if (next < N) next += N;
    else return;

    current = next;
    updateActive();

    track.classList.remove("is-animated");
    track.style.transform = "translate3d(" + targetXFor(current) + "px,0,0)";
    currentX = targetXFor(current);
  }

  function goTo(i, animate = true) {
    if (isFlipping) return;
    if (animTimer) {
      clearTimeout(animTimer);
      animTimer = 0;
    }
    current = Math.max(0, Math.min(cards.length - 1, i));
    updateActive();
    moveTrack(targetXFor(current), animate);

    if (animate && !reduceMotion.matches) {
      animTimer = window.setTimeout(() => {
        animTimer = 0;
        wrapIfNeeded();
      }, SETTLE_MS);
    } else {
      wrapIfNeeded();
    }
  }

  const step = (dir) => {
    sfx.blip();
    goTo(current + dir);
  };

  function flipAndOpen(sportIndex, originEvent = null) {
    if (isFlipping) return;
    const activeCard = cards[current];
    const rect = activeCard.getBoundingClientRect();
    const px = originEvent && originEvent.clientX ? originEvent.clientX : rect.left + rect.width / 2;
    const py = originEvent && originEvent.clientY ? originEvent.clientY : rect.top + rect.height / 2;

    spawnConfetti(px, py, 20);
    sfx.flip();

    if (reduceMotion.matches) {
      openModal(sportIndex);
      return;
    }

    isFlipping = true;
    activeCard.classList.remove("is-tilting");
    activeCard.style.removeProperty("--rx");
    activeCard.style.removeProperty("--ry");
    activeCard.classList.add("is-flipping");

    window.setTimeout(() => {
      openModal(sportIndex);
      window.setTimeout(() => {
        activeCard.classList.remove("is-flipping");
        isFlipping = false;
      }, 220);
    }, 390);
  }

  let suppressClick = false;

  track.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card || suppressClick || isFlipping) return;

    const idx = Number(card.dataset.index);
    if (idx === current) {
      flipAndOpen(idx % N, e);
    } else {
      sfx.blip();
      goTo(idx);
    }
  });

  if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => step(1));
  if (openBtn) {
    openBtn.addEventListener("click", (e) => {
      flipAndOpen(current % N, e);
    });
  }

  // Subtle hover SFX on interactive arcade buttons
  if (canHover) {
    [prevBtn, nextBtn, openBtn, compareBtn, quizBtn].forEach((btn) => {
      if (btn) btn.addEventListener("mouseenter", sfx.hover);
    });
  }

  /* ----- Holographic 3D tilt following cursor ----- */
  carousel.addEventListener("pointermove", (e) => {
    if (!canHover || reduceMotion.matches || drag || isFlipping) return;
    const card = cards[current];
    const r = card.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    const px = Math.max(-1.2, Math.min(1.2, (nx - 0.5) * 2));
    const py = Math.max(-1.2, Math.min(1.2, (ny - 0.5) * 2));
    card.classList.add("is-tilting");
    card.style.setProperty("--ry", (px * 12).toFixed(2) + "deg");
    card.style.setProperty("--rx", (-py * 11).toFixed(2) + "deg");
    card.style.setProperty("--hx", (Math.max(0, Math.min(100, nx * 100))).toFixed(1) + "%");
    card.style.setProperty("--hy", (Math.max(0, Math.min(100, ny * 100))).toFixed(1) + "%");
  });

  carousel.addEventListener("pointerleave", () => {
    cards.forEach((card) => {
      card.classList.remove("is-tilting");
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    });
  });

  /* ----- Drag / swipe ----- */
  let drag = null;

  carousel.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (isFlipping) return;
    if (animTimer) {
      clearTimeout(animTimer);
      animTimer = 0;
      wrapIfNeeded();
    }

    track.classList.remove("is-animated");
    const computed = getComputedStyle(track).transform;
    currentX = computed && computed !== "none" ? new DOMMatrixReadOnly(computed).m41 : currentX;
    track.style.transform = "translate3d(" + currentX.toFixed(2) + "px,0,0)";

    drag = {
      id: e.pointerId,
      startX: e.clientX,
      x0: currentX,
      lastX: e.clientX,
      lastT: performance.now(),
      v: 0,
      moved: false
    };
    carousel.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;

    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) drag.moved = true;

    const now = performance.now();
    const dt = now - drag.lastT;
    if (dt > 0) {
      drag.v = drag.v * 0.8 + ((e.clientX - drag.lastX) / dt) * 0.2;
      drag.lastX = e.clientX;
      drag.lastT = now;
    }

    currentX = drag.x0 + dx;
    track.style.transform = "translate3d(" + currentX.toFixed(2) + "px,0,0)";
  }, { passive: true });

  function endDrag(e, cancelled) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    carousel.classList.remove("is-dragging");

    if (!d.moved) {
      moveTrack(targetXFor(current), true);
      return;
    }

    suppressClick = true;
    window.setTimeout(() => { suppressClick = false; }, 60);

    const spacing = cards[1].offsetLeft - cards[0].offsetLeft || 140;
    let shift = Math.round((targetXFor(current) - currentX) / spacing);

    if (!cancelled) {
      if (d.v < -0.35 && shift < 1) shift = 1;
      if (d.v > 0.35 && shift > -1) shift = -1;
    }
    shift = Math.max(-2, Math.min(2, shift));

    if (shift !== 0) sfx.blip();
    goTo(current + shift);
  }

  window.addEventListener("pointerup", (e) => endDrag(e, false));
  window.addEventListener("pointercancel", (e) => endDrag(e, true));

  let resizeRaf = 0;

  function recenter() {
    track.classList.remove("is-animated");
    track.style.transform = "translate3d(" + targetXFor(current) + "px,0,0)";
    currentX = targetXFor(current);
  }

  window.addEventListener("resize", () => {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      recenter();
      fitActiveModal();
    });
  });

  /* ------------------------------------------------------------------------
     8. SHARED MODAL HELPERS
     ------------------------------------------------------------------------ */
  const page = $(".page");
  const modal = $("#modal");
  const compareModal = $("#compareModal");
  const quizModal = $("#quizModal");
  const ALL_MODALS = [modal, compareModal, quizModal].filter(Boolean);
  let lastFocus = null;

  function getOpenModal() {
    return ALL_MODALS.find((m) => m.classList.contains("is-open")) || null;
  }

  function fitModalEl(m) {
    if (!m || !m.classList.contains("is-open")) return;
    const stage = $(".modal__stage", m);
    if (!stage) return;

    const cs = getComputedStyle(m);
    const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const availW = Math.max(160, window.innerWidth - padX);
    const availH = Math.max(160, window.innerHeight - padY);

    const w = stage.offsetWidth;
    const h = stage.offsetHeight;
    if (!w || !h) return;

    const fit = Math.min(1, availW / (w * 1.12), availH / (h * 1.1));
    m.style.setProperty("--fit", Math.max(0.35, fit).toFixed(4));
  }

  function fitActiveModal() {
    const m = getOpenModal();
    if (m) fitModalEl(m);
  }

  // refit whenever a dialog changes size (typewriter text, image or font load)
  if (typeof ResizeObserver !== "undefined") {
    const fitObserver = new ResizeObserver(fitActiveModal);
    ALL_MODALS.forEach((m) => {
      const stage = $(".modal__stage", m);
      if (stage) fitObserver.observe(stage);
    });
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitActiveModal);
  }

  function showModalEl(m) {
    ALL_MODALS.forEach((other) => {
      if (other !== m && other.classList.contains("is-open")) {
        other.classList.remove("is-open");
        other.setAttribute("aria-hidden", "true");
      }
    });

    lastFocus = document.activeElement;
    m.classList.remove("is-open");
    void m.offsetWidth;
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    if (page) page.inert = true;

    fitModalEl(m);
    const closeBtn = $(".modal__close", m);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeModalEl(m) {
    if (!m || !m.classList.contains("is-open")) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (page) page.inert = false;
    sfx.close();

    if (m === modal) stopTypewriter();

    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
  }

  /* ------------------------------------------------------------------------
     9. DETAIL MODAL + TYPEWRITER + STATS GRID
     ------------------------------------------------------------------------ */
  const modalImg = $("#modalImg");
  const modalTitle = $("#modalTitle");
  const modalText = $("#modalText");
  const modalTextbox = $("#modalTextbox");
  const modalStats = $("#modalStats");
  const modalCompareBtn = $("#modalCompareBtn");

  let currentModalSportIndex = 0;
  let typeTimer = 0;
  let fullModalText = "";
  let isTyping = false;

  function stopTypewriter() {
    if (typeTimer) {
      clearTimeout(typeTimer);
      typeTimer = 0;
    }
    isTyping = false;
    if (modalText) modalText.classList.remove("is-typing");
    if (modalTextbox) modalTextbox.classList.remove("is-typing");
  }

  function finishTypewriter() {
    if (!isTyping) return;
    stopTypewriter();
    if (modalText) modalText.textContent = fullModalText;
    fitModalEl(modal);
  }

  function startTypewriter(text) {
    stopTypewriter();
    fullModalText = text;

    if (reduceMotion.matches) {
      modalText.textContent = text;
      return;
    }

    let pos = 0;
    isTyping = true;
    modalText.textContent = "";
    modalText.classList.add("is-typing");
    if (modalTextbox) modalTextbox.classList.add("is-typing");

    function stepType() {
      if (!isTyping) return;
      pos = Math.min(text.length, pos + 2);
      modalText.textContent = text.slice(0, pos);

      const ch = text[pos - 1];
      if (pos % 4 === 0 && ch && ch !== " " && ch !== "\n") {
        sfx.type();
      }

      if (pos < text.length) {
        typeTimer = window.setTimeout(stepType, ch === "." || ch === "!" ? 90 : 22);
      } else {
        stopTypewriter();
        fitModalEl(modal);
      }
    }

    typeTimer = window.setTimeout(stepType, 180);
  }

  function openModal(index) {
    const s = SPORTS[index];
    currentModalSportIndex = index;

    modalImg.src = s.img;
    modalImg.alt = s.alt;
    modalImg.width = s.w;
    modalImg.height = s.h;
    modalTitle.textContent = s.title;

    if (modalStats) {
      modalStats.innerHTML = s.stats
        .map(([k, v]) => '<div class="modal__stat"><dt>' + k + "</dt><dd>" + v + "</dd></div>")
        .join("");
    }

    sfx.open();
    showModalEl(modal);
    startTypewriter(s.text);
    unlockStamp(s.id);
  }

  if (modalTextbox) {
    modalTextbox.addEventListener("click", () => {
      if (isTyping) finishTypewriter();
    });
    modalTextbox.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && isTyping) {
        e.preventDefault();
        finishTypewriter();
      }
    });
  }

  if (modalCompareBtn) {
    modalCompareBtn.addEventListener("click", () => {
      stopTypewriter();
      openCompareModal(currentModalSportIndex, (currentModalSportIndex + 1) % N);
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) closeModalEl(modal);
    });
  }

  /* ------------------------------------------------------------------------
     10. STAT COMPARISON / BATTLE MODE
     ------------------------------------------------------------------------ */
  const compareSelectA = $("#compareSelectA");
  const compareSelectB = $("#compareSelectB");
  const compareImgA = $("#compareImgA");
  const compareImgB = $("#compareImgB");
  const compareScoreA = $("#compareScoreA");
  const compareScoreB = $("#compareScoreB");
  const compareBars = $("#compareBars");
  const compareResult = $("#compareResult");

  function populateCompareSelects() {
    if (!compareSelectA || !compareSelectB) return;
    const html = SPORTS.map((s, idx) => '<option value="' + idx + '">' + s.title + "</option>").join("");
    compareSelectA.innerHTML = html;
    compareSelectB.innerHTML = html;
  }

  populateCompareSelects();

  function renderComparison(animate = true) {
    const idxA = Number(compareSelectA.value);
    const idxB = Number(compareSelectB.value);
    const a = SPORTS[idxA];
    const b = SPORTS[idxB];

    compareImgA.src = a.img;
    compareImgA.alt = a.alt;
    compareImgB.src = b.img;
    compareImgB.alt = b.alt;

    // Earlier founding years get longer bars to represent a longer history.
    const maxYearRef = 1920;
    const minYearRef = 1800;
    const ageA = maxYearRef - a.cmp.year;
    const ageB = maxYearRef - b.cmp.year;

    const metrics = [
      {
        label: "PEMAIN PER TIM",
        aVal: a.cmp.team,
        bVal: b.cmp.team,
        aText: a.cmp.team + " pemain",
        bText: b.cmp.team + " pemain",
        max: 16
      },
      {
        label: "BERAT BOLA",
        aVal: a.cmp.ball,
        bVal: b.cmp.ball,
        aText: a.cmp.ballLabel.toLowerCase().replace(" g", " gram"),
        bText: b.cmp.ballLabel.toLowerCase().replace(" g", " gram"),
        max: 680
      },
      {
        label: "DURASI PERTANDINGAN",
        aVal: a.cmp.duration,
        bVal: b.cmp.duration,
        aText: a.cmp.durationLabel.toLowerCase().replace(" min", " menit").replace(" (est)", " (perkiraan)").replace("(nba)", "(NBA)"),
        bText: b.cmp.durationLabel.toLowerCase().replace(" min", " menit").replace(" (est)", " (perkiraan)").replace("(nba)", "(NBA)"),
        max: 100
      },
      {
        label: "TAHUN MULAI",
        aVal: ageA,
        bVal: ageB,
        aText: String(a.cmp.year),
        bText: String(b.cmp.year),
        max: maxYearRef - minYearRef
      }
    ];

    let higherCountA = 0;
    let higherCountB = 0;

    compareBars.innerHTML = metrics.map((m) => {
      const aHigher = m.aVal > m.bVal;
      const bHigher = m.bVal > m.aVal;
      if (aHigher) higherCountA++;
      if (bHigher) higherCountB++;

      const pctA = Math.max(10, Math.min(100, (m.aVal / m.max) * 100)).toFixed(1);
      const pctB = Math.max(10, Math.min(100, (m.bVal / m.max) * 100)).toFixed(1);

      return (
        '<div class="cmp-row">' +
          '<div class="cmp-row__head">' +
            '<span class="cmp-row__val cmp-row__val--a' + (aHigher ? " is-win" : "") + '">' + m.aText + "</span>" +
            '<span class="cmp-row__label">' + m.label + "</span>" +
            '<span class="cmp-row__val cmp-row__val--b' + (bHigher ? " is-win" : "") + '">' + m.bText + "</span>" +
          "</div>" +
          '<div class="cmp-row__tracks">' +
            '<div class="cmp-track cmp-track--a"><span class="cmp-fill cmp-fill--a' + (aHigher ? " is-win" : "") + '" data-pct="' + pctA + '"></span></div>' +
            '<div class="cmp-track cmp-track--b"><span class="cmp-fill cmp-fill--b' + (bHigher ? " is-win" : "") + '" data-pct="' + pctB + '"></span></div>' +
          "</div>" +
        "</div>"
      );
    }).join("");

    compareScoreA.textContent = "ANGKA LEBIH BESAR: " + higherCountA;
    compareScoreB.textContent = "ANGKA LEBIH BESAR: " + higherCountB;

    if (idxA === idxB) {
      compareResult.textContent = "PILIHAN SAMA — NILAI TIAP KATEGORI SETARA";
    } else {
      compareResult.textContent = "RINGKASAN KATEGORI (KIRI — KANAN): " + higherCountA + " — " + higherCountB;
    }

    const fills = $$(".cmp-fill", compareBars);
    if (!animate || reduceMotion.matches) {
      fills.forEach((f) => { f.style.width = f.dataset.pct + "%"; });
    } else {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          fills.forEach((f) => { f.style.width = f.dataset.pct + "%"; });
        });
      });
    }

    fitModalEl(compareModal);
  }

  function openCompareModal(idxA = current % N, idxB = (current + 1) % N) {
    compareSelectA.value = String(idxA);
    compareSelectB.value = String(idxB === idxA ? (idxA + 1) % N : idxB);
    sfx.compare();
    showModalEl(compareModal);
    renderComparison(true);
  }

  if (compareBtn) {
    compareBtn.addEventListener("click", () => {
      openCompareModal(current % N, (current + 1) % N);
    });
  }

  if (compareSelectA) {
    compareSelectA.addEventListener("change", () => {
      sfx.blip();
      renderComparison(true);
    });
  }

  if (compareSelectB) {
    compareSelectB.addEventListener("change", () => {
      sfx.blip();
      renderComparison(true);
    });
  }

  if (compareModal) {
    compareModal.addEventListener("click", (e) => {
      if (e.target.closest("[data-close-compare]")) closeModalEl(compareModal);
    });
  }

  /* ------------------------------------------------------------------------
     11. QUICK QUIZ MINI-GAME
     ------------------------------------------------------------------------ */
  const quizCard = $("#quizCard");
  const quizProgress = $("#quizProgress");
  const quizLiveScore = $("#quizLiveScore");
  const quizProgressFill = $("#quizProgressFill");
  const quizBody = $("#quizBody");
  const quizQuestion = $("#quizQuestion");
  const quizOptions = $("#quizOptions");
  const quizFeedback = $("#quizFeedback");
  const quizSummary = $("#quizSummary");
  const quizRank = $("#quizRank");
  const quizFinalScore = $("#quizFinalScore");
  const quizRankMsg = $("#quizRankMsg");
  const quizReplayBtn = $("#quizReplayBtn");

  let quizIdx = 0;
  let quizScore = 0;
  let quizLocked = false;
  let quizAdvanceTimer = 0;

  function triggerScreenShake() {
    if (reduceMotion.matches) return;
    document.body.classList.remove("is-shaking");
    void document.body.offsetWidth;
    document.body.classList.add("is-shaking");
    window.setTimeout(() => document.body.classList.remove("is-shaking"), 360);
  }

  function renderQuizQuestion() {
    const q = QUIZ_QUESTIONS[quizIdx];
    quizLocked = false;
    quizBody.hidden = false;
    quizSummary.hidden = true;
    quizFeedback.textContent = "";
    quizProgress.textContent = "Q " + (quizIdx + 1) + "/" + QUIZ_QUESTIONS.length;
    quizLiveScore.textContent = "SCORE: " + quizScore;
    quizProgressFill.style.width = ((quizIdx + 1) / QUIZ_QUESTIONS.length) * 100 + "%";
    quizQuestion.textContent = q.q;

    quizOptions.innerHTML = SPORTS.map((s) =>
      '<button class="quiz__opt" type="button" data-answer="' + s.id + '">' + s.title + "</button>"
    ).join("");

    fitModalEl(quizModal);
  }

  function finishQuiz() {
    quizBody.hidden = true;
    quizSummary.hidden = false;
    quizProgressFill.style.width = "100%";

    let rank = "ROOKIE";
    let msg = "Lumayan! Buka semua kartu untuk hafal faktanya.";
    if (quizScore === QUIZ_QUESTIONS.length) {
      rank = "MVP";
      msg = "SEMPURNA! Kamu master olahraga bola besar!";
      sfx.levelup(true);
      spawnConfetti(window.innerWidth * 0.5, window.innerHeight * 0.42, 30);
    } else if (quizScore >= 2) {
      rank = "PRO";
      msg = "Hebat! Sedikit lagi menuju gelar MVP!";
      sfx.levelup(false);
      spawnConfetti(window.innerWidth * 0.5, window.innerHeight * 0.45, 18);
    } else {
      sfx.blip();
    }

    quizRank.textContent = rank;
    quizFinalScore.textContent = quizScore + " / " + QUIZ_QUESTIONS.length;
    quizRankMsg.textContent = msg;
    fitModalEl(quizModal);
  }

  function startQuiz() {
    if (quizAdvanceTimer) {
      clearTimeout(quizAdvanceTimer);
      quizAdvanceTimer = 0;
    }
    quizIdx = 0;
    quizScore = 0;
    sfx.open();
    showModalEl(quizModal);
    renderQuizQuestion();
  }

  if (quizOptions) {
    quizOptions.addEventListener("click", (e) => {
      const btn = e.target.closest(".quiz__opt");
      if (!btn || quizLocked) return;
      quizLocked = true;

      const picked = btn.dataset.answer;
      const q = QUIZ_QUESTIONS[quizIdx];
      const allBtns = $$(".quiz__opt", quizOptions);
      allBtns.forEach((b) => { b.disabled = true; });

      if (picked === q.answer) {
        quizScore++;
        quizLiveScore.textContent = "SCORE: " + quizScore;
        btn.classList.add("is-correct");
        quizFeedback.textContent = "✓ " + q.fact;
        const r = btn.getBoundingClientRect();
        spawnConfetti(r.left + r.width / 2, r.top + r.height / 2, 20);
        triggerScreenShake();
        sfx.coin();
      } else {
        btn.classList.add("is-wrong");
        const correctBtn = allBtns.find((b) => b.dataset.answer === q.answer);
        if (correctBtn) correctBtn.classList.add("is-correct");
        quizFeedback.textContent = "✗ Kurang tepat! Jawabannya " + SPORTS.find((s) => s.id === q.answer).title + ".";
        quizCard.classList.remove("is-wrong");
        void quizCard.offsetWidth;
        quizCard.classList.add("is-wrong");
        sfx.wrong();
      }

      quizAdvanceTimer = window.setTimeout(() => {
        quizIdx++;
        if (quizIdx < QUIZ_QUESTIONS.length) renderQuizQuestion();
        else finishQuiz();
      }, 1250);
    });
  }

  if (quizBtn) quizBtn.addEventListener("click", startQuiz);
  if (quizReplayBtn) quizReplayBtn.addEventListener("click", startQuiz);

  if (quizModal) {
    quizModal.addEventListener("click", (e) => {
      if (e.target.closest("[data-close-quiz]")) {
        if (quizAdvanceTimer) {
          clearTimeout(quizAdvanceTimer);
          quizAdvanceTimer = 0;
        }
        closeModalEl(quizModal);
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. KEYBOARD
     ------------------------------------------------------------------------ */
  window.addEventListener("keydown", (e) => {
    const openM = getOpenModal();
    if (openM) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModalEl(openM);
      }
      return;
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  });

  /* ------------------------------------------------------------------------
     13. INTERACTIVE CREATORS (Phone Call Gate -> WOW Reveal -> Speech Bubbles)
     ------------------------------------------------------------------------ */
  const crewBtn = $("#crewBtn");
  const callGate = $("#callGate");
  const callBurst = $("#callBurst");
  const crew = $("#crew");
  const crewReplayBtn = $("#crewReplayBtn");
  const creatorCards = $$(".creator");
  const bubbleTimers = new WeakMap();
  const quoteCursor = { nadeenn: 0, hafiza: 0 };
  let isCalling = false;

  function triggerCreatorTalk(card, originEvent = null, exclusive = true) {
    const id = card.dataset.creator;
    const bubble = $(".creator__bubble", card);
    const quotes = CREATOR_QUOTES[id] || [];

    if (bubble && quotes.length) {
      bubble.textContent = quotes[quoteCursor[id] % quotes.length];
      quoteCursor[id]++;
    }

    if (exclusive) {
      sfx.talk();
      creatorCards.forEach((other) => {
        if (other !== card) other.classList.remove("is-talking");
      });
    }

    card.classList.add("is-talking");

    const r = card.getBoundingClientRect();
    const px = originEvent && originEvent.clientX ? originEvent.clientX : r.left + r.width / 2;
    const py = originEvent && originEvent.clientY ? originEvent.clientY : r.top + r.height * 0.35;
    spawnConfetti(px, py, 16);

    const oldTimer = bubbleTimers.get(card);
    if (oldTimer) clearTimeout(oldTimer);

    const timer = window.setTimeout(() => {
      card.classList.remove("is-talking");
    }, 3600);
    bubbleTimers.set(card, timer);
  }

  function runCallReveal() {
    if (isCalling || !crew || !callGate || !crewBtn) return;
    isCalling = true;

    const btnRect = crewBtn.getBoundingClientRect();
    const cx = btnRect.width ? btnRect.left + btnRect.width / 2 : window.innerWidth / 2;
    const cy = btnRect.height ? btnRect.top + btnRect.height / 2 : window.innerHeight / 2;

    sfx.ring();
    crewBtn.classList.remove("is-ringing");
    void crewBtn.offsetWidth;
    crewBtn.classList.add("is-ringing");
    crewBtn.setAttribute("aria-expanded", "true");
    spawnConfetti(cx, cy, 24);
    triggerScreenShake();

    if (crewReplayBtn) crewReplayBtn.hidden = true;
    crew.classList.remove("is-open");
    crew.setAttribute("aria-hidden", "true");

    window.setTimeout(() => {
      callGate.classList.add("is-hiding");
      window.setTimeout(() => {
        callGate.classList.add("is-hidden");
        callGate.classList.remove("is-hiding");

        if (callBurst) {
          callBurst.classList.remove("is-active");
          void callBurst.offsetWidth;
          callBurst.classList.add("is-active");
        }

        window.setTimeout(() => {
          if (callBurst) callBurst.classList.remove("is-active");
          crew.classList.remove("is-open");
          void crew.offsetWidth;
          crew.classList.add("is-open");
          crew.setAttribute("aria-hidden", "false");
          sfx.levelup(true);

          const cr = crew.getBoundingClientRect();
          spawnConfetti(cr.left + cr.width * 0.36, cr.top + cr.height * 0.42, 22);
          spawnConfetti(cr.left + cr.width * 0.64, cr.top + cr.height * 0.42, 22);

          if (crewReplayBtn) crewReplayBtn.hidden = false;

          // Auto pop speech bubbles one after another after they slam in
          window.setTimeout(() => {
            if (creatorCards[0]) triggerCreatorTalk(creatorCards[0], null, false);
          }, 720);
          window.setTimeout(() => {
            if (creatorCards[1]) triggerCreatorTalk(creatorCards[1], null, false);
            isCalling = false;
          }, 1180);
        }, 680);
      }, 260);
    }, 280);
  }

  creatorCards.forEach((card) => {
    card.addEventListener("click", (e) => triggerCreatorTalk(card, e, true));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerCreatorTalk(card, null, true);
      }
    });
  });

  if (crewBtn) {
    crewBtn.addEventListener("click", runCallReveal);
  }

  if (crewReplayBtn) {
    crewReplayBtn.addEventListener("click", () => {
      if (isCalling) return;
      crew.classList.remove("is-open");
      crew.setAttribute("aria-hidden", "true");
      crewReplayBtn.hidden = true;
      creatorCards.forEach((c) => c.classList.remove("is-talking"));
      callGate.classList.remove("is-hidden", "is-hiding");
      void callGate.offsetWidth;
      crewBtn.setAttribute("aria-expanded", "false");
      runCallReveal();
    });
  }

  /* ------------------------------------------------------------------------
     14. AMBIENT LIFE — floating dust & orbs
     ------------------------------------------------------------------------ */
  function initMotes() {
    if (reduceMotion.matches) return;

    const count = window.innerWidth < 700 ? 18 : 32;

    $$(".screen").forEach((screen, si) => {
      const wrap = document.createElement("div");
      wrap.className = "motes";
      wrap.setAttribute("aria-hidden", "true");

      for (let i = 0; i < count; i++) {
        const mote = document.createElement("span");
        mote.className = "mote";
        const size = 4 + Math.random() * 9;
        mote.style.setProperty("--x", (Math.random() * 100).toFixed(2) + "%");
        mote.style.setProperty("--s", size.toFixed(2) + "px");
        mote.style.setProperty("--dur", (7 + Math.random() * 9).toFixed(2) + "s");
        mote.style.setProperty("--delay", (-Math.random() * 16 - si * 2).toFixed(2) + "s");
        mote.style.setProperty("--dx", ((Math.random() - 0.5) * 140).toFixed(1) + "px");
        mote.style.setProperty("--o", (0.5 + Math.random() * 0.45).toFixed(2));
        wrap.appendChild(mote);
      }

      const orbCount = window.innerWidth < 700 ? 4 : 6;
      const tints = [
        "rgba(120, 180, 255, 0.34)",
        "rgba(242, 161, 68, 0.28)",
        "rgba(140, 210, 255, 0.28)"
      ];

      for (let i = 0; i < orbCount; i++) {
        const orb = document.createElement("span");
        orb.className = "orb";
        orb.style.setProperty("--x", (Math.random() * 90 - 10).toFixed(1) + "%");
        orb.style.setProperty("--y", (Math.random() * 85).toFixed(1) + "%");
        orb.style.setProperty("--s", (10 + Math.random() * 18).toFixed(1) + "rem");
        orb.style.setProperty("--dx", ((Math.random() - 0.5) * 160).toFixed(0) + "px");
        orb.style.setProperty("--dy", ((Math.random() - 0.5) * 120).toFixed(0) + "px");
        orb.style.setProperty("--dur", (6 + Math.random() * 6).toFixed(2) + "s");
        orb.style.setProperty("--delay", (-Math.random() * 12).toFixed(2) + "s");
        orb.style.setProperty("--c", tints[i % tints.length]);
        orb.style.setProperty("--o", (0.58 + Math.random() * 0.32).toFixed(2));
        wrap.appendChild(orb);
      }

      const bg = $(".screen__bg", screen);
      if (bg) bg.after(wrap);
      else screen.prepend(wrap);
    });
  }

  initMotes();

  /* ------------------------------------------------------------------------
     15. POINTER PARALLAX + SPOTLIGHT (desktop, fine pointer)
     ------------------------------------------------------------------------ */
  if (canHover) {
    const root = document.documentElement;
    const glowEl = $("#glow");
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      root.style.setProperty("--mx", cx.toFixed(4));
      root.style.setProperty("--my", cy.toFixed(4));

      if (Math.abs(tx - cx) > 0.0006 || Math.abs(ty - cy) > 0.0006) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    window.addEventListener("pointermove", (e) => {
      if (glowEl) {
        root.style.setProperty("--gx", e.clientX + "px");
        root.style.setProperty("--gy", e.clientY + "px");
        glowEl.classList.add("is-on");
      }
      if (reduceMotion.matches) return;
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      if (glowEl) glowEl.classList.remove("is-on");
    });
  }

  /* ------------------------------------------------------------------------
     16. GLOBAL & HERO FLOATING PARTICLES (<canvas>, DPR aware)
     ------------------------------------------------------------------------ */
  function startPixelField(canvasEl, mobileCount, desktopCount, speedScale) {
    if (!canvasEl) return;
    const ctx = canvasEl.getContext("2d");
    const particles = [];
    const count = window.innerWidth < 700 ? mobileCount : desktopCount;

    let cw = window.innerWidth;
    let ch = window.innerHeight;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = canvasEl.offsetWidth || window.innerWidth;
      ch = canvasEl.offsetHeight || window.innerHeight;
      canvasEl.width = Math.floor(cw * dpr);
      canvasEl.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function make() {
      const roll = Math.random();
      return {
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 2 + Math.random() * 3.8,
        vx: (Math.random() - 0.5) * 0.6 * speedScale,
        vy: (-0.4 - Math.random() * 0.85) * speedScale,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.025 + Math.random() * 0.04,
        baseAlpha: 0.28 + Math.random() * 0.52,
        tone: roll > 0.55 ? "gold" : (roll > 0.25 ? "white" : "blue")
      };
    }

    resize();
    for (let i = 0; i < count; i++) particles.push(make());
    window.addEventListener("resize", resize);

    function frame() {
      ctx.clearRect(0, 0, cw, ch);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.twinkle;

        if (p.y < -12) {
          p.y = ch + 12;
          p.x = Math.random() * cw;
        }
        if (p.x < -12) p.x = cw + 12;
        if (p.x > cw + 12) p.x = -12;

        const a = p.baseAlpha * (0.55 + 0.45 * Math.sin(p.phase));
        if (p.tone === "gold") ctx.fillStyle = "rgba(255, 212, 130, " + a.toFixed(3) + ")";
        else if (p.tone === "blue") ctx.fillStyle = "rgba(130, 200, 255, " + a.toFixed(3) + ")";
        else ctx.fillStyle = "rgba(255, 255, 255, " + a.toFixed(3) + ")";

        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.r, p.r);
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  startPixelField($("#heroParticles"), 28, 52, 0.8);
  startPixelField($("#bgParticles"), 24, 46, 0.65);

  /* ------------------------------------------------------------------------
     17. FIELD & BALL LAB (Interactive SVG Court + Drop Physics)
     ------------------------------------------------------------------------ */
  const LAB_DATA = {
    volley: {
      dims: "18 M × 9 M (LAPANGAN VOLI RESMI FIVB)",
      svg:
        '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-label="Volleyball court diagram">' +
          '<rect x="20" y="25" width="360" height="200" rx="8" fill="#1b4d8c" stroke="#fff8ee" stroke-width="4"/>' +
          '<rect x="40" y="45" width="320" height="160" fill="#c97a24" stroke="#fff8ee" stroke-width="3"/>' +
          '<line x1="200" y1="35" x2="200" y2="215" stroke="#ffd866" stroke-width="6" stroke-dasharray="10 6"/>' +
          '<line x1="146" y1="45" x2="146" y2="205" stroke="#fff8ee" stroke-width="2.5"/>' +
          '<line x1="254" y1="45" x2="254" y2="205" stroke="#fff8ee" stroke-width="2.5"/>' +
          '<text x="108" y="132" fill="rgba(255,248,238,0.28)" font-size="14" font-family="monospace" text-anchor="middle">TIM A</text>' +
          '<text x="292" y="132" fill="rgba(255,248,238,0.28)" font-size="14" font-family="monospace" text-anchor="middle">TIM B</text>' +
        "</svg>",
      zones: [
        {
          x: 50, y: 50,
          title: "NET & ANTENNA",
          size: "Putra: 2.43 M • Putri: 2.24 M",
          desc: "Net membagi lapangan jadi dua area 9×9 meter. Dua antena di tepi net menjadi batas ruang sah bola melintas ke area lawan.",
          tip: "Tips Pro: Bola boleh mengenai net saat servis selama tetap masuk ke area lawan!"
        },
        {
          x: 36.5, y: 34,
          title: "GARIS SERANG (3 M)",
          size: "3 M dari garis tengah",
          desc: "Memisahkan zona depan dan belakang. Pemain belakang tidak boleh melompat untuk melakukan spike dari depan garis ini.",
          tip: "Tips Pro: Libero dilarang menyelesaikan serangan di atas tinggi net dari mana pun."
        },
        {
          x: 9, y: 74,
          title: "AREA SERVIS",
          size: "Lebar 9 M di belakang garis akhir",
          desc: "Tempat pemain memulai reli dengan servis. Setelah peluit wasit, pemain punya 8 detik untuk melakukan servis.",
          tip: "Tips Pro: Servis jump-float sulit diprediksi karena bola nyaris tidak berputar!"
        },
        {
          x: 74, y: 66,
          title: "ZONA BELAKANG",
          size: "Kedalaman 6 M per sisi",
          desc: "Area pertahanan utama untuk menerima servis (passing) dan menahan spike lawan sebelum dikirim ke setter.",
          tip: "Tips Pro: Posisi kaki sedikit menekuk & rendah membuat reaksi dig jauh lebih cepat."
        }
      ]
    },
    soccer: {
      dims: "105 M × 68 M (LAPANGAN SEPAK BOLA FIFA)",
      svg:
        '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-label="Soccer pitch diagram">' +
          '<rect x="16" y="20" width="368" height="210" rx="8" fill="#1e6b48" stroke="#fff8ee" stroke-width="4"/>' +
          '<line x1="200" y1="20" x2="200" y2="230" stroke="#fff8ee" stroke-width="3"/>' +
          '<circle cx="200" cy="125" r="32" fill="none" stroke="#fff8ee" stroke-width="3"/>' +
          '<circle cx="200" cy="125" r="4" fill="#fff8ee"/>' +
          '<rect x="16" y="65" width="58" height="120" fill="none" stroke="#fff8ee" stroke-width="3"/>' +
          '<rect x="16" y="95" width="22" height="60" fill="none" stroke="#fff8ee" stroke-width="2.5"/>' +
          '<rect x="326" y="65" width="58" height="120" fill="none" stroke="#fff8ee" stroke-width="3"/>' +
          '<rect x="362" y="95" width="22" height="60" fill="none" stroke="#fff8ee" stroke-width="2.5"/>' +
          '<rect x="8" y="108" width="8" height="34" fill="#ffd866"/>' +
          '<rect x="384" y="108" width="8" height="34" fill="#ffd866"/>' +
        "</svg>",
      zones: [
        {
          x: 50, y: 50,
          title: "LINGKARAN TENGAH",
          size: "Radius 9.15 M (10 yards)",
          desc: "Tempat kick-off di awal babak dan setelah gol. Pemain lawan wajib berada di luar lingkaran hingga bola ditendang.",
          tip: "Tips Pro: Kick-off modern boleh langsung dioper ke belakang atau ke depan oleh satu pemain."
        },
        {
          x: 16, y: 36,
          title: "KOTAK PENALTI",
          size: "40.3 M × 16.5 M",
          desc: "Satu-satunya area di mana kiper boleh menggunakan tangan. Pelanggaran tertentu oleh tim bertahan di sini menghasilkan penalti.",
          tip: "Tips Pro: Titik penalti berjarak tepat 11 meter (12 yards) dari garis gawang."
        },
        {
          x: 96, y: 50,
          title: "GAWANG RESMI",
          size: "Lebar 7.32 M × Tinggi 2.44 M",
          desc: "Tujuan akhir permainan! Seluruh bagian bola harus melewati garis gawang sepenuhnya agar dihitung sebagai gol sah.",
          tip: "Tips Pro: Teknologi garis gawang (Goal-Line Tech) mendeteksi gol dalam <1 detik."
        },
        {
          x: 84, y: 82,
          title: "ZONA SAYAP & SUDUT",
          size: "Tendangan sudut radius 1 M",
          desc: "Area penting untuk umpan silang (crossing). Jika bola keluar melewati garis gawang karena sentuhan terakhir bek, diberikan corner kick.",
          tip: "Tips Pro: Corner kick tidak mengenal aturan offside!"
        }
      ]
    },
    basket: {
      dims: "28 M × 15 M (LAPANGAN BASKET FIBA)",
      svg:
        '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-label="Basketball court diagram">' +
          '<rect x="18" y="24" width="364" height="202" rx="8" fill="#a86428" stroke="#fff8ee" stroke-width="4"/>' +
          '<line x1="200" y1="24" x2="200" y2="226" stroke="#fff8ee" stroke-width="3"/>' +
          '<circle cx="200" cy="125" r="24" fill="none" stroke="#fff8ee" stroke-width="3"/>' +
          '<rect x="18" y="88" width="66" height="74" fill="#1e498c" stroke="#fff8ee" stroke-width="2.5"/>' +
          '<rect x="316" y="88" width="66" height="74" fill="#1e498c" stroke="#fff8ee" stroke-width="2.5"/>' +
          '<path d="M18 46 Q142 125 18 204" fill="none" stroke="#ffd866" stroke-width="3"/>' +
          '<path d="M382 46 Q258 125 382 204" fill="none" stroke="#ffd866" stroke-width="3"/>' +
          '<circle cx="38" cy="125" r="7" fill="#f2a144" stroke="#fff8ee" stroke-width="2"/>' +
          '<circle cx="362" cy="125" r="7" fill="#f2a144" stroke="#fff8ee" stroke-width="2"/>' +
        "</svg>",
      zones: [
        {
          x: 9.5, y: 50,
          title: "RING & PAPAN PANTUL",
          size: "Tinggi ring: 3.05 M (10 feet)",
          desc: "Diameter ring hanya 45 cm—sekitar dua kali diameter bola basket! Tinggi ini tidak pernah berubah sejak diciptakan tahun 1891.",
          tip: "Tips Pro: Gunakan sudut kotak kecil di papan pantul untuk layup yang lebih akurat."
        },
        {
          x: 22, y: 36,
          title: "PAINT / AREA KEY",
          size: "Lebar 4.9 M × Panjang 5.8 M",
          desc: "Area perebutan rebound dekat ring. Pemain penyerang tidak boleh diam lebih dari 3 detik di dalam kotak ini (3-second violation).",
          tip: "Tips Pro: Box out lawan segera setelah tembakan dilepas untuk mengamankan rebound."
        },
        {
          x: 76, y: 26,
          title: "GARIS 3 POIN",
          size: "FIBA: 6.75 M • NBA: 7.24 M",
          desc: "Tembakan masuk dari luar busur ini bernilai 3 poin, sedangkan dari dalam busur bernilai 2 poin.",
          tip: "Tips Pro: Jarak 3 poin di sudut lapangan (corner) sedikit lebih dekat dibanding tengah."
        },
        {
          x: 50, y: 50,
          title: "GARIS TENGAH (8 DETIK)",
          size: "Batas serang 24 detik total",
          desc: "Tim yang menyerang harus membawa bola melewati garis tengah dalam 8 detik, dan wajib menembak sebelum shot clock 24 detik habis.",
          tip: "Tips Pro: Setelah melewati garis tengah, bola tidak boleh dibawa mundur (backcourt)."
        }
      ]
    },
    rugby: {
      dims: "100 M × 70 M (LAPANGAN RUGBY UNION)",
      svg:
        '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-label="Rugby pitch diagram">' +
          '<rect x="14" y="20" width="372" height="210" rx="8" fill="#235c3f" stroke="#fff8ee" stroke-width="4"/>' +
          '<rect x="14" y="20" width="38" height="210" fill="rgba(242,161,68,0.28)"/>' +
          '<rect x="348" y="20" width="38" height="210" fill="rgba(95,168,255,0.28)"/>' +
          '<line x1="52" y1="20" x2="52" y2="230" stroke="#fff8ee" stroke-width="3"/>' +
          '<line x1="348" y1="20" x2="348" y2="230" stroke="#fff8ee" stroke-width="3"/>' +
          '<line x1="112" y1="20" x2="112" y2="230" stroke="#ffd866" stroke-width="2.5" stroke-dasharray="8 6"/>' +
          '<line x1="288" y1="20" x2="288" y2="230" stroke="#ffd866" stroke-width="2.5" stroke-dasharray="8 6"/>' +
          '<line x1="200" y1="20" x2="200" y2="230" stroke="#fff8ee" stroke-width="3"/>' +
          '<line x1="52" y1="108" x2="52" y2="142" stroke="#ffd866" stroke-width="7"/>' +
          '<line x1="348" y1="108" x2="348" y2="142" stroke="#ffd866" stroke-width="7"/>' +
        "</svg>",
      zones: [
        {
          x: 8.5, y: 50,
          title: "TRY ZONE (IN-GOAL)",
          size: "Kedalaman 10–22 M",
          desc: "Menekan bola hingga menyentuh tanah di area ini memberi 5 poin (Try)! Ini nilai tertinggi dalam satu aksi rugby.",
          tip: "Tips Pro: Berlari ke dekat tiang gawang saat Try agar tendangan konversi jauh lebih mudah."
        },
        {
          x: 87, y: 50,
          title: "TIANG GAWANG HURUF H",
          size: "Lebar 5.6 M • Palang 3 M",
          desc: "Setelah Try, tim mendapat tendangan konversi (+2 poin) melewati palang dan di antara dua tiang tinggi ini. Penalti & drop goal bernilai +3 poin.",
          tip: "Tips Pro: Di rugby, operan tangan hanya boleh ke samping atau ke belakang!"
        },
        {
          x: 28, y: 30,
          title: "GARIS 22 METER",
          size: "22 M dari garis Try",
          desc: "Zona strategis untuk bertahan. Bek boleh menendang bola langsung keluar lapangan dari dalam area ini agar permainan berhenti di titik bola keluar.",
          tip: "Tips Pro: Kick-off dilakukan jika bola mati di in-goal akibat tendangan tim serang."
        },
        {
          x: 50, y: 50,
          title: "GARIS TENGAH",
          size: "Jarak 100 M antar Try line",
          desc: "Tempat kick-off pembuka babak dengan drop kick. Bola wajib melewati garis 10 meter ke wilayah lawan agar sah.",
          tip: "Tips Pro: Setelah kontak/tekel, pemain wajib langsung melepaskan bola (ruck rule)."
        }
      ]
    },
    handball: {
      dims: "40 M × 20 M (LAPANGAN HANDBALL IHF)",
      svg:
        '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-label="Handball court diagram">' +
          '<rect x="20" y="25" width="360" height="200" rx="8" fill="#1e6b48" stroke="#fff8ee" stroke-width="4"/>' +
          '<line x1="200" y1="25" x2="200" y2="225" stroke="#fff8ee" stroke-width="3"/>' +
          '<circle cx="200" cy="125" r="3" fill="#ffd866"/>' +
          '<path d="M74 54 A75 75 0 0 1 74 196 M326 54 A75 75 0 0 0 326 196" fill="none" stroke="#fff8ee" stroke-width="3"/>' +
          '<path d="M92 65 A58 58 0 0 1 92 185 M308 65 A58 58 0 0 0 308 185" fill="none" stroke="#ffd866" stroke-width="2.5" stroke-dasharray="7 5"/>' +
          '<line x1="74" y1="25" x2="74" y2="225" stroke="#fff8ee" stroke-width="2"/>' +
          '<line x1="326" y1="25" x2="326" y2="225" stroke="#fff8ee" stroke-width="2"/>' +
          '<rect x="13" y="105" width="7" height="40" fill="#ffd866"/>' +
          '<rect x="380" y="105" width="7" height="40" fill="#ffd866"/>' +
        "</svg>",
      zones: [
        {
          x: 5, y: 50,
          title: "GAWANG HANDBALL",
          size: "Lebar 3 M × tinggi 2 M",
          desc: "Gol tercipta saat seluruh bagian bola melewati garis gawang. Kiper menjadi satu-satunya pemain yang boleh berada di area gawang.",
          tip: "Tips Pro: Penjaga gawang boleh menggunakan seluruh tubuh untuk menahan tembakan di area gawang."
        },
        {
          x: 18.5, y: 50,
          title: "AREA GAWANG (6 M)",
          size: "Garis area berjarak 6 M dari gawang",
          desc: "Hanya penjaga gawang yang boleh menginjak area ini. Pemain lapangan boleh melompat melewatinya untuk menembak, asalkan bola dilepas sebelum mendarat.",
          tip: "Tips Pro: Jangan menginjak garis area gawang saat menembak dari posisi berdiri."
        },
        {
          x: 23, y: 28,
          title: "GARIS LEMPARAN BEBAS (9 M)",
          size: "Garis putus-putus, 9 M dari gawang",
          desc: "Lemparan bebas biasanya dilakukan dari titik pelanggaran. Jika pelanggaran menghentikan peluang mencetak gol, wasit dapat memberikan lemparan 7 meter.",
          tip: "Tips Pro: Cari ruang di antara pemain bertahan untuk membuka jalur tembakan."
        },
        {
          x: 50, y: 50,
          title: "GARIS TENGAH",
          size: "Lapangan 40 M × 20 M",
          desc: "Permainan dimulai dengan lemparan awal dari tengah lapangan. Setiap tim berisi 7 pemain di lapangan, termasuk penjaga gawang.",
          tip: "Tips Pro: Bola dapat dibawa maksimal 3 langkah atau dipegang selama 3 detik sebelum dimainkan."
        }
      ]
    },
    waterpolo: {
      dims: "25–30 M × 20 M (KOLAM PERTANDINGAN)",
      svg:
        '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-label="Water polo pool diagram">' +
          '<rect x="20" y="25" width="360" height="200" rx="8" fill="#18749a" stroke="#fff8ee" stroke-width="4"/>' +
          '<path d="M28 55 Q48 45 68 55 T108 55 T148 55 T188 55 T228 55 T268 55 T308 55 T348 55 T378 55 M28 195 Q48 185 68 195 T108 195 T148 195 T188 195 T228 195 T268 195 T308 195 T348 195 T378 195" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>' +
          '<line x1="48" y1="25" x2="48" y2="225" stroke="#fff8ee" stroke-width="2.5"/>' +
          '<line x1="352" y1="25" x2="352" y2="225" stroke="#fff8ee" stroke-width="2.5"/>' +
          '<line x1="80" y1="25" x2="80" y2="225" stroke="#ffd866" stroke-width="2.5" stroke-dasharray="7 5"/>' +
          '<line x1="120" y1="25" x2="120" y2="225" stroke="#fff8ee" stroke-width="2" stroke-dasharray="5 5"/>' +
          '<line x1="200" y1="25" x2="200" y2="225" stroke="#fff8ee" stroke-width="2.5"/>' +
          '<line x1="280" y1="25" x2="280" y2="225" stroke="#fff8ee" stroke-width="2" stroke-dasharray="5 5"/>' +
          '<line x1="320" y1="25" x2="320" y2="225" stroke="#ffd866" stroke-width="2.5" stroke-dasharray="7 5"/>' +
          '<rect x="14" y="104" width="6" height="42" fill="#ffd866"/>' +
          '<rect x="380" y="104" width="6" height="42" fill="#ffd866"/>' +
        "</svg>",
      zones: [
        {
          x: 5, y: 50,
          title: "GAWANG WATER POLO",
          size: "Lebar 3 M • tinggi 0.9 M di atas air",
          desc: "Pemain mencetak gol dengan melempar bola ke gawang lawan. Penjaga gawang bertahan di area depan gawang.",
          tip: "Tips Pro: Arahkan tembakan ke sudut gawang yang sulit dijangkau penjaga."
        },
        {
          x: 20, y: 50,
          title: "GARIS 2 METER",
          size: "Zona dekat gawang lawan",
          desc: "Penyerang tidak boleh menerima bola di dalam area 2 meter, kecuali berada di belakang garis bola atau memiliki ruang untuk mencetak gol.",
          tip: "Tips Pro: Bergerak tanpa bola untuk mencari posisi di luar area 2 meter."
        },
        {
          x: 30, y: 30,
          title: "GARIS 5 METER",
          size: "Jarak 5 M dari garis gawang",
          desc: "Pelanggaran tertentu di luar garis ini dapat menghasilkan lemparan penalti. Pemain juga bisa melakukan tembakan langsung dari penalti.",
          tip: "Tips Pro: Perhatikan posisi bek dan kiper sebelum memilih menembak atau mengoper."
        },
        {
          x: 50, y: 50,
          title: "TENGAH KOLAM",
          size: "Kolam 25–30 M × 20 M",
          desc: "Setiap tim memainkan 7 pemain, termasuk penjaga gawang. Pemain harus terus mengapung dan tidak boleh menyentuh dasar kolam.",
          tip: "Tips Pro: Gunakan eggbeater kick agar tetap stabil saat mengoper dan menembak."
        }
      ]
    }
  };

  const BALL_SPECS = [
    {
      id: "volley", name: "VOLLEY", sizePx: 54, weight: "260–280 g", diam: "21 cm",
      dur: "1.05s", b1: "-3.2rem", b2: "-1.6rem", b3: "-0.6rem", oval: false,
      svg:
        '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><clipPath id="vc"><circle cx="32" cy="32" r="29"/></clipPath>' +
          '<radialGradient id="vs" cx="35%" cy="28%" r="70%"><stop offset="0%" stop-color="rgba(255,255,255,0.45)"/><stop offset="65%" stop-color="rgba(0,0,0,0)"/><stop offset="100%" stop-color="rgba(10,20,45,0.38)"/></radialGradient></defs>' +
          '<g clip-path="url(#vc)">' +
            '<circle cx="32" cy="32" r="29" fill="#fff8e8"/>' +
            '<path d="M-2 22 C16 14 34 22 48 42 L66 36 L66 10 L-2 10 Z" fill="#2e67c2"/>' +
            '<path d="M4 50 C20 34 38 30 62 40 L62 66 L4 66 Z" fill="#f5c942"/>' +
            '<path d="M26 2 C22 20 26 42 40 62" fill="none" stroke="#182a4a" stroke-width="2.4"/>' +
            '<path d="M4 26 C22 18 40 24 60 40" fill="none" stroke="#182a4a" stroke-width="2.4"/>' +
            '<path d="M8 48 C24 34 42 28 60 22" fill="none" stroke="#182a4a" stroke-width="2.4"/>' +
            '<circle cx="32" cy="32" r="29" fill="url(#vs)"/>' +
          '</g>' +
          '<circle cx="32" cy="32" r="29" fill="none" stroke="#182a4a" stroke-width="2.5"/>' +
        "</svg>"
    },
    {
      id: "soccer", name: "SOCCER", sizePx: 57, weight: "410–450 g", diam: "22 cm",
      dur: "1.12s", b1: "-2.7rem", b2: "-1.25rem", b3: "-0.45rem", oval: false,
      svg:
        '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><clipPath id="sc"><circle cx="32" cy="32" r="29"/></clipPath>' +
          '<radialGradient id="ss" cx="35%" cy="28%" r="72%"><stop offset="0%" stop-color="rgba(255,255,255,0.45)"/><stop offset="65%" stop-color="rgba(0,0,0,0)"/><stop offset="100%" stop-color="rgba(6,16,38,0.42)"/></radialGradient></defs>' +
          '<g clip-path="url(#sc)">' +
            '<circle cx="32" cy="32" r="29" fill="#f4f7ff"/>' +
            '<polygon points="32,21 42,28 38,40 26,40 22,28" fill="#182640"/>' +
            '<polygon points="32,2 42,6 40,14 24,14 22,6" fill="#182640"/>' +
            '<polygon points="6,21 15,20 18,30 10,36 2,31" fill="#182640"/>' +
            '<polygon points="58,21 49,20 46,30 54,36 62,31" fill="#182640"/>' +
            '<polygon points="15,54 24,48 30,56 24,63 14,61" fill="#182640"/>' +
            '<polygon points="49,54 40,48 34,56 40,63 50,61" fill="#182640"/>' +
            '<path d="M32 21V14 M42 28L46 30 M22 28L18 30 M26 40L24 48 M38 40L40 48" stroke="#182640" stroke-width="2"/>' +
            '<circle cx="32" cy="32" r="29" fill="url(#ss)"/>' +
          '</g>' +
          '<circle cx="32" cy="32" r="29" fill="none" stroke="#182640" stroke-width="2.5"/>' +
        "</svg>"
    },
    {
      id: "basket", name: "BASKET", sizePx: 64, weight: "600–650 g", diam: "24 cm",
      dur: "1.18s", b1: "-2.95rem", b2: "-1.4rem", b3: "-0.5rem", oval: false,
      svg:
        '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><clipPath id="bc"><circle cx="32" cy="32" r="29"/></clipPath>' +
          '<radialGradient id="bs" cx="34%" cy="28%" r="72%"><stop offset="0%" stop-color="#ffb85c"/><stop offset="55%" stop-color="#e27a24"/><stop offset="100%" stop-color="#9e4312"/></radialGradient></defs>' +
          '<g clip-path="url(#bc)">' +
            '<circle cx="32" cy="32" r="29" fill="url(#bs)"/>' +
            '<line x1="3" y1="32" x2="61" y2="32" stroke="#2c1608" stroke-width="2.6"/>' +
            '<line x1="32" y1="3" x2="32" y2="61" stroke="#2c1608" stroke-width="2.6"/>' +
            '<path d="M12 6 C25 18 25 46 12 58" fill="none" stroke="#2c1608" stroke-width="2.6"/>' +
            '<path d="M52 6 C39 18 39 46 52 58" fill="none" stroke="#2c1608" stroke-width="2.6"/>' +
          '</g>' +
          '<circle cx="32" cy="32" r="29" fill="none" stroke="#2c1608" stroke-width="2.5"/>' +
        "</svg>"
    },
    {
      id: "rugby", name: "RUGBY", sizePx: 58, weight: "410–460 g", diam: "28×19 cm",
      dur: "1.0s", b1: "-1.9rem", b2: "-0.85rem", b3: "-0.25rem", oval: true,
      svg:
        '<svg viewBox="0 0 84 56" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><clipPath id="rc"><ellipse cx="42" cy="28" rx="39" ry="25"/></clipPath>' +
          '<radialGradient id="rs" cx="38%" cy="30%" r="72%"><stop offset="0%" stop-color="#c97d42"/><stop offset="55%" stop-color="#8b481c"/><stop offset="100%" stop-color="#4e2309"/></radialGradient></defs>' +
          '<g clip-path="url(#rc)">' +
            '<ellipse cx="42" cy="28" rx="39" ry="25" fill="url(#rs)"/>' +
            '<rect x="13" y="0" width="6" height="56" fill="#fff3d8"/>' +
            '<rect x="65" y="0" width="6" height="56" fill="#fff3d8"/>' +
            '<path d="M3 28 Q42 18 81 28" fill="none" stroke="#361808" stroke-width="2.2"/>' +
            '<line x1="29" y1="22" x2="55" y2="22" stroke="#fff3d8" stroke-width="2.4" stroke-linecap="round"/>' +
            '<path d="M34 17v10 M40 16v11 M46 16v11 M52 17v10" stroke="#fff3d8" stroke-width="2" stroke-linecap="round"/>' +
          '</g>' +
          '<ellipse cx="42" cy="28" rx="39" ry="25" fill="none" stroke="#361808" stroke-width="2.5"/>' +
        "</svg>"
    },
    {
      id: "handball", name: "HANDBALL", sizePx: 50, weight: "425–475 g", diam: "19 cm",
      dur: "1.08s", b1: "-2.8rem", b2: "-1.35rem", b3: "-0.45rem", oval: false,
      svg:
        '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><clipPath id="hc"><circle cx="32" cy="32" r="29"/></clipPath>' +
          '<radialGradient id="hs" cx="35%" cy="28%" r="72%"><stop offset="0%" stop-color="#ffd28a"/><stop offset="62%" stop-color="#c47b32"/><stop offset="100%" stop-color="#683710"/></radialGradient></defs>' +
          '<g clip-path="url(#hc)">' +
            '<circle cx="32" cy="32" r="29" fill="url(#hs)"/>' +
            '<path d="M8 9 C25 20 39 43 43 63 M57 7 C40 20 25 44 21 63 M1 31 C18 24 46 24 63 33" fill="none" stroke="#49260f" stroke-width="2.4"/>' +
          '</g>' +
          '<circle cx="32" cy="32" r="29" fill="none" stroke="#49260f" stroke-width="2.5"/>' +
        "</svg>"
    },
    {
      id: "waterpolo", name: "WATER POLO", sizePx: 56, weight: "400–450 g", diam: "22 cm",
      dur: "1.14s", b1: "-2.9rem", b2: "-1.4rem", b3: "-0.5rem", oval: false,
      svg:
        '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><clipPath id="wpc"><circle cx="32" cy="32" r="29"/></clipPath>' +
          '<radialGradient id="wps" cx="35%" cy="28%" r="72%"><stop offset="0%" stop-color="#fff47a"/><stop offset="60%" stop-color="#e5c927"/><stop offset="100%" stop-color="#a7790d"/></radialGradient></defs>' +
          '<g clip-path="url(#wpc)">' +
            '<circle cx="32" cy="32" r="29" fill="url(#wps)"/>' +
            '<path d="M2 14 C17 6 28 9 36 22 C42 33 54 36 66 30 M-2 46 C12 36 24 37 33 49 C40 59 52 63 66 55" fill="none" stroke="#244e91" stroke-width="5"/>' +
            '<path d="M3 17 C18 9 28 12 34 23 M-1 43 C12 34 23 39 30 49" fill="none" stroke="#fff8e8" stroke-width="1.8"/>' +
          '</g>' +
          '<circle cx="32" cy="32" r="29" fill="none" stroke="#244e91" stroke-width="2.5"/>' +
        "</svg>"
    }
  ];

  const labTabs = $$("[data-lab-sport]");
  const labSvgWrap = $("#labSvgWrap");
  const labDims = $("#labDims");
  const labZoneBadge = $("#labZoneBadge");
  const labZoneTitle = $("#labZoneTitle");
  const labZoneSize = $("#labZoneSize");
  const labZoneDesc = $("#labZoneDesc");
  const labZoneTip = $("#labZoneTip");
  const ballSimStage = $("#ballSimStage");
  const dropSimBtn = $("#dropSimBtn");

  let activeLabSport = "volley";

  function selectLabZone(idx) {
    const sport = LAB_DATA[activeLabSport];
    if (!sport) return;
    const z = sport.zones[idx] || sport.zones[0];
    if (labZoneBadge) labZoneBadge.textContent = "ZONE " + (idx + 1) + " / " + sport.zones.length;
    if (labZoneTitle) labZoneTitle.textContent = z.title;
    if (labZoneSize) labZoneSize.textContent = z.size;
    if (labZoneDesc) labZoneDesc.textContent = z.desc;
    if (labZoneTip) labZoneTip.textContent = z.tip;
    $$(".lab__pin", labSvgWrap).forEach((pin, i) => {
      pin.classList.toggle("is-active", i === idx);
    });
  }

  function renderLab(sportId) {
    activeLabSport = sportId;
    const sport = LAB_DATA[sportId];
    if (!sport || !labSvgWrap) return;

    labTabs.forEach((tab) => {
      const on = tab.dataset.labSport === sportId;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", String(on));
    });

    if (labDims) labDims.textContent = sport.dims;
    const pinsHtml = sport.zones.map((z, i) =>
      '<button class="lab__pin" type="button" style="left:' + z.x + '%;top:' + z.y + '%;" data-zone="' + i + '" aria-label="Zone ' + (i + 1) + ': ' + z.title + '">' + (i + 1) + "</button>"
    ).join("");
    labSvgWrap.innerHTML = sport.svg + pinsHtml;

    $$(".lab__pin", labSvgWrap).forEach((pin) => {
      pin.addEventListener("click", () => {
        sfx.blip();
        selectLabZone(Number(pin.dataset.zone));
      });
    });

    selectLabZone(0);
  }

  labTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      sfx.blip();
      renderLab(tab.dataset.labSport);
    });
  });

  function renderBallSim() {
    if (!ballSimStage) return;
    ballSimStage.innerHTML = BALL_SPECS.map((b) =>
      '<div class="ball-lane">' +
        '<div class="ball-lane__well">' +
          '<div class="ball-token' + (b.oval ? " ball-token--oval" : "") + '" style="--bs:' + b.sizePx + "px;--bdur:" + b.dur + ";--b1:" + b.b1 + ";--b2:" + b.b2 + ";--b3:" + b.b3 + ';" aria-label="' + b.name + ' ball">' + b.svg + "</div>" +
        "</div>" +
        '<span class="ball-lane__name">' + b.name + "</span>" +
        '<span class="ball-lane__meta">' + b.diam + "<br>" + b.weight + "</span>" +
      "</div>"
    ).join("");
  }

  if (dropSimBtn) {
    dropSimBtn.addEventListener("click", () => {
      sfx.compare();
      $$(".ball-token", ballSimStage).forEach((tok, i) => {
        tok.classList.remove("is-dropping");
        void tok.offsetWidth;
        window.setTimeout(() => tok.classList.add("is-dropping"), i * 60);
      });
    });
  }

  renderLab("volley");
  renderBallSim();

  /* ------------------------------------------------------------------------
     18. HISTORY TIMELINE (1823 - 1972, Filterable & Expandable)
     ------------------------------------------------------------------------ */
  const TIMELINE_DATA = [
    {
      year: "1823", sport: "rugby", tag: "RUGBY",
      title: "Aksi William Webb Ellis di Rugby School",
      detail: "Saat bermain sepak bola di Inggris, William Webb Ellis menangkap bola dan berlari membawanya ke gawang lawan. Momen legendaris ini menjadi cikal bakal Rugby modern."
    },
    {
      year: "1863", sport: "soccer", tag: "SOCCER",
      title: "The FA Berdiri & Aturan Sepak Bola Dipisah",
      detail: "Di London, asosiasi sepak bola pertama (The FA) menyusun aturan resmi pertama: melarang pemain membawa bola dengan tangan. Sejak itu, Soccer dan Rugby menjadi dua olahraga berbeda."
    },
    {
      year: "1891", sport: "basket", tag: "BASKET",
      title: "James Naismith & Dua Keranjang Persik",
      detail: "Karena musim dingin sangat dingin di Springfield, AS, Dr. Naismith memakukan dua keranjang buah persik di balkon setinggi 3,05 m dan menulis 13 aturan awal bola basket."
    },
    {
      year: "1895", sport: "volley", tag: "VOLLEY",
      title: "Lahirnya \"Mintonette\" oleh William G. Morgan",
      detail: "Dirancang sebagai olahraga indoor yang tidak sekeras basket. Tahun berikutnya namanya diubah menjadi Volleyball karena pemain memantulkan (volley) bola bolak-balik di atas net."
    },
    {
      year: "1900", sport: "waterpolo", tag: "WATER POLO",
      title: "Water Polo Debut di Olimpiade Paris",
      detail: "Water polo menjadi olahraga tim pertama yang dipertandingkan di Olimpiade modern. Pertandingannya berlangsung di Paris pada tahun 1900."
    },
    {
      year: "1900", sport: "soccer", tag: "SOCCER & RUGBY",
      title: "Debut Olimpiade Modern di Paris",
      detail: "Sepak bola dan Rugby pertama kali dipertandingkan di ajang Olimpiade. Popularitas olahraga bola besar pun melesat ke seluruh dunia."
    },
    {
      year: "1906", sport: "handball", tag: "HANDBALL",
      title: "Aturan Modern Handball Diterbitkan",
      detail: "Guru olahraga Denmark, Holger Nielsen, menerbitkan salah satu aturan modern pertama untuk permainan handball, yang kemudian berkembang menjadi olahraga indoor tujuh lawan tujuh."
    },
    {
      year: "1930", sport: "soccer", tag: "SOCCER",
      title: "Piala Dunia FIFA Pertama di Uruguay",
      detail: "Tiga belas negara bertanding di Montevideo, Uruguay. Tuan rumah berhasil menjadi juara dunia pertama dengan mengalahkan Argentina 4–2."
    },
    {
      year: "1936", sport: "basket", tag: "BASKET",
      title: "Basket Resmi Masuk Olimpiade Berlin",
      detail: "Untuk pertama kalinya, bola basket menjadi cabang olahraga resmi Olimpiade. Menariknya, pertandingan saat itu masih digelar di lapangan terbuka (outdoor) dari tanah liat!"
    },
    {
      year: "1964", sport: "volley", tag: "VOLLEY",
      title: "Volleyball Debut di Olimpiade Tokyo",
      detail: "Permainan voli putra dan putri resmi debut di Tokyo 1964. Gaya bermain cepat Asia mempopulerkan teknik dig dan serangan kombinasi."
    },
    {
      year: "1970", sport: "soccer", tag: "SOCCER",
      title: "Bola Hitam-Putih Ikonik (Telstar)",
      detail: "Adidas memperkenalkan bola dengan 32 panel hitam-putih pada Piala Dunia 1970 Meksiko agar bola tetap jelas terlihat di layar televisi hitam-putih jutaan penonton."
    },
    {
      year: "1972", sport: "handball", tag: "HANDBALL",
      title: "Handball Indoor Debut di Olimpiade Munich",
      detail: "Handball indoor putra resmi dipertandingkan di Olimpiade Munich 1972, melanjutkan tradisi handball lapangan yang pernah tampil pada 1936."
    }
  ];

  const timelineFilters = $$("[data-tl-filter]");
  const timelineList = $("#timelineList");

  function renderTimeline(filter = "all") {
    if (!timelineList) return;
    const rows = filter === "all"
      ? TIMELINE_DATA
      : TIMELINE_DATA.filter((item) => item.sport === filter || (filter === "rugby" && item.sport === "soccer" && item.year === "1900"));

    timelineList.innerHTML = rows.map((item, i) =>
      '<li class="tl-item' + (i === 0 ? " is-open" : "") + '">' +
        '<button class="tl-item__btn" type="button" aria-expanded="' + (i === 0 ? "true" : "false") + '">' +
          '<span class="tl-item__main">' +
            '<span class="tl-item__year">' + item.year + "</span>" +
            '<span class="tl-item__tag">' + item.tag + "</span>" +
            '<span class="tl-item__title">' + item.title + "</span>" +
          "</span>" +
          '<span class="tl-item__chev" aria-hidden="true">▼</span>' +
        "</button>" +
        '<div class="tl-item__body"><p>' + item.detail + "</p></div>" +
      "</li>"
    ).join("");

    $$(".tl-item__btn", timelineList).forEach((btn) => {
      btn.addEventListener("click", () => {
        const li = btn.closest(".tl-item");
        const open = !li.classList.contains("is-open");
        li.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", String(open));
        sfx.blip();
      });
    });
  }

  timelineFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      timelineFilters.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      sfx.blip();
      renderTimeline(btn.dataset.tlFilter);
    });
  });

  renderTimeline("all");

  /* ------------------------------------------------------------------------
     19. SPORT MATCHMAKER & MET CALORIE CALCULATOR
     ------------------------------------------------------------------------ */
  const MATCH_PROFILES = {
    volley: {
      style: "agility", venue: "indoor", team: "small", met: 4.0,
      reason: "Cocok buat kamu yang suka refleks cepat, kerja sama erat, dan permainan non-kontak seru di dalam ruangan!"
    },
    soccer: {
      style: "endurance", venue: "outdoor", team: "big", met: 7.0,
      reason: "Pas untuk kamu yang kuat berlari, suka taktik tim besar, dan menikmati atmosfer lapangan terbuka!"
    },
    basket: {
      style: "speed", venue: "indoor", team: "small", met: 6.5,
      reason: "Pilihan tepat untuk pencinta tempo cepat, akurasi tembakan, dan strategi menyerang-bertahan intens!"
    },
    rugby: {
      style: "power", venue: "outdoor", team: "big", met: 8.3,
      reason: "Terbaik buat kamu yang tangguh, berani duel fisik, dan paling suka solidaritas tim super kuat!"
    },
    handball: {
      style: "speed", venue: "indoor", team: "medium", met: 12.0,
      reason: "Cocok buat kamu yang suka permainan indoor cepat, operan presisi, dan tembakan kuat ke gawang!"
    },
    waterpolo: {
      style: "endurance", venue: "water", team: "medium", met: 10.0,
      reason: "Pas untuk kamu yang punya stamina tinggi, nyaman di air, dan suka strategi tim yang dinamis!"
    }
  };

  const prefs = { style: "agility", venue: "indoor", team: "small" };
  const calcWeight = $("#calcWeight");
  const calcWeightVal = $("#calcWeightVal");
  const calcMinutes = $("#calcMinutes");
  const calcMinutesVal = $("#calcMinutesVal");
  const matchBestImg = $("#matchBestImg");
  const matchBestTitle = $("#matchBestTitle");
  const matchBestReason = $("#matchBestReason");
  const matchOpenBtn = $("#matchOpenBtn");
  const matchBars = $("#matchBars");

  let bestMatchIndex = 0;

  function updateMatchmaker() {
    if (!matchBars) return;
    const weight = Number(calcWeight ? calcWeight.value : 60);
    const mins = Number(calcMinutes ? calcMinutes.value : 60);
    if (calcWeightVal) calcWeightVal.textContent = weight + " kg";
    if (calcMinutesVal) calcMinutesVal.textContent = mins + " menit";

    const scored = SPORTS.map((s, idx) => {
      const p = MATCH_PROFILES[s.id];
      let score = 20;
      if (p.style === prefs.style) score += 42;
      if (prefs.venue === "any" || p.venue === prefs.venue) score += 20;
      if (p.team === prefs.team) score += 18;
      const kcal = Math.round(p.met * weight * (mins / 60));
      return { s, idx, score: Math.min(99, score), kcal, reason: p.reason };
    }).sort((a, b) => b.score - a.score);

    const best = scored[0];
    bestMatchIndex = best.idx;
    if (matchBestImg) {
      matchBestImg.src = best.s.img;
      matchBestImg.alt = best.s.alt;
    }
    if (matchBestTitle) matchBestTitle.textContent = best.s.title;
    if (matchBestReason) matchBestReason.textContent = best.reason;

    matchBars.innerHTML = scored.map((item, rank) =>
      '<div class="mbar' + (rank === 0 ? " is-best" : "") + '">' +
        '<div class="mbar__head">' +
          '<span class="mbar__name">' + item.s.card + " — " + item.score + "% MATCH</span>" +
          '<span class="mbar__kcal">🔥 ~' + item.kcal + " kcal</span>" +
        "</div>" +
        '<div class="mbar__track"><div class="mbar__fill" style="width:' + item.score + '%;"></div></div>' +
      "</div>"
    ).join("");
  }

  $$(".match__chips").forEach((group) => {
    const key = group.dataset.pref;
    group.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      $$(".chip", group).forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      prefs[key] = chip.dataset.val;
      sfx.blip();
      updateMatchmaker();
    });
  });

  if (calcWeight) calcWeight.addEventListener("input", updateMatchmaker);
  if (calcMinutes) calcMinutes.addEventListener("input", updateMatchmaker);
  if (matchOpenBtn) {
    matchOpenBtn.addEventListener("click", () => {
      openModal(bestMatchIndex);
    });
  }

  updateMatchmaker();

  /* ------------------------------------------------------------------------
     20. SIDE SECTION DOT NAVIGATION OBSERVER
     ------------------------------------------------------------------------ */
  const secNavDots = $$(".sec-nav__dot");
  if (secNavDots.length) {
    const sections = secNavDots.map((d) => document.getElementById(d.dataset.sec)).filter(Boolean);
    const secIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        secNavDots.forEach((dot) => dot.classList.toggle("is-active", dot.dataset.sec === id));
      });
    }, { threshold: 0.38 });
    sections.forEach((sec) => secIO.observe(sec));
  }

  /* ------------------------------------------------------------------------
     20b. AMBIENT CAMEO (silent brief peek)
     ------------------------------------------------------------------------ */
  const cameoEl = $("#cameo");
  const glintEl = $("#glint");
  const heroPill = $(".hero__pill");
  const _k = [102, 97, 108, 107, 111].map((c) => String.fromCharCode(c)).join("");
  const _seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight"];
  let _buf = "";
  let _seqIdx = 0;
  let _cameoTimer = 0;
  let _glintTimer = 0;
  let _autoTimer = 0;
  let _pillTaps = 0;
  let _pillTapTimer = 0;
  let _built = false;

  function playChime() {
    [659.25, 783.99, 1046.5].forEach((f, i) => {
      playTone(f, 0.22, "triangle", 0.022, null, i * 0.08);
    });
  }

  function spawnSoftSparkles(x, y) {
    if (!confettiCtx) return;
    const tones = ["#fff8ee", "#e4c7ff", "#ffd866", "#ffca8c"];
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
      const spd = 1.4 + Math.random() * 2.8;
      confettiParticles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.3,
        gravity: 0.07,
        size: 4 + Math.floor(Math.random() * 4),
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.16,
        color: tones[i % tones.length],
        life: 1,
        decay: 0.02
      });
    }
    if (!confettiRaf) confettiRaf = requestAnimationFrame(tickConfetti);
  }

  function buildCameo() {
    if (_built || !cameoEl) return;
    _built = true;
    const imgPath = "assets/schio.png";
    cameoEl.innerHTML =
      '<button class="cameo__sprite" type="button" aria-hidden="true" tabindex="-1">' +
        '<img src="' + imgPath + '" alt="" loading="lazy" decoding="async" draggable="false">' +
      "</button>";

    const sprite = $(".cameo__sprite", cameoEl);
    sprite.addEventListener("click", (e) => {
      sprite.classList.remove("is-nod");
      void sprite.offsetWidth;
      sprite.classList.add("is-nod");
      const r = sprite.getBoundingClientRect();
      spawnSoftSparkles(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height * 0.35);
      window.setTimeout(hideCameo, 420);
    });
  }

  function hideCameo() {
    if (!cameoEl) return;
    cameoEl.classList.remove("is-awake");
    cameoEl.setAttribute("aria-hidden", "true");
    if (_cameoTimer) {
      clearTimeout(_cameoTimer);
      _cameoTimer = 0;
    }
  }

  function wakeCameo(durationMs = 2400, withSound = true) {
    if (!cameoEl) return;
    if (glintEl) glintEl.hidden = true;
    buildCameo();
    cameoEl.classList.add("is-awake");
    cameoEl.setAttribute("aria-hidden", "false");
    if (withSound) playChime();
    spawnSoftSparkles(Math.min(130, window.innerWidth * 0.16), window.innerHeight - 95);
    if (_cameoTimer) clearTimeout(_cameoTimer);
    _cameoTimer = window.setTimeout(hideCameo, durationMs);
  }

  function scheduleAutoPeek(delayMs) {
    if (_autoTimer) clearTimeout(_autoTimer);
    _autoTimer = window.setTimeout(() => {
      if (!getOpenModal() && (!cameoEl || !cameoEl.classList.contains("is-awake"))) {
        wakeCameo(2100, false);
      }
      scheduleAutoPeek(42000 + Math.random() * 26000);
    }, delayMs);
  }

  function showGlint(ms = 8000) {
    if (!glintEl || (cameoEl && cameoEl.classList.contains("is-awake"))) return;
    glintEl.hidden = false;
    if (_glintTimer) clearTimeout(_glintTimer);
    _glintTimer = window.setTimeout(() => { glintEl.hidden = true; }, ms);
  }

  if (glintEl) glintEl.addEventListener("click", () => wakeCameo(2600, true));

  if (heroPill) {
    heroPill.addEventListener("click", () => {
      _pillTaps++;
      if (_pillTapTimer) clearTimeout(_pillTapTimer);
      _pillTapTimer = window.setTimeout(() => { _pillTaps = 0; }, 2200);
      if (_pillTaps >= 5) {
        _pillTaps = 0;
        wakeCameo(2600, true);
      }
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && cameoEl && cameoEl.classList.contains("is-awake")) {
      hideCameo();
      return;
    }

    if (e.key === _seq[_seqIdx]) {
      _seqIdx++;
      if (_seqIdx === _seq.length) {
        _seqIdx = 0;
        wakeCameo(2600, true);
      }
    } else {
      _seqIdx = e.key === _seq[0] ? 1 : 0;
    }

    if (e.key && e.key.length === 1 && /[a-z]/i.test(e.key)) {
      _buf = (_buf + e.key.toLowerCase()).slice(-_k.length);
      if (_buf === _k) {
        _buf = "";
        wakeCameo(2600, true);
      }
    }
  });

  if (unlockedStamps.size === SPORTS.length) {
    window.setTimeout(() => showGlint(7000), 2800);
  }

  // Occasional brief silent cameo while browsing
  scheduleAutoPeek(22000);

  /* ------------------------------------------------------------------------
     21. BOOT
     ------------------------------------------------------------------------ */
  renderStamps();
  updateActive();
  moveTrack(targetXFor(current), false);

  window.setTimeout(() => { announce = true; }, 900);
  requestAnimationFrame(() => requestAnimationFrame(initReveals));

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(recenter);
  }
})();
