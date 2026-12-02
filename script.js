/* =========================================
   GLOBAL & INTERACTIVE SCRIPTS (ALL PAGES)
   ========================================= */

function updateClock() {
  const el = document.getElementById("clock");
  if (el) el.textContent = new Date().toLocaleTimeString("en-MY");
}
updateClock();
setInterval(updateClock, 1000);

const greet = document.getElementById("greeting");
if (greet) {
  const h = new Date().getHours();
  greet.textContent = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

const upd = document.getElementById("updated");
if (upd) upd.textContent = new Date(document.lastModified).toLocaleDateString("en-GB");

const root = document.documentElement;
try { if (localStorage.getItem("theme") === "dark") root.dataset.theme = "dark"; } catch (e) {}
document.getElementById("themeBtn")?.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

try { if (localStorage.getItem("textOnly") === "1") document.body.classList.add("text-only"); } catch (e) {}
document.getElementById("textBtn")?.addEventListener("click", () => {
  const on = document.body.classList.toggle("text-only");
  try { localStorage.setItem("textOnly", on ? "1" : "0"); } catch (e) {}
});

const toast = document.getElementById("toast");
if (toast) {
  setTimeout(() => toast.classList.add("show"), 500);
  setTimeout(() => toast.classList.remove("show"), 3800);
}

const bar = document.getElementById("progress"), topBtn = document.getElementById("topbtn");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
  if (topBtn) topBtn.style.display = scrollY > 400 ? "block" : "none";
});
topBtn?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll("main section:not(.hero)").forEach(s => { s.classList.add("reveal"); io.observe(s); });
document.querySelectorAll(".pop-item").forEach((el, idx) => {
  el.style.transitionDelay = (idx % 6) * 80 + "ms";
  io.observe(el);
});

// Biodata hobby card flip
document.querySelectorAll(".hobby-cards li").forEach(function (li) {
  function flip() { li.setAttribute("aria-pressed", li.classList.toggle("flipped")); }
  li.addEventListener("click", flip);
  li.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
  });
});

// Lightbox for Education, Family & Gallery
const lb = document.getElementById("lightbox");
document.querySelectorAll(".school-btn").forEach(function (b) {
  b.addEventListener("click", function () {
    if (!lb) return;
    lb.querySelector("img").src = b.dataset.img;
    lb.querySelector("img").alt = b.dataset.caption;
    const cap = document.getElementById("lbcap");
    if (cap) cap.textContent = b.dataset.caption;
    lb.classList.add("open");
  });
});
document.querySelectorAll(".frames img, .grid img").forEach(img => {
  img.addEventListener("click", () => {
    if (!lb) return;
    lb.querySelector("img").src = img.src;
    const cap = document.getElementById("lbcap");
    if (cap) cap.textContent = img.alt || "";
    lb.classList.add("open");
  });
});
lb?.addEventListener("click", () => lb.classList.remove("open"));

// Gallery background music toggle
const bgm = document.getElementById("bgm"), mus = document.getElementById("music");
mus?.addEventListener("click", () => {
  if (!bgm) return;
  if (bgm.paused) { bgm.play(); mus.textContent = "♪ Music: ON"; }
  else { bgm.pause(); mus.textContent = "♪ Music: OFF"; }
});

// Sitemap live search filter
document.getElementById("search")?.addEventListener("input", e => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll("#sitemap li").forEach(li => {
    li.style.display = li.textContent.toLowerCase().includes(q) ? "" : "none";
  });
});

// Smooth page exit transition
document.querySelectorAll('a[href$=".html"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = this.getAttribute('href');
    if (!target || this.target === '_blank') return;
    e.preventDefault();
    document.body.classList.add('page-exit');
    setTimeout(() => { window.location.href = target; }, 240);
  });
});

// Looping typewriter effect (index.html)
const textToType = "Najiy Badhrul Bin Ismail";
const typeEl = document.getElementById("typewriter");
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typeEl) return;

  if (!isDeleting) {
    typeEl.textContent = textToType.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === textToType.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2000);
      return;
    }
    setTimeout(typeEffect, 90);
  } else {
    typeEl.textContent = textToType.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      setTimeout(typeEffect, 500);
      return;
    }
    setTimeout(typeEffect, 45);
  }
}

setTimeout(typeEffect, 450);
