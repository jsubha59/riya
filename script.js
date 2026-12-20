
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
let mobileCanvas = false;
let frameId = null;
let frameTimer = null;
let renderVersion = 0;
let rendering = false;
let frameRequested = false;
let formationStart = 0;
let formationDuration = 0;
let letterSize = 0;
let titleSize = 0;
let titlePoints = [];
let isForming = false;
let pointerX = -10000;
let pointerY = -10000;
let resizeTimer = null;
let preparationId = 0;
let preparing = false;
let titleShownAt = 0;
let portraitAnimationStarted = false;
let giftIntroAnimation = null;
let giftIntroActive = false;

const TITLE_HOLD = 1400;
const BURST_DURATION = 1400;
// Longest stretch of work (ms) before letting the browser handle input; short slices waste time re-rendering.
const WORK_SLICE = 40;

const titleLayer = document.createElement("canvas");
const animationLayer = document.createElement("canvas");
const animationCtx = animationLayer.getContext("2d");
const glow = document.createElement("canvas");
glow.width = glow.height = 32;
const glowCtx = glow.getContext("2d");
const glowGradient = glowCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
glowGradient.addColorStop(0, "rgba(255,220,235,0.38)");
glowGradient.addColorStop(1, "rgba(255,180,215,0)");
glowCtx.fillStyle = glowGradient;
glowCtx.fillRect(0, 0, 32, 32);

// Each letter/colour pair is drawn once here; frames copy sprites instead of calling fillText per particle.
const spriteAtlas = document.createElement("canvas");
const spriteCtx = spriteAtlas.getContext("2d");
let spritePixels = 0;
let spriteSize = 0;

function quantizeColor(color, step) {
  const [r, g, b, a] = color.match(/[\d.]+/g).map(Number);
  const snap = value => Math.min(255, Math.round(value / step) * step);
  return `rgba(${snap(r)},${snap(g)},${snap(b)},${(Math.round(a * 16) / 16).toFixed(3)})`;
}

function buildLetterSprites() {
  spritePixels = Math.ceil((Math.ceil(letterSize * 1.6) + 2) * pixelRatio);
  spriteSize = spritePixels / pixelRatio;
  let step = 1;
  let sprites;
  do {
    sprites = new Map();
    for (const p of particles) {
      const color = step === 1 ? p.color : quantizeColor(p.color, step);
      const key = p.letter + color;
      let sprite = sprites.get(key);
      if (!sprite) {
        sprite = { letter: p.letter, color, sx: 0, sy: 0 };
        sprites.set(key, sprite);
      }
      p.sprite = sprite;
    }
    step *= 2;
  } while (sprites.size > 4096 && step <= 32);

  const columns = Math.max(1, Math.floor(4096 / spritePixels));
  spriteAtlas.width = Math.min(sprites.size, columns) * spritePixels;
  spriteAtlas.height = Math.ceil(sprites.size / columns) * spritePixels;
  spriteCtx.font = `600 ${letterSize * pixelRatio}px monospace`;
  spriteCtx.textAlign = "center";
  spriteCtx.textBaseline = "middle";
  let index = 0;
  for (const sprite of sprites.values()) {
    sprite.sx = (index % columns) * spritePixels;
    sprite.sy = Math.floor(index / columns) * spritePixels;
    spriteCtx.fillStyle = sprite.color;
    spriteCtx.fillText(sprite.letter, sprite.sx + spritePixels / 2, sprite.sy + spritePixels / 2);
    index++;
  }
}

function drawLetter(target, p, x, y) {
  if (x < -spriteSize || y < -spriteSize || x > canvasWidth + spriteSize || y > canvasHeight + spriteSize) return;
  const s = p.sprite;
  target.drawImage(spriteAtlas, s.sx, s.sy, spritePixels, spritePixels, x - spriteSize / 2, y - spriteSize / 2, spriteSize, spriteSize);
}

