import "../sass/style.scss";
import Typed from "typed.js";
import initForm from "./form";

const typedHome = new Typed("#home-typed", {
  strings: [
    "Frontend developer",
    "WordPress Developer",
    "Layout / UI Developer",
  ],
  typeSpeed: 80,
  backSpeed: 40,
  backDelay: 2000,
  loop: true,
  cursorChar: "_",
});

const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

navMenu.addEventListener("click", (e) => {
  if (
    e.target.classList.contains("nav__link") &&
    navMenu.classList.contains("show-menu")
  ) {
    navMenu.classList.remove("show-menu");
  }
});

window.addEventListener("scroll", () => {
  const header = document.getElementById("header");

  header.classList.toggle("shadow-header", scrollY >= 50);
});

const scrollUp = () => {
  const scrollUpBtn = document.getElementById("scroll-up");
  window.scrollY >= 350
    ? scrollUpBtn.classList.add("show-scroll")
    : scrollUpBtn.classList.remove("show-scroll");
};

window.addEventListener("scroll", scrollUp);

const sections = document.querySelectorAll("section[id]");

const scrollActive = () => {
  const scrollY = window.scrollY;

  sections.forEach((section) => {
    const id = section.id,
      top = section.offsetTop - 80,
      height = section.offsetHeight,
      link = document.querySelector(".nav__menu a[href*=" + id + "]");

    if (!link) return;

    link.classList.toggle(
      "active-link",
      scrollY > top && scrollY <= top + height,
    );
  });
};
window.addEventListener("scroll", scrollActive);

const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2000,
});

sr.reveal(".home__content, .resume__content:nth-child(1), .footer__container");
sr.reveal(".home__data, .resume__content:nth-child(2)", {
  delay: 300,
  origin: "bottom",
});

sr.reveal(".about__content, .contact__content", { origin: "bottom" });
sr.reveal(".about__image, .contact__form", { delay: 300 });

sr.reveal(".projects__card", { interval: 100 });

// Form

initForm({
  formSelector: ".contact__form",
  containerSelector: ".contact__form-container",
  closeSelector: "[data-form-close]",
  endpoint: "https://formspree.io/f/moeezong",
  resultTimeout: 3000,
  resetOnSuccess: true,
  resetOnError: false,
  showLoader: false,

  successContent: `
    <div class="result-message success">
      <i class="ri-mail-check-line result-message__icon"></i>
      <div class="result-title">Success!</div>
      <div class="result-text">Thank you, your message has been sent.</div>
    </div>
  `,

  errorContent: `
    <div class="result-message error">
      <i class="ri-mail-close-line result-message__icon"></i>
      <div class="result-title">Error</div>
      <div class="result-text">Something went wrong. Please try again later.</div>
    </div>
  `,
});
