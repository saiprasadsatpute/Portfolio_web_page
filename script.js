// Skills filter and live count
const filterButtons = document.querySelectorAll(".filter");
const skills = document.querySelectorAll(".skill");
const countEl = document.getElementById("skillCount");

function applyFilter(category) {
  let visible = 0;
  skills.forEach((skill) => {
    const show = category === "all" || skill.dataset.cat.split(" ").includes(category);
    skill.classList.toggle("hide", !show);
    if (show) visible += 1;
  });
  countEl.textContent = `Showing ${visible} skill${visible === 1 ? "" : "s"}`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    applyFilter(button.dataset.filter);
  });
});
applyFilter("all");

// Highlight the navigation item for the section currently in view.
const navItems = document.querySelectorAll(".nav-item[data-target]");
const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((item) => {
        item.classList.toggle("active", item.dataset.target === entry.target.id);
      });
    });
  }, { rootMargin: "-38% 0px -55% 0px" });
  sections.forEach((section) => navObserver.observe(section));
}

// Compact bottom-navigation menu.
const menuBtn = document.getElementById("menuBtn");
const sheet = document.getElementById("sheet");
function setMenu(open) {
  sheet.hidden = !open;
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  setMenu(sheet.hidden);
});
sheet.addEventListener("click", () => setMenu(false));
document.addEventListener("click", (event) => {
  if (!sheet.contains(event.target) && event.target !== menuBtn) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// Subtle section reveal; content remains visible if the browser lacks observer support.
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".section:not(.hero)").forEach((section) => {
    section.classList.add("reveal");
    revealObserver.observe(section);
  });
}
document.getElementById("year").textContent = new Date().getFullYear();