// Letters that have landed are painted here once so forming frames only redraw letters still in flight.
const settledLayer = document.createElement("canvas");
const settledCtx = settledLayer.getContext("2d");
let settledCount = 0;

function resetSettledLayer() {
  settledLayer.width = canvas.width;
  settledLayer.height = canvas.height;
  settledCtx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  for (const p of particles) p.settled = false;
  settledCount = 0;
}

function drawGlow(target, p, x, y, glowSize) {
  target.globalAlpha = 0.5;
  target.drawImage(glow, x - glowSize / 2, y - glowSize / 2, glowSize, glowSize);
  target.globalAlpha = 1;
}

function cancelScheduledFrame() {
  if (frameId !== null) cancelAnimationFrame(frameId);
  if (frameTimer !== null) clearTimeout(frameTimer);
  frameId = frameTimer = null;
  renderVersion++;
  rendering = false;
  frameRequested = false;
}

function yieldToBrowser() {
  return new Promise(resolve => setTimeout(resolve, 0));
}

async function setupCanvas(preserveFrame = false) {
  if (!hasImage) return false;
  const currentPreparation = ++preparationId;
  preparing = true;
  cancelScheduledFrame();

  let previousFrame;
  if (preserveFrame) {
    previousFrame = document.createElement("canvas");
    previousFrame.width = canvas.width;
    previousFrame.height = canvas.height;
    previousFrame.getContext("2d").drawImage(canvas, 0, 0);
  }

  canvasWidth = $("canvasWrap").clientWidth;
  canvasHeight = canvasWidth * img.naturalHeight / img.naturalWidth;
  const mobile = window.innerWidth <= 600;
  mobileCanvas = mobile;
  pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
  canvas.width = Math.round(canvasWidth * pixelRatio);
  canvas.height = Math.round(canvasHeight * pixelRatio);
  canvas.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  if (mobile) {
    animationLayer.width = canvas.width;
    animationLayer.height = canvas.height;
    animationCtx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  createTitlePoints();
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  if (previousFrame) {
    ctx.drawImage(previousFrame, 0, 0, canvasWidth, canvasHeight);
  } else {
    drawTitle(1);
    titleShownAt = performance.now();
  }
  await yieldToBrowser();
  if (currentPreparation !== preparationId) return false;
  const completed = await createParticles(mobile, currentPreparation);
  if (completed) preparing = false;
  return completed;
}

function createTitlePoints() {
  titleSize = Math.min(canvasWidth * 0.19, 100);
  const titleWidth = titleSize * 4.2;
  const titleHeight = titleSize * 1.35;
  titleLayer.width = Math.ceil(titleWidth * pixelRatio);
  titleLayer.height = Math.ceil(titleHeight * pixelRatio);
  const titleCtx = titleLayer.getContext("2d");
  titleCtx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  titleCtx.font = `600 ${titleSize}px monospace`;
  titleCtx.textAlign = "center";
  titleCtx.textBaseline = "middle";
  titleCtx.fillStyle = "#fff";
  [..."RIYA"].forEach((letter, index) => {
    titleCtx.fillText(letter, titleWidth / 2 + (index - 1.5) * titleSize * 0.95, titleHeight / 2);
  });
  titleCtx.globalCompositeOperation = "source-in";
  const scale = Math.max(titleWidth / img.naturalWidth, titleHeight / img.naturalHeight);
  const imageWidth = img.naturalWidth * scale;
  const imageHeight = img.naturalHeight * scale;
  titleCtx.drawImage(img, (titleWidth - imageWidth) / 2, (titleHeight - imageHeight) / 2, imageWidth, imageHeight);
  titleCtx.globalCompositeOperation = "source-over";

  const sample = document.createElement("canvas");
  sample.width = sample.height = Math.ceil(titleSize * 1.35);
  const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
  sampleCtx.font = `600 ${titleSize}px monospace`;
  sampleCtx.textAlign = "center";
  sampleCtx.textBaseline = "middle";
  sampleCtx.fillStyle = "#fff";
  titlePoints = [..."RIYA"].map((letter, index) => {
    sampleCtx.clearRect(0, 0, sample.width, sample.height);
    sampleCtx.fillText(letter, sample.width / 2, sample.height / 2);
    const pixels = sampleCtx.getImageData(0, 0, sample.width, sample.height).data;
    const points = [];
    for (let y = 0; y < sample.height; y += 2) {
      for (let x = 0; x < sample.width; x += 2) {
        if (pixels[(y * sample.width + x) * 4 + 3] >= 128) {
          points.push({
            x: canvasWidth / 2 + (index - 1.5) * titleSize * 0.95 + x - sample.width / 2,
            y: canvasHeight / 2 + y - sample.height / 2
          });
        }
      }
    }
    if (points.length === 0) throw new Error(`Could not render title letter ${letter}.`);
    return points;
  });
}

function createLetterMatcher(columns, rows, cellWidth, cellHeight) {
  const resolution = 4;
  const width = columns * resolution;
  const height = rows * resolution;
  const sample = document.createElement("canvas");
  sample.width = width;
  sample.height = height;
  const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
  sampleCtx.drawImage(img, 0, 0, width, height);
  const image = sampleCtx.getImageData(0, 0, width, height).data;
  const rendered = new Float32Array(width * height * 3);
  rendered.fill(5);
  const target = new Float32Array(width * height * 3);
  for (let pixel = 0; pixel < width * height; pixel++) {
    const imageAlpha = image[pixel * 4 + 3] / 255;
    for (let channel = 0; channel < 3; channel++) {
      target[pixel * 3 + channel] = image[pixel * 4 + channel] * imageAlpha + 5 * (1 - imageAlpha);
    }
  }

  const glyphCanvas = document.createElement("canvas");
  glyphCanvas.width = glyphCanvas.height = resolution * 3;
  const glyphCtx = glyphCanvas.getContext("2d", { willReadFrequently: true });
  glyphCtx.scale(resolution / cellWidth, resolution / cellHeight);
  glyphCtx.font = `600 ${letterSize}px monospace`;
  glyphCtx.textAlign = "center";
  glyphCtx.textBaseline = "middle";
  glyphCtx.fillStyle = "#fff";
  const glyphs = [..."RIYAriya"].map(letter => {
    glyphCtx.clearRect(0, 0, cellWidth * 3, cellHeight * 3);
    glyphCtx.fillText(letter, cellWidth * 1.5, cellHeight * 1.5);
    const data = glyphCtx.getImageData(0, 0, resolution * 3, resolution * 3).data;
    const points = [];
    for (let y = 0; y < resolution * 3; y++) {
      for (let x = 0; x < resolution * 3; x++) {
        const alpha = data[(y * resolution * 3 + x) * 4 + 3] / 255;
        if (alpha) points.push({ x: x - resolution, y: y - resolution, alpha });
      }
    }
    return {
      letter,
      xs: Int32Array.from(points, point => point.x),
      ys: Int32Array.from(points, point => point.y),
      alphas: Float32Array.from(points, point => point.alpha)
    };
  });
  const usedLetters = new Set();
  let matchedCount = 0;

  return (cellX, cellY, r, g, b, alpha) => {
    // Reserve some positions for all eight letters without sacrificing the best matches.
    const ensureVariety = matchedCount++ % 4 === 3;
    if (ensureVariety && usedLetters.size === glyphs.length) usedLetters.clear();
    const baseX = cellX * resolution;
    const baseY = cellY * resolution;
    let best;
    let bestScore = Infinity;
    for (const glyph of glyphs) {
      if (ensureVariety && usedLetters.has(glyph.letter)) continue;
      const { xs, ys, alphas } = glyph;
      let score = 0;
      for (let i = 0; i < xs.length; i++) {
        const x = baseX + xs[i];
        const y = baseY + ys[i];
        if (x < 0 || x >= width || y < 0 || y >= height) continue;
        const pixel = (y * width + x) * 3;
        const coverage = alphas[i] * alpha;
        let current = rendered[pixel];
        let change = (r - current) * coverage;
        score += change * (2 * (current - target[pixel]) + change);
        current = rendered[pixel + 1];
        change = (g - current) * coverage;
        score += change * (2 * (current - target[pixel + 1]) + change);
        current = rendered[pixel + 2];
        change = (b - current) * coverage;
        score += change * (2 * (current - target[pixel + 2]) + change);
      }
      if (score < bestScore) {
        bestScore = score;
        best = glyph;
      }
    }
    if (ensureVariety) usedLetters.add(best.letter);
    const { xs, ys, alphas } = best;
    for (let i = 0; i < xs.length; i++) {
      const x = baseX + xs[i];
      const y = baseY + ys[i];
      if (x < 0 || x >= width || y < 0 || y >= height) continue;
      const pixel = (y * width + x) * 3;
      const coverage = alphas[i] * alpha;
      rendered[pixel] += (r - rendered[pixel]) * coverage;
      rendered[pixel + 1] += (g - rendered[pixel + 1]) * coverage;
      rendered[pixel + 2] += (b - rendered[pixel + 2]) * coverage;
    }
    return best.letter;
  };
}

async function createParticles(mobile, currentPreparation) {
  const constrained = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  const budget = mobile ? 13000 : (constrained ? 11000 : 18000);
  const spacing = Math.max(2.5, Math.sqrt(canvasWidth * canvasHeight / budget));
  const columns = Math.max(1, Math.floor(canvasWidth / spacing));
  const rows = Math.max(1, Math.floor(canvasHeight / spacing));
  const cellWidth = canvasWidth / columns;
  const cellHeight = canvasHeight / rows;
  letterSize = Math.min(cellWidth, cellHeight) * 1.95;
  const sample = document.createElement("canvas");
  sample.width = columns;
  sample.height = rows;
  const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
  sampleCtx.drawImage(img, 0, 0, columns, rows);
  const pixels = sampleCtx.getImageData(0, 0, columns, rows).data;
  const matchLetter = createLetterMatcher(columns, rows, cellWidth, cellHeight);
  const nextParticles = [];
  let deadline = performance.now() + WORK_SLICE;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      if (x % 32 === 0 && performance.now() >= deadline) {
        await yieldToBrowser();
        if (currentPreparation !== preparationId) return false;
        deadline = performance.now() + WORK_SLICE;
      }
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
      const alpha = pixels[index + 3] / 255;
      const letter = matchLetter(x, y, r, g, b, alpha);
      const letterIndex = "RIYA".indexOf(letter.toUpperCase());
      const points = titlePoints[letterIndex];
      const burstStart = points[(x * 131 + y * 17) % points.length];
      nextParticles.push({
        targetX, targetY, startX, startY,
        letter,
        burstX: burstStart.x,
        burstY: burstStart.y,
        controlX: (startX + targetX) * 0.5 * (1 - mix) + canvasWidth * 0.5 * mix - dy * bend,
        controlY: (startY + targetY) * 0.5 * (1 - mix) + canvasHeight * 0.5 * mix + dx * bend,
        delay: Math.random() * 3200,
        duration: 3200 + Math.random() * 2200,
        size: Math.min(cellWidth, cellHeight) * (0.76 + brightness * 0.25) * (0.94 + Math.random() * 0.12),
        color: `rgba(${r},${g},${b},${alpha.toFixed(3)})`,
        glow: brightness > 0.52 && (x + y * columns) % 12 === 0,
        offsetX: 0,
        offsetY: 0
      });
    }
  }
  particles = nextParticles;
  buildLetterSprites();
  resetSettledLayer();
  formationDuration = particles.reduce(
    (latest, particle) => Math.max(latest, particle.delay + particle.duration),
    0
  );
  return true;
}

