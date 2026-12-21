(() => {
  const note = document.getElementById("noteView");
  const audio = document.getElementById("noteMusicAudio");
  const play = document.getElementById("noteMusicPlay");
  const seek = document.getElementById("noteMusicSeek");
  const current = document.getElementById("noteMusicCurrent");
  const duration = document.getElementById("noteMusicDuration");
  const status = document.getElementById("noteMusicStatus");
  const startingTime = 3 * 60 + 31;
  let useStartingTime = true;

  audio.volume = 0.15;

  function formatTime(seconds) {
    const whole = Math.floor(seconds);
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
  }

  function updateProgress() {
    const hasDuration = Number.isFinite(audio.duration) && audio.duration > 0;
    seek.disabled = !hasDuration;
    seek.max = hasDuration ? audio.duration : 0;
    seek.value = hasDuration ? audio.currentTime : 0;
    seek.style.setProperty("--progress", hasDuration ? `${audio.currentTime / audio.duration * 100}%` : "0%");
    current.textContent = formatTime(audio.currentTime);
    duration.textContent = hasDuration ? formatTime(audio.duration) : "--:--";
  }

  function updatePlayback() {
    const playing = !audio.paused && !audio.ended;
    play.setAttribute("aria-pressed", String(playing));
    play.setAttribute("aria-label", `${playing ? "Pause" : "Play"} মাঝে মাঝে তব দেখা পাই`);
  }

  play.addEventListener("click", async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    status.textContent = "";
    try {
      if (useStartingTime) {
        audio.currentTime = startingTime;
        useStartingTime = false;
        updateProgress();
      }
      await audio.play();
    } catch (error) {
      if (error.name === "AbortError" && note.hidden) return;
      console.error("Could not play the note's song:", error);
      status.textContent = "Sorry, the song could not be played. Please try again.";
    }
  });

  seek.addEventListener("input", () => {
    if (!seek.disabled) {
      audio.currentTime = Number(seek.value);
      useStartingTime = false;
      updateProgress();
    }
  });

  ["loadedmetadata", "durationchange", "timeupdate", "seeked"].forEach(event => {
    audio.addEventListener(event, updateProgress);
  });
  ["play", "pause", "ended"].forEach(event => {
    audio.addEventListener(event, updatePlayback);
  });
  audio.addEventListener("playing", () => { status.textContent = ""; });
  audio.addEventListener("error", () => {
    status.textContent = "Sorry, the song could not be loaded.";
    console.error("Could not load the note's song.", audio.error);
    updatePlayback();
    updateProgress();
  });

  new MutationObserver(() => {
    if (note.hidden) {
      audio.pause();
      useStartingTime = true;
    }
  }).observe(note, { attributes: true, attributeFilter: ["hidden"] });
  window.addEventListener("pagehide", () => audio.pause());
  updateProgress();
  updatePlayback();
})();
