document.querySelectorAll(".password-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector('input[name="password"]');
    const reveal = input.type === "password";
    input.type = reveal ? "text" : "password";
    button.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
    button.innerHTML = reveal
      ? '<i class="fa-regular fa-eye"></i>'
      : '<i class="fa-regular fa-eye-slash"></i>';
  });
});

document.querySelectorAll(".login-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    const message = form.parentElement.querySelector(".form-message");
    message.classList.remove("error");

    if (!email || !password) {
      message.textContent = "Please enter your email and password.";
      message.classList.add("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message.textContent = "Please enter a valid email address.";
      message.classList.add("error");
      return;
    }
    if (password.length < 6) {
      message.textContent = "Password must be at least 6 characters.";
      message.classList.add("error");
      return;
    }
    message.textContent = "Demo login validated successfully. No account was created.";
  });
});

document.querySelectorAll(".demo-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const card = link.closest(".login-card");
    const message = card.querySelector(".form-message");
    message.classList.remove("error");
    message.textContent = link.dataset.message + " — connect a backend to enable this action.";
  });
});
