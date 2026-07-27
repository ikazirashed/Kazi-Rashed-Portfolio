const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const backTop = document.getElementById("backTop");
const progressBar = document.getElementById("progressBar");

menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-links a")];

const setActiveNav = () => {
  const y = window.scrollY + 130;
  let current = sections[0]?.id || "home";
  sections.forEach(section => {
    if (y >= section.offsetTop) current = section.id;
  });
  navItems.forEach(item => {
    item.classList.toggle("active", item.getAttribute("href") === `#${current}`);
  });
};

const updateScrollUI = () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${height > 0 ? (scrollTop / height) * 100 : 0}%`;
  backTop.classList.toggle("show", scrollTop > 550);
  setActiveNav();
};

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

// Subtle network-node hover interaction.
document.querySelectorAll(".tech-node").forEach(node => {
  node.addEventListener("mouseenter", () => node.style.boxShadow = "0 0 32px rgba(33,212,238,.22)");
  node.addEventListener("mouseleave", () => node.style.boxShadow = "0 0 25px rgba(33,212,238,.06)");
});
