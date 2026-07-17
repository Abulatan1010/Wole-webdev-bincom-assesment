const toggle = document.getElementById("menu-toggle");
const navme = document.querySelector(".nav-links");

if (toggle && navme){
    toggle.addEventListener("click", () => {
        navme.classList.toggle("active");
     
        toggle.textContent = navme.classList.contains("active")? "✖" : "☰";
    });


}