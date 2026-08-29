const form = document.querySelector("form");
const fontSizeInput = document.getElementById("fontsize");
const fontColorInput = document.getElementById("fontcolor");

// ------------------------------------------------------------------
// Cookie helper functions
// ------------------------------------------------------------------
function setCookie(name, value, days = 365) {
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/`;
}

function getCookie(name) {
  const match = document.cookie.match(
    new RegExp("(^| )" + name + "=([^;]+)")
  );
  return match ? match[2] : null;
}

// ------------------------------------------------------------------
// Apply font size/color to the page via CSS variables
// ------------------------------------------------------------------
function applyPreferences(fontSize, fontColor) {
  document.documentElement.style.setProperty("--fontsize", `${fontSize}px`);
  document.documentElement.style.setProperty("--fontcolor", fontColor);
}

// ------------------------------------------------------------------
// On page load: apply saved cookie preferences (if any)
// ------------------------------------------------------------------
window.addEventListener("DOMContentLoaded", () => {
  const savedFontSize = getCookie("fontsize");
  const savedFontColor = getCookie("fontcolor");

  if (savedFontSize) {
    fontSizeInput.value = parseInt(savedFontSize, 10);
  }
  if (savedFontColor) {
    fontColorInput.value = savedFontColor;
  }

  if (savedFontSize || savedFontColor) {
    applyPreferences(
      savedFontSize ? parseInt(savedFontSize, 10) : 16,
      savedFontColor || "#000000"
    );
  }
});

// ------------------------------------------------------------------
// On form submit: save preferences as cookies and apply them
// ------------------------------------------------------------------
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const fontSize = fontSizeInput.value;
  const fontColor = fontColorInput.value;

  setCookie("fontsize", `${fontSize}px`);
  setCookie("fontcolor", fontColor);

  applyPreferences(fontSize, fontColor);
});