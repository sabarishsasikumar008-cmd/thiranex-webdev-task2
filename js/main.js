/* Theme switching, accessible navigation and contact form validation. */
"use strict";

/* ------------------------------ Theme switcher ----------------------------- */
const themeToggle = document.querySelector(".theme-toggle");
const rootElement = document.documentElement;
const themeMeta = document.querySelector('meta[name="theme-color"]');

function readSavedTheme() {
  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    return savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  } catch (error) {
    return "dark";
  }
}

function applyTheme(theme, savePreference = false) {
  const isLight = theme === "light";
  rootElement.dataset.theme = isLight ? "light" : "dark";
  rootElement.style.colorScheme = isLight ? "light" : "dark";

  if (themeMeta) {
    themeMeta.setAttribute("content", isLight ? "#f4f7fc" : "#0b1020");
  }

  if (themeToggle) {
    const icon = themeToggle.querySelector(".theme-icon");
    const label = themeToggle.querySelector(".theme-label");
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
    if (icon) icon.textContent = isLight ? "☾" : "☀";
    if (label) label.textContent = isLight ? "Dark mode" : "Light mode";
  }

  if (savePreference) {
    try {
      localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    } catch (error) {
      /* The theme still works when browser storage is unavailable. */
    }
  }
}

applyTheme(readSavedTheme());

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = rootElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(nextTheme, true);
  });
}

/* ---------------------------- Mobile navigation --------------------------- */
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation menu" : "Close navigation menu"
    );
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navigation.classList.remove("is-open");
    }
  });
}

/* -------------------------- Contact form validation ----------------------- */
const form = document.querySelector("#contact-form");

if (form) {
  const status = document.querySelector("#form-status");
  const fields = [
    {
      input: document.querySelector("#full-name"),
      error: document.querySelector("#name-error"),
      message: "Please enter at least 2 characters for your name."
    },
    {
      input: document.querySelector("#email"),
      error: document.querySelector("#email-error"),
      message: "Please enter a valid email address."
    },
    {
      input: document.querySelector("#message"),
      error: document.querySelector("#message-error"),
      message: "Please enter a message of at least 10 characters."
    }
  ].filter((field) => field.input && field.error);

  function validateField(field) {
    const value = field.input.value.trim();
    let valid = field.input.checkValidity();

    if (field.input.id === "full-name") valid = value.length >= 2;
    if (field.input.id === "message") valid = value.length >= 10;

    field.input.classList.toggle("field-invalid", !valid);
    field.input.setAttribute("aria-invalid", String(!valid));
    field.error.textContent = valid ? "" : field.message;
    return valid;
  }

  fields.forEach((field) => {
    field.input.addEventListener("blur", () => validateField(field));
    field.input.addEventListener("input", () => {
      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const results = fields.map(validateField);

    if (results.length && results.every(Boolean)) {
      if (status) {
        status.textContent =
          "Your details look valid. This demonstration form does not send messages.";
      }
      form.reset();
      fields.forEach((field) => {
        field.input.removeAttribute("aria-invalid");
        field.input.classList.remove("field-invalid");
      });
    } else {
      if (status) {
        status.textContent = "Please review the highlighted fields and try again.";
      }
      const firstInvalid = fields.find(
        (field) => field.input.getAttribute("aria-invalid") === "true"
      );
      if (firstInvalid) firstInvalid.input.focus();
    }
  });
}
