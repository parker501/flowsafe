/* ============ helpers ============ */
const $ = (s, el = document) => el.querySelector(s);
const t = (key, fallback) =>
  window.FlowSafeI18N ? window.FlowSafeI18N.t(key) : fallback ?? key;

/* ============ hero rain (same as every FlowSafe page) ============ */
(() => {
  const cv = $("#rain"),
    ctx = cv.getContext("2d");
  let W, H, drops;
  const resize = () => {
    W = cv.width = cv.offsetWidth;
    H = cv.height = cv.offsetHeight;
    drops = Array.from({ length: Math.min(150, W / 9) }, () => ({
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

/* ============ interactive emergency-kit checklist (persists in localStorage) ============ */
const KIT_ITEMS = [
  "Drinking water (3 days)",
  "Non-perishable food",
  "Flashlight + spare batteries",
  "First-aid kit",
  "Power bank + cables",
  "Portable radio",
  "Medication for the family",
  "Documents in a waterproof bag",
  "Whistle to signal for help",
  "Cash in small notes",
  "Spare clothes & shoes",
  "Baby / elderly needs if any",
];
const KIT_KEY = "flowsafe_kit";
const done = new Set(JSON.parse(localStorage.getItem(KIT_KEY) || "[]"));

function renderKit() {
  $("#kitGrid").innerHTML = KIT_ITEMS.map(
    (it) => `
    <label class="${done.has(it) ? "has-check" : ""}"><input type="checkbox" data-it="${it}" ${done.has(it) ? "checked" : ""}><span>${t(it, it)}</span></label>
  `,
  ).join("");
  const total = KIT_ITEMS.length;
  $("#kitBar").style.width = (done.size / total) * 100 + "%";
  $("#kitDone").textContent =
    done.size === total
      ? t("Kit complete — you're the person neighbors will thank later.")
      : t(
          "{n} of {total} packed — your progress saves automatically in this browser.",
          `${done.size} of ${total} packed — your progress saves automatically in this browser.`,
        )
          .replace("{n}", done.size)
          .replace("{total}", total);
}
$("#kitGrid").addEventListener("change", (e) => {
  const it = e.target.dataset.it;
  e.target.checked ? done.add(it) : done.delete(it);
  localStorage.setItem(KIT_KEY, JSON.stringify([...done]));
  renderKit();
});
/* Print ONLY the items you ticked — normal weight, never bold — on one
   clean sheet, then clean up the print-only flags when the dialog closes.
   The style guard makes the button self-contained even if an older stylesheet
   is still cached by the browser. */
const KIT_TICK_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 8.5l3 3 6-7' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";

function ensurePrintGuard() {
  if (document.getElementById("kitPrintGuard")) return;
  const s = document.createElement("style");
  s.id = "kitPrintGuard";
  s.textContent = `@media print {
    body.print-kit-only .guide { display: none !important; }
    body.print-kit-only #before.reveal { display: block !important; opacity: 1 !important; }
    body.print-kit-only #before .guide-head,
    body.print-kit-only #before .cards > :not(.kit),
    body.print-kit-only .kit-bar,
    body.print-kit-only .kit-done { display: none !important; }
    body.print-kit-only #before .cards,
    body.print-kit-only .kit { display: block !important; }
    body.print-kit-only .kit-grid { display: grid !important; grid-template-columns: repeat(2, 1fr) !important; }
    body.print-kit-only .kit-grid label.has-check { display: flex !important; color: #000 !important; background: #fff !important; font-weight: 400 !important; }
    body.print-kit-only .kit-grid label:not(.has-check) { display: none !important; }
    body.print-kit-only .kit-grid label.has-check span,
    body.print-kit-only .kit-grid input:checked + span { font-weight: 400 !important; }
    body.print-kit-only .kit-grid input {
      display: inline-block !important; width: 15px !important; height: 15px !important;
      -webkit-appearance: none; appearance: none; border: 1.5px solid #000; background: #fff;
    }
    body.print-kit-only .kit-grid input:checked {
      background-color: #000;
      background-image: url("${KIT_TICK_SVG}");
      background-position: center; background-size: 12px 12px; background-repeat: no-repeat;
    }
    body.print-kit-only .kit-none { display: none; }
    body.print-kit-only.no-kit-selected .kit-none { display: block !important; color: #000 !important; }
  }`;
  document.head.appendChild(s);
}

$("#printBtn").onclick = () => {
  ensurePrintGuard();
  /* Also sync has-check straight from the checkbox state, in case anything
     outside renderKit changed a checkbox before printing. */
  $("#kitGrid")
    .querySelectorAll("label")
    .forEach((l) => l.classList.toggle("has-check", l.querySelector("input").checked));
  document.body.classList.toggle("no-kit-selected", done.size === 0);
  document.body.classList.add("print-kit-only");
  const cleanup = () => {
    document.body.classList.remove("print-kit-only", "no-kit-selected");
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  window.print();
};
renderKit();
window.addEventListener("flowsafe:lang", renderKit);

/* ============ reveal-on-scroll ============ */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
