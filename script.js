
/* ==========================================
   DOM ELEMENTS
========================================== */

const $ = id => document.getElementById(id);

const intro = $("intro");
const stage = $("stage");

const canvas = $("art");
const ctx = canvas.getContext("2d");

const typed = $("typed");

const audio = $("audio");


/* ==========================================
   CONFIGURATION
========================================== */

const CONFIG = {

  typingSpeed: 38,
  threshold: 8

};


/* ==========================================
   STATE
========================================== */

const img = new Image();
let hasImage = false;
let started = false;
let setIndex = 0;
let typingTimer = null;
let musicPlaying = false;


/* ==========================================
   MESSAGE SEQUENCES
========================================== */

const messageSets = [

  [

    "Hii Riya...", 
    
    "",
    
    "Many, many happy returns of the day! ❤️",

    "Keep smiling, keep growing, and keep seeing the world in your own beautiful way.",

    "I hope you never lose your true self while trying to fit into this world. You, with all that you are, are truly beautiful and admirable.",

    "Your excitement about the smallest things, the way your eyes light up and your face glows whenever something makes you genuinely happy, the way even the smallest things can make you sad, the innocence you carry, and that inner child who is so lively, curious and outgoing in her own way — all of it is beautiful.",

    "And equally beautiful is the mature woman in you, who observes life from different perspectives and has her own way of looking at the world.",

    "I wish you good health, professional success, personal growth, genuine happiness, and the right people in life who embrace and celebrate every part of who you are.",

    "Above all, I wish you peace of mind.",

    "Stay curious, stay kind, stay a little childish, and most importantly, stay YOU.",

    "And yes, stay the প্রাণবন্ত মেয়ে you are... 🙂",

    "Take care 🙂"

  ],


  [

    "I don't really know how to explain it.",

    "",

    "But there are people...",

    "who somehow make ordinary days",

    "feel a little different.",

    "",

    "And you happen to be one of them."

  ],


  [

    "No grand gesture.",

    "No expectations.",

    "",

    "Just a little something",

    "made with thought,",

    "and a smile."

  ]

];


/* PORTRAIT ENGINE */

let particles = [];
let canvasWidth = 0;
let canvasHeight = 0;
let pixelRatio = 1;
let frameId = null;
let formationStart = 0;
let isForming = false;
let pointerX = -10000;
let pointerY = -10000;
let resizeTimer = null;

const glow = document.createElement("canvas");
glow.width = glow.height = 32;
const glowCtx = glow.getContext("2d");
const glowGradient = glowCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
glowGradient.addColorStop(0, "rgba(255,220,235,0.38)");
glowGradient.addColorStop(1, "rgba(255,180,215,0)");
glowCtx.fillStyle = glowGradient;
glowCtx.fillRect(0, 0, 32, 32);

function setupCanvas() {
  if (!hasImage) return;

  canvasWidth = $("canvasWrap").clientWidth;
  canvasHeight = canvasWidth * img.naturalHeight / img.naturalWidth;
  const mobile = window.innerWidth <= 600;
  pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
  canvas.width = Math.round(canvasWidth * pixelRatio);
  canvas.height = Math.round(canvasHeight * pixelRatio);
  canvas.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  createParticles(mobile);
}

