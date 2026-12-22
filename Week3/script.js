// 1. Dark / light mode
const themeButton = document.querySelector("#theme-toggle");

themeButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
});

// 2. Contact form email check
const form = document.querySelector("#contact-form");
const email = document.querySelector("#email");
const statusText = document.querySelector("#form-status");

function getEmailError(value) {
  if (value === "") return "Please enter your email address.";
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(value)) return "Please enter a valid email, like name@example.com.";
  return "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // demo form: nothing is sent
  const error = getEmailError(email.value.trim());
  statusText.textContent = error || "Email looks good. (Demo form: nothing was sent.)";
  statusText.className = error ? "error" : "success";
  email.setAttribute("aria-invalid", String(error !== ""));
  if (error) email.focus();
});

// 3. Back to top button
const topButton = document.querySelector("#back-to-top");

window.addEventListener("scroll", () => {
  topButton.hidden = window.scrollY < 300;
});

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
