import { fee as feeNote, products } from "./products.js";

const INTERVAL_MS = 4500;

export function initHome() {
  const root = document.querySelector("[data-home-carousel]");
  if (!root) return;

  const image = root.querySelector("[data-hero-image]");
  const link = root.querySelector("[data-hero-link]");
  const english = root.querySelector("[data-hero-en]");
  const name = root.querySelector("[data-hero-name]");
  const summary = root.querySelector("[data-hero-summary]");
  const price = root.querySelector("[data-hero-price]");
  const fee = root.querySelector("[data-hero-fee]");
  const buy = root.querySelector("[data-hero-buy]");
  const review = root.querySelector("[data-hero-review]");
  const status = root.querySelector("[data-hero-status]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let index = 0;
  let timer = 0;

  const render = () => {
    const item = products[index];
    image.src = item.image;
    image.alt = item.name;
    image.dataset.productId = item.id;
    link.href = `./product.html?id=${item.id}`;
    english.textContent = item.englishName;
    name.textContent = item.name;
    summary.textContent = item.summary;
    price.textContent = item.priceLabel;
    fee.textContent = feeNote;
    fee.hidden = item.paused;
    buy.hidden = item.paused;
    review.hidden = !item.paused;
    status.textContent = `${String(index + 1).padStart(2, "0")} / ${String(products.length).padStart(2, "0")}`;
  };

  const go = (next) => {
    index = (next + products.length) % products.length;
    render();
  };

  const stop = () => {
    window.clearInterval(timer);
    timer = 0;
  };

  const start = () => {
    if (reduceMotion.matches || timer || document.hidden) return;
    timer = window.setInterval(() => go(index + 1), INTERVAL_MS);
  };

  root.querySelector("[data-hero-prev]").addEventListener("click", () => go(index - 1));
  root.querySelector("[data-hero-next]").addEventListener("click", () => go(index + 1));
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget)) start();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) stop();
    else start();
  });

  render();
  start();
}
