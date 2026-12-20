/* ==========================================
   MAKE A WISH — kitten & candle story
========================================== */

(() => {
  const byId = id => document.getElementById(id);

  const view = byId("wishView");
  const scene = byId("wishScene");
  const svg = byId("wishSvg");
  const cat = byId("wishCat");
  const bubble = byId("wishBubble");
  const bubbleText = byId("wishBubbleText");
  const yesButton = byId("wishYes");
  const replayButton = byId("wishReplay");
  const confetti = byId("wishConfetti");
  const music = byId("wishAudio");
  const soundButton = byId("wishSound");
  const soundStatus = byId("wishSoundStatus");
  const menu = byId("menu");
  const messageParts = [byId("wishTitle"), byId("wishLine1"), byId("wishLine2")];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const STATES = {
    INTRO: "INTRO",
    CAT_ENTERING: "CAT_ENTERING",
    IDLE: "IDLE",
    ASKING_TO_BLOW: "ASKING_TO_BLOW",
    PREPARING: "PREPARING",
    BLOWING: "BLOWING",
    CANDLE_EXTINGUISHED: "CANDLE_EXTINGUISHED",
    HAPPY: "HAPPY",
    WISH_MESSAGE: "WISH_MESSAGE"
  };

  const POSES = {
    INTRO: "hidden",
    CAT_ENTERING: "peek",
    IDLE: "idle",
    ASKING_TO_BLOW: "idle",
    PREPARING: "excited",
    BLOWING: "blow",
    CANDLE_EXTINGUISHED: "settle",
    HAPPY: "happy",
    WISH_MESSAGE: "content"
  };

  // Eye-look offsets (SVG units) for gazing up at the candle flame.
  const LOOK_AT_CANDLE = [2.8, -2.2];

  // Must match the w-blow-out animation in wish.css.
  const BLOW_DURATION = 1700;
  const EXCITED_DURATION = 800;
  const PREPARE_DURATION = 1700;
  // Four 1s dance cycles in wish.css plus a short rest.
  const DANCE_DURATION = 4400;

  const REACTIONS = [
    { className: "react-curious", text: "Hmm? What's up?" },
    { className: "react-wave", text: "Hiii again! 🐾", duration: 2200 },
    { className: "react-ear", text: "Mrrp?" },
    { className: "react-purr", text: "Purr… 💛" },
    { className: "react-wiggle", text: "Hehe, that tickles!" }
  ];

  const FIDGETS = [
    { className: "fid-tilt-l", duration: 1700 },
    { className: "fid-tilt-r", duration: 1500 },
    { className: "fid-paw", duration: 1300 },
    { className: "fid-shift", duration: 1900 },
    { className: "fid-glance", duration: 1600, look: [2.8, -2.2] }
  ];

  let state = null;
  let runId = 0;
  let timers = [];
  let typeTimer = null;
  let currentLine = "";
  let reacting = false;
  let reactionIndex = 0;
  let lifeTimers = [];
  let lastPointerMove = 0;
  let musicAttempt = 0;

  /* ---------- helpers ---------- */

  function later(ms, fn) {
    const id = runId;
    const timer = setTimeout(() => {
      timers = timers.filter(t => t !== timer);
      if (id === runId) fn();
    }, ms);
    timers.push(timer);
  }

  function setState(next) {
    state = next;
    scene.dataset.state = next;
    scene.dataset.pose = POSES[next];
  }

  function updateSoundButton() {
    soundButton.setAttribute("aria-pressed", String(music.muted));
    soundButton.setAttribute("aria-label", music.muted ? "Unmute background music" : "Mute background music");
  }

  async function startMusic() {
    const attempt = ++musicAttempt;
    try {
      await music.play();
      if (attempt === musicAttempt && !view.hidden) soundStatus.textContent = "";
    } catch (error) {
      if (attempt !== musicAttempt || view.hidden) return;
      console.error("Could not play wish background music:", error);
      soundStatus.textContent = error.name === "NotAllowedError"
        ? "Tap the speaker to start the music."
        : "Background music could not be played. Tap the speaker to retry.";
    }
  }

  soundButton.addEventListener("click", () => {
    if (music.paused && !music.muted) {
      startMusic();
    } else {
      music.muted = !music.muted;
      updateSoundButton();
      if (music.paused && !music.muted) startMusic();
    }
  });

  music.addEventListener("error", () => {
    if (!view.hidden) soundStatus.textContent = "Background music could not be loaded.";
    console.error("Could not load wish background music.", music.error);
  });

  window.addEventListener("pagehide", () => {
    musicAttempt++;
    music.pause();
  });

  function isEyesOpen() {
    return [STATES.CAT_ENTERING, STATES.IDLE, STATES.ASKING_TO_BLOW, STATES.WISH_MESSAGE].includes(state)
      && !scene.classList.contains("react-purr")
      && !scene.classList.contains("react-wiggle");
  }

  /* ---------- night sky ---------- */

  function createSky(canvas) {
    const context = canvas.getContext("2d");
    let stars = [];
    let width = 0;
    let height = 0;
    let running = false;
    let frame = 0;
    let last = 0;
    let shooting = null;
    let nextShooting = 0;

    function seed() {
      const skyHeight = height * 0.72;
      const count = Math.round(Math.min(260, Math.max(120, width * skyHeight / 1100)));
      stars = Array.from({ length: count }, () => {
        const near = Math.random() < 0.22;
        const drifting = Math.random() < 0.1;
        return {
          x: Math.random() * width,
          y: Math.pow(Math.random(), 1.3) * skyHeight,
          r: near ? 0.8 + Math.random() * 0.7 : 0.3 + Math.random() * 0.5,
          alpha: near ? 0.55 + Math.random() * 0.4 : 0.2 + Math.random() * 0.5,
          speed: 0.5 + Math.random() * 2,
          phase: Math.random() * Math.PI * 2,
          vx: drifting ? (1.5 + Math.random() * 3.5) * (Math.random() < 0.5 ? -1 : 1) : 0,
          warm: Math.random() < 0.2
        };
      });
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      seed();
      draw(performance.now());
    }

    function draw(now) {
      const time = now / 1000;
      const still = reducedMotion.matches;
      context.clearRect(0, 0, width, height);
      for (const star of stars) {
        const alpha = still ? star.alpha : star.alpha * (0.6 + 0.4 * Math.sin(time * star.speed + star.phase));
        context.fillStyle = star.warm ? "#ffeccf" : "#dde6ff";
        context.globalAlpha = alpha;
        context.beginPath();
        context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        context.fill();
        if (star.r > 1.1) {
          context.globalAlpha = alpha * 0.14;
          context.beginPath();
          context.arc(star.x, star.y, star.r * 3.2, 0, Math.PI * 2);
          context.fill();
        }
      }

      if (shooting) {
        const progress = shooting.life / shooting.duration;
        const headX = shooting.x + shooting.vx * shooting.life;
        const headY = shooting.y + shooting.vy * shooting.life;
        const length = Math.hypot(shooting.vx, shooting.vy);
        const tailX = headX - shooting.vx / length * 70;
        const tailY = headY - shooting.vy / length * 70;
        const gradient = context.createLinearGradient(headX, headY, tailX, tailY);
        gradient.addColorStop(0, "rgba(255, 250, 240, .9)");
        gradient.addColorStop(1, "rgba(255, 250, 240, 0)");
        context.globalAlpha = Math.sin(Math.PI * Math.min(1, progress));
        context.strokeStyle = gradient;
        context.lineWidth = 1.2;
        context.beginPath();
        context.moveTo(headX, headY);
        context.lineTo(tailX, tailY);
        context.stroke();
      }
      context.globalAlpha = 1;
    }

    function update(seconds, now) {
      for (const star of stars) {
        if (!star.vx) continue;
        star.x += star.vx * seconds;
        if (star.x < -2) star.x = width + 2;
        if (star.x > width + 2) star.x = -2;
      }

      if (shooting) {
        shooting.life += seconds;
        if (shooting.life >= shooting.duration) {
          shooting = null;
          nextShooting = now + 7000 + Math.random() * 9000;
        }
      } else if (now > nextShooting) {
        const direction = Math.random() < 0.5 ? -1 : 1;
        shooting = {
          x: width * (0.2 + Math.random() * 0.6),
          y: height * (0.04 + Math.random() * 0.2),
          vx: direction * width * 0.5,
          vy: height * 0.2,
          life: 0,
          duration: 0.9
        };
      }
    }

    function loop(now) {
      if (!running) return;
      frame = requestAnimationFrame(loop);
      // ~30fps is plenty for slow twinkling and saves battery on phones.
      if (now - last < 33) return;
      update(Math.min(0.1, (now - last) / 1000), now);
      last = now;
      draw(now);
    }

    new ResizeObserver(() => { if (running) resize(); }).observe(canvas);

    return {
      start() {
        if (running) return;
        running = true;
        resize();
        last = performance.now();
        nextShooting = last + 3000 + Math.random() * 4000;
        if (!reducedMotion.matches) frame = requestAnimationFrame(loop);
      },
      stop() {
        running = false;
        shooting = null;
        cancelAnimationFrame(frame);
      }
    };
  }

  const sky = createSky(byId("wishSky"));

  /* ---------- responsive framing ---------- */

  // Phones get a tighter, taller crop so the kitten and cake fill the screen.
  const compactLayout = window.matchMedia("(max-width: 540px)");
  const VIEW_BOX = { wide: "0 -44 400 404", compact: "32 -84 324 430" };

  function applyLayout() {
    svg.setAttribute("viewBox", compactLayout.matches ? VIEW_BOX.compact : VIEW_BOX.wide);
  }

  applyLayout();
  compactLayout.addEventListener("change", applyLayout);

  function setLook(x, y) {
    scene.style.setProperty("--look-x", x.toFixed(2));
    scene.style.setProperty("--look-y", y.toFixed(2));
  }

  /* ---------- speech bubble ---------- */

  // Bubble sits just above the head and never reaches the candle (SVG units).
  const BUBBLE_ANCHOR = [116, 86];
  const BUBBLE_RIGHT_LIMIT = 252;
  const typedText = document.createElement("span");
  const restText = document.createElement("span");
  restText.className = "w-bubble-rest";
  bubbleText.append(typedText, restText);

  function setBubbleText(shown, rest) {
    typedText.textContent = shown;
    restText.textContent = rest;
  }

  function svgToStage(x, y, matrix, stageRect) {
    const point = svg.createSVGPoint();
    point.x = x;
    point.y = y;
    const screen = point.matrixTransform(matrix);
    return { x: screen.x - stageRect.left, y: screen.y - stageRect.top };
  }

  function placeBubble() {
    const matrix = svg.getScreenCTM();
    if (view.hidden || !matrix) return;
    const stageRect = scene.getBoundingClientRect();
    const margin = 10;
    const anchor = svgToStage(BUBBLE_ANCHOR[0], BUBBLE_ANCHOR[1], matrix, stageRect);
    const right = svgToStage(BUBBLE_RIGHT_LIMIT, 0, matrix, stageRect).x;
    scene.style.setProperty("--bubble-max", `${Math.round(right - margin)}px`);
    const width = bubble.offsetWidth;
    const left = Math.max(margin, Math.min(anchor.x - width * 0.32, right - width));
    const pointer = Math.max(20, Math.min(width - 20, anchor.x - left));
    scene.style.setProperty("--bubble-x", `${Math.round(left)}px`);
    scene.style.setProperty("--bubble-y", `${Math.round(stageRect.height - anchor.y)}px`);
    scene.style.setProperty("--pointer-x", `${Math.round(pointer)}px`);
  }

  new ResizeObserver(() => {
    if (bubble.classList.contains("is-visible")) placeBubble();
  }).observe(scene);

  function showText(text, done) {
    clearTimeout(typeTimer);
    const chars = Array.from(text);
    let count = 0;
    setBubbleText("", text);
    placeBubble();
    bubble.classList.add("is-visible");
    scene.classList.add("talking");
    const step = () => {
      count++;
      setBubbleText(chars.slice(0, count).join(""), chars.slice(count).join(""));
      if (count < chars.length) {
        typeTimer = setTimeout(step, reducedMotion.matches ? 0 : 34);
      } else {
        scene.classList.remove("talking");
        if (done) done();
      }
    };
    step();
  }

  function say(text, done) {
    currentLine = text;
    showText(text, done);
  }

  function hush() {
    clearTimeout(typeTimer);
    currentLine = "";
    bubble.classList.remove("is-visible");
    scene.classList.remove("talking");
  }

  /* ---------- small signs of life ---------- */

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function lifeLater(ms, fn) {
    const timer = setTimeout(() => {
      lifeTimers = lifeTimers.filter(t => t !== timer);
      fn();
    }, ms);
    lifeTimers.push(timer);
  }

  function blink() {
    if (!isEyesOpen()) return;
    scene.classList.add("blink");
    setTimeout(() => scene.classList.remove("blink"), 160);
  }

  function scheduleBlink() {
    lifeLater(randomBetween(2400, 6000), () => {
      blink();
      if (Math.random() < 0.25) setTimeout(blink, 320);
      scheduleBlink();
    });
  }

  function scheduleEarTwitch() {
    lifeLater(randomBetween(5000, 10000), () => {
      if (!reacting && state !== STATES.CAT_ENTERING) {
        const side = Math.random() < 0.5 ? "twitch-l" : "twitch-r";
        scene.classList.add(side);
        setTimeout(() => scene.classList.remove(side), 800);
      }
      scheduleEarTwitch();
    });
  }

  function scheduleGlance() {
    lifeLater(randomBetween(3500, 6500), () => {
      if (isEyesOpen() && !reacting && performance.now() - lastPointerMove > 3000) {
        setLook(randomBetween(-2, 2.2), randomBetween(-1, 1));
        lifeLater(1300, () => {
          if (performance.now() - lastPointerMove > 3000) setLook(0, 0);
        });
      }
      scheduleGlance();
    });
  }

  function clearFidgets() {
    FIDGETS.forEach(fidget => scene.classList.remove(fidget.className));
  }

  function scheduleFidget() {
    lifeLater(randomBetween(4200, 8500), () => {
      const calm = [STATES.IDLE, STATES.ASKING_TO_BLOW, STATES.WISH_MESSAGE].includes(state);
      if (calm && !reacting) {
        const fidget = FIDGETS[Math.floor(Math.random() * FIDGETS.length)];
        clearFidgets();
        scene.classList.add(fidget.className);
        if (fidget.look) setLook(...fidget.look);
        lifeLater(fidget.duration, () => {
          scene.classList.remove(fidget.className);
          if (fidget.look) setLook(0, 0);
        });
      }
      scheduleFidget();
    });
  }

  function startLife() {
    stopLife();
    scheduleBlink();
    scheduleEarTwitch();
    scheduleGlance();
    scheduleFidget();
  }

  function stopLife() {
    lifeTimers.forEach(clearTimeout);
    lifeTimers = [];
    clearFidgets();
  }

  /* ---------- story ---------- */

  function resetScene() {
    runId++;
    timers.forEach(clearTimeout);
    timers = [];
    stopLife();
    sky.stop();
    hush();
    setBubbleText("", "");
    reacting = false;
    reactionIndex = 0;
    confetti.replaceChildren();

    scene.classList.add("w-resetting");
    scene.className = "w-stage w-resetting";
    scene.removeAttribute("data-state");
    scene.removeAttribute("data-enter");
    scene.dataset.pose = "hidden";
    scene.dataset.candle = "off";
    setLook(0, 0);
    void scene.offsetWidth;
    scene.classList.remove("w-resetting");

    view.classList.remove("w-done");
    byId("wishNext").classList.remove("completion-glow");
    yesButton.hidden = true;
    replayButton.hidden = true;
    messageParts.forEach(part => part.classList.remove("is-visible"));
  }

  function burstConfetti() {
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const bounds = scene.getBoundingClientRect();
    const origin = svgToStage(270, 105, matrix, bounds);
    const colors = ["#f6d88c", "#f7a8b8", "#f7e9d0", "#b8c5f5", "#e7a4ca"];
    const pieces = document.createDocumentFragment();
    for (let i = 0; i < (reducedMotion.matches ? 14 : 48); i++) {
      const piece = document.createElement("i");
      const angle = randomBetween(-Math.PI, 0);
      const distance = randomBetween(bounds.width * .18, bounds.width * .65);
      piece.style.setProperty("--x", `${origin.x}px`);
      piece.style.setProperty("--y", `${origin.y}px`);
      piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      piece.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      piece.style.setProperty("--fall", `${randomBetween(bounds.height * .25, bounds.height * .7)}px`);
      piece.style.setProperty("--size", `${randomBetween(5, 9)}px`);
      piece.style.setProperty("--turn", `${randomBetween(-360, 360)}deg`);
      piece.style.setProperty("--color", colors[i % colors.length]);
      pieces.appendChild(piece);
    }
    confetti.replaceChildren(pieces);
    later(reducedMotion.matches ? 1000 : 2600, () => confetti.replaceChildren());
  }

  function play() {
    resetScene();
    const currentRun = runId;
    const quick = reducedMotion.matches;
    const enter = step => () => { scene.dataset.enter = String(step); };

    requestAnimationFrame(() => {
      if (currentRun === runId) scene.classList.add("is-shown");
    });
    setState(STATES.INTRO);
    sky.start();

    later(300, () => scene.classList.add("cake-in"));
    later(1000, () => { scene.dataset.candle = "lit"; });

    let settled;
    if (quick) {
      later(1400, () => { setState(STATES.CAT_ENTERING); enter(6)(); });
      settled = 2000;
    } else {
      // Ears peek over the far edge of the table and wiggle.
      later(1800, () => { setState(STATES.CAT_ENTERING); enter(1)(); });
      later(2400, () => scene.classList.add("ears-wiggle"));
      later(3150, () => scene.classList.remove("ears-wiggle"));
      // Eyes peek over and look around.
      later(3000, enter(2));
      later(3700, () => setLook(-2.8, 0.6));
      later(4300, () => setLook(2.8, 0.6));
      later(4700, blink);
      // Paws on the tabletop, pull up, hop over and sit down.
      later(5100, enter(3));
      later(5200, () => setLook(0, 1.5));
      later(5900, enter(4));
      later(6750, enter(5));
      later(7130, enter(6));
      // Notices the cake.
      later(7800, () => {
        scene.dataset.pose = "cake";
        setLook(...LOOK_AT_CANDLE);
      });
      later(8600, blink);
      settled = 9300;
    }

    // Hello: looks at the visitor, smiles, tilts the head and waves.
    later(settled, () => {
      scene.dataset.pose = "hello";
      setLook(0, 0);
      later(200, () => scene.classList.add("waving"));
      later(450, () => say("Hiii! 🐾"));
      later(2500, () => scene.classList.remove("waving"));
    });

    later(settled + 2900, () => {
      setState(STATES.IDLE);
      startLife();
      later(300, blink);
    });

    const talk = settled + 4200;
    later(talk, () => say("Someone has a birthday wish to make!"));
    later(talk + 3800, () => say("Close your eyes and make a wish first ✨"));
    later(talk + 8800, () => say("Done? Should we blow out the candle now?", () => {
      if (state !== STATES.IDLE) return;
      setState(STATES.ASKING_TO_BLOW);
      yesButton.hidden = false;
    }));
  }

  function blowOutCandle() {
    if (state !== STATES.ASKING_TO_BLOW) return;

    setState(STATES.PREPARING);
    clearReaction();
    stopLife();
    clearFidgets();
    hush();
    setLook(...LOOK_AT_CANDLE);
    yesButton.hidden = true;

    // Excited first, then a deep breath with puffed cheeks.
    later(EXCITED_DURATION, () => { scene.dataset.pose = "prep"; });

    later(PREPARE_DURATION, () => {
      setState(STATES.BLOWING);
      scene.dataset.candle = "blowing";
    });

    later(PREPARE_DURATION + BLOW_DURATION, () => {
      scene.dataset.candle = "out";
      setState(STATES.CANDLE_EXTINGUISHED);
      burstConfetti();
      setLook(2.6, -3);
      later(300, blink);
    });

    const happy = PREPARE_DURATION + BLOW_DURATION + 1000;
    later(happy, () => {
      setState(STATES.HAPPY);
      setLook(0, 0);
      say("Yayyy! Happy Birthday to you! ✨");
    });

    later(happy + DANCE_DURATION, () => {
      setState(STATES.WISH_MESSAGE);
      setLook(0, 0);
      startLife();
      hush();
      view.classList.add("w-done");
      messageParts.forEach((part, index) => {
        later(300 + index * 1500, () => part.classList.add("is-visible"));
      });
      later(300 + messageParts.length * 1500, () => {
        replayButton.hidden = false;
        byId("wishNext").classList.add("completion-glow");
      });
    });
  }

  /* ---------- tap reactions ---------- */

  function clearReaction() {
    REACTIONS.forEach(reaction => scene.classList.remove(reaction.className));
    reacting = false;
  }

  function reactToTap() {
    const canReact = [STATES.IDLE, STATES.ASKING_TO_BLOW, STATES.WISH_MESSAGE].includes(state);
    if (!canReact || reacting) return;
    clearFidgets();

    const reaction = REACTIONS[reactionIndex % REACTIONS.length];
    reactionIndex++;
    reacting = true;
    const previousLine = currentLine;
    scene.classList.add(reaction.className);
    showText(reaction.text);

    later(reaction.duration || 1900, () => {
      clearReaction();
      blink();
      if (state === STATES.ASKING_TO_BLOW || (state === STATES.IDLE && previousLine)) {
        showText(currentLine || previousLine);
      } else {
        hush();
      }
    });
  }

  cat.addEventListener("click", reactToTap);
  cat.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      reactToTap();
    }
  });

  /* ---------- eyes follow the pointer ---------- */

  function lookAt(clientX, clientY) {
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const point = svg.createSVGPoint();
    point.x = 118;
    point.y = 166;
    const eyes = point.matrixTransform(matrix);
    const dx = clientX - eyes.x;
    const dy = clientY - eyes.y;
    const distance = Math.hypot(dx, dy) || 1;
    const strength = Math.min(1, distance / 180);
    setLook(dx / distance * 2.4 * strength, dy / distance * 1.8 * strength);
  }

  window.addEventListener("pointermove", event => {
    if (view.hidden || event.pointerType !== "mouse" || !isEyesOpen() || reacting || state === STATES.CAT_ENTERING) return;
    lastPointerMove = performance.now();
    lookAt(event.clientX, event.clientY);
  });

  scene.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" || !isEyesOpen() || state === STATES.CAT_ENTERING) return;
    lastPointerMove = performance.now();
    lookAt(event.clientX, event.clientY);
  });

  /* ---------- navigation ---------- */

  function leave() {
    musicAttempt++;
    music.pause();
    soundStatus.textContent = "";
    resetScene();
    view.hidden = true;
    menu.hidden = false;
  }

  byId("makeWish").addEventListener("click", () => {
    menu.hidden = true;
    view.hidden = false;
    updateSoundButton();
    startMusic();
    play();
  });

  yesButton.addEventListener("click", blowOutCandle);
  replayButton.addEventListener("click", play);
  byId("wishBack").addEventListener("click", leave);
  byId("wishNext").addEventListener("click", () => {
    leave();
    openExperience("smallGift");
  });

  document.addEventListener("visibilitychange", () => {
    if (!view.hidden && state) {
      if (document.hidden) sky.stop();
      else sky.start();
    }
  });
})();
