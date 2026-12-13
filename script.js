const CONFIG = {
  recipientName: "Dwi Wahyu Nurhandayani",
  notes: [
    "Semoga hari ini ngebawa banyak rasa tenang dan senyum kecil yang bikin hati kamu bahagia ya.",
    "Pelan-pelan aja ya menjalani semuanya, nggak usah buru-buru. Kamu udah berusaha cukup baik.",
    "Jangan lupa istirahat kalau pikiran lagi penuh, dan jaga diri kamu baik-baik ya.",
    "Selamat 14 Desember ya. Semoga hal-hal baik selalu nemuin jalannya ke kamu."
  ],
  tracks: [
    {
      title: "Beautiful (feat. Camila Cabello)",
      artist: "Bazzi · Soft Mood",
      src: "assets/audio/Bazzi%20-%20Beautiful%20(feat.%20Camila%20Cabello).mp3"
    },
    {
      title: "MiAoetOXKcY",
      artist: "Soft Playlist",
      src: "assets/audio/MiAoetOXKcY.mp3"
    }
  ],
  photos: [
    { src: "assets/img/WhatsApp Image 2026-09-21 at 18.34.52.jpeg", caption: "Tenggelam Di Dalam Hatiku Asek 😭" },
    { src: "assets/img/20260919_222646.jpg", caption: "Ketawa Receh Yang Gampang Bikin Lupa Capek 🤍" },
    { src: "assets/img/20260919_162107.jpg", caption: "Senyum Yang Bikin Tenang Kalau Lagi Jauh 🌸" },
    { src: "assets/img/WhatsApp Image 2026-09-21 at 12.31.01 (1).jpeg", caption: "Senyum Tipis Sampai Tembus Hatiku 😩" },
    { src: "assets/img/WhatsApp Image 2026-09-22 at 17.40.18.jpeg", caption: "Kangen Riyan ya🥺" },
    { src: "assets/img/WhatsApp Image 2026-08-23 at 16.53.23.jpeg", caption: "Mikirin Riyan Ya Cowok Ter Thebest Nomer Satu Ini 😏 " },
    { src: "assets/img/WhatsApp Image 2026-07-12 at 10.28.37.jpeg", caption: "Lari Bareng & Cuman Berdua 🤍" },
    { src: "assets/img/WhatsApp Image 2026-09-21 at 06.05.53.jpeg", caption: "Hal Random Yang Aku Suka Puol 😌" },
    { src: "assets/img/WhatsApp Image 2026-08-25 at 08.34.13.jpeg", caption: "Cintaku Sayangku Lagi Cosplay Sedih 🥹" },
    { src: "assets/img/sayangku.jpg", caption: "Manisnya Ngalah Ngalahin Gula 🌷" }
  ]
};

const introScreen = document.getElementById("intro-screen");
const mainContent = document.getElementById("main-content");
const nameSlots = document.querySelectorAll(".name-slot");

const cakeBox = document.getElementById("cake-box");
const flame = document.getElementById("flame");
const cakeGlow = document.getElementById("cake-glow");
const puffSmoke = document.getElementById("puff-smoke");
const wishStatus = document.getElementById("wish-status");

const notesButtons = document.getElementById("notes-buttons");
const noteDisplay = document.getElementById("note-display");
const randomNoteBtn = document.getElementById("random-note-btn");

const photoGrid = document.getElementById("photo-grid");
const lightbox = document.getElementById("lightbox");
const lightboxFrame = document.querySelector(".lightbox-frame");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

const trackList = document.getElementById("track-list");
const bgAudio = document.getElementById("bg-audio");
const musicToggle = document.getElementById("music-toggle");

let candleBlown = false;
let currentTrackIndex = -1;

if (bgAudio) {
  bgAudio.loop = true;
}

nameSlots.forEach((el) => (el.textContent = CONFIG.recipientName));

// Pasang karakter Spider-Man chibi + laba-laba muter keliling bingkai + badge dinamis kiri bawah
let crawlingSpiderEl = null;
let leftSparkleEl = null;