function scheduleFrame() {
  if (rendering) {
    frameRequested = true;
    return;
  }
  if (frameId === null && frameTimer === null && started && hasImage && portraitAnimationStarted && !preparing) {
    frameId = requestAnimationFrame(drawParticles);
  }
}

function startParticleAnimation() {
  cancelScheduledFrame();
  portraitAnimationStarted = true;
  isForming = true;
  document.body.classList.remove("portrait-complete");
  // RIYA is already on screen while particles are prepared, so that time counts towards TITLE_HOLD.
  const now = performance.now();
  formationStart = Math.max(titleShownAt - 350, now - TITLE_HOLD);
  pointerX = pointerY = -10000;
  resetSettledLayer();
  scheduleFrame();
}

function drawTitle(opacity, target = ctx) {
  target.save();
  target.globalAlpha = opacity;
  const titleWidth = titleSize * 4.2;
  const titleHeight = titleSize * 1.35;
  target.drawImage(titleLayer, (canvasWidth - titleWidth) / 2, (canvasHeight - titleHeight) / 2, titleWidth, titleHeight);
  target.restore();
}

async function drawBurst(progress, target, mobile, version) {
  const opacity = Math.min(1, progress * 6);
  drawTitle(1 - opacity, target);
  target.globalAlpha = opacity;
  const eased = 1 - Math.pow(1 - progress, 3);
  const curve = Math.sin(progress * Math.PI) * 0.08;
  let deadline = performance.now() + WORK_SLICE;
  let count = 0;
  for (const p of particles) {
    if (mobile && ++count % 32 === 0 && performance.now() >= deadline) {
      await yieldToBrowser();
      if (version !== renderVersion) return false;
      deadline = performance.now() + WORK_SLICE;
    }
    const dx = p.startX - p.burstX;
    const dy = p.startY - p.burstY;
    drawLetter(target, p, p.burstX + dx * eased - dy * curve, p.burstY + dy * eased + dx * curve);
  }
  target.globalAlpha = 1;
  return true;
}

