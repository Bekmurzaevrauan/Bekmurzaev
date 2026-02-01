const toggleBtn = document.getElementById("themeToggle");
let isDark = false;

toggleBtn.addEventListener("click", () => {
  isDark = !isDark;
  if (isDark) {
    document.documentElement.style.setProperty("--bg-color", "#1a1a1a");
    document.documentElement.style.setProperty("--card-bg", "#2d2d2d");
    document.documentElement.style.setProperty("--text-color", "#eee");
    toggleBtn.innerText = "Светлая тема";
    document.documentElement.style.setProperty("--bg-color", "#f8f9fa");
    document.documentElement.style.setProperty("--card-bg", "#ffffff");
    document.documentElement.style.setProperty("--text-color", "#333");
    toggleBtn.innerText = "Темная тема";
  }
});
