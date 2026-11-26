/* ================= FLOWSAFE — RAIN AMBIENCE + SOUND TOGGLE =================
   The site plays a looping rain ambience (sound_sfx/rain.mp3; storm.mp3 is
   used for high-risk flood conditions when it exists). A small floating
   speaker button — bottom-left, mirrored against the chat launcher on the
   right — lets visitors mute or unmute the effect at any time.

   Behaviour
   • The choice is remembered in localStorage ("flowsafe_sound").
   • The icon flips on the click itself; the audio catches up (a short
     volume fade), so pressing mute never looks like it did nothing.
   • If the browser blocks autoplay the icon shows "off" and one click
     starts the sound (a click is a valid autoplay gesture).
   • Nothing starts from a stray click on the page.
   • Labels follow the site language ("flowsafe:lang" event, EN / ID).
*/
(() => {
  if (window.__flowsafeSfxLoaded) return;
  window.__flowsafeSfxLoaded = true;

  const VOLUME = 0.3;
  const FADE_MS = 180;
  const RAIN_SRC = "sound_sfx/rain.mp3";
  const STORM_SRC = "sound_sfx/storm.mp3";
  const STORE_KEY = "flowsafe_sound";

  const COPY = {
    en: {
      on: "Sound on",
      off: "Sound off",
      onAria: "Rain sound effect is on. Press to mute it.",
      offAria: "Rain sound effect is muted. Press to turn it on.",
      unavailable: "Sound effect unavailable",
    },
    id: {
      on: "Suara aktif",
      off: "Suara mati",
      onAria: "Efek suara hujan aktif. Tekan untuk mematikan.",
      offAria: "Efek suara hujan mati. Tekan untuk menyalakan.",
      unavailable: "Efek suara tidak tersedia",
    },
  };

  /* ---------------- persisted preference ---------------- */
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

  /* ---------------- the <audio> element ---------------- */
  let audio = document.getElementById("rainAudio");
  if (!audio) {
    audio = document.createElement("audio");
    audio.id = "rainAudio";
    audio.hidden = true;
    audio.preload = "auto";
    document.body.appendChild(audio);
  }
  audio.loop = true;
  audio.volume = VOLUME;
  audio.muted = false;
  if (!audio.getAttribute("src") && !audio.querySelector("source")) {
    audio.src = RAIN_SRC;
  }

  /* wantSound = what the visitor asked for, blocked = autoplay was refused,
     broken = the file could not be loaded. The icon follows these three
     flags, never the raw audio element, so a click is instant. */
  let wantSound = readPref();
  let blocked = false;
  let broken = false;

  const isOn = () => wantSound && !blocked && !broken;

  /* ---------------- the toggle button ---------------- */
  function currentLang() {
    try {
      return localStorage.getItem("flowsafe_lang") === "id" ? "id" : "en";
    } catch {
      return "en";
    }
  }

  let lang = currentLang();

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "fs-sound";
  btn.setAttribute("aria-pressed", "false");
  btn.innerHTML = `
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
  `;
  document.body.appendChild(btn);

  const tip = btn.querySelector(".fs-sound-tip");

  function paint() {
    const on = isOn();
    const c = COPY[lang] || COPY.en;
    const text = broken ? c.unavailable : on ? c.on : c.off;
    btn.classList.toggle("is-on", on);
    btn.classList.toggle("is-off", !on);
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", broken ? c.unavailable : on ? c.onAria : c.offAria);
    if (broken) btn.setAttribute("disabled", "");
    else btn.removeAttribute("disabled");
    if (tip) tip.textContent = text;
  }

  /* Show the label for a moment after a tap, so touch users get feedback
     even though they cannot hover. Purely visual — never affects layout. */
  let flashTimer = null;
  function flashTip() {
    btn.classList.add("is-flashing");
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => btn.classList.remove("is-flashing"), 1400);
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
      fadeTo(VOLUME);
      return true;
    } catch {
      audio.volume = VOLUME;
      blocked = true;
      paint();
      return false;
    }
  }

  function pause() {
    wantSound = false;
    savePref(false);
    blocked = false;
    paint(); // instant feedback; the audio follows the fade
    if (audio.paused) {
      stopFade();
      audio.volume = VOLUME;
      return;
    }
    fadeTo(0, () => {
      audio.pause();
      audio.volume = VOLUME; // next play() starts from silence anyway
    });
  }

  function toggle() {
    /* Follow the icon, not the stored preference: if autoplay was blocked the
       icon reads "off" while wantSound is still true, and one click must start
       the sound rather than silently muting the preference. */
    if (isOn()) pause();
    else play();
    flashTip();
  }

  /* Replace the source (risk-based ambience) and keep the volume/loop sane. */
  async function loadSource(src) {
    stopFade();
    audio.src = src;
    audio.load();
    audio.volume = VOLUME;
    audio.loop = true;
    broken = false;
    blocked = false;
  }

  btn.addEventListener("click", toggle);

  /* If the browser blocks the first autoplay attempt, the icon has to say so. */
  audio.addEventListener("play", () => {
    blocked = false;
    paint();
  });

  /* Some browsers pause the track when the tab is hidden; nudge it back. */
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && wantSound && !blocked && !broken && audio.paused) {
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
     until the visitor presses it — never a surprise sound on a stray click. */
  if (wantSound) {
    audio.volume = VOLUME;
    audio
      .play()
      .then(() => {
        blocked = false;
        paint();
      })
      .catch(() => {
        blocked = true;
        paint();
      });
  }
})();
