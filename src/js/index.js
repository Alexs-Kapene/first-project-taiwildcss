const menu = document.querySelector(".mobile-menu");
const btn = document.querySelector(".menu-btn");

btn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

// document.addEventListener("click", () => {
//   menu.classList.add("hidden");
// });

// menu.addEventListener("click", (e) => {
//   e.stopPropagation();
// });
