const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(opened));
    menuButton.textContent = opened ? "×" : "☰";
  });
}
document.querySelectorAll(".branch-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const section = document.getElementById(button.dataset.target);
    const collapsed = section.classList.toggle("is-collapsed");
    button.setAttribute("aria-expanded", String(!collapsed));
    button.innerHTML = collapsed ? 'Tazama familia yake <span>+</span>' : 'Funga familia yake <span>−</span>';
  });
});
const expand = document.getElementById("expandAll");
const collapse = document.getElementById("collapseAll");
function setBranches(open) {
  document.querySelectorAll(".branch-section").forEach(section => section.classList.toggle("is-collapsed", !open));
  document.querySelectorAll(".branch-toggle").forEach(button => {
    button.setAttribute("aria-expanded", String(open));
    button.innerHTML = open ? 'Tazama familia yake <span>−</span>' : 'Tazama familia yake <span>+</span>';
  });
}
if (expand) expand.addEventListener("click", () => setBranches(true));
if (collapse) collapse.addEventListener("click", () => setBranches(false));
document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());
document.querySelectorAll(".open-branch").forEach(button => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.dataset.branch);
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    panel.hidden = isOpen;
    button.innerHTML = isOpen ? 'Fungua tawi <span>＋</span>' : 'Funga tawi <span>−</span>';
  });
});
