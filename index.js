// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});


// Scroll reveal animation
const elements = document.querySelectorAll(
    ".section, .skill-card, .project-card"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

elements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});


// Active navigation highlighting
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {
    let current = "";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


// Contact form demo
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();

        alert("Thank you, " + name + "! Your message has been received.");

        form.reset();
    });
}


// Automatic footer year
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML = "&copy; " + new Date().getFullYear() +
        " Pradyuman| Made by me";
}