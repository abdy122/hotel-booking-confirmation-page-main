const menuBtn = document.querySelector(".hamburgerBtn");
const navLinks = document.querySelector(".ul-container ul");
const menuImg = document.querySelector(".hamburgerBtn img");
const bottom = document.querySelector(".bottom");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  if (navLinks.classList.contains("show")) {
    menuImg.setAttribute("src", "assets/images/icon-close.svg");
    bottom.classList.add("show");
    document.body.style.overflow = "hidden";
  } else {
    menuImg.setAttribute("src", "assets/images/icon-menu.svg");
    bottom.classList.remove("show");
    document.body.style.overflow = "auto";
  }
});
