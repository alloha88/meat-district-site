// Появление элементов при скролле
const items = document.querySelectorAll(".card, .page-hero-inner, h2, .menu-list, .footer, .feature, .review, .cta, .gallery img, .sticky-order");


const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("inview");
  });
}, { threshold: 0.12 });

items.forEach(el => {
  el.classList.add("reveal");
  io.observe(el);
});


// Лёгкий параллакс фона
window.addEventListener("scroll", () => {
  const scrolled = window.scrollY;
  document.body.style.backgroundPosition = `center ${scrolled * 0.08}px`;
});

// sticky появляется после скролла
const sticky = document.querySelector(".sticky-order");
if (sticky) {
  const toggleSticky = () => {
    if (window.scrollY > 260) sticky.classList.add("show");
    else sticky.classList.remove("show");
  };
  toggleSticky();
  window.addEventListener("scroll", toggleSticky);
}

// подсветка активной ссылки меню по текущей странице
const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach(a => {
  const href = a.getAttribute("href");
  if (href === current) a.classList.add("active");
});





// Бургер-меню (mobile)
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const backdrop = document.getElementById("backdrop");

function openMenu() {
  if (!burger || !nav || !backdrop) return;
  burger.classList.add("open");
  nav.classList.add("open");
  backdrop.classList.add("show");
  burger.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  if (!burger || !nav || !backdrop) return;
  burger.classList.remove("open");
  nav.classList.remove("open");
  backdrop.classList.remove("show");
  burger.setAttribute("aria-expanded", "false");
}

if (burger && nav && backdrop) {
  burger.addEventListener("click", () => {
    nav.classList.contains("open") ? closeMenu() : openMenu();
  });

  backdrop.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  // Закрывать меню после клика по ссылке
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
}
