/* ================= FLOWSAFE — RAIN AMBIENCE + BACKGROUND VOLUME =================
   The site plays a looping rain ambience (sound_sfx/rain.mp3; storm.mp3 is
   used for high-risk flood conditions when it exists). A floating speaker
   widget — bottom-left, mirrored against the chat launcher on the right —
   controls it:

   • Hovering the icon drops the icon down and unfurls a vertical volume line
     above it.
   • Drag the vertical line up/down to raise/lower the background volume.
   • Mouse wheel over the widget: scroll up = louder, scroll down = quieter.
   • Clicking the icon mutes/unmutes: muting drops the rail all the way to
     0% ("Volume 0%", muted icon) while the previous level is remembered, so
     unmuting brings the bar back up to it (e.g. 61%).
   • Keyboard: focus the rail and use Arrow Up/Down (Shift = 10%), Home/End.
   • The level ("flowsafe_volume"), last non-zero level ("flowsafe_volume_last")
     and mute choice ("flowsafe_sound") are remembered in localStorage; labels
     follow EN/ID via "flowsafe:lang".
*/
(() => {
  if (window.__flowsafeSfxLoaded) return;
  window.__flowsafeSfxLoaded = true;

  const DEFAULT_VOLUME = 30; // percent, matches the original 0.3 gain
  const FADE_MS = 180;
  const RAIN_SRC = "sound_sfx/rain.mp3";
  const STORM_SRC = "sound_sfx/storm.mp3";
  const STORE_KEY = "flowsafe_sound";
  const VOLUME_KEY = "flowsafe_volume";
  const LAST_VOLUME_KEY = "flowsafe_volume_last";

  const COPY = {
    en: {
      on: "Sound on",
      onAria: "Rain sound effect is on. Press to mute it.",
      offAria: "Rain sound effect is muted. Press to turn it on.",
      unavailable: "Sound effect unavailable",
      volumeAria: "Background volume",
      volume: "Volume {n}%",
    },
    id: {
      on: "Suara aktif",
      onAria: "Efek suara hujan aktif. Tekan untuk mematikan.",
      offAria: "Efek suara hujan mati. Tekan untuk menyalakan.",
      unavailable: "Efek suara tidak tersedia",
      volumeAria: "Volume suara latar",
      volume: "Volume {n}%",
    },
  };

  /* ---------------- persisted preferences ---------------- */
  function readPref() {
    try {
      const v = localStorage.getItem(STORE_KEY);
      if (v === "off") return false;
      if (v === "on") return true;
    } catch {
      /* private mode / storage disabled — fall through to the default */
    }
    return true; // default: sound on, exactly like the original ambience
  }

  function savePref(on) {
    try {
      localStorage.setItem(STORE_KEY, on ? "on" : "off");
    } catch {
      /* ignore */
    }
  }

  function readVolume() {
    try {
      const raw = localStorage.getItem(VOLUME_KEY);
      if (raw !== null && raw !== "") {
        const n = Number(raw);
        if (Number.isFinite(n)) return Math.round(Math.min(100, Math.max(0, n)));
      }
    } catch {
      /* ignore */
    }
    return DEFAULT_VOLUME;
  }

  function saveVolume(n) {
    try {
      localStorage.setItem(VOLUME_KEY, String(n));
    } catch {
      /* ignore */
    }
  }

  /* The last level above 0, kept separately so that muting — or dragging the
     bar to 0 and reloading — can still restore it when the visitor unmutes. */
  function readLastNonZero() {
    try {
      const raw = localStorage.getItem(LAST_VOLUME_KEY);
      if (raw !== null && raw !== "") {
        const n = Number(raw);
        if (Number.isFinite(n) && n > 0) return Math.round(Math.min(100, Math.max(1, n)));
      }
    } catch {
      /* ignore */
    }
    return DEFAULT_VOLUME;
  }

  function saveLastNonZero(n) {
    try {
      localStorage.setItem(LAST_VOLUME_KEY, String(n));
    } catch {
      /* ignore */
    }
  }

  /* ---------------- the <audio> element ---------------- */
  let audio = document.getElementById("rainAudio");
  if (!audio) {
    audio = document.createElement("audio");
    audio.id = "rainAudio";
    audio.hidden = true;
    audio.preload = "auto";
    document.body.appendChild(audio);
  }
  let vol = readVolume();
  /* Remember the last non-zero level so mute can show 0% on the rail while
     still restoring the previous level (e.g. 61%) when unmuted. */
  let lastNonZeroVol = vol > 0 ? vol : readLastNonZero();
  const gain = () => vol / 100;
  audio.loop = true;
  audio.volume = gain();
  audio.muted = false;
  if (!audio.getAttribute("src") && !audio.querySelector("source")) {
    audio.src = RAIN_SRC;
  }

  /* wantSound = what the visitor asked for, blocked = autoplay was refused,
     broken = the file could not be loaded. The icon follows these three
     flags plus the volume level, never the raw audio element. */
  let wantSound = readPref();
  let blocked = false;
  let broken = false;

  const isOn = () => wantSound && vol > 0 && !blocked && !broken;

  /* What the rail displays: the saved level while sound is on, and 0% when it
     is off (muted with the icon, silenced by autoplay, or dragged to 0). The
     saved level itself is never touched by muting. */
  const shownVolume = () => (isOn() ? vol : 0);

  /* ---------------- the widget ---------------- */
  function currentLang() {
    try {
      return localStorage.getItem("flowsafe_lang") === "id" ? "id" : "en";
    } catch {
      return "en";
    }
  }

  let lang = currentLang();

  const root = document.createElement("div");
  root.className = "fs-volume";
  root.id = "fsVolume";
  root.dataset.volume = String(vol);
  root.innerHTML = `
    <div class="fs-volume-rail" role="slider" tabindex="0"
         aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100"
         aria-valuenow="${vol}" aria-valuetext="${vol}%">
      <span class="fs-volume-readout" aria-hidden="true">${vol}%</span>
      <div class="fs-volume-track">
        <div class="fs-volume-fill" style="height:${vol}%"></div>
        <div class="fs-volume-thumb" style="bottom:${vol}%"></div>
      </div>
    </div>
    <button type="button" class="fs-sound" aria-pressed="false">
      <span class="fs-sound-icon" aria-hidden="true">
        <svg class="fs-sound-on" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" />
          <path d="M15.6 9.2a4 4 0 0 1 0 5.6" />
          <path d="M18.2 6.6a7.6 7.6 0 0 1 0 10.8" />
        </svg>
        <svg class="fs-sound-off" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" />
          <path d="M15.8 9.7l4.4 4.6M20.2 9.7l-4.4 4.6" />
        </svg>
      </span>
      <span class="fs-sound-tip"></span>
    </button>
  `;
  document.body.appendChild(root);

  const btn = root.querySelector(".fs-sound");
  const rail = root.querySelector(".fs-volume-rail");
  const track = root.querySelector(".fs-volume-track");
  const fill = root.querySelector(".fs-volume-fill");
  const thumb = root.querySelector(".fs-volume-thumb");
  const readout = root.querySelector(".fs-volume-readout");
  const tip = root.querySelector(".fs-sound-tip");

  function paintVolume() {
    const c = COPY[lang] || COPY.en;
    const shown = shownVolume();
    fill.style.height = shown + "%";
    thumb.style.bottom = shown + "%";
    readout.textContent = shown + "%";
    rail.setAttribute("aria-valuenow", String(shown));
    rail.setAttribute("aria-valuetext", shown + "%");
    rail.setAttribute("aria-label", c.volumeAria);
    root.dataset.volume = String(shown);
  }

  /* Tooltip text for the current state: "Sound on" while playing, and
     "Volume 0%" whenever the widget is muted/silent (sound off). */
  function idleTipText() {
    const c = COPY[lang] || COPY.en;
    if (broken) return c.unavailable;
    if (isOn()) return c.on;
    return c.volume.replace("{n}", 0);
  }

  function paintTip() {
    tip.textContent = idleTipText();
  }

  function paint() {
    const on = isOn();
    const c = COPY[lang] || COPY.en;
    btn.classList.toggle("is-on", on);
    btn.classList.toggle("is-off", !on);
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", broken ? c.unavailable : on ? c.onAria : c.offAria);
    if (broken) btn.setAttribute("disabled", "");
    else btn.removeAttribute("disabled");
    if (Date.now() >= tipHoldUntil) paintTip();
    paintVolume();
  }

  /* Show the label for a moment after a tap/scroll/drag, so the new volume
     is visible feedback. Purely visual — never affects layout. */
  let flashTimer = null;
  let tipHoldUntil = 0;

  function flashTip(text) {
    tip.textContent = text || idleTipText();
    btn.classList.add("is-flashing");
    tipHoldUntil = Date.now() + 1600;
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => {
      btn.classList.remove("is-flashing");
      paintTip();
    }, 1600);
  }

  /* ---------------- volume fade ----------------
     A short fade avoids the click/pop of cutting a looping track and keeps
     the visual feedback instant while the sound follows. */
  let fadeTimer = null;

  function stopFade() {
    if (fadeTimer !== null) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
  }

  function fadeTo(target, done) {
    stopFade();
    const start = audio.volume;
    if (Math.abs(target - start) < 0.02) {
      audio.volume = target;
      if (done) done();
      return;
    }
    const steps = 6;
    let i = 0;
    fadeTimer = setInterval(() => {
      i += 1;
      const v = start + (target - start) * (i / steps);
      audio.volume = Math.min(1, Math.max(0, v));
      if (i >= steps) {
        stopFade();
        audio.volume = target;
        if (done) done();
      }
    }, FADE_MS / steps);
  }

  /* ---------------- play / pause ---------------- */
  async function play() {
    wantSound = true;
    /* Unmuting while the level is at 0 (dragged all the way down, or restored
       from a muted session) brings the last non-zero level back. */
    if (vol <= 0) {
      vol = lastNonZeroVol || DEFAULT_VOLUME;
      saveVolume(vol);
    }
    savePref(true);
    if (broken) await loadSource(RAIN_SRC);
    wantSound = true;
    paint();
    try {
      stopFade();
      audio.volume = 0; // fade in from silence so there is no pop
      await audio.play();
      blocked = false;
      paint();
      fadeTo(gain());
      return true;
    } catch {
      audio.volume = gain();
      blocked = true;
      paint();
      paintTip(); // replace an optimistic "Sound on" with the real state
      return false;
    }
  }

  function pause() {
    /* Muting never changes vol: the rail drops to 0% (shownVolume) and the
       saved level stays put, so the next unmute restores it. */
    if (vol > 0) {
      lastNonZeroVol = vol;
      saveLastNonZero(vol);
    }
    wantSound = false;
    savePref(false);
    blocked = false;
    paint(); // instant feedback: rail drops to 0%, icon switches to muted
    if (audio.paused) {
      stopFade();
      audio.volume = gain();
      return;
    }
    fadeTo(0, () => {
      audio.pause();
      audio.volume = gain(); // next play() starts from silence anyway
    });
  }

  function toggle() {
    /* Follow the icon, not the stored preference: if autoplay was blocked the
       icon reads "off" while wantSound is still true, and one click must start
       the sound rather than silently muting the preference. */
    const c = COPY[lang] || COPY.en;
    if (isOn()) {
      pause();
      flashTip(c.volume.replace("{n}", 0)); // "Volume 0%" while muted
    } else {
      play();
      flashTip(c.on); // "Sound on"; any paint() during play() can correct it
    }
  }

  /* Replace the source (risk-based ambience) and keep the volume/loop sane. */
  async function loadSource(src) {
    stopFade();
    audio.src = src;
    audio.load();
    audio.volume = gain();
    audio.loop = true;
    broken = false;
    blocked = false;
  }

  /* ---------------- set background volume (0..100) ---------------- */
  function setVolume(next) {
    const pct = Math.round(Math.min(100, Math.max(0, Number(next) || 0)));
    if (pct > 0) {
      lastNonZeroVol = pct;
      saveLastNonZero(pct);
    } else if (vol > 0) {
      /* Heading to 0: remember where we came from so unmute restores it. */
      lastNonZeroVol = vol;
      saveLastNonZero(vol);
    }
    vol = pct;
    saveVolume(vol);
    /* Touching the volume slider unmutes a silenced widget. */
    if (vol > 0 && !wantSound) {
      wantSound = true;
      savePref(true);
    }
    if (isOn()) {
      if (audio.paused) {
        audio.volume = 0;
        audio.play().then(() => {
          blocked = false;
          fadeTo(gain());
          paint();
        }).catch(() => {
          blocked = true;
          paint();
          paintTip();
        });
      } else {
        fadeTo(gain());
      }
    } else {
      fadeTo(0, () => audio.pause());
    }
    paint();
    const c = COPY[lang] || COPY.en;
    flashTip(c.volume.replace("{n}", shownVolume()));
  }

  /* Drag the vertical line up/down */
  function volumeFromPointer(e) {
    const r = track.getBoundingClientRect();
    return Math.round(Math.min(1, Math.max(0, (r.bottom - e.clientY) / r.height)) * 100);
  }

  let dragging = false;
  rail.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    dragging = true;
    root.classList.add("is-dragging");
    try {
      rail.setPointerCapture(e.pointerId);
    } catch {
      /* synthetic or already-released pointer — dragging still works */
    }
    setVolume(volumeFromPointer(e));
  });
  rail.addEventListener("pointermove", (e) => {
    if (dragging) setVolume(volumeFromPointer(e));
  });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    root.classList.remove("is-dragging");
    try {
      if (rail.hasPointerCapture(e.pointerId)) rail.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  }
  rail.addEventListener("pointerup", endDrag);
  rail.addEventListener("pointercancel", endDrag);

  /* Mouse wheel over the widget: scroll up louder, scroll down quieter.
     Steps start from what the rail shows, so scrolling up while muted nudges
     it from 0% to 5% and turns the sound back on. */
  root.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const step = 5;
      setVolume(shownVolume() + (e.deltaY < 0 ? step : -step));
    },
    { passive: false },
  );

  /* Keyboard access on the slider */
  rail.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 10 : 5;
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      setVolume(shownVolume() + step);
    } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      setVolume(shownVolume() - step);
    } else if (e.key === "Home") {
      e.preventDefault();
      setVolume(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setVolume(100);
    }
  });

  /* Touch devices have no hover: reveal the rail on first touch. */
  root.addEventListener(
    "touchstart",
    () => {
      root.classList.add("is-open");
      clearTimeout(root._touchTimer);
      root._touchTimer = setTimeout(() => root.classList.remove("is-open"), 4000);
    },
    { passive: true },
  );

  btn.addEventListener("click", toggle);

  /* If the browser blocks the first autoplay attempt, the icon has to say so. */
  audio.addEventListener("play", () => {
    blocked = false;
    paint();
  });

  /* Some browsers pause the track when the tab is hidden; nudge it back. */
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && wantSound && vol > 0 && !blocked && !broken && audio.paused) {
      audio.play().catch(() => paint());
    }
  });

  /* If a source fails (e.g. storm.mp3 isn't there yet), fall back to rain so
     the ambience keeps running instead of going silent. */
  audio.addEventListener("error", () => {
    const current = audio.currentSrc || audio.src || "";
    if (current.endsWith(RAIN_SRC)) {
      broken = true;
      paint();
      return;
    }
    loadSource(RAIN_SRC).then(() => {
      if (wantSound) audio.play().catch(() => paint());
      paint();
    });
  });

  /* ---------------- risk-based ambience ----------------
     high  -> sound_sfx/storm.mp3 (heavier)
     low   -> sound_sfx/rain.mp3  (softer)
     medium / anything else -> rain
     The switch only happens if the visitor wants sound at all. */
  window.changeFloodSound = function changeFloodSound(riskLevel) {
    const nextSrc = riskLevel === "high" ? STORM_SRC : RAIN_SRC;
    if ((audio.currentSrc || audio.src || "").endsWith(nextSrc)) return;
    const wasOn = isOn();
    loadSource(nextSrc).then(() => {
      paint();
      if (wasOn) audio.play().catch(() => paint());
    });
  };

  /* ---------------- public API ---------------- */
  window.FlowSafeSFX = {
    play,
    pause,
    toggle,
    setVolume,
    getVolume: () => vol,
    get audio() {
      return audio;
    },
    get playing() {
      return !audio.paused;
    },
    get enabled() {
      return isOn();
    },
  };

  /* ---------------- language sync ---------------- */
  window.addEventListener("flowsafe:lang", (ev) => {
    const next = ev && ev.detail && ev.detail.lang === "id" ? "id" : "en";
    if (next === lang) return;
    lang = next;
    paint();
  });

  /* Reflect the page's current language even if i18n.js loaded first. */
  if (window.FlowSafeI18N && window.FlowSafeI18N.lang) {
    lang = window.FlowSafeI18N.lang === "id" ? "id" : "en";
  }

  paint();

  /* Try to start immediately. A refused autoplay flips the icon to "off"
     until the visitor presses it — never a surprise sound on a stray click.
     When the saved level is 0 (or the visitor muted earlier) there is nothing
     to start: the rail sits at 0% and the icon reads muted until unmuted. */
  if (wantSound && vol > 0) {
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        blocked = false;
        paint();
        fadeTo(gain());
      })
      .catch(() => {
        blocked = true;
        paint();
      });
  }
})();
