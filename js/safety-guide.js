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
$("#printBtn").onclick = () => window.print();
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
