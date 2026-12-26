import "./styles.css";
import { renderShell, homeMarkup, catalogMarkup, productMarkup, buyMarkup, notesMarkup } from "./render.js";
import { initTheme } from "./theme.js";
import { initNav } from "./nav.js";
import { initMotion } from "./motion.js";
import { initHome } from "./home.js";
import { initCopyName } from "./copy-name.js";

const page = document.body.dataset.page;
renderShell(page);
initTheme();
initNav();

const root = document.querySelector("#page");
if (page === "home") {
  root.innerHTML = homeMarkup();
  initHome();
}
else if (page === "catalog") root.innerHTML = catalogMarkup();
else if (page === "product") {
  root.innerHTML = productMarkup(new URLSearchParams(location.search).get("id"));
  initCopyName(root);
}
else if (page === "buy") root.innerHTML = buyMarkup();
else if (page === "notes") root.innerHTML = notesMarkup();
initMotion();
