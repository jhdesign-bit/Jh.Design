import { addonCopy, buyCopy, notesCopy } from "./copy.js";
import { fee, getProduct, products } from "./products.js";

export function renderShell(page) {
  const app = document.querySelector("#app");
  app.innerHTML = `<div class="stripe"></div><header class="topbar"><div class="brand"><img data-wordmark alt="JH DESIGN" src="./figure/logo/JH_design_wordmark.png"></div><button type="button" data-menu-toggle aria-expanded="false" aria-controls="site-menu">選單</button><button type="button" data-theme-toggle>亮 / 暗</button></header><div class="shell"><nav id="site-menu"><a data-page="home" href="./index.html"><em>01</em><span>首頁</span></a><a data-page="catalog" href="./catalog.html"><em>02</em><span>拖車目錄</span></a><a data-page="buy" href="./buy.html"><em>03</em><span>購買方式</span></a><a data-page="notes" href="./notes.html"><em>04</em><span>購買須知</span></a></nav><main id="page"></main></div><footer><span>© 2027 JH Design . All rights reserved.</span></footer>`;
  app.dataset.page = page;
}

export function homeMarkup() {
  const item = products[0];
  const buy = item.paused ? " hidden" : "";
  const review = item.paused ? "" : " hidden";
  const feeHidden = item.paused ? " hidden" : "";
  return `<section class="hero-wrap" data-home-carousel><div class="hero-stage"><a data-hero-link href="./product.html?id=${item.id}"><img data-hero-image data-product-id="${item.id}" src="${item.image}" alt="${item.name}"><img class="shot-mark" src="./figure/logo/JH_design_wordmark.png" alt="" aria-hidden="true"></a></div><div class="dock"><div class="dock-copy"><small class="latin" data-hero-en>${item.englishName}</small><h1 data-hero-name>${item.name}</h1><p data-hero-summary>${item.summary}</p></div><div class="dock-price"><span class="price latin" data-hero-price>${item.priceLabel}</span><small class="dock-fee" data-hero-fee${feeHidden}>${fee}</small></div><div class="dock-actions"><a class="cta" href="./catalog.html">查看目錄</a><a class="cta" data-hero-buy href="https://www.facebook.com/jh.3d.design.tw/" target="_blank" rel="noopener"${buy}>私訊粉專購買</a><a class="cta" data-hero-review href="https://www.facebook.com/jh.3d.design.tw/" target="_blank" rel="noopener"${review}>私訊粉專了解特殊審核規則</a></div><div class="hero-controls"><button type="button" data-hero-prev>上一件</button><span class="latin" data-hero-status>01 / ${String(products.length).padStart(2, "0")}</span><button type="button" data-hero-next>下一件</button></div></div></section>`;
}

export function catalogSummaryMarkup(summary) {
  const text = String(summary ?? "");
  const match = text.match(/^(Version\s+\S+)(.*)$/);
  if (!match) return `<small>${text}</small>`;
  return `<small><span class="row-ver">${match[1]}</span>${match[2]}</small>`;
}