function finishFrame(target, version, needsAnotherFrame) {
  if (version !== renderVersion) return;
  if (target === animationCtx) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(animationLayer, 0, 0);
    ctx.restore();
  }
  rendering = false;
  const requested = frameRequested;
  frameRequested = false;
  if (needsAnotherFrame || requested) scheduleFrame();
}

async function drawParticles(timestamp) {
  frameId = null;
  const version = renderVersion;
  rendering = true;
  const mobile = mobileCanvas;
  // Complete mobile frames offscreen while yielding to input between batches.
  const target = mobile ? animationCtx : ctx;
  const animationElapsed = timestamp - formationStart;
  if (isForming && animationElapsed < TITLE_HOLD + BURST_DURATION) {
    target.fillStyle = "#050505";
    target.fillRect(0, 0, canvasWidth, canvasHeight);
    if (animationElapsed < TITLE_HOLD) {
      drawTitle(Math.min(1, Math.max(0, animationElapsed / 350)), target);
    } else {
      if (!await drawBurst((animationElapsed - TITLE_HOLD) / BURST_DURATION, target, mobile, version)) return;
    }
    finishFrame(target, version, true);
    return;
  }

  const elapsed = animationElapsed - TITLE_HOLD - BURST_DURATION;
  const complete = isForming && elapsed >= formationDuration;
  const forming = isForming && !complete;

  target.fillStyle = "#050505";
  target.fillRect(0, 0, canvasWidth, canvasHeight);

  let moving = false;
  const radius = Math.min(65, canvasWidth * 0.16);
  const useSettled = forming && pointerX < -9000;
  if (forming && !useSettled && settledCount) resetSettledLayer();
  if (useSettled && settledCount) target.drawImage(settledLayer, 0, 0, canvasWidth, canvasHeight);

  let deadline = performance.now() + WORK_SLICE;
  let count = 0;
  for (const p of particles) {
    if (mobile && ++count % 32 === 0 && performance.now() >= deadline) {
      await yieldToBrowser();
      if (version !== renderVersion) return;
      deadline = performance.now() + WORK_SLICE;
    }
    if (useSettled && p.settled) continue;
    const raw = forming ? (elapsed - p.delay) / p.duration : 1;
    const t = Math.max(0, Math.min(1, raw));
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

    if (p.glow) drawGlow(target, p, x, y, p.size * (t < 1 ? 4 : 3));
    if (t < 1 && p.glow) {
      const previous = Math.max(0, t - 0.025);
      const previousProgress = previous * previous * (3 - 2 * previous);
      const back = 1 - previousProgress;
      const trailX = back * back * p.startX + 2 * back * previousProgress * p.controlX + previousProgress * previousProgress * p.targetX;
      const trailY = back * back * p.startY + 2 * back * previousProgress * p.controlY + previousProgress * previousProgress * p.targetY;
      target.globalAlpha = 0.18;
      target.beginPath();
      target.moveTo(trailX, trailY);
      target.lineTo(x, y);
      target.lineWidth = Math.max(0.5, p.size * 0.25);
      target.strokeStyle = p.color;
      target.stroke();
    }
    target.globalAlpha = 1;
    drawLetter(target, p, x, y);

    if (useSettled && t >= 1 && Math.abs(p.offsetX) < 0.03 && Math.abs(p.offsetY) < 0.03) {
      p.offsetX = p.offsetY = 0;
      if (p.glow) drawGlow(settledCtx, p, p.targetX, p.targetY, p.size * 3);
      drawLetter(settledCtx, p, p.targetX, p.targetY);
      p.settled = true;
      settledCount++;
    }
  }

  target.globalAlpha = 1;
  if (complete) {
    isForming = false;
    document.body.classList.add("portrait-complete");
  }
  finishFrame(target, version, isForming || moving);
}

