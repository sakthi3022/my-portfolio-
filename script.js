const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const phrases = ["digital experiences.", "creative solutions.", "useful technology."];
const typingText = document.getElementById("typingText");
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function animateText() {
  const phrase = phrases[phraseIndex];
  typingText.textContent = phrase.slice(0, characterIndex);

  if (!deleting && characterIndex < phrase.length) {
    characterIndex++;
    setTimeout(animateText, 85);
  } else if (deleting && characterIndex > 0) {
    characterIndex--;
    setTimeout(animateText, 40);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(animateText, deleting ? 1200 : 250);
  }
}
animateText();