export function catalogMarkup() {
  return `<section class="rows">${products.map((item) => {
    const feeNote = item.paused ? "" : `<small class="row-fee">${fee}</small>`;
    return `<a class="row" href="./product.html?id=${item.id}"><span class="row-shot"><img data-product-id="${item.id}" src="${item.image}" alt="${item.name}"></span><div><span class="en latin">${item.englishName}</span><b>${item.name}</b>${catalogSummaryMarkup(item.summary)}</div><span class="row-price"><span class="price latin">${item.priceLabel}</span>${feeNote}</span></a>`;
  }).join("")}</section>`;
}

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function productMarkup(id) {
  const item = getProduct(id);
  if (!item) return `<p>找不到這款拖車</p><a class="cta" href="./catalog.html">回目錄</a>`;
  const facebook = "https://www.facebook.com/jh.3d.design.tw/";
  const buy = item.paused
    ? `<a class="cta" href="${facebook}" target="_blank" rel="noopener">私訊粉專了解特殊審核規則</a>`
    : `<a class="cta" href="${facebook}" target="_blank" rel="noopener">私訊粉專購買</a>`;
  const addons = `<section class="addons"><h2>${addonCopy.heading}</h2>${addonCopy.modules.map((mod) => `<article class="addon"><b>${mod.name}</b><p>${mod.description}</p><p>${mod.price}</p></article>`).join("")}</section>`;
  const specItems = item.details.filter((line) => line !== fee).map((line) => /^Version\s/.test(line) ? `<li class="spec-version">${line}</li>` : `<li>${line}</li>`).join("");
  const feeNote = item.details.includes(fee) ? `<p class="spec-fee">${fee}</p>` : "";
  const copyIcon = `<svg class="copy-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="8.5" y="7.5" width="10" height="12" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 15.5V5.7A1.7 1.7 0 0 1 7.7 4H15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg><svg class="copy-check" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5 9.6 17.2 19 7.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"/></svg><span class="copy-name-status" aria-live="polite">複製名稱</span>`;
  const copyName = `<div class="spec-name"><h1>${item.name}</h1><button type="button" class="copy-name" data-copy-name="${escapeAttr(item.name)}" aria-label="複製名稱" title="複製名稱">${copyIcon}</button></div>`;
  return `<section class="detail"><div class="shot"><img data-product-id="${item.id}" src="${item.image}" alt="${item.name}"><img class="shot-mark" src="./figure/logo/JH_design_wordmark.png" alt="" aria-hidden="true"></div><div class="spec"><small class="latin">${item.englishName}</small>${copyName}<div class="price latin">${item.priceLabel}</div><ul>${specItems}</ul>${feeNote}${buy}${addons}</div></section>${cargoMarkup(item)}`;
}

function cargoSrc(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

function cargoMarkup(item) {
  if (!item.cargoImage) return "";
  return `<section class="cargo" data-cargo><h2>貨物</h2><div class="cargo-frame"><img class="cargo-sheet" src="${cargoSrc(item.cargoImage)}" alt="${escapeAttr(item.name)} 貨物"><span class="cargo-watermark" aria-hidden="true" style="background-image: url('./figure/logo/JH_design_watermark.png')"></span></div></section>`;
}

export function buyMarkup() {
  const steps = buyCopy.steps.map((step, index) => `<div class="step"><em>${index + 1}</em><div>${step}</div></div>`).join("");
  const stores = buyCopy.stores.map((store) => `<div class="store"><b>${store.name}</b><small>${store.kiosk}</small></div>`).join("");
  return `<section class="policy"><h1>購買方式</h1><p>${buyCopy.intro}</p>${steps}<h2>支援超商</h2><div class="stores">${stores}</div><p>Facebook 粉專：<a href="${buyCopy.facebook}" target="_blank" rel="noopener">${buyCopy.facebookName}</a></p><p>Email：${buyCopy.email}</p><p>金流：<a href="${buyCopy.links.home}" target="_blank" rel="noopener">綠界科技 ECPay</a></p><p><a class="cta" href="${buyCopy.links.kiosk}" target="_blank" rel="noopener">超商代碼機台操作步驟</a> <a class="cta" href="${buyCopy.links.faq}" target="_blank" rel="noopener">超商代碼繳款常見問題</a></p></section>`;
}

function itemMarkup(item) {
  return item.key ? `<li class="key"><span class="tag">注意</span>${item.text}</li>` : `<li>${item.text}</li>`;
}

export function notesMarkup() {
  const signs = notesCopy.signs.map((sign, index) => `<div class="sign"><em><span>${String(index + 1).padStart(2, "0")}</span></em><div><small>注意</small><b>${sign.title}</b><span>${sign.text}</span></div></div>`).join("");
  const sections = notesCopy.sections.map((section, index) => `<article><header><em>${String(index + 1).padStart(2, "0")}</em><h2>${section.title}</h2></header>${section.lead ? `<p>${section.lead}</p>` : ""}<ul>${section.items.map(itemMarkup).join("")}</ul></article>`).join("");
  return `<section class="policy"><h1>購買須知</h1><h2>${notesCopy.heading}</h2><div class="signboard"><div class="signboard-head"><span class="latin">WARNING</span><b>購買前必讀</b></div>${signs}</div><p>完整條款 · 黃底黑框是必讀限制，其餘為說明原文。</p>${sections}</section>`;
}