img.onload = () => {
  hasImage = true;
  $("portraitStatus").textContent = "";
  $("begin").disabled = false;
};
img.onerror = () => {
  if (img.datasetFallback !== "png") {
    img.datasetFallback = "png";
    img.src = "./assets/images/portrait.png";
  } else {
    $("portraitStatus").textContent = "Could not load the portrait. Add portrait.jpg or portrait.png in assets/images.";
    console.error("Could not load assets/images/portrait.jpg or assets/images/portrait.png.");
  }
};
img.src = "./assets/images/portrait.jpg";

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

  $("begin").blur();

  $("introVideo").pause();
  $("introBackground").hidden = true;
  intro.hidden = true;

  $("menu").hidden = false;

});


/* ==========================================
   MENU
========================================== */

const menuOptions = document.querySelector(".menu-options");
const menuAtmosphere = menuOptions.querySelector(".menu-atmosphere");
const menuSparkles = menuOptions.querySelector(".menu-sparkles");
const menuGreeting = $("menuGreeting");
const menuMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let lastMenuSparkle = 0;
let menuGreetingTimer = null;
let openingEnvelope = null;
let envelopeTimer = null;
let envelopeAnimationEnd = null;
let bypassEnvelopeOpening = false;

function hideMenuGreeting() {
  clearTimeout(menuGreetingTimer);
  menuGreetingTimer = null;
  menuGreeting.hidden = true;
}

