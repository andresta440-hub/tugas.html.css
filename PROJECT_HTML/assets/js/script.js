// =========================
// Navbar animasi muncul
// =========================
const navbar = document.querySelector('.navbar');

function checkNavbar() {
  // Navbar muncul jika scroll > 50 atau halaman pendek
  if (window.scrollY > 50 || document.body.scrollHeight <= window.innerHeight) {
    navbar.classList.add('show');
  } else {
    navbar.classList.remove('show');
  }
}

// Event scroll & load
window.addEventListener('scroll', checkNavbar);
window.addEventListener('load', checkNavbar);

// =========================
// Animasi cards & sections (parallax/fade-in)
// =========================
const cards = document.querySelectorAll(".card");
const faders = document.querySelectorAll(".fade-section, .parallax, .fade-item");

const appearOptions = { threshold: 0.2 };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    observer.unobserve(entry.target);
  });
}, appearOptions);

cards.forEach(card => appearOnScroll.observe(card));
faders.forEach(fader => appearOnScroll.observe(fader));

// =========================
// Booking notification
// =========================
const form = document.getElementById("bookingForm");
const notif = document.getElementById("notification");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    notif.classList.add("show");
    this.reset();
    setTimeout(() => notif.classList.remove("show"), 3000);
  });
}

// =========================
// Parallax Effect for Banner
// =========================
const bannerImg = document.querySelector(".banner img");
if (bannerImg) {
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    bannerImg.style.transform = `translateY(${scrollY * 0.3}px)`;
  });
}

// =========================
// 3D Tilt Hover on Cards
// =========================
cards.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 6;
    const rotateY = ((x - centerX) / centerX) * -6;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0) scale(1)";
  });
});

// =========================
// Animasi card muncul (seluruh card bergerak, bukan hanya gambar)
// =========================
cards.forEach(card => {
  card.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
});
