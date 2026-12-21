(() => {
  "use strict";

  const byId = id => document.getElementById(id);
  const view = byId("balloonView");
  const menu = byId("menu");
  const field = byId("balloonField");
  const frame = byId("balloonFrame");
  const fieldScroll = byId("balloonFieldScroll");
  const scrollHint = byId("balloonScrollHint");
  const announcement = byId("balloonAnnouncement");
  const restart = byId("balloonRestart");
  const back = byId("balloonBack");
  const next = byId("balloonNext");
  const music = byId("balloonAudio");
  const sound = byId("balloonSound");
  const soundStatus = byId("balloonSoundStatus");

  const compliments = ["Kind", "Softy", "সুন্দরী", "Whimsical", "Soulful", "Inspiring"];
  const surprises = [
    { color: "pink", heart: true },
    { color: "ruby" },
    { color: "blue" },
    { color: "yellow" },
    { color: "lavender" },
    { color: "turquoise" },
    { color: "coral" }
  ];
  const positions = [
    [144, 38], [48, 64], [240, 64],
    [18, 132], [98, 161], [178, 132], [258, 161]
  ];
  const timers = new Set();
  const svgNS = "http://www.w3.org/2000/svg";
  let audioContext = null;
  let observer = null;
  let active = false;
  let balloons = [];
  let regularCount = 0;
  let poppedCount = 0;
  let fadeTarget = null;
  let fadeListener = null;
  let musicAttempt = 0;
  let musicFailed = false;
  let pageActive = true;

  music.volume = 0.5;

  function updateSound() {
    sound.setAttribute("aria-pressed", String(music.muted));
    sound.setAttribute("aria-label", music.muted ? "Unmute balloon background music"
      : musicFailed ? "Play balloon background music" : "Mute balloon background music");
  }

  async function startMusic() {
    if (!active || !pageActive) return;
    const attempt = ++musicAttempt;
    try {
      await music.play();
      if (!active || !pageActive) {
        music.pause();
      } else if (attempt === musicAttempt) {
        musicFailed = false;
        soundStatus.textContent = "";
        updateSound();
      }
    } catch (error) {
      if (attempt !== musicAttempt || !active || !pageActive) return;
      musicFailed = true;
      soundStatus.textContent = error.name === "NotAllowedError"
        ? "Tap the speaker to play music."
        : "Music could not play. Tap the speaker to retry.";
      updateSound();
      console.error("Could not play balloon background music:", error);
    }
  }

  function stopMusic() {
    musicAttempt++;
    music.pause();
  }

  sound.addEventListener("click", () => {
    if (musicFailed && !music.muted) {
      if (music.error) music.load();
      startMusic();
      return;
    }
    music.muted = !music.muted;
    updateSound();
    if (music.paused) startMusic();
  });

  music.addEventListener("error", () => {
    if (!active || !pageActive) return;
    musicFailed = true;
    soundStatus.textContent = "Music could not load. Tap the speaker to retry.";
    updateSound();
    console.error("Could not load balloon background music:", music.error);
  });

  window.addEventListener("pagehide", () => {
    pageActive = false;
    stopMusic();
  });
  window.addEventListener("pageshow", () => {
    pageActive = true;
    if (active && music.paused) startMusic();
  });

  function startTimer(timer) {
    timer.started = performance.now();
    timer.id = setTimeout(() => {
      timers.delete(timer);
      timer.fn();
    }, timer.remaining);
  }

  function later(fn, delay) {
    const timer = { fn, remaining: delay, started: 0, id: null };
    timers.add(timer);
    if (!document.hidden) startTimer(timer);
  }

  function clearAnimationListener() {
    if (fadeTarget) {
      fadeTarget.removeEventListener("animationend", fadeListener);
      fadeTarget.removeEventListener("animationcancel", fadeListener);
      fadeTarget = null;
      fadeListener = null;
    }
  }

  function stopEffects() {
    timers.forEach(timer => clearTimeout(timer.id));
    timers.clear();
    clearAnimationListener();
    const hearts = field.querySelector(".balloon-reaction-hearts");
    if (hearts) hearts.remove();
    if (audioContext) {
      const context = audioContext;
      audioContext = null;
      context.close().catch(error => console.warn("Could not close balloon audio:", error));
    }
  }

  function playPop(isHeart) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    try {
      if (!audioContext) audioContext = new AudioContext();
      const context = audioContext;
      if (context.state === "suspended") {
        context.resume().catch(error => console.warn("Could not play balloon sound:", error));
      }
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const volume = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(isHeart ? 680 : 510, now);
      oscillator.frequency.exponentialRampToValueAtTime(isHeart ? 230 : 140, now + 0.12);
      volume.gain.setValueAtTime(0.0001, now);
      volume.gain.exponentialRampToValueAtTime(0.09, now + 0.008);
      volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      oscillator.connect(volume);
      volume.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.17);
    } catch (error) {
      console.warn("Could not play balloon sound:", error);
    }
  }

  function makeHeart() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("class", "balloon-heart-shape");
    const defs = document.createElementNS(ns, "defs");
    const gradient = document.createElementNS(ns, "radialGradient");
    gradient.setAttribute("id", "balloonHeartGradient");
    gradient.setAttribute("cx", "30%");
    gradient.setAttribute("cy", "22%");
    gradient.setAttribute("r", "85%");
    [["0%", "#ffd6e2"], ["38%", "#da6a91"], ["75%", "#ac3e6a"], ["100%", "#70294f"]].forEach(([offset, color]) => {
      const stop = document.createElementNS(ns, "stop");
      stop.setAttribute("offset", offset);
      stop.setAttribute("stop-color", color);
      gradient.appendChild(stop);
    });
    defs.appendChild(gradient);
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M50 89 C42 81 5 57 5 30 C5 6 33 0 50 21 C67 0 95 6 95 30 C95 57 58 81 50 89 Z");
    path.setAttribute("fill", "url(#balloonHeartGradient)");
    path.setAttribute("stroke", "#ffc2d5");
    path.setAttribute("stroke-width", "1.5");
    const highlight = document.createElementNS(ns, "path");
    highlight.setAttribute("d", "M18 31 C17 20 24 14 33 15");
    highlight.setAttribute("fill", "none");
    highlight.setAttribute("stroke", "#fff4f7");
    highlight.setAttribute("stroke-width", "5");
    highlight.setAttribute("stroke-linecap", "round");
    highlight.setAttribute("opacity", ".65");
    const reflection = document.createElementNS(ns, "path");
    reflection.setAttribute("d", "M65 70 Q76 62 80 52");
    reflection.setAttribute("fill", "none");
    reflection.setAttribute("stroke", "#ffd9df");
    reflection.setAttribute("stroke-width", "3");
    reflection.setAttribute("stroke-linecap", "round");
    reflection.setAttribute("opacity", ".32");
    svg.append(defs, path, highlight, reflection);
    return svg;
  }

  function makeBalloon(record, index) {
    const [x, y] = positions[index];
    const item = document.createElement("div");
    item.className = "balloon-item balloon-" + record.color + (record.heart ? " balloon-heart" : "");
    item.dataset.index = index;
    item.style.left = x + "px";
    item.style.top = y + "px";
    item.style.zIndex = String(10 + Math.floor(y / 10));
    item.style.transformOrigin = (255 - x) + "px " + (483 - y) + "px";
    item.style.setProperty("--float-duration", (5.2 + (index % 5) * 0.65) + "s");
    item.style.setProperty("--float-delay", (-index * 0.73) + "s");
    item.style.setProperty("--sway", (index % 2 ? -0.5 : 0.5) + "deg");
    item.style.setProperty("--sway-back", (index % 2 ? 0.5 : -0.5) + "deg");
    item.style.setProperty("--size", record.heart ? "1.55" : String(1.42 + (index % 3) * 0.06));
    const button = document.createElement("button");
    button.type = "button";
    button.className = "balloon-button";
    button.setAttribute("aria-label", record.heart ? "Pop the heart-shaped balloon" : "Pop floating balloon " + index);
    const floating = document.createElement("span");
    floating.className = "balloon-float";
    floating.setAttribute("aria-hidden", "true");
    const shape = document.createElement("span");
    shape.className = "balloon-shape";
    if (record.heart) shape.appendChild(makeHeart());
    floating.appendChild(shape);
    button.appendChild(floating);
    item.appendChild(button);
    return item;
  }

  function makeStrings() {
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "balloon-strings");
    svg.setAttribute("viewBox", "0 0 360 540");
    svg.setAttribute("aria-hidden", "true");
    positions.forEach(([x, y], index) => {
      const startX = x + 36;
      const startY = y + (index === 0 ? 68 : 76);
      const string = document.createElementNS(svgNS, "path");
      string.dataset.index = index;
      string.setAttribute("d", `M${startX} ${startY} Q${startX + 5} ${startY + 105} 255 483`);
      string.style.setProperty("--float-duration", (5.2 + (index % 5) * 0.65) + "s");
      string.style.setProperty("--float-delay", (-index * 0.73) + "s");
      string.style.setProperty("--sway", (index % 2 ? -0.5 : 0.5) + "deg");
      string.style.setProperty("--sway-back", (index % 2 ? 0.5 : -0.5) + "deg");
      svg.appendChild(string);
    });
    return svg;
  }

  function makeCat() {
    const cat = byId("wishCat").cloneNode(true);
    cat.removeAttribute("id");
    cat.removeAttribute("role");
    cat.removeAttribute("tabindex");
    cat.removeAttribute("aria-label");
    const shySmile = document.createElementNS(svgNS, "path");
    shySmile.setAttribute("class", "balloon-shy-smile");
    shySmile.setAttribute("d", "M110 213 Q118 220 126 213 M109 212 L110 213 M126 213 L127 212");
    shySmile.setAttribute("fill", "none");
    cat.querySelector(".w-mouths").appendChild(shySmile);
    const defs = document.createElementNS(svgNS, "defs");
    const references = new Set();
    cat.querySelectorAll("*").forEach(element => {
      Array.from(element.attributes).forEach(attribute => {
        const match = attribute.value.match(/^url\(#([^)]+)\)$/);
        if (match) references.add(match[1]);
      });
    });
    references.forEach(id => {
      const original = byId(id);
      if (!original) throw new Error("Missing kitten SVG definition: " + id);
      const copy = original.cloneNode(true);
      copy.id = "balloonCat-" + id;
      defs.appendChild(copy);
    });
    cat.querySelectorAll("*").forEach(element => {
      Array.from(element.attributes).forEach(attribute => {
        element.setAttribute(attribute.name, attribute.value.replace(/url\(#([^)]+)\)/g, "url(#balloonCat-$1)"));
      });
    });
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "30 85 180 190");
    svg.setAttribute("class", "balloon-cat");
    svg.setAttribute("aria-hidden", "true");
    svg.append(defs, cat);
    return svg;
  }

  function makeBow() {
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "balloon-bow");
    svg.setAttribute("viewBox", "0 0 360 540");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<g transform="translate(0 14)"><path d="M253 472 Q247 484 245 494 M257 472 Q264 485 269 491" fill="none" stroke="#dc7894" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M255 468 C246 457 235 459 236 468 C237 477 247 475 255 471 C263 475 273 477 274 468 C275 459 264 457 255 468 Z" fill="#e88ca5" stroke="#a95771" stroke-width="1.5"/>' +
      '<path d="M239 466 Q246 464 251 469 M270 466 Q264 464 259 469" fill="none" stroke="#ffd1dc" stroke-width="1.3" stroke-linecap="round"/>' +
      '<circle cx="255" cy="469.5" r="3.5" fill="#f3b2c2" stroke="#a95771" stroke-width="1"/></g>';
    return svg;
  }

  function makeConfetti() {
    const confetti = document.createElement("div");
    confetti.className = "balloon-confetti";
    confetti.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 10; i++) confetti.appendChild(document.createElement("i"));
    return confetti;
  }

  function makeGreeting() {
    const bubble = document.createElement("div");
    bubble.className = "balloon-speech";
    const words = document.createElement("span");
    words.textContent = "Hey! Pop the balloons!";
    bubble.setAttribute("aria-label", words.textContent);
    words.setAttribute("aria-hidden", "true");
    bubble.appendChild(words);
    return bubble;
  }

  function layout() {
    if (!active) return;
    const width = fieldScroll.clientWidth;
    if (!width) return;
    const scale = Math.min(1.25, width / 360, Math.max(.8, fieldScroll.clientHeight / 540));
    frame.style.width = (360 * scale) + "px";
    frame.style.height = (540 * scale) + "px";
    field.style.transform = "scale(" + scale + ")";
    scrollHint.hidden = 540 * scale <= fieldScroll.clientHeight + 1;
  }

  function fadeWord(words) {
    if (!words.isConnected || words.classList.contains("is-fading")) return;
    words.classList.add("is-fading");
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600;
    later(() => {
      if (document.activeElement === words) {
        const nextBalloon = field.querySelector(".balloon-button:not(:disabled)");
        (nextBalloon || restart).focus({ preventScroll: true });
      }
      words.parentElement.remove();
    }, delay);
  }

  function revealSurprise(record, item, keyboard, isLast) {
    const words = document.createElement("p");
    words.className = "balloon-reveal" + (record.heart ? " is-heart" : "") +
      (record.heart || record.text === "সুন্দরী" ? " is-bengali" : "");
    words.textContent = record.text;
    words.tabIndex = -1;
    const size = Number(item.style.getPropertyValue("--size"));
    const itemLeft = parseFloat(item.style.left);
    words.style.left = (Math.max(64, Math.min(296, itemLeft + 36)) - itemLeft) + "px";
    words.style.top = (record.heart ? 76 - 36 * size : 75 - 35.5 * size) + "px";
    item.appendChild(words);
    announcement.textContent = record.text;
    if (keyboard) words.focus({ preventScroll: true });
    later(() => fadeWord(words), 2600);
    if (isLast) later(startReaction, 1800);
  }

  function finishBoard(heading, message) {
    clearAnimationListener();
    announcement.textContent = heading.textContent + ". " + message.textContent;
    next.classList.add("completion-glow");
  }

  function showBoard(bouquet) {
    const finale = document.createElement("section");
    finale.className = "balloon-finale";
    const heading = document.createElement("h2");
    heading.textContent = "A little reminder";
    const separator = document.createElement("span");
    separator.className = "balloon-finale-heart";
    separator.setAttribute("aria-hidden", "true");
    separator.textContent = "♥";
    const flowers = ["top", "bottom"].map(position => {
      const corner = document.createElement("span");
      corner.className = "balloon-finale-floral is-" + position;
      corner.setAttribute("aria-hidden", "true");
      return corner;
    });
    const message = document.createElement("p");
    message.textContent = "There are so many little things that make you special. I hope you never stop seeing them in yourself.";
    finale.append(...flowers, heading, separator, message);
    bouquet.appendChild(finale);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishBoard(heading, message);
      return;
    }
    fadeTarget = finale;
    fadeListener = event => {
      if (event.target !== message || event.animationName !== "balloon-board-message-in") return;
      if (event.type === "animationend" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishBoard(heading, message);
      }
    };
    finale.addEventListener("animationend", fadeListener);
    finale.addEventListener("animationcancel", fadeListener);
  }

  function showFinale(bouquet) {
    clearAnimationListener();
    const cat = bouquet.querySelector(".balloon-cat");
    [
      ["--cat-head-start", ".w-head-wrap"],
      ["--cat-look-start", ".w-look"],
      ["--cat-left-paw-start", ".w-leg-l"],
      ["--cat-right-paw-start", ".w-leg-r"],
      ["--cat-left-ear-start", ".w-ear-l"],
      ["--cat-right-ear-start", ".w-ear-r"],
      ["--cat-tail-start", ".w-tail"]
    ].forEach(([property, selector]) => {
      cat.style.setProperty(property, getComputedStyle(cat.querySelector(selector)).transform);
    });
    bouquet.querySelectorAll(".balloon-item, .balloon-strings, .balloon-bow, .balloon-speech, .balloon-confetti, .balloon-reaction-hearts")
      .forEach(element => element.remove());
    const particles = document.createElement("div");
    particles.className = "balloon-final-particles";
    particles.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 7; i++) particles.appendChild(document.createElement("i"));
    bouquet.appendChild(particles);
    bouquet.classList.add("is-presenting");
    startHearts(bouquet);
    showBoard(bouquet);
  }

  function fadeWords(bouquet) {
    const words = Array.from(bouquet.querySelectorAll(".balloon-reveal"));
    words.forEach(fadeWord);
    later(() => showFinale(bouquet), window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600);
  }

  function startReaction() {
    const bouquet = field.querySelector(".balloon-bouquet");
    bouquet.classList.add("is-observing");
    bouquet.classList.add("is-delighted");
    fadeWords(bouquet);
  }

  function startHearts(bouquet) {
    if (bouquet.querySelector(".balloon-reaction-hearts")) return;
    const hearts = document.createElement("div");
    hearts.className = "balloon-reaction-hearts";
    hearts.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 5; i++) {
      const heart = document.createElement("span");
      heart.textContent = "♥";
      hearts.appendChild(heart);
    }
    bouquet.appendChild(hearts);
  }

  function pop(item, keyboard) {
    const record = balloons[Number(item.dataset.index)];
    if (record.popped) return;
    record.popped = true;
    record.text = record.heart ? "প্রাণবন্ত মেয়ে" : compliments[regularCount++];
    const isLast = ++poppedCount === balloons.length;
    startHearts(field.querySelector(".balloon-bouquet"));
    const greeting = field.querySelector(".balloon-speech");
    greeting.classList.add("is-dismissed");
    greeting.setAttribute("aria-hidden", "true");
    item.classList.add("is-popping");
    item.style.zIndex = "39";
    item.querySelector("button").disabled = true;
    const string = field.querySelector('.balloon-strings path[data-index="' + item.dataset.index + '"]');
    if (string) string.classList.add("is-popping");
    playPop(record.heart);

    const burst = document.createElement("span");
    burst.className = "balloon-burst";
    burst.setAttribute("aria-hidden", "true");
    const count = record.heart ? 36 : 22;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement("i");
      const angle = 2 * Math.PI * i / count;
      const distance = 58 + (i % 4) * 9;
      const x = record.heart ? 4.7 * 16 * Math.pow(Math.sin(angle), 3) : Math.cos(angle) * distance;
      const y = record.heart
        ? -4.7 * (13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle))
        : Math.sin(angle) * distance;
      particle.style.setProperty("--x", x + "px");
      particle.style.setProperty("--y", y + "px");
      particle.style.setProperty("--turn", (i * 73) + "deg");
      if (record.heart && i % 3 === 0) {
        particle.className = "is-heart";
        particle.textContent = "♥";
      }
      burst.appendChild(particle);
    }
    item.appendChild(burst);

    later(() => revealSurprise(record, item, keyboard, isLast), 300);
    later(() => {
      item.querySelector("button").remove();
      burst.remove();
      if (string) string.remove();
    }, 750);
  }

  function onFieldClick(event) {
    const button = event.target.closest(".balloon-button");
    if (button && field.contains(button)) pop(button.parentElement, event.detail === 0);
  }

  function reset() {
    stopEffects();
    next.classList.remove("completion-glow");
    announcement.textContent = "";
    regularCount = 0;
    poppedCount = 0;
    fieldScroll.scrollTop = 0;
    balloons = surprises.map(entry => ({
      ...entry,
      popped: false
    }));
    const bouquet = document.createElement("div");
    bouquet.className = "balloon-bouquet";
    bouquet.append(makeStrings(), makeConfetti(), ...balloons.map(makeBalloon), makeCat(), makeBow(), makeGreeting());
    field.replaceChildren(bouquet);
    layout();
  }

  function onVisibilityChange() {
    view.classList.toggle("is-paused", document.hidden);
    timers.forEach(timer => {
      if (document.hidden && timer.id !== null) {
        clearTimeout(timer.id);
        timer.remaining = Math.max(0, timer.remaining - (performance.now() - timer.started));
        timer.id = null;
      } else if (!document.hidden && timer.id === null) {
        startTimer(timer);
      }
    });
  }

  function leave() {
    active = false;
    stopMusic();
    stopEffects();
    next.classList.remove("completion-glow");
    if (observer) observer.disconnect();
    observer = null;
    window.removeEventListener("resize", layout);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    field.removeEventListener("click", onFieldClick);
    restart.removeEventListener("click", reset);
    back.removeEventListener("click", leave);
    next.removeEventListener("click", goToWish);
    view.hidden = true;
    menu.hidden = false;
    byId("popBalloon").focus();
  }

  function goToWish() {
    leave();
    openExperience("makeWish");
  }

  byId("popBalloon").addEventListener("click", () => {
    if (active) return;
    active = true;
    menu.hidden = true;
    view.hidden = false;
    startMusic();
    reset();
    field.addEventListener("click", onFieldClick);
    restart.addEventListener("click", reset);
    back.addEventListener("click", leave);
    next.addEventListener("click", goToWish);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", layout);
    if (window.ResizeObserver) {
      observer = new ResizeObserver(layout);
      observer.observe(fieldScroll);
    }
    onVisibilityChange();
  });
})();