function updateMenuGreeting() {
  hideMenuGreeting();
  if (!$("menu").hidden) {
    menuGreetingTimer = setTimeout(() => {
      menuGreetingTimer = null;
      if (!$("menu").hidden && !openingEnvelope) menuGreeting.hidden = false;
    }, 2000);
  }
}

function updateMenuAtmosphere() {
  const inactive = $("menu").hidden || document.hidden;
  menuAtmosphere.classList.toggle("is-paused", inactive);
  if (inactive || menuMotion.matches) menuSparkles.replaceChildren();
}

function addMenuSparkles(event) {
  if ($("menu").hidden || document.hidden || menuMotion.matches) return;
  const now = performance.now();
  if (event.type === "pointermove" && now - lastMenuSparkle < 120) return;
  lastMenuSparkle = now;
  const bounds = menuOptions.getBoundingClientRect();
  const count = event.type === "pointerdown" ? 3 : 1;
  for (let i = 0; i < count && menuSparkles.childElementCount < 9; i++) {
    const sparkle = document.createElement("i");
    sparkle.className = "menu-sparkle";
    sparkle.style.setProperty("--x", (event.clientX - bounds.left) + "px");
    sparkle.style.setProperty("--y", (event.clientY - bounds.top) + "px");
    sparkle.style.setProperty("--dx", (Math.random() * 24 - 12) + "px");
    sparkle.style.setProperty("--dy", (-8 - Math.random() * 18) + "px");
    sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
    menuSparkles.appendChild(sparkle);
  }
}

