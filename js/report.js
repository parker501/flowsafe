/* ============ helpers ============ */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s = "") =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
function timeAgo(iso) {
  const s = Math.max(1, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return t("just now");
  const m = s / 60;
  if (m < 60) return t("{m}m ago").replace("{m}", m | 0);
  const h = m / 60;
  if (h < 24) return t("{h}h ago").replace("{h}", h | 0);
  return t("{d}d ago").replace("{d}", (h / 24) | 0);
}
const t = (key) => (window.FlowSafeI18N ? window.FlowSafeI18N.t(key) : key);
let toastTimer;
function toast(msg, ok = true) {
  const t = $("#toast");
  t.textContent = msg;
  t.className = "toast show" + (ok ? "" : " err");
  clearTimeout(toastTimer);
  setTimeout(() => t.classList.remove("show"), 3200);
}

/* ============ "database" — localStorage (persists across refreshes) ============ */
/* Shared with home.html + floodmap.html so a report submitted here shows up on
   the live map and home feed. Older builds stored demo rows under a different
   key — that legacy key is explicitly discarded below. */
const STORE_KEY = "flowsafe_reports_id_v1";
try {
  localStorage.removeItem("flowwatch_reports");
} catch {}
const SEED = [
  {
    type: "Flooded road",
    severity: "critical",
    lat: -6.289,
    lng: 106.717,
    location: "Jl. Raya Ciputat, Tangerang Selatan",
    description:
      "Air setinggi lutut orang dewasa di depan pasar; dua mobil mogok di tengah jalan.",
    status: "verified",
    hoursAgo: 3,
  },
  {
    type: "Heavy rainfall",
    severity: "high",
    lat: -6.914,
    lng: 107.609,
    location: "Jl. Buah Batu, Bandung",
    description:
      "Hujan deras lebih dari satu jam, saluran air di pinggir jalan mulai meluap.",
    status: "verified",
    hoursAgo: 5,
  },
  {
    type: "Blocked drain",
    severity: "moderate",
    lat: -6.993,
    lng: 110.421,
    location: "Jl. Pemuda, Semarang",
    description:
      "Drainase tersumbat sampah dan daun; air menggenang di sisi jalan.",
    status: "pending",
    hoursAgo: 7,
  },
  {
    type: "Property flooding",
    severity: "moderate",
    lat: -7.262,
    lng: 112.748,
    location: "Jl. Raya Darmo, Surabaya",
    description:
      "Air merembes masuk ke toko di lantai dasar setinggi mata kaki.",
    status: "pending",
    hoursAgo: 10,
  },
  {
    type: "Flooded road",
    severity: "high",
    lat: -2.976,
    lng: 104.752,
    location: "Jl. Kapten A. Rivai, Palembang",
    description:
      "Air dari Sungai Musi merendam badan jalan di depan rumah sakit; hanya satu lajur yang bisa dilewati.",
    status: "rejected",
    hoursAgo: 26,
  },
  {
    type: "Other",
    severity: "low",
    lat: -5.141,
    lng: 119.432,
    location: "Jl. Perintis Kemerdekaan, Makassar",
    description:
      "Genangan tipis di bahu jalan, masih bisa dilewati dengan hati-hati.",
    status: "verified",
    hoursAgo: 20,
  },
];
function loadReports() {
  let saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
  if (!Array.isArray(saved)) {
    const now = Date.now();
    saved = SEED.map((r) => ({
      ...r,
      photo: null,
      created_at: new Date(now - r.hoursAgo * 3600e3).toISOString(),
    }));
    localStorage.setItem(STORE_KEY, JSON.stringify(saved));
  }
  return saved.sort((a, b) => b.created_at.localeCompare(a.created_at));
}
const saveAll = (list) => localStorage.setItem(STORE_KEY, JSON.stringify(list));

/* ============ map ============ */
/* Same Indonesia-wide starting view as the home and flood map pages. */
const ID_CENTER = [-2.3, 117.6];
const map = L.map("map", {
  zoomControl: false,
  scrollWheelZoom: false,
}).setView(ID_CENTER, 4);
L.control.zoom({ position: "bottomright" }).addTo(map);
/* Esri World Dark Gray — free, no API key, and truly monochrome.
   (CARTO dark_all started returning "API KEY REQUIRED" tiles.) */
L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
  {
    maxZoom: 16,
    attribution:
      "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, FAO, NOAA, USGS",
  },
).addTo(map);