function createParticles(mobile) {
  const constrained = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  const budget = mobile ? (constrained ? 4500 : 6500) : (constrained ? 11000 : 18000);
  const spacing = Math.max(2.5, Math.sqrt(canvasWidth * canvasHeight / budget));
  const columns = Math.max(1, Math.floor(canvasWidth / spacing));
  const rows = Math.max(1, Math.floor(canvasHeight / spacing));
  const cellWidth = canvasWidth / columns;
  const cellHeight = canvasHeight / rows;
  const sample = document.createElement("canvas");
  sample.width = columns;
  sample.height = rows;
  const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
  sampleCtx.drawImage(img, 0, 0, columns, rows);
  const pixels = sampleCtx.getImageData(0, 0, columns, rows).data;
  particles = [];

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const index = (y * columns + x) * 4;
      const r = pixels[index];
      const g = pixels[index + 1];
      const b = pixels[index + 2];
      const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
      if (brightness * 255 < CONFIG.threshold || pixels[index + 3] === 0) continue;

      const targetX = (x + 0.5) * cellWidth;
      const targetY = (y + 0.5) * cellHeight;
      let startX = Math.random() * canvasWidth;
      let startY = Math.random() * canvasHeight;
      if (Math.random() < 0.72) {
        const edge = Math.floor(Math.random() * 4);
        const distance = 10 + Math.random() * Math.min(canvasWidth, canvasHeight) * 0.4;
        if (edge === 0) startX = -distance;
        if (edge === 1) startX = canvasWidth + distance;
        if (edge === 2) startY = -distance;
        if (edge === 3) startY = canvasHeight + distance;
      }

      const dx = targetX - startX;
      const dy = targetY - startY;
      const bend = (Math.random() - 0.5) * 0.3;
      const mix = 0.14;
      const alpha = (0.45 + Math.sqrt(brightness) * 0.55) * pixels[index + 3] / 255;
      particles.push({
        targetX, targetY, startX, startY,
        controlX: (startX + targetX) * 0.5 * (1 - mix) + canvasWidth * 0.5 * mix - dy * bend,
        controlY: (startY + targetY) * 0.5 * (1 - mix) + canvasHeight * 0.5 * mix + dx * bend,
        delay: Math.random() * 3200,
        duration: 3200 + Math.random() * 2200,
        size: Math.min(cellWidth, cellHeight) * (0.76 + brightness * 0.25) * (0.94 + Math.random() * 0.12),
        color: `rgba(${Math.round(r * 0.94 + 255 * 0.06)},${Math.round(g * 0.94 + 220 * 0.06)},${Math.round(b * 0.94 + 235 * 0.06)},${alpha.toFixed(3)})`,
        glow: brightness > 0.52 && (x + y * columns) % 12 === 0,
        offsetX: 0,
        offsetY: 0
      });
    }
  }
}

function scheduleFrame() {
  if (frameId === null && started && hasImage) {
    frameId = requestAnimationFrame(drawParticles);
  }
}

function startParticleAnimation() {
  if (frameId !== null) cancelAnimationFrame(frameId);
  frameId = null;
  isForming = true;
  formationStart = performance.now();
  pointerX = pointerY = -10000;
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  scheduleFrame();
}

function drawParticles(timestamp) {
  frameId = null;
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  const elapsed = timestamp - formationStart;
  let forming = false;
  let moving = false;
  const radius = Math.min(65, canvasWidth * 0.16);

  for (const p of particles) {
    const raw = isForming ? (elapsed - p.delay) / p.duration : 1;
    if (raw < 1) forming = true;
    if (raw <= 0) continue;
    const t = Math.min(1, raw);
    const progress = t * t * (3 - 2 * t);
    const inverse = 1 - progress;
    let x = inverse * inverse * p.startX + 2 * inverse * progress * p.controlX + progress * progress * p.targetX;
    let y = inverse * inverse * p.startY + 2 * inverse * progress * p.controlY + progress * progress * p.targetY;

    let desiredX = 0;
    let desiredY = 0;
    if (t >= 1) {
      const dx = p.targetX - pointerX;
      const dy = p.targetY - pointerY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance > 0 && distance < radius) {
        const force = (1 - distance / radius) * 12;
        desiredX = dx / distance * force;
        desiredY = dy / distance * force;
      }
    }
    p.offsetX += (desiredX - p.offsetX) * 0.18;
    p.offsetY += (desiredY - p.offsetY) * 0.18;
    if (Math.abs(desiredX - p.offsetX) > 0.03 || Math.abs(desiredY - p.offsetY) > 0.03) moving = true;
    x += p.offsetX;
    y += p.offsetY;

    const fade = Math.min(1, (elapsed - p.delay) / 180);
    if (p.glow) {
      const glowSize = p.size * (t < 1 ? 4 : 3);
      ctx.globalAlpha = fade * 0.5;
      ctx.drawImage(glow, x - glowSize / 2, y - glowSize / 2, glowSize, glowSize);
    }
    ctx.fillStyle = p.color;
    if (t < 1 && p.glow) {
      const previous = Math.max(0, t - 0.025);
      const previousProgress = previous * previous * (3 - 2 * previous);
      const back = 1 - previousProgress;
      const trailX = back * back * p.startX + 2 * back * previousProgress * p.controlX + previousProgress * previousProgress * p.targetX;
      const trailY = back * back * p.startY + 2 * back * previousProgress * p.controlY + previousProgress * previousProgress * p.targetY;
      ctx.globalAlpha = fade * 0.18;
      ctx.beginPath();
      ctx.moveTo(trailX, trailY);
      ctx.lineTo(x, y);
      ctx.lineWidth = Math.max(0.5, p.size * 0.25);
      ctx.strokeStyle = p.color;
      ctx.stroke();
    }
    ctx.globalAlpha = fade;
    ctx.fillRect(x - p.size / 2, y - p.size / 2, p.size, p.size);
  }

  ctx.globalAlpha = 1;
  isForming = forming;
  if (forming || moving) scheduleFrame();
}