menuOptions.addEventListener("pointermove", addMenuSparkles);
menuOptions.addEventListener("pointerdown", addMenuSparkles);
new MutationObserver(() => {
  updateMenuAtmosphere();
  updateMenuGreeting();
}).observe($("menu"), { attributes: true, attributeFilter: ["hidden"] });
document.addEventListener("visibilitychange", updateMenuAtmosphere);
menuMotion.addEventListener("change", updateMenuAtmosphere);
updateMenuAtmosphere();
updateMenuGreeting();

function cancelEnvelopeOpening() {
  clearTimeout(envelopeTimer);
  envelopeTimer = null;
  if (!openingEnvelope) return;
  openingEnvelope.removeEventListener("animationend", envelopeAnimationEnd);
  openingEnvelope.classList.remove("is-opening");
  openingEnvelope.removeAttribute("aria-busy");
  menuOptions.querySelectorAll(".envelope-option").forEach(button => button.removeAttribute("aria-disabled"));
  openingEnvelope = null;
  envelopeAnimationEnd = null;
}

function openExperience(id) {
  cancelEnvelopeOpening();
  bypassEnvelopeOpening = true;
  try {
    $(id).click();
  } finally {
    bypassEnvelopeOpening = false;
  }
}

menuOptions.addEventListener("click", event => {
  if (bypassEnvelopeOpening) return;
  const button = event.target.closest(".envelope-option");
  if (!button || !menuOptions.contains(button)) return;
  event.preventDefault();
  event.stopPropagation();
  if (openingEnvelope) return;

  openingEnvelope = button;
  hideMenuGreeting();
  button.classList.add("is-opening");
  button.setAttribute("aria-busy", "true");
  menuOptions.querySelectorAll(".envelope-option").forEach(option => option.setAttribute("aria-disabled", "true"));
  envelopeAnimationEnd = animation => {
    if (animation.target === button && animation.animationName === "hotspot-press") openExperience(button.id);
  };
  button.addEventListener("animationend", envelopeAnimationEnd);
  envelopeTimer = setTimeout(() => openExperience(button.id), 1200);
}, true);

window.addEventListener("pagehide", () => {
  cancelEnvelopeOpening();
  hideMenuGreeting();
  menuSparkles.replaceChildren();
});
window.addEventListener("pageshow", updateMenuGreeting);

function stopGiftIntro() {
  giftIntroActive = false;
  if (giftIntroAnimation) giftIntroAnimation.cancel();
  giftIntroAnimation = null;
  $("giftIntro").hidden = true;
  $("art").hidden = false;
}

