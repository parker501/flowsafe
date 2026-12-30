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

/* ============ book cards: turn the page ============ */
/* Desktop hover is pure CSS (js) — see css/about_us.css. Here we handle the
   click / tap / keyboard toggle, keep only one card open at a time, and
   build the pager dots for the phone "shelf" layout. */
(() => {
  const shelf = document.querySelector(".personality-section .loves");
  const cards = shelf ? [...shelf.querySelectorAll(".love")] : [];
  if (!cards.length) return;

  function setOpen(card, open) {
    card.classList.toggle("open", open);
    card.setAttribute("aria-expanded", String(open));
  }

  function flip(card) {
    const next = !card.classList.contains("open");
    cards.forEach((c) => {
      if (c !== card) setOpen(c, false);
    });
    setOpen(card, next);
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => flip(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flip(card);
      }
    });
  });

  /* ---------- phone shelf pager dots ---------- */
  const dotsBox = document.createElement("div");
  dotsBox.className = "love-dots";
  const dots = cards.map((card, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "love-dot";
    const title = card.querySelector("h3");
    dot.setAttribute(
      "aria-label",
      "Show cover: " + (title ? title.textContent : i + 1),
    );
    dot.addEventListener("click", () => {
      card.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    });
    dotsBox.appendChild(dot);
    return dot;
  });
  shelf.insertAdjacentElement("afterend", dotsBox);

  /* which cover is centred in the shelf right now? */
  function syncDots() {
    const box = shelf.getBoundingClientRect();
    const mid = box.left + box.width / 2;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((card, i) => {
      const r = card.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    dots.forEach((dot, i) => dot.classList.toggle("is-on", i === best));
  }

  let raf = 0;
  shelf.addEventListener(
    "scroll",
    () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        syncDots();
      });
    },
    { passive: true },
  );
  addEventListener("resize", syncDots);
  syncDots();
})();
