# JH Design 靜態型錄站 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在 `jhdesign/` 做出可放到 GitHub Pages 的響應式靜態型錄站，內容與外觀依已確認規格。

**Architecture:** Vite 多頁靜態站。商品、購買方式、購買須知放在資料模組，頁面由共用殼層渲染。亮暗主題、導覽、動畫各自獨立。建置輸出 `dist/`，資源使用相對路徑。

**Tech Stack:** Vite、原生 HTML / CSS / JS、Vitest。字體用 Google Fonts 的 Huninn 與 Archivo。

## Global Constraints

- 規格：`docs/superpowers/specs/2026-12-26-jh-design-redesign.md`
- 靜態網站，適合 GitHub Pages；無後端、無金流串接、無資料庫、無購物車
- 不公開 `jh3ddesign/`，不把 `.superpowers/` 放進公開站
- 只使用 `figure/` 內的商標與拖車圖
- 預設亮色 L1，可切暗色 A；主題記在 `localStorage` 鍵 `jh-theme`
- 中文 Huninn / jf open 粉圓，後備 `Microsoft JhengHei`；英文型號 Archivo 800、字寬 125%、大寫
- 法規連結色 `#b00018`，亮暗皆同
- 手機寬度 `767px` 以下、平板直向 `768px` 到 `1099px` 使用頂列選單；平板橫向同寬度使用較窄左欄；桌機 `1100px` 以上使用左側選單
- 頁面不得橫向捲動；手機正文不小於 `16px`；按鈕與選單項目至少 `44px` 高
- `prefers-reduced-motion: reduce` 時關閉移動與掃光
- Hover 只在 `(hover: hover) and (pointer: fine)` 生效
- 購買方式與購買須知使用規格中的原文，不刪句
- 外部連結 `target="_blank"` 且 `rel="noopener"`
- 提交前必須有使用者明確要求；本計畫的 commit 步驟只在使用者同意提交時執行

## File Structure

- Create: `package.json` — scripts 與依賴
- Create: `vite.config.js` — 多頁入口、相對 base、Vitest
- Create: `.gitignore` — 忽略 `node_modules`、`dist`、`.superpowers`
- Create: `index.html`、`catalog.html`、`product.html`、`buy.html`、`notes.html` — 五個頁面殼
- Create: `src/styles.css` — token、版面、響應式、動畫
- Create: `src/products.js` — 九款拖車資料
- Create: `src/copy.js` — 購買方式與購買須知原文
- Create: `src/theme.js` — 亮暗切換與標誌切換
- Create: `src/nav.js` — 選單開關與目前頁標記
- Create: `src/motion.js` — 進場動畫
- Create: `src/render.js` — 把資料畫進各頁
- Create: `src/main.js` — 各頁啟動
- Create: `public/figure/**` — 從 `figure/` 複製的公開圖檔
- Create: `tests/products.test.js`、`tests/copy.test.js`、`tests/pages.test.js`、`tests/theme.test.js`

---

### Task 1: 專案骨架與忽略清單

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `.gitignore`
- Create: `index.html`
- Test: `tests/pages.test.js`

**Interfaces:**
- Consumes: 無
- Produces: `npm test` 可執行；`index.html` 含 `#app` 與 `src/main.js`

- [ ] **Step 1: Write the failing test**

```js
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("scaffold", () => {
  it("has a home shell that loads the app module", () => {
    const html = readFileSync("index.html", "utf8");
    expect(html).toContain('id="app"');
    expect(html).toContain('src="/src/main.js"');
    expect(html).toContain('name="viewport"');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/pages.test.js`
Expected: FAIL because `index.html` or Vitest is missing

- [ ] **Step 3: Write minimal scaffold**

`package.json`:

```json
{
  "name": "jhdesign",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "devDependencies": {
    "vite": "^6.0.0",
    "vitest": "^2.1.0"
  }
}
```

`vite.config.js`:

```js
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "index.html"),
        catalog: resolve(__dirname, "catalog.html"),
        product: resolve(__dirname, "product.html"),
        buy: resolve(__dirname, "buy.html"),
        notes: resolve(__dirname, "notes.html")
      }
    }
  },
  test: {
    environment: "node"
  }
});
```

`.gitignore`:

```
node_modules
dist
.superpowers
```

`index.html`:

```html
<!DOCTYPE html>
<html lang="zh-Hant">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>JH Design</title>
    <script type="module" src="/src/main.js"></script>
  </head>
  <body>
    <div id="app"></div>
  </body>
</html>
```

Also create empty placeholders only if the multi-page config requires the other HTML files to exist before Task 4. Create `catalog.html`、`product.html`、`buy.html`、`notes.html` with the same shell and titles `拖車目錄`、`產品詳情`、`購買方式`、`購買須知`.

Create `src/main.js`:

```js
const app = document.querySelector("#app");
if (app) app.textContent = "JH Design";
```

