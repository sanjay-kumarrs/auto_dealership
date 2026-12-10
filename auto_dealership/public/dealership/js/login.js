(() => {
  const form = document.querySelector("#login-form");
  if (!form) return;
  const error = document.querySelector("#login-error");
  const button = document.querySelector("#login-submit");
  const toggle = document.querySelector("#toggle-password");
  const password = document.querySelector("#login-password");
  const csrf = () =>
    window.frappe?.csrf_token ||
    window.csrf_token ||
    document.cookie.match(/(?:^|;\s*)csrf_token=([^;]+)/)?.[1] ||
    "";

  toggle.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.textContent = show ? "Hide" : "Show";
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    error.textContent = "";
    button.disabled = true;
    button.classList.add("loading");
    try {
      const response = await fetch("/api/method/login", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "X-Frappe-CSRF-Token": decodeURIComponent(csrf()),
        },
        body: JSON.stringify({ usr: form.usr.value.trim(), pwd: form.pwd.value }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.exc || data.message === "Invalid Login") {
        throw new Error(data.message || "Login failed. Check your credentials and try again.");
      }
      location.replace("/dealership");
    } catch (err) {
      error.textContent = err.message || "Unable to sign in. Please try again.";
      button.disabled = false;
      button.classList.remove("loading");
    }
  });
})();
