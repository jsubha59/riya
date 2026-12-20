(() => {
  const menu = document.getElementById("menu");
  const music = document.getElementById("menuAudio");
  const sound = document.getElementById("menuSound");
  const status = document.getElementById("menuSoundStatus");
  let pageActive = true;
  let attempt = 0;
  let playbackFailed = false;

  function updateSoundControl() {
    sound.setAttribute("aria-pressed", String(music.muted));
    sound.setAttribute("aria-label", music.muted
      ? "Unmute selection music"
      : playbackFailed ? "Play selection music" : "Mute selection music");
  }

  async function startMusic() {
    if (menu.hidden || !pageActive) return;
    const currentAttempt = ++attempt;
    try {
      await music.play();
      if (menu.hidden || !pageActive) {
        music.pause();
      } else if (currentAttempt === attempt) {
        playbackFailed = false;
        status.textContent = "";
        updateSoundControl();
      }
    } catch (error) {
      if (currentAttempt !== attempt || menu.hidden || !pageActive) return;
      playbackFailed = true;
      status.textContent = error.name === "NotAllowedError"
        ? "Tap the speaker to play music."
        : "Music could not play. Tap the speaker to retry.";
      updateSoundControl();
      console.error("Could not play selection music:", error);
    }
  }

  function stopMusic() {
    attempt++;
    music.pause();
  }

  sound.addEventListener("click", () => {
    if (playbackFailed && !music.muted) {
      if (music.error) music.load();
      startMusic();
      return;
    }
    music.muted = !music.muted;
    updateSoundControl();
    if (music.paused) startMusic();
  });

  music.addEventListener("error", () => {
    if (menu.hidden || !pageActive) return;
    playbackFailed = true;
    status.textContent = "Music could not load. Tap the speaker to retry.";
    updateSoundControl();
    console.error("Could not load selection music:", music.error);
  });

  new MutationObserver(() => {
    if (menu.hidden) stopMusic();
    else startMusic();
  }).observe(menu, { attributes: true, attributeFilter: ["hidden"] });

  window.addEventListener("pagehide", () => {
    pageActive = false;
    stopMusic();
  });
  window.addEventListener("pageshow", () => {
    pageActive = true;
    if (!menu.hidden && music.paused) startMusic();
  });

  updateSoundControl();
  if (!menu.hidden) startMusic();
})();
