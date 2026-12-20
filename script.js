
const openLetterButton = document.getElementById("openLetter");
const continueButton = document.getElementById("continueButton");
const backToTopButton = document.getElementById("backToTop");

const openingSection = document.getElementById("opening");
const letter = document.querySelector(".opening-letter");

// OPENING BUTTON
openLetterButton.addEventListener("click", () => {
  openingSection.scrollIntoView({
    behavior: "smooth"
  });

  letter.classList.add("visible");
});

// CONTINUE READING BUTTON
continueButton.addEventListener("click", () => {
  document.getElementById("introduction").scrollIntoView({
    behavior: "smooth"
  });
});

// BACK TO TOP BUTTON
backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// LETTER REVEAL ANIMATION
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      letter.classList.add("visible");
      observer.unobserve(letter);
    }
  });
}, {
  threshold: 0.15
});

observer.observe(letter);