/* Popups stay put: Leaflet's default autoPan slides the whole map when a
   popup would cross an edge. Keep the map fixed and nudge the popup instead. */
const POPUP_OPTS = { autoPan: false, maxWidth: 300 };

function clampPopup(e) {
  const popup = e.popup;
  const el = popup.getElement();
  if (!el) return;

  if (!popup._baseOffset) {
    const o = popup.options.offset || [0, 7];
    popup._baseOffset = L.point(
      o[0] !== undefined ? o[0] : o.x,
      o[1] !== undefined ? o[1] : o.y,
    );
  }
  popup.options.offset = L.point(popup._baseOffset.x, popup._baseOffset.y);
  popup._updatePosition();

  const tip = el.querySelector(".leaflet-popup-tip-container");
  el.style.marginLeft = "0px";
  if (tip) {
    tip.style.marginLeft = "";
    tip.style.display = "";
  }

  const m = map.getContainer().getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const pad = 8;
  let dx = 0,
    dy = 0;
  if (r.right > m.right - pad) dx = m.right - pad - r.right;
  if (r.left + dx < m.left + pad) dx = m.left + pad - r.left;
  if (r.bottom > m.bottom - pad) dy = m.bottom - pad - r.bottom;
  if (r.top + dy < m.top + pad) dy = m.top + pad - r.top;

  /* vertical nudges go through the popup offset — Leaflet sets an inline
     `bottom`, so margin-top has no effect */
  if (dy) {
    popup.options.offset = L.point(popup._baseOffset.x, popup._baseOffset.y + dy);
    popup._updatePosition();
    if (tip) tip.style.display = "none";
  }

  if (dx) {
    el.style.marginLeft = dx + "px";
    if (tip) tip.style.marginLeft = -20 - dx + "px";
  }
}
map.on("popupopen", clampPopup);

const pins = L.layerGroup().addTo(map);
let selected = null; // must pin a location before submitting
let targetMarker = null;

const pinIcon = (sev) =>
  L.divIcon({
    className: "",
    html: `<div class="pin ${sev}"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

function renderPins() {
  pins.clearLayers();
  loadReports().forEach((r) => {
    const img = r.photo ? `<img src="${r.photo}" alt="">` : "";
    L.marker([r.lat, r.lng], {
      icon: pinIcon(r.severity + (r.status === "rejected" ? " rejected" : "")),
    }).addTo(pins)
      .bindPopup(`<h5>${esc(t(r.type))} — ${esc(t(r.severity))} · ${esc(t(r.status))}</h5>
        <p>${esc(r.description || t("No description"))}</p>
        <small>${esc(r.location || "")} · ${timeAgo(r.created_at)}</small>${img}`, POPUP_OPTS);
  });
}

/* map click → pin your report location (+ reverse geocode the address) */
map.on("click", async (e) => {
  selected = {
    lat: +e.latlng.lat.toFixed(5),
    lng: +e.latlng.lng.toFixed(5),
    name: null,
  };
  $("#coordLine").textContent = `lat ${selected.lat}, lng ${selected.lng}`;
  $("#mapHint").style.display = "none";
  if (targetMarker) map.removeLayer(targetMarker);
  targetMarker = L.marker([selected.lat, selected.lng], {
    interactive: false,
    icon: L.divIcon({
      className: "",
      html: '<div class="target"></div>',
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    }),
  }).addTo(map);
  $("#locText").textContent = t("Looking up address…");
  /* keep a handle on this pin: the visitor may submit or drop a new pin
     before the geocoder answers, and a late reply must not overwrite it */
  const sel = selected;
  let name = t("Pinned location");
  try {
    const j = await (
      await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=14&lat=${sel.lat}&lon=${sel.lng}`,
      )
    ).json();
    const a = (j && j.address) || {};
    name =
      [
        a.suburb || a.neighbourhood || a.village,
        a.city || a.town || a.county,
        a.country,
      ]
        .filter(Boolean)
        .slice(0, 2)
        .join(", ") || t("Pinned location");
  } catch {
    /* offline / rate-limited — keep the coordinate fallback */
  }
  if (selected !== sel) return;
  sel.name = name;
  $("#locText").textContent = sel.name;
});

