// 🌙 Mode sombre
document.getElementById("darkModeToggle").onclick = () => {
    document.body.classList.toggle("dark");
};

// 📩 Formulaire
document.getElementById("contactForm").onsubmit = function(e) {
    e.preventDefault();
    document.getElementById("msg").innerText = "Message envoyé !";
};

// 🎯 Animation apparition
const projects = document.querySelectorAll(".project");

window.addEventListener("scroll", () => {
    projects.forEach(p => {
        let pos = p.getBoundingClientRect().top;
        if (pos < window.innerHeight) {
            p.style.opacity = 1;
            p.style.transform = "translateY(0)";
        }
    });
});