Run: `npm install`

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- tests/pages.test.js`
Expected: PASS

- [ ] **Step 5: Commit only if the user asked to commit**

```bash
git add package.json vite.config.js .gitignore index.html catalog.html product.html buy.html notes.html src/main.js tests/pages.test.js package-lock.json
git commit -m "chore: scaffold the JH Design static site"
```

---

### Task 2: 商品資料

**Files:**
- Create: `src/products.js`
- Test: `tests/products.test.js`

**Interfaces:**
- Consumes: 無
- Produces: `products` 陣列，每筆含 `id`、`name`、`englishName`、`priceLabel`、`image`、`summary`、`details`、`paused`

- [ ] **Step 1: Write the failing test**

```js
import { describe, expect, it } from "vitest";
import { getProduct, products } from "../src/products.js";

describe("products", () => {
  it("lists nine trailers with locked prices and files", () => {
    expect(products).toHaveLength(9);
    expect(products.map((item) => item.priceLabel)).toEqual([
      "NT$ 2,500",
      "NT$ 3,000",
      "NT$ 2,300",
      "NT$ 2,000",
      "NT$ 2,300",
      "NT$ 2,000",
      "NT$ 2,345",
      "NT$ 1,800",
      "暫停銷售"
    ]);
    expect(getProduct("tank").details).toContain("動態腳架升降");
    expect(getProduct("heamc").paused).toBe(true);
    expect(getProduct("owing").image).toBe("./figure/trailer/2_owing.png");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/products.test.js`
Expected: FAIL with module not found

- [ ] **Step 3: Write the product module and copy images**

`src/products.js`:

```js
export const products = [
  { id: "super", name: "超級砂石斗拖車", englishName: "JH TW Super Trailer", priceLabel: "NT$ 2,500", image: "./figure/trailer/1_super.png", summary: "Version 1.60 · 貨物 11 種", details: ["Version 1.60", "貨物 11 種", "超商代碼 +50 元"], paused: false },
  { id: "owing", name: "歐翼拖車", englishName: "JH TW Owing Trailer", priceLabel: "NT$ 3,000", image: "./figure/trailer/2_owing.png", summary: "Version 1.60 · 開閉動畫 · 4K AO · 貨物 10 種", details: ["Version 1.60", "開閉動畫", "4K AO", "貨物 10 種", "超商代碼 +50 元"], paused: false },
  { id: "semi", name: "預拌拖車", englishName: "JH TW Semi Trailer", priceLabel: "NT$ 2,300", image: "./figure/trailer/3_semi.png", summary: "滾桶動畫 · 貨物 7 種", details: ["滾桶動畫", "貨物 7 種", "超商代碼 +50 元"], paused: false },
  { id: "flatbed", name: "平板拖車", englishName: "JH TW Flatbed Trailer", priceLabel: "NT$ 2,000", image: "./figure/trailer/4_flatbed.png", summary: "Version 1.61 · 貨物 30 種", details: ["Version 1.61", "貨物 30 種", "超商代碼 +50 元"], paused: false },
  { id: "tank", name: "氣體槽拖車", englishName: "JH TW Tank Trailer", priceLabel: "NT$ 2,300", image: "./figure/trailer/5_tank.png", summary: "危險旗配件 · 貨物 9 種", details: ["Version 1.60", "底盤 1 種（後舉）", "危險旗子配件", "動態腳架升降", "獨立貨物 9 種", "超商代碼 +50 元"], paused: false },
  { id: "weird", name: "怪手板拖車", englishName: "JH TW Weird Trailer", priceLabel: "NT$ 2,000", image: "./figure/trailer/6_weird.png", summary: "貨物 9 種", details: ["貨物 9 種", "超商代碼 +50 元"], paused: false },
  { id: "bulk", name: "散裝槽拖車", englishName: "JH TW Bulk Trailer", priceLabel: "NT$ 2,345", image: "./figure/trailer/7_bulk.png", summary: "底盤後舉 · 貨物 4 種", details: ["底盤後舉", "貨物 4 種", "超商代碼 +50 元"], paused: false },
  { id: "sink", name: "水槽拖車", englishName: "JH TW Sink Trailer", priceLabel: "NT$ 1,800", image: "./figure/trailer/8_sink.png", summary: "底盤後舉 · 貨物 4 種", details: ["底盤後舉", "貨物 4 種", "超商代碼 +50 元"], paused: false },
  { id: "heamc", name: "台灣重機板拖車", englishName: "JH TW Heamc Trailer", priceLabel: "暫停銷售", image: "./figure/trailer/12_heamc.png", summary: "需特殊審核 · 貨物 10 種", details: ["需特殊審核", "貨物 10 種"], paused: true }
];

export function getProduct(id) {
  return products.find((item) => item.id === id) ?? null;
}
```

Copy `figure/logo` and `figure/trailer` into `public/figure/logo` and `public/figure/trailer` without renaming files.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/products.test.js`
Expected: PASS

- [ ] **Step 5: Commit only if the user asked to commit**

```bash
git add src/products.js tests/products.test.js public/figure
git commit -m "feat: add locked trailer catalog data"
```

---

### Task 3: 購買方式與購買須知原文

**Files:**
- Create: `src/copy.js`
- Test: `tests/copy.test.js`

**Interfaces:**
- Consumes: 無
- Produces: `buyCopy`、`notesCopy`、`lawUrl`

- [ ] **Step 1: Write the failing test**

```js
import { describe, expect, it } from "vitest";
import { buyCopy, lawUrl, notesCopy } from "../src/copy.js";

describe("copy", () => {
  it("keeps buy steps, stores, and payment fee", () => {
    expect(buyCopy.intro).toContain("售價另加超商代碼 50 元");
    expect(buyCopy.steps).toHaveLength(4);
    expect(buyCopy.stores.map((store) => store.kiosk)).toEqual(["ibon", "Famiport", "Life-ET", "OK·go"]);
    expect(buyCopy.links.kiosk).toBe("https://support.ecpay.com.tw/4920/#kiosk");
  });

  it("keeps six signs, key clauses, and the red-law citation", () => {
    expect(notesCopy.signs).toHaveLength(6);
    expect(notesCopy.sections.flatMap((section) => section.items).filter((item) => item.key)).toHaveLength(12);
    expect(notesCopy.lawText).toBe("消費者保護法及通訊交易解除權合理例外情事適用準則之規定");
    expect(lawUrl).toBe("https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0170012");
    expect(JSON.stringify(notesCopy)).toContain("遊戲內紅點");
    expect(JSON.stringify(notesCopy)).not.toContain("輪框");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/copy.test.js`
Expected: FAIL with module not found

- [ ] **Step 3: Write `src/copy.js` with the spec text verbatim**

```js
export const lawUrl = "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0170012";

export const buyCopy = {
  intro: "超商代碼付款。請先私訊 Facebook 粉專確認品項，再依代碼到超商繳費。售價另加超商代碼 50 元。",
  steps: [
    "在目錄選定拖車，確認版本與內容。",
    "私訊 Facebook 粉專 jh.3d.design.tw 確認購買。",
    "取得綠界超商代碼後，至支援超商機台操作並列印繳費單。",
    "臨櫃繳費並保留收據。代碼僅限購買者本人操作。"
  ],
  stores: [
    { name: "7-ELEVEN", kiosk: "ibon" },
    { name: "全家便利商店", kiosk: "Famiport" },
    { name: "萊爾富", kiosk: "Life-ET" },
    { name: "OK超商", kiosk: "OK·go" }
  ],
  facebook: "https://www.facebook.com/jh.3d.design.tw/",
  facebookName: "jh.3d.design.tw",
  email: "jh.3d.design.tw@gmail.com",
  links: {
    home: "https://support.ecpay.com.tw/",
    kiosk: "https://support.ecpay.com.tw/4920/#kiosk",
    faq: "https://support.ecpay.com.tw/4920/"
  }
};

export const notesCopy = {
  service: "服務項目：付費遊戲模組製作及販售",
  heading: "【購買前須知】",
  thanks: "感謝您對本工作室的支持，為保障您的權益，請在購買前詳細閱讀以下說明：",
  lawText: "消費者保護法及通訊交易解除權合理例外情事適用準則之規定",
  signs: [
    { title: "數位商品不退款", text: "一經售出，恕不接受退貨、換貨或退款。無七日鑑賞期。" },
    { title: "僅限個人使用", text: "禁止分享共用。查證後可終止使用權並列入黑名單。" },
    { title: "超商代碼，本人繳費", text: "目前僅接受超商代碼，請勿委託他人代繳或代購。" },
    { title: "不保證即時更新", text: "更新為額外服務，只確保對應發布時的最新遊戲版本。" },
    { title: "未成年須監護人同意", text: "遊戲模組非生活必需品。" },
    { title: "附贈車牌有使用範圍", text: "僅限本工作室尾車，不能直接用在原廠或其他作者車輛。" }
  ],
  sections: [
    {
      title: "模組更新與相容性",
      items: [
        { key: false, text: "版本更新：當 Euro Truck Simulator 2 (ETS2) 遊戲版本更新導致模組無法使用時，我們將盡力提供對應的更新服務。" },
        { key: false, text: "非必要更新：若模組在遊戲新版本中能正常使用，則不另行更新。" },
        { key: true, text: "更新聲明：模組更新為額外服務，恕不保證永久或即時更新。我們僅確保模組能對應其發布時的最新遊戲版本。" },
        { key: true, text: "版本限制：在非指定的遊戲版本上使用，我們無法保證其能正常運作。" }
      ]
    },
    {
      title: "退款與數位商品政策",
      items: [
        { key: true, law: true, before: "數位商品性質：模組為數位商品，依據「", after: "」，一經售出，恕不接受任何理由的退貨、換貨或退款。" },
        { key: true, text: "購買前確認：下單前若有任何疑問，請務必向管理員諮詢，確認模組內容符合您的需求後再行購買。" },
        { key: true, text: "無七日鑑賞期：本商品不適用七天猶豫期（鑑賞期）之規定。" }
      ]
    },
    {
      title: "付款方式",
      items: [
        { key: true, text: "付款管道：目前僅接受「超商代碼繳費」，造成不便，敬請見諒。" },
        { key: true, text: "繳費人限制：超商代碼繳費服務僅限購買者本人操作，請勿委託他人代繳或代購。若有特殊需求，請務必提前告知。" }
      ]
    },
    {
      title: "使用授權與規定",
      items: [
        { key: true, text: "個人授權：您所購買的模組僅限您個人使用，嚴禁以任何形式分享、轉發、交換或共用給他人。" },
        { key: true, text: "違規處理：經查證有共用行為，我們有權終止您的模組使用權並列入黑名單，購買即視為同意此條款。" },
        { key: true, text: "未成年購買：遊戲模組非生活必需品，未成年者購買前請務必徵得家長或監護人同意。" }
      ]
    },
    {
      title: "附贈內容說明",
      items: [
        { key: false, text: "隨附模組：購買本工作室之「尾車模組」，均附贈專屬的台灣車牌模組及燈包模組。" },
        { key: true, text: "車牌模組限制：附贈之車牌模組為本工作室尾車模組專用，無法直接應用於遊戲內建或其他作者的車頭或尾車上。" },
        { key: true, text: "燈包模組相容性：附贈之燈包模組可在部分原廠或其他模組的配件位置（遊戲內紅點）上使用。" }
      ]
    }
  ]
};
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/copy.test.js`
Expected: PASS

- [ ] **Step 5: Commit only if the user asked to commit**

```bash
git add src/copy.js tests/copy.test.js
git commit -m "feat: lock buy and notes copy"
```

---

### Task 4: 殼層、主題、導覽

**Files:**
- Create: `src/styles.css`
- Create: `src/theme.js`
- Create: `src/nav.js`
- Create: `src/render.js`
- Modify: `src/main.js`
- Modify: `index.html`、`catalog.html`、`product.html`、`buy.html`、`notes.html`
- Test: `tests/theme.test.js`
- Test: `tests/pages.test.js`

**Interfaces:**
- Consumes: 無
- Produces: `applyTheme(theme)`、`initTheme()`、`initNav()`、`renderShell(page)`；`document.documentElement.dataset.theme` 為 `light` 或 `dark`

- [ ] **Step 1: Write the failing tests**

`tests/theme.test.js`:

```js
import { describe, expect, it } from "vitest";
import { nextTheme, readStoredTheme } from "../src/theme.js";

describe("theme", () => {
  it("defaults to light and toggles to dark", () => {
    expect(readStoredTheme(null)).toBe("light");
    expect(nextTheme("light")).toBe("dark");
    expect(nextTheme("dark")).toBe("light");
  });
});
```

Add to `tests/pages.test.js`:

```js
it("loads the shared stylesheet and Chinese font on every page", () => {
  for (const file of ["index.html", "catalog.html", "product.html", "buy.html", "notes.html"]) {
    const html = readFileSync(file, "utf8");
    expect(html).toContain("Huninn");
    expect(html).toContain("/src/styles.css");
  }
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/theme.test.js tests/pages.test.js`
Expected: FAIL

- [ ] **Step 3: Implement shell, theme, and nav**

`src/theme.js`:

```js
const KEY = "jh-theme";

export function readStoredTheme(value) {
  return value === "dark" ? "dark" : "light";
}

export function nextTheme(theme) {
  return theme === "dark" ? "light" : "dark";
}

export function applyTheme(theme) {
  const next = readStoredTheme(theme);
  document.documentElement.dataset.theme = next;
  localStorage.setItem(KEY, next);
  const logo = document.querySelector("[data-logo]");
  if (logo) logo.src = next === "dark" ? "./figure/logo/JH_design.png" : "./figure/logo/JH_design.jpg";
}

export function initTheme() {
  applyTheme(readStoredTheme(localStorage.getItem(KEY)));
  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    applyTheme(nextTheme(document.documentElement.dataset.theme));
  });
}
```

```js
export function initNav() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("#site-menu");
  toggle?.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  const page = document.body.dataset.page;
  document.querySelectorAll("#site-menu a").forEach((link) => {
    if (link.dataset.page === page) link.setAttribute("aria-current", "page");
  });
}
```

`src/styles.css` starts with:

```css
:root {
  --bg: #f3f5f8;
  --panel: #ffffff;
  --ink: #0b0d10;
  --mute: #2a3140;
  --line: #c5ccd6;
  --signal: #f0c400;
  --item: #fff6c8;
  --law: #b00018;
  --price-bg: #f0c400;
  --price: #0b0d10;
  --cta-bg: #f0c400;
  --cta-ink: #0b0d10;
  --cta-line: #0b0d10;
}
html[data-theme="dark"] {
  --bg: #161616;
  --panel: #222222;
  --ink: #f3f3f1;
  --mute: #c4c4be;
  --line: #3a3a36;
  --signal: #f0c400;
  --item: transparent;
  --price-bg: transparent;
  --price: #f0c400;
  --cta-bg: transparent;
  --cta-ink: #f0c400;
  --cta-line: #f0c400;
}
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: "Huninn", "Microsoft JhengHei", sans-serif;
  font-size: 16px;
}
img { max-width: 100%; display: block; }
.latin {
  font-family: "Archivo", "Arial Black", sans-serif;
  font-stretch: 125%;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
button, .menu a, .cta { min-height: 44px; }
```

Each HTML page loads Huninn and Archivo, `src/styles.css`, and `src/main.js`.

```js
export function renderShell(page) {
  const app = document.querySelector("#app");
  app.innerHTML = `<div class="stripe"></div><header class="topbar"><div class="brand"><img data-logo alt="JH Design" width="28" height="28"><span class="latin">JH DESIGN</span></div><button type="button" data-menu-toggle aria-expanded="false" aria-controls="site-menu">選單</button><button type="button" data-theme-toggle>亮 / 暗</button></header><div class="shell"><nav id="site-menu"><a data-page="home" href="./index.html">首頁</a><a data-page="catalog" href="./catalog.html">拖車目錄</a><a data-page="buy" href="./buy.html">購買方式</a><a data-page="notes" href="./notes.html">購買須知</a></nav><main id="page"></main></div><footer><a href="https://www.facebook.com/jh.3d.design.tw/" target="_blank" rel="noopener">jh.3d.design.tw</a> · jh.3d.design.tw@gmail.com</footer>`;
  app.dataset.page = page;
}
```

`src/main.js`:

```js
import "./styles.css";
import { renderShell } from "./render.js";
import { initTheme } from "./theme.js";
import { initNav } from "./nav.js";

renderShell(document.body.dataset.page);
initTheme();
initNav();
```

Set `data-page` on each body: `home`、`catalog`、`product`、`buy`、`notes`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run tests/theme.test.js tests/pages.test.js`
Expected: PASS

- [ ] **Step 5: Commit only if the user asked to commit**

```bash
git add src/styles.css src/theme.js src/nav.js src/render.js src/main.js index.html catalog.html product.html buy.html notes.html tests/theme.test.js tests/pages.test.js
git commit -m "feat: add yard HUD shell, theme toggle, and navigation"
```

---

### Task 5: 首頁與目錄

**Files:**
- Modify: `src/render.js`
- Modify: `src/styles.css`
- Test: `tests/pages.test.js`

**Interfaces:**
- Consumes: `products`、`getProduct("owing")`
- Produces: `renderHome()`、`renderCatalog()`

- [ ] **Step 1: Write the failing test**

```js
import { products } from "../src/products.js";

it("catalog data can build a product link for every trailer", () => {
  expect(products.every((item) => item.id && item.image.startsWith("./figure/trailer/"))).toBe(true);
});
```

Also add a render test that imports `catalogMarkup` from `src/render.js` and expects `product.html?id=heamc` and `暫停銷售`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/pages.test.js`
Expected: FAIL because `catalogMarkup` is missing

- [ ] **Step 3: Implement home and catalog markup**

```js
import { getProduct, products } from "./products.js";

export function homeMarkup() {
  const item = getProduct("owing");
  return `<section class="hero-wrap"><img src="${item.image}" alt="${item.name}"><div class="dock"><small class="latin">${item.englishName}</small><h1>${item.name}</h1><p>${item.summary}</p><span class="price latin">${item.priceLabel}</span><div><a class="cta" href="./catalog.html">查看目錄</a> <a class="cta" href="https://www.facebook.com/jh.3d.design.tw/" target="_blank" rel="noopener">私訊粉專購買</a></div></div></section>`;
}

export function catalogMarkup() {
  return `<section class="rows">${products.map((item) => `<a class="row" href="./product.html?id=${item.id}"><img src="${item.image}" alt="${item.name}"><div><span class="en latin">${item.englishName}</span><b>${item.name}</b><small>${item.summary}</small></div><span class="price latin">${item.priceLabel}</span></a>`).join("")}</section>`;
}
```

`src/main.js` writes `homeMarkup()` on home and `catalogMarkup()` on catalog.

```css
.row { display: grid; grid-template-columns: 132px 1fr auto; gap: 0.65rem; align-items: center; }
@media (max-width: 767px), (min-width: 768px) and (max-width: 1099px) and (orientation: portrait) {
  .row { grid-template-columns: 1fr; }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/pages.test.js`
Expected: PASS

- [ ] **Step 5: Commit only if the user asked to commit**

```bash
git add src/render.js src/styles.css src/main.js tests/pages.test.js
git commit -m "feat: render home hero and trailer catalog"
```

---

### Task 6: 產品詳情

**Files:**
- Modify: `src/render.js`
- Modify: `src/main.js`
- Modify: `src/styles.css`
- Test: `tests/pages.test.js`

**Interfaces:**
- Consumes: `getProduct(id)`
- Produces: `productMarkup(id)`

- [ ] **Step 1: Write the failing test**

```js
import { productMarkup } from "../src/render.js";

it("hides the buy button for the paused trailer", () => {
  expect(productMarkup("tank")).toContain("私訊粉專購買");
  expect(productMarkup("heamc")).toContain("暫停銷售");
  expect(productMarkup("heamc")).not.toContain("私訊粉專購買");
  expect(productMarkup("missing")).toContain("找不到這款拖車");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/pages.test.js`
Expected: FAIL because `productMarkup` is missing

- [ ] **Step 3: Implement product detail**

```js
import { getProduct } from "./products.js";

export function productMarkup(id) {
  const item = getProduct(id);
  if (!item) return `<p>找不到這款拖車</p><a class="cta" href="./catalog.html">回目錄</a>`;
  const buy = item.paused ? "" : `<a class="cta" href="https://www.facebook.com/jh.3d.design.tw/" target="_blank" rel="noopener">私訊粉專購買</a>`;
  return `<section class="detail"><div class="shot"><img src="${item.image}" alt="${item.name}"></div><div class="spec"><small class="latin">${item.englishName}</small><h1>${item.name}</h1><div class="price latin">${item.priceLabel}</div><ul>${item.details.map((line) => `<li>${line}</li>`).join("")}</ul>${buy}</div></section>`;
}
```

`product.html` passes `new URLSearchParams(location.search).get("id")` into `productMarkup`.

```css
.detail { display: grid; grid-template-columns: 1.2fr 0.8fr; }
@media (max-width: 1099px) { .detail { grid-template-columns: 1fr; } }
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/pages.test.js`
Expected: PASS

- [ ] **Step 5: Commit only if the user asked to commit**

```bash
git add src/render.js src/main.js src/styles.css tests/pages.test.js
git commit -m "feat: add trailer detail pages"
```

---

### Task 7: 購買方式頁

**Files:**
- Modify: `src/render.js`
- Modify: `src/styles.css`
- Test: `tests/pages.test.js`

**Interfaces:**
- Consumes: `buyCopy`
- Produces: `buyMarkup()`

- [ ] **Step 1: Write the failing test**

```js
import { buyMarkup } from "../src/render.js";

it("renders every locked buy requirement", () => {
  const html = buyMarkup();
  expect(html).toContain("售價另加超商代碼 50 元");
  expect(html).toContain("jh.3d.design.tw");
  expect(html).toContain("ibon");
  expect(html).toContain("Famiport");
  expect(html).toContain("Life-ET");
  expect(html).toContain("OK·go");
  expect(html).toContain("https://support.ecpay.com.tw/4920/#kiosk");
  expect(html).toContain("https://support.ecpay.com.tw/4920/");
  expect(html).toContain("jh.3d.design.tw@gmail.com");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/pages.test.js`
Expected: FAIL because `buyMarkup` is missing

- [ ] **Step 3: Implement buy page**

```js
import { buyCopy } from "./copy.js";

export function buyMarkup() {
  const steps = buyCopy.steps.map((step, index) => `<div class="step"><em>${index + 1}</em><div>${step}</div></div>`).join("");
  const stores = buyCopy.stores.map((store) => `<div class="store"><b>${store.name}</b><small>${store.kiosk}</small></div>`).join("");
  return `<section class="policy"><h1>購買方式</h1><p>${buyCopy.intro}</p>${steps}<h2>支援超商</h2><div class="stores">${stores}</div><p>Facebook 粉專：<a href="${buyCopy.facebook}" target="_blank" rel="noopener">${buyCopy.facebookName}</a></p><p>Email：${buyCopy.email}</p><p>金流：<a href="${buyCopy.links.home}" target="_blank" rel="noopener">綠界科技 ECPay</a></p><p><a class="cta" href="${buyCopy.links.kiosk}" target="_blank" rel="noopener">超商代碼機台操作步驟</a> <a class="cta" href="${buyCopy.links.faq}" target="_blank" rel="noopener">超商代碼繳款常見問題</a></p></section>`;
}
```

```css
.stores { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.4rem; }
@media (min-width: 768px) and (max-width: 1099px) { .stores { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 767px) { .stores { grid-template-columns: 1fr; } }
.policy a { overflow-wrap: anywhere; }
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/pages.test.js`
Expected: PASS

- [ ] **Step 5: Commit only if the user asked to commit**

```bash
git add src/render.js src/styles.css tests/pages.test.js
git commit -m "feat: add the convenience-store purchase page"
```

---

### Task 8: 購買須知頁

**Files:**
- Modify: `src/render.js`
- Modify: `src/styles.css`
- Test: `tests/pages.test.js`

**Interfaces:**
- Consumes: `notesCopy`、`lawUrl`
- Produces: `notesMarkup()`

- [ ] **Step 1: Write the failing test**

```js
import { notesMarkup } from "../src/render.js";

it("renders signs, key clauses, and the red law link", () => {
  const html = notesMarkup();
  expect(html).toContain("購買前必讀");
  expect(html).toContain("數位商品不退款");
  expect(html).toContain("class=\"key\"");
  expect(html).toContain("class=\"law\"");
  expect(html).toContain("消費者保護法及通訊交易解除權合理例外情事適用準則之規定");
  expect(html).toContain("遊戲內紅點");
  expect(html).toContain("無七日鑑賞期");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/pages.test.js`
Expected: FAIL because `notesMarkup` is missing

- [ ] **Step 3: Implement notes page**

```js
import { lawUrl, notesCopy } from "./copy.js";

function itemMarkup(item) {
  const body = item.law
    ? `${item.before}<a class="law" href="${lawUrl}" target="_blank" rel="noopener">${notesCopy.lawText}</a>${item.after}`
    : item.text;
  return item.key ? `<li class="key"><span class="tag">注意</span>${body}</li>` : `<li>${body}</li>`;
}

export function notesMarkup() {
  const signs = notesCopy.signs.map((sign, index) => `<div class="sign"><em><span>${String(index + 1).padStart(2, "0")}</span></em><div><small>注意</small><b>${sign.title}</b><span>${sign.text}</span></div></div>`).join("");
  const sections = notesCopy.sections.map((section, index) => `<article><header><em>${String(index + 1).padStart(2, "0")}</em><h2>${section.title}</h2></header><ul>${section.items.map(itemMarkup).join("")}</ul></article>`).join("");
  return `<section class="policy"><h1>購買須知</h1><p>${notesCopy.service}</p><h2>${notesCopy.heading}</h2><p>${notesCopy.thanks}</p><div class="signboard"><div class="signboard-head"><span class="latin">WARNING</span><b>購買前必讀</b></div>${signs}</div><p>完整條款 · 黃底黑框是必讀限制，其餘為說明原文。</p>${sections}</section>`;
}
```

CSS:

```css
.signboard { border: 3px solid #0b0d10; background: #0b0d10; }
.sign { display: grid; grid-template-columns: 68px 1fr; background: #f0c400; color: #0b0d10; }
.key { background: #f0c400; color: #0b0d10; border: 2px solid #0b0d10; }
.law { color: #b00018; text-decoration: underline; overflow-wrap: anywhere; }
html[data-theme="dark"] .signboard { border-color: #f0c400; }
```

Signs and key clauses stay one column on phone and tablet.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/pages.test.js`
Expected: PASS

- [ ] **Step 5: Commit only if the user asked to commit**

```bash
git add src/render.js src/styles.css tests/pages.test.js
git commit -m "feat: add highlighted purchase notes"
```

---

### Task 9: 響應式版面

**Files:**
- Modify: `src/styles.css`
- Modify: `src/nav.js`
- Test: `tests/pages.test.js`

**Interfaces:**
- Consumes: shell markup from Task 4
- Produces: breakpoint rules for `767px`、`768px–1099px`、`1100px`

- [ ] **Step 1: Write the failing test**

```js
import { readFileSync } from "node:fs";

it("defines phone, tablet, and desktop layout rules", () => {
  const css = readFileSync("src/styles.css", "utf8");
  expect(css).toContain("@media (max-width: 767px)");
  expect(css).toContain("@media (min-width: 768px) and (max-width: 1099px) and (orientation: portrait)");
  expect(css).toContain("@media (min-width: 768px) and (max-width: 1099px) and (orientation: landscape)");
  expect(css).toContain("@media (min-width: 1100px)");
  expect(css).toContain("overflow-x: hidden");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/pages.test.js`
Expected: FAIL until the media queries exist

- [ ] **Step 3: Add the layout rules**

- `1100px` and up: `.shell` is `158px` menu plus content; menu always visible
- Tablet landscape: menu width `132px`, still visible
- Tablet portrait and phone: hide the side menu, show `[data-menu-toggle]`, menu opens as a panel
- Home dock sits below the photo on phone and tablet portrait
- `body { overflow-x: hidden; }`
- Theme toggle stays in the top bar at every width

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/pages.test.js`
Expected: PASS

- [ ] **Step 5: Commit only if the user asked to commit**

```bash
git add src/styles.css src/nav.js tests/pages.test.js
git commit -m "feat: make the catalog layout responsive"
```

---

### Task 10: 鎖定動畫

**Files:**
- Create: `src/motion.js`
- Modify: `src/styles.css`
- Modify: `src/main.js`
- Test: `tests/pages.test.js`

**Interfaces:**
- Consumes: rendered home, catalog, and detail markup
- Produces: `initMotion()`

- [ ] **Step 1: Write the failing test**

```js
import { readFileSync } from "node:fs";

it("keeps the locked motion and drops the removed effects", () => {
  const css = readFileSync("src/styles.css", "utf8");
  expect(css).toContain("hero-settle");
  expect(css).toContain("light-sweep");
  expect(css).toContain("dock-rise");
  expect(css).toContain("row-in");
  expect(css).toContain("prefers-reduced-motion: reduce");
  expect(css).not.toContain("ken");
  expect(css).not.toContain("price-bounce");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/pages.test.js`
Expected: FAIL until motion CSS exists

- [ ] **Step 3: Implement motion**

```css
:root { --ease-out: cubic-bezier(0.23, 1, 0.32, 1); --ease-move: cubic-bezier(0.77, 0, 0.175, 1); }
.play .hero-wrap img, .play .detail .shot img { animation: hero-settle 520ms var(--ease-out) both; }
.play .hero-wrap::after, .play .detail .shot::after { content: ""; position: absolute; inset: 0 auto 0 -28%; width: 26%; background: linear-gradient(90deg, transparent, rgba(240,196,0,.32), transparent); animation: light-sweep 640ms var(--ease-move) both; }
.play .dock { animation: dock-rise 260ms var(--ease-out) both; }
.play .row { animation: row-in 240ms var(--ease-out) both; }
.play .row:nth-child(2) { animation-delay: 45ms; }
.play .price { animation: price-glow 220ms var(--ease-out) both; }
@keyframes hero-settle { from { opacity: 0.35; clip-path: inset(0 100% 0 0); transform: scale(1.04); } to { opacity: 1; clip-path: inset(0 0 0 0); transform: none; } }
@keyframes light-sweep { from { transform: translateX(0); } to { transform: translateX(520%); } }
@keyframes dock-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes row-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@keyframes price-glow { from { filter: brightness(1.25); } to { filter: none; } }
@media (prefers-reduced-motion: reduce) {
  .play .hero-wrap img, .play .detail .shot img, .play .dock, .play .row, .play .price, .play .hero-wrap::after, .play .detail .shot::after { animation: none !important; }
  .play .hero-wrap::after, .play .detail .shot::after { display: none; }
}
@media (hover: hover) and (pointer: fine) {
  .row img { transition: transform 180ms var(--ease-out); }
  .row:hover img { transform: scale(1.035); }
}
```

```js
export function initMotion() {
  document.body.classList.remove("play");
  void document.body.offsetWidth;
  document.body.classList.add("play");
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/pages.test.js`
Expected: PASS

- [ ] **Step 5: Commit only if the user asked to commit**

```bash
git add src/motion.js src/styles.css src/main.js tests/pages.test.js
git commit -m "feat: add the locked yard HUD motion"
```

---

### Task 11: 建置與驗收

**Files:**
- Modify: `tests/pages.test.js`
- Verify: `dist/`

**Interfaces:**
- Consumes: all previous tasks
- Produces: `npm run build` output that contains the five pages and `figure` assets

- [ ] **Step 1: Write the failing test**

```js
import { existsSync, readFileSync } from "node:fs";

it("production build keeps pages and trailer images", () => {
  expect(existsSync("dist/index.html")).toBe(true);
  expect(existsSync("dist/notes.html")).toBe(true);
  expect(existsSync("dist/figure/trailer/2_owing.png")).toBe(true);
  expect(readFileSync("dist/notes.html", "utf8")).toContain("notes");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/pages.test.js`
Expected: FAIL before `npm run build`

- [ ] **Step 3: Build and fix missing assets or pages**

Run: `npm test`
Expected: all unit tests PASS

Run: `npm run build`
Expected: `dist/` contains `index.html`、`catalog.html`、`product.html`、`buy.html`、`notes.html` and `figure/`

- [ ] **Step 4: Browser acceptance**

Run: `npm run preview`

Check desktop `1280px`, tablet landscape `1024px`, tablet portrait `768px`, phone `390px`:

- five pages open
- catalog opens a detail page
- Heamc shows `暫停銷售` and no buy button
- theme toggle works and defaults to light on a fresh profile
- notes show yellow signs, yellow key clauses, and a red law link
- buy page shows four steps, four stores, ECPay links, and `+50`
- no horizontal scroll
- phone menu opens

- [ ] **Step 5: Run the build test again**

Run: `npx vitest run tests/pages.test.js`
Expected: PASS

- [ ] **Step 6: Commit only if the user asked to commit**

```bash
git add tests/pages.test.js
git commit -m "test: cover the production catalog build"
```

Do not commit `dist/` unless the user asks to publish the built files.