/* GPS button */
$("#useGps").onclick = () => {
  if (!navigator.geolocation)
    return toast(t("Geolocation not supported in this browser"), false);
  navigator.geolocation.getCurrentPosition(
    (p) => {
      selected = {
        lat: +p.coords.latitude.toFixed(5),
        lng: +p.coords.longitude.toFixed(5),
        name: null,
      };
      map.flyTo([selected.lat, selected.lng], 14);
      $("#coordLine").textContent = `lat ${selected.lat}, lng ${selected.lng}`;
      if (targetMarker) map.removeLayer(targetMarker);
      targetMarker = L.marker([selected.lat, selected.lng], {
        interactive: false,
        icon: L.divIcon({
          className: "",
          html: '<div class="target"></div>',
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        }),
      }).addTo(map);
      $("#locText").textContent = `${selected.lat}, ${selected.lng}`;
      toast(t("Location captured from GPS"));
    },
    () => toast(t("Couldn't get your location — click the map instead"), false),
  );
};

/* ============ photo upload (optional, auto-downscaled so localStorage never overflows) ============ */
let photoData = null;
$("#photo").addEventListener("change", (e) => {
  const f = e.target.files[0];
  if (!f) return;
  if (!["image/jpeg", "image/png"].includes(f.type))
    return toast(t("Only JPG or PNG allowed"), false);
  if (f.size > 5 * 1024 * 1024)
    return toast(t("Photo is larger than 5 MB"), false);
  const img = new Image();
  img.onload = () => {
    const max = 640,
      scale = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = img.width * scale;
    c.height = img.height * scale;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    photoData = c.toDataURL("image/jpeg", 0.72);
    $("#photoThumb").src = photoData;
    $("#photoPrev").style.display = "block";
    toast(t("Photo attached"));
  };
  img.src = URL.createObjectURL(f);
});
$("#photoRemove").onclick = () => {
  photoData = null;
  $("#photo").value = "";
  $("#photoPrev").style.display = "none";
};

/* ============ form ============ */
$("#desc").addEventListener(
  "input",
  (e) => ($("#charCount").textContent = `${e.target.value.length} / 500`),
);
$("#reportForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!selected)
    return toast(t("Pin your location on the map first (or use GPS)"), false);
  const fd = new FormData(e.target);
const list = loadReports();
  list.unshift({
    type: fd.get("type"),
    severity: fd.get("severity"),
    lat: selected.lat,
    lng: selected.lng,
    location: selected.name || `${selected.lat}, ${selected.lng}`,
    description: ($("#desc").value || "").trim(),
    photo: photoData,
    status: "pending",
    created_at: new Date().toISOString(),
  });
  saveAll(list);

  /* future upgrade idea: add a community verification flag here */

  e.target.reset();
  photoData = null;
  $("#photoPrev").style.display = "none";
  $("#charCount").textContent = "0 / 500";
  $("#coordLine").textContent = t(
    "Click anywhere on the map to drop the pin →",
  );
  $("#locText").textContent = t("No location selected yet");
  if (targetMarker) {
    map.removeLayer(targetMarker);
    targetMarker = null;
  }
  selected = null;
  $("#submitBtn").disabled = true;

  renderPins();
  renderFeed();
  renderStats();
  toast(t("Report submitted — pending review. Thank you!"));
});

