//header scroll blur
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("backdrop-blur-sm", "bg-darkWne/9");
  } else {
    navbar.classList.remove("backdrop-blur-sm", "bg-darkWne/9");
  }
});

// Close menu on scroll and outside click
const menuToggle = document.getElementById("toggle-menu");
const menu = document.querySelector(".ham");

window.addEventListener("scroll", () => {
  if (menuToggle.checked) {
    menuToggle.checked = false;
  }
});

document.addEventListener("click", (event) => {
  const isClickInsideMenu = menu.contains(event.target);
  const isClickOnToggle =
    event.target === menuToggle ||
    event.target.closest("label[for='toggle-menu']");

  if (!isClickInsideMenu && !isClickOnToggle && menuToggle.checked) {
    menuToggle.checked = false;
  }
});

//duplicate carousel images
const carousel = document.getElementById("carousel");

const images = Array.from(carousel.children);

images.forEach((img) => {
  const clone = img.cloneNode(true);
  carousel.appendChild(clone);
});

//carousel touvh features
const carousell = document.querySelector(".animate-slide");

if (carousell) {
  ["mousedown", "touchstart"].forEach((evt) => {
    carousell.addEventListener(evt, () => {
      carousell.style.animationPlayState = "paused";
    });
  });

  ["mouseup", "touchend", "touchcancel"].forEach((evt) => {
    carousell.addEventListener(evt, () => {
      carousell.style.animationPlayState = "running";
    });
  });
}

//header links color transition
const links = document.querySelectorAll(".js-link-trans");
const bars = document.querySelectorAll(".js-bar");
const border = document.querySelector(".js-border");
const changePoint = 45 * 16;

window.addEventListener("scroll", () => {
  if (window.scrollY > changePoint) {
    links.forEach((link) => link.classList.remove("text-red-100"));
    links.forEach((link) => link.classList.add("text-chocolate"));

    bars.forEach((bar) => bar.classList.remove("bg-red-100"));
    bars.forEach((bar) => bar.classList.add("bg-chocolate"));

    border.classList.remove("border-red-100");
    border.classList.add("border-chocolate");
  } else {
    links.forEach((link) => link.classList.remove("text-chocolate"));
    links.forEach((link) => link.classList.add("text-red-100"));

    bars.forEach((bar) => bar.classList.remove("bg-chocolate"));
    bars.forEach((bar) => bar.classList.add("bg-red-100"));

    border.classList.remove("border-chocolate");
    border.classList.add("border-red-100");
  }
});

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const faqItem = button.parentElement;
    const answer = faqItem.querySelector(".faq-answer");
    const icon = button.querySelector(".fa");

    document.querySelectorAll(".faq-answer").forEach((a) => {
      if (a !== answer) {
        a.style.maxHeight = null;
        a.previousElementSibling
          .querySelector(".fa")
          .classList.remove("rotate-180");
      }
    });

    if (answer.style.maxHeight) {
      answer.style.maxHeight = null;
      icon.classList.remove("rotate-180");
    } else {
      answer.style.maxHeight = answer.scrollHeight + "px";
      icon.classList.add("rotate-180");
    }
  });
});

// auto-update footer year
document.getElementById("year").textContent = new Date().getFullYear();