img.onload = () => {
  hasImage = true;
  $("portraitStatus").textContent = "";
  $("begin").disabled = false;
};
img.onerror = () => {
  if (img.datasetFallback !== "png") {
    img.datasetFallback = "png";
    img.src = "./portrait.png";
  } else {
    $("portraitStatus").textContent = "Could not load the portrait. Add portrait.jpg or portrait.png beside this page.";
    console.error("Could not load portrait.jpg or portrait.png.");
  }
};
img.src = "./portrait.jpg";

canvas.addEventListener("pointermove", e => {
  const rect = canvas.getBoundingClientRect();
  pointerX = (e.clientX - rect.left) / rect.width * canvasWidth;
  pointerY = (e.clientY - rect.top) / rect.height * canvasHeight;
  scheduleFrame();
});

canvas.addEventListener("pointerleave", () => {
  pointerX = pointerY = -10000;
  scheduleFrame();
});

/* ==========================================
   TYPING ANIMATION
========================================== */

function typeSet(index) {

  clearTimeout(typingTimer);

  typed.textContent = "";

  const lines = messageSets[index];

  let lineIndex = 0;
  let charIndex = 0;


  function typeNext() {

    if (lineIndex >= lines.length) {
      return;
    }

    const currentLine = lines[lineIndex];


    if (charIndex < currentLine.length) {

      typed.textContent +=
        currentLine.charAt(charIndex);

      charIndex++;

      typingTimer = setTimeout(
        typeNext,
        CONFIG.typingSpeed
      );


    } else {

      typed.textContent += "\n";

      lineIndex++;
      charIndex = 0;

      typingTimer = setTimeout(
        typeNext,
        currentLine === "" ? 180 : 420
      );

    }

    const cursorBottom = document.querySelector("#message .cursor").getBoundingClientRect().bottom;
    const viewportBottom = window.innerHeight - 24;
    if (cursorBottom > viewportBottom) {
      window.scrollBy(0, cursorBottom - viewportBottom);
    }

  }

  typeNext();

}


/* ==========================================
   BEGIN EXPERIENCE
========================================== */

$("begin").addEventListener("click", () => {

  started = true;

  $("introVideo").pause();
  $("introBackground").hidden = true;
  intro.classList.add("hidden");

  stage.style.display = "flex";

  setupCanvas();

  startParticleAnimation();

});


/* ==========================================
   START MESSAGE
========================================== */

$("showMessage").addEventListener("click", () => {
  $("showMessage").hidden = true;
  $("message").hidden = false;
  $("next").hidden = false;
  typeSet(setIndex);
});


/* ==========================================
   NEXT MESSAGE
========================================== */

$("next").addEventListener("click", () => {

  setIndex++;

  if (setIndex >= messageSets.length) {
    setIndex = 0;
  }

  typeSet(setIndex);

  $("next").textContent =
    setIndex === messageSets.length - 1
      ? "READ AGAIN"
      : "A LITTLE MORE";

});


/* ==========================================
   RESTART
========================================== */

$("restart").addEventListener("click", () => {

  setIndex = 0;

  clearTimeout(typingTimer);

  typed.textContent = "";

  $("message").hidden = true;
  $("showMessage").hidden = false;
  $("next").hidden = true;
  $("next").textContent = "A LITTLE MORE";

  setupCanvas();

  startParticleAnimation();

});

$("backHome").addEventListener("click", () => {
  window.location.reload();
});


/* ==========================================
   MUSIC
========================================== */

$("musicBtn").addEventListener("click", () => {

  if (!musicPlaying) {

    audio.play()

      .then(() => {

        musicPlaying = true;

        $("musicBtn").textContent =
          "Pause music";

        $("musicStatus").textContent =
          "Now playing";

      })

      .catch(() => {

        alert(
          "Add music.mp3 to your project folder."
        );

      });

  } else {

    audio.pause();

    musicPlaying = false;

    $("musicBtn").textContent =
      "Play music";

    $("musicStatus").textContent =
      "Music paused";

  }

});


/* ==========================================
   LOAD MUSIC
========================================== */

audio.src = "./music.mp3";


/* ==========================================
   RESIZE
========================================== */

window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (!started || !hasImage) return;
    const elapsed = performance.now() - formationStart;
    const wasForming = isForming;
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    setupCanvas();
    isForming = wasForming;
    formationStart = performance.now() - elapsed;
    scheduleFrame();
  }, 150);
});

