/* ================= FLOWSAFE — MONOCHROME CHAT HELPER =================
   A small, site-wide helper for flood-safety questions. No backend and no
   AI service: it matches common questions against a short local answer set.
   The look follows the existing palette (#0a0a0b / #131315 / #26262b),
   with flat 1px borders and no gradients or glow.
*/
(() => {
  if (window.__flowsafeChatbotLoaded) return;
  window.__flowsafeChatbotLoaded = true;

  const COPY = {
    en: {
      launcher: "Ask FlowSafe",
      launcherAria: "Open the FlowSafe chat helper",
      title: "FlowSafe Assistant",
      subtitle: "Flood help, in plain words",
      placeholder: "Ask about flood safety…",
      send: "Send",
      close: "Close chat",
      chips: [
        { label: "Before a flood", q: "before a flood" },
        { label: "During a flood", q: "during a flood" },
        { label: "Emergency number", q: "emergency number" },
        { label: "Report a hazard", q: "report a hazard" },
      ],
      greeting:
        "Hi. I'm the FlowSafe helper — ask me about flood safety, the live map, or reporting a hazard.",
      before:
        'Before the water arrives: know your route to higher ground, move valuables off the floor, keep drains clear, and pack a small emergency kit. The <a href="safety-guide.html">Safety Guide</a> has the full checklist.',
      during:
        "Never walk or drive through floodwater. Move upstairs or uphill, stay away from electrical poles and fallen cables, and follow official evacuation orders. If life is at risk, call <strong>112</strong>.",
      after:
        'Wait for the all-clear before going home. Avoid contact with floodwater, photograph damage before cleaning, and report broken roads or hazards on the <a href="report.html">Report a Hazard</a> page.',
      emergency:
        'Indonesia\'s emergency line is <strong>112</strong>. State your location first, then what is happening. For weather warnings check <a href="https://www.bmkg.go.id" target="_blank" rel="noopener">BMKG</a>; for evacuation info check <a href="https://www.bnpb.go.id" target="_blank" rel="noopener">BNPB</a>.',
      report:
        'Open <a href="report.html">Report a Hazard</a>, drop a pin on the map, pick the hazard type and severity, add a short description, then submit. Reports stay pending until a moderator verifies them.',
      map: 'The <a href="floodmap.html">Flood Map</a> shows monitored stations, verified hazards, and resident reports on one map. Click a marker for details.',
      trends:
        'The <a href="data-trends.html">Data Trends</a> page shows rainfall, river levels, and report activity over time so you can spot patterns before they become emergencies.',
      guide:
        'The <a href="safety-guide.html">Safety Guide</a> covers before, during, and after a flood, plus a printable emergency-kit checklist.',
      about:
        'FlowSafe is built by DuoForm — Arvello and Maxi, two IT students from Palembang. The <a href="about_us.html">About Us</a> page has the full story.',
      kit: "A basic kit: drinking water for 3 days, non-perishable food, flashlight + spare batteries, first-aid kit, power bank, portable radio, family medication, documents in a waterproof bag, whistle, small cash, spare clothes, and baby/elderly needs.",
      contact:
        'You can reach the team through the contact cards on <a href="about_us.html">About Us</a>, or email <a href="mailto:velloparker11@gmail.com">velloparker11@gmail.com</a> / <a href="mailto:Todimax70@gmail.com">Todimax70@gmail.com</a>.',
      thanks: "Anytime. Stay dry and keep an eye on the map.",
      help: "I can help with before/during/after a flood, emergency numbers, reporting a hazard, the flood map, data trends, the safety guide, and the team behind FlowSafe.",
      fallback:
        'I don\'t have a specific answer for that yet. Try “before a flood”, “during a flood”, “emergency number”, “report a hazard”, or “flood map”.',
    },
    id: {
      launcher: "Tanya FlowSafe",
      launcherAria: "Buka asisten FlowSafe",
      title: "Asisten FlowSafe",
      subtitle: "Bantuan banjir, bahasa sehari-hari",
      placeholder: "Tanya soal keselamatan banjir…",
      send: "Kirim",
      close: "Tutup chat",
      chips: [
        { label: "Sebelum banjir", q: "sebelum banjir" },
        { label: "Saat banjir", q: "saat banjir" },
        { label: "Nomor darurat", q: "nomor darurat" },
        { label: "Laporkan bahaya", q: "laporkan bahaya" },
      ],
      greeting:
        "Hai. Aku helper FlowSafe — tanya soal keselamatan banjir, peta langsung, atau cara melaporkan bahaya.",
      before:
        'Sebelum air datang: tahu rute ke tempat lebih tinggi, pindahkan barang berharga dari lantai, bersihkan saluran air, dan siapkan tas darurat. Checklist lengkapnya ada di <a href="safety-guide.html">Panduan Keselamatan</a>.',
      during:
        "Jangan pernah berjalan atau berkendara melewati air banjir. Naik ke lantai atas atau tempat lebih tinggi, jauhi tiang listrik dan kabel jatuh, dan ikuti perintah evakuasi resmi. Kalau nyawa terancam, hubungi <strong>112</strong>.",
      after:
        'Tunggu aba-aba aman sebelum pulang. Hindari kontak dengan air banjir, foto kerusakan sebelum membersihkan, dan laporkan jalan rusak atau bahaya di halaman <a href="report.html">Laporkan Bahaya</a>.',
      emergency:
        'Nomor darurat Indonesia adalah <strong>112</strong>. Sebutkan lokasi dulu, lalu situasinya. Untuk peringatan cuaca cek <a href="https://www.bmkg.go.id" target="_blank" rel="noopener">BMKG</a>; untuk info evakuasi cek <a href="https://www.bnpb.go.id" target="_blank" rel="noopener">BNPB</a>.',
      report:
        'Buka <a href="report.html">Laporkan Bahaya</a>, tandai lokasi di peta, pilih jenis dan tingkat keparahan, tambahkan deskripsi singkat, lalu kirim. Laporan berstatus menunggu sampai moderator memverifikasi.',
      map: '<a href="floodmap.html">Peta Banjir</a> menampilkan stasiun pantau, bahaya terverifikasi, dan laporan warga dalam satu peta. Klik penanda untuk detail.',
      trends:
        'Halaman <a href="data-trends.html">Tren Data</a> menampilkan curah hujan, tinggi muka air, dan aktivitas laporan dari waktu ke waktu supaya kamu bisa melihat pola sebelum jadi darurat.',
      guide:
        '<a href="safety-guide.html">Panduan Keselamatan</a> membahas sebelum, saat, dan setelah banjir, plus checklist tas darurat yang bisa dicetak.',
      about:
        'FlowSafe dibuat oleh DuoForm — Arvello dan Maxi, dua siswa IT dari Palembang. Cerita lengkapnya ada di <a href="about_us.html">Tentang Kami</a>.',
      kit: "Tas darurat minimal: air minum 3 hari, makanan tahan lama, senter + baterai cadangan, P3K, power bank, radio portabel, obat keluarga, dokumen dalam kantong tahan air, peluit, uang kecil, pakaian cadangan, dan kebutuhan bayi/lansia.",
      contact:
        'Kamu bisa menghubungi tim lewat kartu kontak di <a href="about_us.html">Tentang Kami</a>, atau email <a href="mailto:velloparker11@gmail.com">velloparker11@gmail.com</a> / <a href="mailto:Todimax70@gmail.com">Todimax70@gmail.com</a>.',
      thanks: "Sama-sama. Tetap kering dan pantau petanya.",
      help: "Aku bisa bantu soal sebelum/saat/setelah banjir, nomor darurat, laporan bahaya, peta banjir, tren data, panduan keselamatan, dan tim di balik FlowSafe.",
      fallback:
        'Aku belum punya jawaban spesifik untuk itu. Coba “sebelum banjir”, “saat banjir”, “nomor darurat”, “laporkan bahaya”, atau “peta banjir”.',
    },
  };

  function readLang() {
    try {
      return localStorage.getItem("flowsafe_lang") === "id" ? "id" : "en";
    } catch {
      return "en";
    }
  }

  let lang = readLang();

  const root = document.createElement("div");
  root.className = "fs-chat";
  root.innerHTML = `
    <button
      class="fs-chat-launcher"
      type="button"
      aria-expanded="false"
      aria-controls="fsChatPanel"
      aria-label="Open the FlowSafe chat helper"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      <span class="fs-chat-launcher-label">Ask FlowSafe</span>
    </button>

    <section
      class="fs-chat-panel"
      id="fsChatPanel"
      role="dialog"
      aria-modal="false"
      aria-label="FlowSafe assistant"
      aria-hidden="true"
    >
      <header class="fs-chat-head">
        <div>
          <strong data-fs-title>FlowSafe Assistant</strong>
          <span class="fs-chat-status" data-fs-subtitle>Flood help, in plain words</span>
        </div>
        <button class="fs-chat-close" type="button" data-fs-close aria-label="Close chat">×</button>
      </header>

      <div class="fs-chat-log" data-fs-log role="log" aria-live="polite"></div>
      <div class="fs-chat-chips" data-fs-chips></div>

      <form class="fs-chat-form" data-fs-form>
        <input
          class="fs-chat-input"
          data-fs-input
          type="text"
          autocomplete="off"
          maxlength="240"
          placeholder="Ask about flood safety…"
          aria-label="Message"
        />
        <button class="fs-chat-send" type="submit" data-fs-send>Send</button>
      </form>
    </section>
  `;
  document.body.appendChild(root);

  const launcher = root.querySelector(".fs-chat-launcher");
  const launcherLabel = root.querySelector(".fs-chat-launcher-label");
  const panel = root.querySelector(".fs-chat-panel");
  const titleEl = root.querySelector("[data-fs-title]");
  const statusEl = root.querySelector("[data-fs-subtitle]");
  const log = root.querySelector("[data-fs-log]");
  const chips = root.querySelector("[data-fs-chips]");
  const form = root.querySelector("[data-fs-form]");
  const input = root.querySelector("[data-fs-input]");
  const sendBtn = root.querySelector("[data-fs-send]");
  const closeBtn = root.querySelector("[data-fs-close]");

  panel.inert = true;

  const messages = [{ role: "bot", key: "greeting" }];

  function copy() {
    return COPY[lang] || COPY.en;
  }

  function t(key) {
    return copy()[key] || COPY.en[key] || "";
  }

  function renderLog() {
    log.innerHTML = "";
    messages.forEach((m) => {
      const div = document.createElement("div");
      div.className = "fs-msg " + m.role;
      if (m.role === "bot") div.innerHTML = t(m.key);
      else div.textContent = m.text;
      log.appendChild(div);
    });
    requestAnimationFrame(() => {
      log.scrollTop = log.scrollHeight;
    });
  }

  function renderChips() {
    chips.innerHTML = "";
    copy().chips.forEach(({ label, q }) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "fs-chip";
      b.textContent = label;
      b.addEventListener("click", () => sendMessage(q));
      chips.appendChild(b);
    });
  }

  function updateChrome() {
    const c = copy();
    launcherLabel.textContent = c.launcher;
    launcher.setAttribute("aria-label", c.launcherAria);
    titleEl.textContent = c.title;
    statusEl.textContent = c.subtitle;
    input.placeholder = c.placeholder;
    sendBtn.textContent = c.send;
    closeBtn.setAttribute("aria-label", c.close);
    renderChips();
    renderLog();
  }

  function replyKey(text) {
    const t = text.toLowerCase();

    if (/\b(kit|tas darurat|emergency bag)\b/.test(t)) return "kit";
    if (/\b(emergenc|112|999|ambulance|ambulans|police|fire|darurat|pemadam)/.test(t))
      return "emergency";
    if (/\b(report|hazard|laporkan|lapor|pelaporan|bahaya)/.test(t))
      return "report";
    if (/\b(before|prepare|preparation|persiapan|sebelum|siaga|siap)/.test(t))
      return "before";
    if (/\b(during|while|saat|evacuat|evakuasi|mengungsi|water rising|air naik)/.test(t))
      return "during";
    if (/\b(after|cleanup|clean up|sesudah|setelah|bersih)/.test(t)) return "after";
    if (/\b(map|peta|lokasi|location)/.test(t)) return "map";
    if (/\b(trend|data|chart|grafik|rainfall|curah hujan)/.test(t)) return "trends";
    if (/\b(guide|panduan|safety|aman|checklist)/.test(t)) return "guide";
    if (/\b(about|team|who|duoform|arvello|maxi|tentang|tim)\b/.test(t))
      return "about";
    if (/\b(contact|email|github|instagram|kontak|hubungi)/.test(t))
      return "contact";
    if (/\b(thank|thanks|makasih|terima kasih)/.test(t)) return "thanks";
    if (/\b(help|bantu|bantuan)/.test(t)) return "help";
    if (/\b(hi|hello|hey|halo|hai|pagi|siang|malam)\b/.test(t))
      return "greeting";
    if (/\b(flood|banjir|water)/.test(t) || /\bair\b/.test(t)) return "during";
    return "fallback";
  }

  function sendMessage(raw) {
    const text = String(raw || "").trim();
    if (!text) return;

    messages.push({ role: "user", text });
    input.value = "";
    renderLog();

    const key = replyKey(text);
    window.setTimeout(() => {
      messages.push({ role: "bot", key });
      renderLog();
    }, 260);
  }

  function setOpen(open) {
    root.classList.toggle("is-open", open);
    launcher.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    panel.inert = !open;

    if (open) {
      requestAnimationFrame(() => {
        log.scrollTop = log.scrollHeight;
        input.focus();
      });
    } else {
      launcher.focus();
    }
  }

  launcher.addEventListener("click", () => {
    setOpen(!root.classList.contains("is-open"));
  });

  closeBtn.addEventListener("click", () => setOpen(false));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(input.value);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("is-open")) {
      setOpen(false);
    }
  });

  function refreshLang() {
    const next = readLang();
    if (next !== lang) lang = next;
    updateChrome();
  }

  window.addEventListener("flowsafe:lang", refreshLang);

  updateChrome();
})();