function playGiftIntro() {
  const intro = $("giftIntro");
  const text = document.createElement("span");
  const sample = document.createElement("canvas");
  sample.width = sample.height = 64;
  const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
  sampleCtx.drawImage(img, 0, 0, sample.width, sample.height);
  const pixels = sampleCtx.getImageData(0, 0, sample.width, sample.height).data;
  let brightest = 0;
  for (let i = 4; i < pixels.length; i += 4) {
    if (pixels[i + 3] && pixels[i] * 0.299 + pixels[i + 1] * 0.587 + pixels[i + 2] * 0.114 >
        pixels[brightest] * 0.299 + pixels[brightest + 1] * 0.587 + pixels[brightest + 2] * 0.114) {
      brightest = i;
    }
  }
  text.style.color = `rgb(${pixels[brightest]}, ${pixels[brightest + 1]}, ${pixels[brightest + 2]})`;
  const slides = [
    { text: "A name is sometimes more than just a name.", duration: 6500 },
    { text: "13,000 little pieces of a name, coming together to form a beautiful soul.", duration: 10000 }
  ];
  giftIntroActive = true;
  $("art").hidden = true;
  intro.hidden = false;
  intro.replaceChildren(text);

  function showSlide(index) {
    text.textContent = slides[index].text;
    giftIntroAnimation = text.animate([
      { opacity: 0, offset: 0 },
      { opacity: 1, offset: 0.14 },
      { opacity: 1, offset: 0.8 },
      { opacity: 0, offset: 1 }
    ], { duration: slides[index].duration, easing: "ease-in-out", fill: "forwards" });
    giftIntroAnimation.onfinish = async () => {
      if (index + 1 < slides.length) {
        giftIntroAnimation.cancel();
        showSlide(index + 1);
      } else {
        stopGiftIntro();
        if (await setupCanvas()) startParticleAnimation();
      }
    };
  }

  showSlide(0);
}

$("smallGift").addEventListener("click", () => {
  $("menu").hidden = true;
  stage.style.display = "flex";
  started = true;
  portraitAnimationStarted = false;
  playGiftIntro();
});

$("openNote").addEventListener("click", () => {
  $("menu").hidden = true;
  $("noteView").hidden = false;
  setIndex = 0;
  $("next").textContent = "A LITTLE MORE";
  typeSet(setIndex);
});

$("backHome").addEventListener("click", () => {
  cancelEnvelopeOpening();
  window.location.reload();
});

function leaveGiftOrNote() {
  started = false;
  stopGiftIntro();
  preparationId++;
  preparing = false;
  portraitAnimationStarted = false;
  cancelScheduledFrame();
  clearTimeout(resizeTimer);
  document.body.classList.remove("portrait-complete");
  clearTimeout(typingTimer);
  typed.textContent = "";
  stage.style.display = "none";
  $("noteView").hidden = true;
  $("menu").hidden = false;
}

document.querySelectorAll(".back-to-menu").forEach(button => {
  button.addEventListener("click", leaveGiftOrNote);
});

$("giftNext").addEventListener("click", () => {
  leaveGiftOrNote();
  openExperience("openNote");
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

$("restart").addEventListener("click", async () => {

  const restartingIntro = giftIntroActive;
  stopGiftIntro();
  if (restartingIntro) {
    playGiftIntro();
    return;
  }
  portraitAnimationStarted = false;
  if (await setupCanvas()) startParticleAnimation();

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
          "Add music.mp3 to the assets/audio folder."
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

audio.src = "./assets/audio/music.mp3";


/* ==========================================
   RESIZE
========================================== */

window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(async () => {
    if (!started || !hasImage || giftIntroActive) return;
    const mobile = window.innerWidth <= 600;
    const nextPixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    if ($("canvasWrap").clientWidth === canvasWidth && mobile === mobileCanvas && nextPixelRatio === pixelRatio) return;
    if (!await setupCanvas(true)) return;
    if (!portraitAnimationStarted) {
      startParticleAnimation();
      return;
    }
    scheduleFrame();
  }, 150);
});