if (lightboxFrame) {
  if (!lightboxFrame.querySelector(".spidey-chibi-hero")) {
    const spideyHero = document.createElement("div");
    spideyHero.className = "spidey-chibi-hero";
    spideyHero.setAttribute("aria-hidden", "true");
    spideyHero.innerHTML = `
      <svg viewBox="0 0 64 46" width="58" height="42">
        <line x1="32" y1="0" x2="32" y2="8" stroke="#c96883" stroke-width="1.6" stroke-dasharray="2 2" />
        <ellipse cx="32" cy="26" rx="18" ry="16" fill="#e38ca3" stroke="#6e4f42" stroke-width="1.6" />
        <path d="M16 20 Q32 25 48 20 M15 28 Q32 32 49 28 M32 10 L32 42" stroke="#6e4f42" stroke-width="1" fill="none" opacity="0.55" />
        <ellipse cx="24" cy="24" rx="5.2" ry="3.8" transform="rotate(-14 24 24)" fill="#ffffff" stroke="#6e4f42" stroke-width="1.4" />
        <ellipse cx="40" cy="24" rx="5.2" ry="3.8" transform="rotate(14 40 24)" fill="#ffffff" stroke="#6e4f42" stroke-width="1.4" />
        <circle cx="32" cy="17" r="2.2" fill="#8ebae8" />
      </svg>
    `;
    lightboxFrame.appendChild(spideyHero);
  }

  if (!lightboxFrame.querySelector(".crawling-spider")) {
    crawlingSpiderEl = document.createElement("span");
    crawlingSpiderEl.className = "crawling-spider";
    crawlingSpiderEl.textContent = "🕷️";
    crawlingSpiderEl.setAttribute("aria-hidden", "true");
    lightboxFrame.appendChild(crawlingSpiderEl);
  } else {
    crawlingSpiderEl = lightboxFrame.querySelector(".crawling-spider");
  }

  if (!lightboxFrame.querySelector(".spidey-left-sparkle")) {
    leftSparkleEl = document.createElement("span");
    leftSparkleEl.className = "spidey-left-sparkle";
    leftSparkleEl.textContent = "♡";
    leftSparkleEl.setAttribute("aria-hidden", "true");
    lightboxFrame.appendChild(leftSparkleEl);
  } else {
    leftSparkleEl = lightboxFrame.querySelector(".spidey-left-sparkle");
  }

  if (!lightboxFrame.querySelector(".spidey-corner-badge")) {
    const cornerBadge = document.createElement("span");
    cornerBadge.className = "spidey-corner-badge";
    cornerBadge.textContent = "🕸️ ♡ ✦";
    cornerBadge.setAttribute("aria-hidden", "true");
    lightboxFrame.appendChild(cornerBadge);
  }

  if (lightboxCaption && !lightboxCaption.parentElement.classList.contains("lightbox-caption-row")) {
    const row = document.createElement("div");
    row.className = "lightbox-caption-row";

    const dateTag = document.createElement("span");
    dateTag.className = "lightbox-date-tag";
    dateTag.textContent = "14.12";

    lightboxCaption.parentNode.insertBefore(row, lightboxCaption);
    row.appendChild(dateTag);
    row.appendChild(lightboxCaption);
  }
}

