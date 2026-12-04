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

// TWO CARD MAIN INTERACTIVITY
const firstCard = document.querySelector(".first-card");
const secondCard = document.querySelector(".second-card");
const hoverButton = document.querySelector(".button-hover");

function buttonHover() {
  hoverButton.addEventListener("mouseenter", () => {
    firstCard.style.transform = "rotate(0deg)";
    secondCard.style.transform = "rotate(0deg)";
    console.log("cursor masuk dalam elemen");
  });

  hoverButton.addEventListener("mouseleave", () => {
    firstCard.style.transform = "rotate(5deg)";
    secondCard.style.transform = "rotate(-3deg)";
    console.log("cursor keluar dalam elemen");
  });
}
buttonHover();
