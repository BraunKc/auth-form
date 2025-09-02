document.querySelectorAll("form input, form button").forEach(el => {
    el.tabIndex = -1;
});

document.querySelectorAll("form").forEach(form => {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
    });
})

// function initTheme() {
//     if (getTheme() == "true") {
//         setTheme();
//     }
// }
// initTheme();

function saveTheme(theme) {
    localStorage.setItem("theme", theme);
}

function getTheme() {
    return localStorage.getItem("theme");
}

function removeTheme() {
    localStorage.removeItem("theme");
}

function setTheme() {
    document.body.classList.toggle("light");
    saveTheme(document.getElementById("theme-btn").classList.toggle("light"));
}

document.getElementById("theme-btn").addEventListener("click", setTheme);

let container = document.getElementById("container");
let loginForm = document.getElementById("login-form");
let registrationForm = document.getElementById("registration-form");

document.getElementById("to-registration").addEventListener("click", () => {
    container.classList.remove("activate-login");
    registrationForm.removeAttribute("style");
    container.classList.add("activate-registration");

    function handle(e) {
        if (e.propertyName != "transform" || e.target != loginForm) return;
        loginForm.style.transition = "none";
        loginForm.style.transform = "translateY(100%)";
        loginForm.removeEventListener("transitionend", handle);
    }

    loginForm.removeEventListener("transitionend", handle);
    loginForm.addEventListener("transitionend", handle);
});

document.getElementById("to-login").addEventListener("click", () => {
    container.classList.remove("activate-registration");
    loginForm.removeAttribute("style");    
    container.classList.add("activate-login");

    function handle(e) {
        if (e.propertyName != "transform" || e.target != registrationForm) return;
        registrationForm.style.transition = "none";
        registrationForm.style.transform = "translateY(100%)";
        registrationForm.removeEventListener("transitionend", handle);
    }

    registrationForm.removeEventListener("transitionend", handle);
    registrationForm.addEventListener("transitionend", handle);
});
