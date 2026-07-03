const words = [
    "Fingerstyle Guitarist 🎸",
    "Acoustic Covers 🎵",
    "Music Creator ✨",
    "Welcome to Raj Unplugged ❤️"
];

let wordIndex = 0;
let letterIndex = 0;

const typing = document.getElementById("typing");

function type() {

    if (letterIndex < words[wordIndex].length) {

        typing.textContent += words[wordIndex].charAt(letterIndex);

        letterIndex++;

        setTimeout(type, 80);

    } else {

        setTimeout(erase, 1800);

    }

}

function erase() {

    if (letterIndex > 0) {

        typing.textContent = words[wordIndex].substring(0, letterIndex - 1);

        letterIndex--;

        setTimeout(erase, 40);

    } else {

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        setTimeout(type, 300);

    }

}

// Back To Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
// Active Navbar

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