/* submit stays disabled until a location is pinned — forces good data */
const syncSubmit = () => ($("#submitBtn").disabled = !selected);
$("#useGps").addEventListener("click", syncSubmit);
document.querySelector("#map").addEventListener("click", syncSubmit);

/* ============ feed + moderation (verify / reject) ============ */
function renderStats() {
  const reps = loadReports();
  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  set("stTotal", reps.length);
  set("stPending", reps.filter((r) => r.status === "pending").length);
  set("stVerified", reps.filter((r) => r.status === "verified").length);
  set("stCritical", reps.filter((r) => r.severity === "critical").length);
}
function renderFeed() {
  const reps = loadReports().slice(0, 9);
  $("#feed").innerHTML =
    reps
      .map(
        (r) => `
    <article class="rep">
      ${r.photo ? `<img class="ph" src="${r.photo}" alt="">` : ""}
      <div class="body">
        <div class="rep-top"><i class="dot ${esc(r.severity)}"></i><h4>${esc(t(r.type))}</h4>
          <span class="badge ${r.status === "verified" ? "v" : r.status === "rejected" ? "r" : ""}">${esc(t(r.status))}</span></div>
        <p class="rep-loc">${esc(r.location || t("Unknown location"))} · ${timeAgo(r.created_at)}</p>
        <p class="rep-desc">${esc(r.description || t("No description"))}</p>
        ${
          r.status === "pending"
            ? `
        <div class="rep-actions">
          <button class="btn ghost tiny" data-act="verify" data-id="${r.id ?? r.created_at}">${t("✓ Verify")}</button>
          <button class="btn ghost tiny" data-act="reject" data-id="${r.id ?? r.created_at}">${t("✕ Reject")}</button>
        </div>`
            : ""
        }
      </div>
    </article>`,
      )
      .join("") ||
    `<div class="empty">${t("No reports yet — your report could be the first.")}</div>`;
}
/* one click-handler for all verify/reject buttons (event delegation) */
$("#feed").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const key = btn.dataset.id,
    act = btn.dataset.act;
  const list = loadReports();
  const r = list.find((x) => (x.id ?? x.created_at) === key);
  if (!r) return;
  r.status = act === "verify" ? "verified" : "rejected";
  saveAll(list);
  renderPins();
  renderFeed();
  renderStats();
  toast(
    act === "verify"
      ? t("Report verified — now visible as trusted")
      : t("Report rejected"),
    act === "verify",
  );
});

/* ============ hero rain (same as homepage) ============ */
(() => {
  const cv = $("#rain"),
    ctx = cv.getContext("2d");
  let W, H, drops;
  const resize = () => {
    W = cv.width = cv.offsetWidth;
    H = cv.height = cv.offsetHeight;
    drops = Array.from({ length: Math.min(170, W / 8) }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      len: 10 + Math.random() * 16,
      sp: 5 + Math.random() * 8,
      a: 0.05 + Math.random() * 0.18,
    }));
  };
  resize();
  addEventListener("resize", resize);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  (function loop() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (const d of drops) {
      ctx.strokeStyle = `rgba(255,255,255,${d.a})`;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 1.5, d.y + d.len);
      ctx.stroke();
      d.y += d.sp;
      d.x -= 0.6;
      if (d.y > H) {
        d.y = -d.len;
        d.x = Math.random() * W;
      }
    }
    requestAnimationFrame(loop);
  })();
})();

/* ============ boot ============ */
renderPins();
renderFeed();
renderStats();

/* re-render language-sensitive bits when the shared pill changes */
window.addEventListener("flowsafe:lang", () => {
  renderPins();
  renderFeed();
  renderStats();
});

/* language switching lives in js/i18n.js so the choice follows the visitor
   across every FlowSafe page */
