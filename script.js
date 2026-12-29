
// Mobile navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Dark and light mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeBtn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Typing animation

const words = [
    "IT Student 🌱",
    "Web Developer 💻",
    "Creative Designer 🎨",
    "Future Programmer 🚀"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    const typing = document.getElementById("typing");
    const word = words[wordIndex];

    typing.textContent = word.substring(0, charIndex);

    if (!deleting) {

        charIndex++;

        if (charIndex > word.length) {
            deleting = true;
            setTimeout(typingEffect, 1200);
            return;
        }

    } else {

        charIndex--;

        if (charIndex < 0) {
            charIndex = 0;
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typingEffect, deleting ? 50 : 100);
}

typingEffect();

// Contact form demo

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("formMessage").textContent =
        `Thank you ${name}! 🌸 Your message has been recorded in this demo.`;

    contactForm.reset();
});
