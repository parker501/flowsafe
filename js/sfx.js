/* ================= FLOWSAFE — RAIN AMBIENCE + SOUND TOGGLE =================
   The site plays a looping rain ambience (sound_sfx/rain.mp3; storm.mp3 is
   used for high-risk flood conditions when it exists). A small floating
   speaker button — bottom-left, mirrored against the chat launcher on the
   right — lets visitors mute or unmute the effect at any time.

   Behaviour
   • The choice is remembered in localStorage ("flowsafe_sound").
   • The button always shows the real state: if the browser blocks autoplay
     the icon flips to "off" and one click starts the sound (a click is a
     valid autoplay gesture, so it always succeeds).
   • Nothing starts from a stray click on the page — only the button (or an
     explicit FlowSafeSFX.play() call) turns the ambience on.
   • Labels follow the site language ("flowsafe:lang" event, EN / ID).
*/
(() => {
  if (window.__flowsafeSfxLoaded) return;
  window.__flowsafeSfxLoaded = true;

  const VOLUME = 0.3;
  const RAIN_SRC = "sound_sfx/rain.mp3";
  const STORM_SRC = "sound_sfx/storm.mp3";
  const STORE_KEY = "flowsafe_sound";

  const COPY = {
    en: {
      on: "Sound on",
      off: "Sound off",
      onAria: "Rain sound effect is playing. Press to mute it.",
      offAria: "Rain sound effect is muted. Press to unmute it.",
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

  let wantSound = readPref();
  let broken = false;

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
    <svg class="fs-sound-ico" width="18" height="18" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
         stroke-linejoin="round" aria-hidden="true">
      <path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" />
      <path class="fs-sound-wave" d="M15.6 9.2a4 4 0 0 1 0 5.6" />
      <path class="fs-sound-wave" d="M18.2 6.6a7.6 7.6 0 0 1 0 10.8" />
      <path class="fs-sound-slash" d="M15.5 9.5l5 5M20.5 9.5l-5 5" />
    </svg>
    <span class="fs-sound-label">Sound on</span>
  `;
  document.body.appendChild(btn);

  const label = btn.querySelector(".fs-sound-label");

  function paint() {
    const on = !audio.paused && !broken;
    const c = COPY[lang] || COPY.en;
    btn.classList.toggle("is-on", on);
    btn.classList.toggle("is-off", !on);
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", broken ? c.unavailable : on ? c.onAria : c.offAria);
    btn.title = broken ? c.unavailable : on ? c.onAria : c.offAria;
    if (broken) btn.setAttribute("disabled", "");
    else btn.removeAttribute("disabled");
    if (label) label.textContent = on ? c.on : c.off;
  }

  /* ---------------- play / pause ---------------- */
  async function play() {
    wantSound = true;
    savePref(true);
    if (broken) await loadSource(RAIN_SRC);
    try {
      audio.volume = VOLUME;
      await audio.play();
      return true;
    } catch {
      paint();
      return false;
    }
  }

  function pause() {
    wantSound = false;
    savePref(false);
    audio.pause();
  }

  function toggle() {
    if (!audio.paused) pause();
    else play();
  }

  /* Replace the source (risk-based ambience) and keep the volume/loop sane. */
  async function loadSource(src) {
    audio.src = src;
    audio.load();
    audio.volume = VOLUME;
    audio.loop = true;
    broken = false;
  }

  btn.addEventListener("click", () => {
    toggle();
  });

  /* Keep the icon honest even when the audio is paused/played elsewhere. */
  audio.addEventListener("play", paint);
  audio.addEventListener("pause", paint);

  /* Some browsers pause the track when the tab is hidden; nudge it back. */
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && wantSound && audio.paused && !broken) {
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
    if (!wantSound || broken) {
      /* remember the target without touching playback */
      loadSource(nextSrc).then(paint);
      return;
    }
    loadSource(nextSrc).then(() => {
      if (wantSound) audio.play().catch(() => paint());
      paint();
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
      return !audio.paused && !broken;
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

  /* Try to start immediately; a blocked autoplay simply leaves the button
     showing "off" until the visitor presses it. */
  if (wantSound) {
    audio.play().catch(() => {
      /* autoplay blocked: stay quiet and let the button do the work */
      paint();
    });
  }
})();
