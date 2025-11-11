/* ===== Helpers ===== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ===== Active year in footer ===== */
$("#year").textContent = new Date().getFullYear();

/* ===== Mobile nav toggle ===== */
const nav = $("#nav");
const navToggle = $(".nav-toggle");
navToggle?.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("open");
});

/* ===== Scroll progress bar ===== */
const bar = $(".progress .bar");
const updateProgress = () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
  bar.style.width = `${Math.min(100, scrolled * 100)}%`;
};
document.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

/* ===== Reveal on scroll ===== */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

$$(".reveal").forEach(el => io.observe(el));

/* ===== Smooth section link highlighting ===== */
const sections = $$("section[id]");
const navLinks = $$("#nav a");
const sectionIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute("id");
      navLinks.forEach(a => {
        a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
      });
    }
  });
}, { threshold: 0.6 });
sections.forEach(s => sectionIO.observe(s));

/* ===== Parallax drift for hero cubes (lightweight) ===== */
const drift = (e) => {
  const { innerWidth:w, innerHeight:h } = window;
  const x = (e.clientX / w - 0.5) * 20;
  const y = (e.clientY / h - 0.5) * 20;
  $$(".cube--float").forEach((c, i) => {
    c.style.transform = `translate3d(${x*(i+1)}px, ${y*(i+1)}px, 0)`;
  });
};
window.addEventListener("mousemove", drift);

/* ===== Subtle 3D tilt on cards via pointer position ===== */
$$(".tilt").forEach(card => {
  let raf = null;
  const onMove = (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (py - 0.5) * -8;
    const ry = (px - 0.5) * 8;
    if (!raf) {
      raf = requestAnimationFrame(() => {
        card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
        raf = null;
      });
    }
  };
  const reset = () => { card.style.transform = ""; };
  card.addEventListener("pointermove", onMove);
  card.addEventListener("pointerleave", reset);
});

/* ===== Button ripple (interactive micro-animation) ===== */
$$(".btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const r = document.createElement("span");
    r.className = "ripple";
    const rect = btn.getBoundingClientRect();
    r.style.left = `${e.clientX - rect.left}px`;
    r.style.top = `${e.clientY - rect.top}px`;
    btn.appendChild(r);
    setTimeout(() => r.remove(), 600);
  });
});

/* ===== Contact form (demo handling) ===== */
$(".contact__form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.currentTarget));
  alert(`Thanks ${data.name}! I’ll reply to ${data.email} soon.`);
  e.currentTarget.reset();
});
