(() => {
  const normalizePath = (path) => path.split("/").pop() || "index.html";

  const setupSelect = (select) => {
    const current = normalizePath(window.location.pathname);
    select.value = current;

    select.addEventListener("change", () => {
      const target = select.value;
      if (!target) return;
      window.location.href = target;
    });
  };

  window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".nav-select").forEach(setupSelect);
  });
})();

