(function () {
  var button = document.querySelector("[data-theme-toggle]");
  if (!button) return;

  function sync() {
    var dark = document.documentElement.classList.contains("dark");
    button.textContent = dark ? "Светлая" : "Тёмная";
    button.setAttribute("aria-pressed", dark ? "true" : "false");
  }

  sync();
  button.addEventListener("click", function () {
    var next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("learnqa-theme", next ? "dark" : "light");
    sync();
  });
})();
