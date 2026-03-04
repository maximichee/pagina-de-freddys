const slides = document.querySelectorAll(".slide");
let index = 0;

const dotsContainer = document.querySelector(".dots");

slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
        index = i;
        showSlide(index);
    });

    dotsContainer.appendChild(dot);
});

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");

    document.querySelectorAll(".dot").forEach((dot, indexDot) => {
        dot.classList.toggle("active", indexDot === i);
    });
}

setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
}, 4000);

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

const categories = document.getElementById("categories");
const leftArrow = document.querySelector(".cat-arrow.left");
const rightArrow = document.querySelector(".cat-arrow.right");

leftArrow.addEventListener("click", () => {
    categories.scrollBy({ left: -250, behavior: "smooth" });
});

rightArrow.addEventListener("click", () => {
    categories.scrollBy({ left: 250, behavior: "smooth" });
});

/* ========================= */
/* DROPDOWN MENU */
/* ========================= */

const menuToggle = document.getElementById("menuToggle");
const sideMenu = document.getElementById("sideMenu");
const overlay = document.getElementById("menuOverlay");

menuToggle.addEventListener("click", () => {
    sideMenu.classList.toggle("open");
    overlay.classList.toggle("active");
    menuToggle.classList.toggle("active");
});

overlay.addEventListener("click", () => {
    sideMenu.classList.remove("open");
    overlay.classList.remove("active");
    menuToggle.classList.remove("active");
});

const categoryButtons = document.querySelectorAll(".categories button");

categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        categoryButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
    });
});

document.querySelectorAll(".menu-card").forEach(card => {
  const nombre = card.querySelector("h3")?.textContent;

  if(nombre){
    const id = nombre
      .toLowerCase()
      .replace(/ /g, "-")
      .replace(/[^\w-]+/g, "");

    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
      window.location.href = `producto.html?id=${id}`;
    });
  }
});