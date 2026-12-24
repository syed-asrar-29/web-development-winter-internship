// Feature 1: Dark and light mode
const themeButton = document.createElement("button");
themeButton.type = "button";
themeButton.id = "themeToggle";
themeButton.textContent = "Dark Mode";
themeButton.setAttribute("aria-pressed", "false");
document.querySelector("header").append(themeButton);

themeButton.addEventListener("click", function () {
    const dark = document.body.classList.toggle("dark-mode");
    themeButton.textContent = dark ? "Light Mode" : "Dark Mode";
    themeButton.setAttribute("aria-pressed", String(dark));
});

// Feature 2: Contact form validation
const form = document.querySelector("#contact form");
const email = document.querySelector("#email");
const feedback = document.createElement("p");
feedback.id = "emailFeedback";
feedback.setAttribute("aria-live", "polite");
email.insertAdjacentElement("afterend", feedback);
email.setAttribute("aria-describedby", feedback.id);
form.noValidate = true;

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const value = email.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value || !validEmail.test(value) || !email.validity.valid) {
        feedback.textContent = !value
            ? "Email address is required."
            : "Please enter a valid email address.";
        feedback.className = "error";
        email.setAttribute("aria-invalid", "true");
        email.focus();
        return;
    }

    feedback.textContent = "";
    email.removeAttribute("aria-invalid");
    if (!form.reportValidity()) return;

    feedback.className = "success";
    feedback.textContent = "Form validated successfully. No message was sent.";
});

email.addEventListener("input", function () {
    feedback.textContent = "";
    email.removeAttribute("aria-invalid");
});

// Feature 3: Back to top button
const topButton = document.createElement("button");
topButton.type = "button";
topButton.id = "backToTop";
topButton.textContent = "↑ Top";
topButton.setAttribute("aria-label", "Back to top");
document.body.append(topButton);

function updateTopButton() {
    topButton.hidden = window.scrollY < 250;
}
window.addEventListener("scroll", updateTopButton);
updateTopButton();

topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "auto" });
});
