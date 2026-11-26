/* ============ helpers ============ */
const $ = (s, el = document) => el.querySelector(s);

/* ============ hero rain (same as the other pages) ============ */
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

/* ============ reveal-on-scroll (this page's little extra) ============ */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------------- language ---------------- */
/* The compact EN / ID switch lives in js/i18n.js, shared by every page. */

/* ============ book cards: tap turns the page (touch devices) ============ */
/* on desktop the turn is pure CSS :hover — phones get a tap toggle instead */
if (matchMedia("(hover: none)").matches) {
  document.querySelectorAll(".personality-section .love").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("open"));
  });
}
