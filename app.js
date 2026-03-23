const display = document.getElementById("display");
const toggleBtn = document.querySelector(".theme-toggle");
const currentTheme = localStorage.getItem("theme");

var shift = false;

function toggleShift() {
  shift = !shift;
  const shiftButtons = document.querySelectorAll(".shift-button");
  shiftButtons.forEach((button) => {
    button.style.display = shift ? "inline-block" : "none";
  });
}

function appendToDisplay(value) {
  display.value += value;
}

function sin(number) {
  return Math.sin(number * (Math.PI / 180)).toFixed(2);
}

function cos(number) {
  return Math.cos(number * (Math.PI / 180)).toFixed(2);
}

function tan(number) {
  return Math.tan(number * (Math.PI / 180)).toFixed(2);
}

function log10(number) {
  return Math.log10(number);
}

function sqrt(number) {
  return Math.sqrt(number).toFixed(4);
}

function pow(number) {
  return Math.pow(number, 2);
}

function cube(number) {
  return Math.pow(number, 3);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}

function clearDisplay() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

// theme toggle ************************************************************************

if (currentTheme) {
  document.documentElement.setAttribute("data-theme", currentTheme);
} else {
  if (
    !localStorage.getItem("theme") &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
}

toggleBtn.addEventListener("click", () => {
  let theme = document.documentElement.getAttribute("data-theme");

  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    toggleBtn.innerHTML = `<img class="image" src="./assets/moon-dark-theme-svgrepo-com.svg" style="color: wheat" />`;
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
    toggleBtn.innerHTML = `<img class="image" src="./assets/sun-light-theme-svgrepo-com.svg" style="color: wheat" />`;
  }
});

if (currentTheme === "light") {
  toggleBtn.innerHTML = `<img class="image" src="./assets/moon-dark-theme-svgrepo-com.svg" style="color: wheat" />`;
} else {
  toggleBtn.innerHTML = `<img class="image" src="./assets/sun-light-theme-svgrepo-com.svg" style="color: wheat" />`;
}