// Animasi laba-laba jalan mulus mengelilingi keliling bingkai foto saat lightbox terbuka
(function animateCrawlingSpider() {
  function step(now) {
    if (lightbox && !lightbox.classList.contains("hidden") && lightboxFrame && crawlingSpiderEl) {
      const w = lightboxFrame.offsetWidth || 360;
      const h = lightboxFrame.offsetHeight || 420;
      const pad = 10;
      const topY = -pad;
      const botY = h - 14;
      const leftX = -pad;
      const rightX = w - 16;

      const spanX = Math.max(40, rightX - leftX);
      const spanY = Math.max(40, botY - topY);
      const perim = 2 * (spanX + spanY);
      const dist = ((now * 0.085) % perim + perim) % perim;

      let x = leftX;
      let y = topY;
      let angle = 0;

      if (dist < spanX) {
        x = leftX + dist;
        y = topY;
        angle = 0;
      } else if (dist < spanX + spanY) {
        x = rightX;
        y = topY + (dist - spanX);
        angle = 90;
      } else if (dist < 2 * spanX + spanY) {
        x = rightX - (dist - spanX - spanY);
        y = botY;
        angle = 180;
      } else {
        x = leftX;
        y = botY - (dist - 2 * spanX - spanY);
        angle = 270;
      }

      crawlingSpiderEl.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`;
    }
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();

// Kelopak lembut berjatuhan merata kiri - tengah - kanan
const floatingLayer = document.getElementById("floating-layer");
const symbols = ["🌸", "🩵", "🤍", "🤎"];
const petalCount = 20;

for (let i = 0; i < petalCount; i++) {
  const span = document.createElement("span");
  span.className = "petal";
  span.textContent = symbols[i % symbols.length];

  const laneWidth = 100 / petalCount;
  const jitter = (Math.random() - 0.5) * laneWidth * 0.75;
  const leftPos = Math.min(96, Math.max(2, i * laneWidth + laneWidth / 2 + jitter));

  span.style.left = `${leftPos}%`;
  span.style.animationDuration = `${9 + Math.random() * 7}s`;
  span.style.animationDelay = `${-(Math.random() * 12)}s`;
  span.style.setProperty("--drift", `${(Math.random() - 0.5) * 70}px`);
  floatingLayer.appendChild(span);
}

// Scanner Pembuka
const scanBtn = document.getElementById("scan-btn");
const scanFill = document.getElementById("scan-fill");
const scanStatus = document.getElementById("scan-status");

let scanProgress = 0;
let scanTimer = null;
let scanCompleted = false;

function startScan(e) {
  if (e) e.preventDefault();
  if (scanCompleted) return;

  scanBtn.classList.add("scanning");
  clearInterval(scanTimer);

  scanTimer = setInterval(() => {
    scanProgress += 2;
    if (scanProgress >= 100) {
      scanProgress = 100;
      scanCompleted = true;
      clearInterval(scanTimer);

      scanFill.style.height = "100%";
      scanStatus.textContent = "Terbuka! Selamat datang di halaman kecil ini ✨";
      scanBtn.classList.remove("scanning");

      setTimeout(() => {
        introScreen.classList.add("hidden");
        mainContent.classList.remove("hidden");
        launchConfetti();

        const firstTrackBtn = trackList.querySelector("button");
        if (firstTrackBtn) firstTrackBtn.click();
      }, 450);
    } else {
      scanFill.style.height = `${scanProgress}%`;
      scanStatus.textContent = `Membuka pelan-pelan... (${scanProgress}%)`;
    }
  }, 45);
}

function stopScan() {
  if (scanCompleted) return;
  scanBtn.classList.remove("scanning");
  clearInterval(scanTimer);

  scanTimer = setInterval(() => {
    scanProgress -= 4;
    if (scanProgress <= 0) {
      scanProgress = 0;
      clearInterval(scanTimer);
      scanStatus.textContent = "Tahan di sini ya (0%)";
    } else {
      scanStatus.textContent = `Jangan dilepas dulu ya... (${scanProgress}%)`;
    }
    scanFill.style.height = `${scanProgress}%`;
  }, 30);
}

scanBtn.addEventListener("mousedown", startScan);
scanBtn.addEventListener("mouseup", stopScan);
scanBtn.addEventListener("mouseleave", stopScan);
scanBtn.addEventListener("touchstart", startScan, { passive: false });
scanBtn.addEventListener("touchend", stopScan);
scanBtn.addEventListener("touchcancel", stopScan);

// Helper putar lagu berdasarkan index
function playTrackAt(index) {
  const track = CONFIG.tracks[index];
  if (!track || !bgAudio) return;

  const isSameTrack = currentTrackIndex === index && bgAudio.getAttribute("src") === track.src;
  currentTrackIndex = index;

  if (!isSameTrack) {
    bgAudio.src = track.src;
  }

  bgAudio.play().then(syncTrackButtons).catch(() => {});
}

function triggerSmokePuff() {
  if (!puffSmoke) return;
  puffSmoke.classList.remove("active");
  void puffSmoke.offsetWidth;
  puffSmoke.classList.add("active");
}

function getCakeBurstPoint() {
  if (!cakeBox) {
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  }
  const rect = cakeBox.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height * 0.35
  };
}

// Wish & Lilin 1 Batang di Kue Bertumpuk 3
cakeBox.addEventListener("click", () => {
  cakeBox.classList.remove("blown-pulse");
  void cakeBox.offsetWidth;
  cakeBox.classList.add("blown-pulse");

  if (!candleBlown) {
    candleBlown = true;
    flame.classList.add("out");
    cakeGlow.classList.add("dim");
    triggerSmokePuff();
    wishStatus.textContent = "Wish kamu udah terkirim ✨ Semoga semuanya pelan-pelan terwujud ya.";
    launchConfetti(getCakeBurstPoint());
  } else {
    candleBlown = false;
    flame.classList.remove("out");
    cakeGlow.classList.remove("dim");
    wishStatus.textContent = "Apinya dinyalain lagi — tap buat bikin wish lagi ya";
  }
});

// Little Notes
function selectNote(index) {
  document.querySelectorAll(".note-tab").forEach((tab, i) => {
    tab.classList.toggle("active", i === index);
  });
  noteDisplay.textContent = `“${CONFIG.notes[index]}”`;
}

CONFIG.notes.forEach((_, index) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "note-tab";
  btn.textContent = `Note ${index + 1}`;
  btn.addEventListener("click", () => selectNote(index));
  notesButtons.appendChild(btn);
});

randomNoteBtn.addEventListener("click", () => {
  const randomIdx = Math.floor(Math.random() * CONFIG.notes.length);
  selectNote(randomIdx);
});

// Little Frames (Jarak lega agar bagian atas tidak ketutup + Selang-Seling Love dulu, lalu Bintang)
const HEART_FRAME_LAYOUT = [
  { x: 26, y: 15, rot: "-9deg" },
  { x: 50, y: 27, rot: "0deg", center: true },
  { x: 74, y: 15, rot: "9deg" },
  { x: 90, y: 34, rot: "8deg" },
  { x: 84, y: 56, rot: "5deg" },
  { x: 70, y: 76, rot: "4deg" },
  { x: 50, y: 91, rot: "0deg" },
  { x: 30, y: 76, rot: "-4deg" },
  { x: 16, y: 56, rot: "-5deg" },
  { x: 10, y: 34, rot: "-8deg" }
];

CONFIG.photos.slice(0, 10).forEach((item, index) => {
  const pos = HEART_FRAME_LAYOUT[index] || { x: 50, y: 50, rot: "0deg" };
  const isStar = index % 2 === 1;
  const symbolChar = isStar ? "✦" : "♡";

  const card = document.createElement("button");
  card.type = "button";
  card.className = `frame-tile${pos.center ? " is-center" : ""}${isStar ? " is-star" : ""}`;
  card.style.left = `${pos.x}%`;
  card.style.top = `${pos.y}%`;
  card.style.setProperty("--rot", `rotate(${pos.rot})`);
  card.style.setProperty("--tile-z", String(10 + index));
  card.setAttribute("aria-label", item.caption);

  const box = document.createElement("div");
  box.className = "frame-box";

  const img = document.createElement("img");
  img.src = item.src;
  img.alt = item.caption;
  img.loading = "lazy";
  img.addEventListener("error", () => {
    box.innerHTML = `<span style="font-weight:700;color:#c96883;">${symbolChar} ${index + 1}</span>`;
  });

  const badge = document.createElement("span");
  badge.className = "tile-badge";
  badge.setAttribute("aria-hidden", "true");
  badge.textContent = symbolChar;

  box.appendChild(img);
  card.appendChild(box);
  card.appendChild(badge);

  card.addEventListener("click", () => {
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;

    if (leftSparkleEl) {
      leftSparkleEl.textContent = symbolChar;
      leftSparkleEl.classList.toggle("is-star", isStar);
    }

    lightbox.classList.remove("hidden");
  });

  photoGrid.appendChild(card);
});

lightboxClose.addEventListener("click", () => lightbox.classList.add("hidden"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.add("hidden");
});

// Playlist
function syncTrackButtons() {
  document.querySelectorAll(".song-item button").forEach((b, idx) => {
    const isThisPlaying = idx === currentTrackIndex && !bgAudio.paused;
    b.textContent = isThisPlaying ? "⏸ Jeda" : "▶ Putar";
    b.classList.toggle("is-playing", isThisPlaying);
  });
  if (musicToggle) {
    const anyPlaying = currentTrackIndex !== -1 && !bgAudio.paused;
    musicToggle.textContent = anyPlaying ? "⏸ Jeda Lagu" : "▶ Putar Lagu";
    musicToggle.classList.toggle("is-playing", anyPlaying);
  }
}

CONFIG.tracks.forEach((track, index) => {
  const row = document.createElement("div");
  row.className = "song-item";
  row.innerHTML = `
    <div class="song-info">
      <strong>${track.title}</strong>
      <span>${track.artist}</span>
    </div>
    <button type="button" class="soft-btn" data-index="${index}">▶ Putar</button>
  `;

  const btn = row.querySelector("button");
  btn.addEventListener("click", () => {
    if (currentTrackIndex === index && !bgAudio.paused) {
      bgAudio.pause();
      syncTrackButtons();
    } else {
      playTrackAt(index);
    }
  });

  trackList.appendChild(row);
});

if (bgAudio) {
  bgAudio.addEventListener("play", syncTrackButtons);
  bgAudio.addEventListener("pause", syncTrackButtons);
}

musicToggle.addEventListener("click", () => {
  if (!bgAudio.src) {
    const firstBtn = trackList.querySelector("button");
    if (firstBtn) firstBtn.click();
    return;
  }
  if (bgAudio.paused) {
    bgAudio.play().then(syncTrackButtons).catch(() => {});
  } else {
    bgAudio.pause();
    syncTrackButtons();
  }
});

// Efek Ledakan Percikan Meletus + Pernik-Pernik Jatuh Sampai Keluar Layar
function launchConfetti(burstOrigin = null) {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#e38ca3", "#f4b6c6", "#8ebae8", "#c8e0f7", "#8c6656", "#cfa998", "#ffffff"];
  const isBurst = Boolean(burstOrigin);
  const originX = burstOrigin ? burstOrigin.x : canvas.width / 2;
  const originY = burstOrigin ? burstOrigin.y : canvas.height * 0.25;

  const burstPieces = isBurst
    ? Array.from({ length: 85 }, () => {
        const angle = Math.random() * Math.PI * 2;
        const power = Math.random() * 6.5 + 2.5;
        return {
          x: originX,
          y: originY,
          size: Math.random() * 6 + 4,
          isRect: Math.random() > 0.35,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: Math.cos(angle) * power,
          vy: Math.sin(angle) * power - 2.8,
          gravity: 0.14,
          drag: 0.986,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
          alpha: 1
        };
      })
    : [];

  const topRainCount = isBurst ? 70 : 80;
  const topRainPieces = Array.from({ length: topRainCount }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height * 0.7,
    size: Math.random() * 6 + 4,
    isRect: Math.random() > 0.4,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 2.0,
    vy: Math.random() * 2.2 + 1.5,
    gravity: 0.03,
    drag: 0.996,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.14,
    alpha: 1
  }));

  const pieces = [...burstPieces, ...topRainPieces];
  let animId = null;

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let activeCount = 0;

    pieces.forEach((p) => {
      if (p.alpha <= 0) return;

      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;

      if (p.y > canvas.height + 12) {
        p.alpha -= 0.06;
      }

      if (p.alpha > 0) {
        activeCount++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.isRect) {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    });

    if (activeCount > 0) {
      animId = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (animId) cancelAnimationFrame(animId);
    }
  }

  requestAnimationFrame(animate);
}

// =========================================================
// SOFT GALAXY HEART (PINK · BIRU · COKELAT · PUTIH)
// =========================================================
(function initSoftGalaxyHeart() {
  const canvas = document.getElementById("galaxy-heart-canvas");
  const sparkleBtn = document.getElementById("toggle-galaxy-btn");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let boostTimer = 0;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(240, rect.width);
    height = Math.max(220, rect.height);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const colors = ["#e38ca3", "#8ebae8", "#9c7462", "#f4b6c6", "#7aa8db"];

  const heartDots = Array.from({ length: 130 }, (_, i) => {
    const t = (i / 130) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    );
    const spread = 0.75 + (i % 5) * 0.07;
    return {
      hx: x * spread,
      hy: y * spread,
      phase: Math.random() * Math.PI * 2,
      r: Math.random() * 1.9 + 1.1,
      color: colors[i % colors.length]
    };
  });

  const ringDots = Array.from({ length: 95 }, (_, i) => ({
    angle: (i / 95) * Math.PI * 2,
    radiusX: 0.24 + (i % 4) * 0.055,
    radiusY: 0.065 + (i % 4) * 0.016,
    speed: (0.0045 + (i % 3) * 0.0012) * (i % 2 === 0 ? 1 : -1),
    r: Math.random() * 1.8 + 1,
    color: colors[i % colors.length]
  }));

  const fullName = CONFIG.recipientName.trim() || "Dwi Wahyu Nurhandayani";

  const orbitItems = [
    {
      text: "♡",
      rx: 0.28,
      ry: 0.09,
      speed: -0.00052,
      offset: 0.4
    },
    {
      text: "♡",
      rx: 0.22,
      ry: 0.13,
      speed: -0.00045,
      offset: 3.5
    },
    {
      text: "✨",
      rx: 0.36,
      ry: 0.12,
      speed: 0.00048,
      offset: 1.8
    },
    {
      text: "✨",
      rx: 0.31,
      ry: 0.11,
      speed: 0.00044,
      offset: 4.9
    }
  ];

  function drawFrame(now) {
    ctx.clearRect(0, 0, width, height);

    const speedBoost = boostTimer > 0 ? 2.2 : 1;
    if (boostTimer > 0) boostTimer--;

    const cx = width * 0.5;
    const heartCy = height * 0.41;
    const ringCy = height * 0.68;
    const heartScale = Math.min(width, height) * 0.022;

    const halo = ctx.createRadialGradient(cx, heartCy + 12, 8, cx, heartCy + 12, Math.min(width, height) * 0.42);
    halo.addColorStop(0, "rgba(255, 255, 255, 0.92)");
    halo.addColorStop(0.55, "rgba(232, 243, 255, 0.42)");
    halo.addColorStop(1, "rgba(255, 244, 248, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);

    ringDots.forEach((d) => {
      d.angle += d.speed * speedBoost;
      const rx = width * d.radiusX;
      const ry = height * d.radiusY;
      const px = cx + Math.cos(d.angle) * rx;
      const py = ringCy + Math.sin(d.angle) * ry;

      ctx.beginPath();
      ctx.arc(px, py, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.color;
      ctx.globalAlpha = 0.6 + 0.32 * Math.sin(d.angle);
      ctx.fill();
    });

    const beat = 1 + 0.045 * Math.sin(now * 0.004 * speedBoost);
    heartDots.forEach((p) => {
      const jitterX = Math.cos(now * 0.002 + p.phase) * 1.4;
      const jitterY = Math.sin(now * 0.002 + p.phase) * 1.4;
      const px = cx + p.hx * heartScale * beat + jitterX;
      const py = heartCy + p.hy * heartScale * beat + jitterY;

      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.82;
      ctx.fill();
    });

    orbitItems.forEach((item) => {
      const a = now * item.speed * speedBoost + item.offset;
      const ox = cx + Math.cos(a) * (width * item.rx);
      const oy = ringCy + Math.sin(a) * (height * item.ry);

      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = "#6e4f42";
      ctx.textAlign = "center";
      ctx.fillText(item.text, ox, oy);
      ctx.restore();
    });

    const gentleFloat = Math.sin(now * 0.0022) * 2.5;
    ctx.save();
    ctx.globalAlpha = 0.95;
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = "#593d32";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(fullName, cx, heartCy + 2 + gentleFloat);
    ctx.restore();

    ctx.globalAlpha = 1;
    requestAnimationFrame(drawFrame);
  }

  sparkleBtn?.addEventListener("click", () => {
    boostTimer = 90;
    if (typeof launchConfetti === "function") {
      const r = canvas.getBoundingClientRect();
      launchConfetti({ x: r.left + r.width / 2, y: r.top + r.height * 0.45 });
    }
  });

  requestAnimationFrame(drawFrame);
})();