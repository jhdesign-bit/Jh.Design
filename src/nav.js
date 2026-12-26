export function initNav() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("#site-menu");
  const compactMenu = window.matchMedia(
    "(max-width: 767px), (min-width: 768px) and (max-width: 1099px) and (orientation: portrait)"
  );

  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    toggle?.setAttribute("aria-expanded", String(open));
  };

  toggle?.addEventListener("click", () => {
    setOpen(!menu.classList.contains("open"));
  });

  const page = document.body.dataset.page === "product" ? "catalog" : document.body.dataset.page;
  document.querySelectorAll("#site-menu a").forEach((link) => {
    if (link.dataset.page === page) link.setAttribute("aria-current", "page");
    link.addEventListener("click", () => {
      if (compactMenu.matches) setOpen(false);
    });
  });

  const closeWhenSideMenuReturns = () => {
    if (!compactMenu.matches) setOpen(false);
  };
  compactMenu.addEventListener("change", closeWhenSideMenuReturns);
}
