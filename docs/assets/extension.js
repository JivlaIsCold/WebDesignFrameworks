const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const panel = document.getElementById("websitify-panel");
const closeButton = document.getElementById("websitify-close");
const darkSwitch = document.getElementById("websitify-dark");
const options = panel.querySelectorAll("[data-setting]");
let lastFocus = null;

const sync = () => {
    const isDark = root.dataset.theme === "dark";
    themeToggle.setAttribute("aria-pressed", isDark);
    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
    darkSwitch.setAttribute("aria-checked", isDark);
    options.forEach((option) => {
        option.setAttribute("aria-pressed", root.dataset[option.dataset.setting] === option.dataset.value);
    });
};

const saveSetting = (key, value) => {
    root.dataset[key] = value;
    localStorage.setItem(key, value);
    sync();
};

const toggleDark = () => saveSetting("theme", root.dataset.theme === "dark" ? "light" : "dark");

const openPanel = () => {
    lastFocus = document.activeElement;
    panel.hidden = false;
    panel.focus();
};

const closePanel = () => {
    panel.hidden = true;
    if (lastFocus) lastFocus.focus();
};

const isTyping = (target) => target.closest("input, textarea, select, [contenteditable]") !== null;

themeToggle.addEventListener("click", toggleDark);
darkSwitch.addEventListener("click", toggleDark);
closeButton.addEventListener("click", closePanel);

options.forEach((option) => {
    option.addEventListener("click", () => saveSetting(option.dataset.setting, option.dataset.value));
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
        closePanel();
        return;
    }
    if (event.key.toLowerCase() !== "e" || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    if (isTyping(event.target)) return;
    if (panel.hidden) {
        openPanel();
    } else {
        closePanel();
    }
});

sync();