import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { products } from "../src/products.js";
import { buyMarkup, catalogMarkup, catalogSummaryMarkup, homeMarkup, notesMarkup, productMarkup } from "../src/render.js";

describe("scaffold", () => {
  it("has a home shell that loads the app module", () => {
    const html = readFileSync("index.html", "utf8");
    expect(html).toContain('id="app"');
    expect(html).toContain('src="/src/main.js"');
    expect(html).toContain('name="viewport"');
  });

  it("loads the shared stylesheet and Chinese font on every page", () => {
    for (const file of ["index.html", "catalog.html", "product.html", "buy.html", "notes.html"]) {
      const html = readFileSync(file, "utf8");
      expect(html).toContain("Huninn");
      expect(html).toContain("/src/styles.css");
      expect(html).toContain('data-theme="dark"');
      expect(html).toContain('rel="icon"');
      expect(html).toContain('href="./figure/logo/JH_design.png"');
    }
  });
});

it("catalog data can build a product link for every trailer", () => {
  expect(products.every((item) => item.id && item.image.startsWith("./figure/trailer/"))).toBe(true);
});

it("home markup starts a carousel for every trailer", () => {
  const html = homeMarkup();
  expect(html).toContain("data-home-carousel");
  expect(html).toContain("查看目錄");
  expect(html).toContain("私訊粉專購買");
  expect(html).toContain("私訊粉專了解特殊審核規則");
  expect(html).toMatch(/data-hero-review[^>]*hidden/);
  expect(html).not.toMatch(/data-hero-buy[^>]*hidden/);
  expect(html).toContain(`01 / ${String(products.length).padStart(2, "0")}`);
  expect(html).toContain(products[0].name);
  expect(html).toContain("超級砂石斗拖車");
  expect(html).not.toContain("台灣超級砂石斗拖車");
  expect(html).toContain('data-hero-image');
  expect(html).toContain(`data-product-id="${products[0].id}"`);
  expect(html).toContain('class="shot-mark"');
  expect(html).toContain("./figure/logo/JH_design_wordmark.png");
});

it("home dock shows the convenience-store fee after the price for sellable trailers", () => {
  const html = homeMarkup();
  const home = readFileSync("src/home.js", "utf8");
  const heamc = products.find((item) => item.id === "heamc");
  expect(html).toContain(products[0].priceLabel);
  expect(html).toMatch(/data-hero-price[^>]*>[^<]+<\/span>[\s\S]*超商代碼 \+50 元/);
  expect(html).toContain('data-hero-fee');
  expect(html).toContain("超商代碼 +50 元");
  expect(html).not.toMatch(/data-hero-fee[^>]*hidden/);
  expect(html).toContain("查看目錄");
  expect(html).toContain("私訊粉專購買");
  expect(html).toContain("上一件");
  expect(html).toContain("下一件");
  expect(heamc.paused).toBe(true);
  expect(heamc.details).not.toContain("超商代碼 +50 元");
  expect(home).toContain("data-hero-fee");
  expect(home).toMatch(/fee\.hidden\s*=\s*item\.paused/);
  expect(readFileSync("src/products.js", "utf8")).toContain("超商代碼 +50 元");
});

it("home dock shows the special-review Facebook link only for the paused trailer", () => {
  const html = homeMarkup();
  const home = readFileSync("src/home.js", "utf8");
  const css = readFileSync("src/styles.css", "utf8");
  expect(html).toContain("data-hero-review");
  expect(html).toContain("私訊粉專了解特殊審核規則");
  expect(html).toMatch(/data-hero-buy[^>]*>私訊粉專購買/);
  expect(html).toMatch(/data-hero-review[^>]*href="https:\/\/www\.facebook\.com\/jh\.3d\.design\.tw\/"[^>]*target="_blank"[^>]*rel="noopener"/);
  expect(html).toMatch(/data-hero-review[^>]*hidden/);
  expect(home).toContain("data-hero-review");
  expect(home).toMatch(/buy\.hidden\s*=\s*item\.paused/);
  expect(home).toMatch(/review\.hidden\s*=\s*!item\.paused/);
  expect(css).toMatch(/\.dock-actions\s*\{[^}]*flex-wrap:\s*wrap/s);
  expect(css).toMatch(/\.dock-actions \.cta\s*\{[^}]*min-height:\s*44px/s);
});

it("home dock fee stays a prominent red companion to the yellow price", () => {
  const html = homeMarkup();
  const css = readFileSync("src/styles.css", "utf8");
  const home = readFileSync("src/home.js", "utf8");
  expect(html).toContain("NT$ 2,500");
  expect(html).toContain("超商代碼 +50 元");
  expect(html).toContain('class="dock-fee"');
  expect(html).not.toMatch(/class="[^"]*dock-fee[^"]*price/);
  expect(css).toMatch(/\.dock-price\s*\{[^}]*align-items:\s*center/s);
  expect(css).toMatch(/\.dock-price\s*\{[^}]*flex-wrap:\s*wrap/s);
  expect(css).toMatch(/\.dock-price\s*\{[^}]*width:\s*fit-content/s);
  expect(css).toMatch(/\.dock-price\s*\{[^}]*max-width:\s*100%/s);
  expect(css).toMatch(/\.price\s*\{[^}]*border-left:\s*0/s);
  expect(css).toMatch(/\.price::before\s*\{[^}]*rotate\(45deg\)/s);
  expect(css).toMatch(/\.price::after\s*\{[^}]*border-radius:\s*50%/s);
  expect(css).toMatch(/html\[data-theme="dark"\]\s*\.price\s*\{[^}]*--tag-line:\s*#f0c400/s);
  expect(css.match(/\.dock-price\s*\{[^}]*\}/s)?.[0] ?? "").not.toMatch(/(?<!max-)width:\s*100%/);
  expect(css).toMatch(/\.dock-fee\s*\{[^}]*color:\s*(?:var\(--law\)|#b00018)/s);
  expect(css).toMatch(/\.dock-fee\s*\{[^}]*font-weight:\s*(?:800|700|bold)/s);
  expect(css).toMatch(/\.dock-fee\s*\{[^}]*font-size:\s*0\.8[0-9]rem/s);
  expect(css).toMatch(/\.dock-fee\s*\{[^}]*border:\s*(?:1|2)px solid (?:var\(--law\)|#b00018)/s);
  expect(css).toMatch(/html\[data-theme="dark"\]\s*\.dock-fee\s*\{[^}]*color:\s*#ff5a5a/s);
  expect(css).not.toMatch(/\.dock-fee\s*\{[^}]*color:\s*var\(--mute\)/s);
  expect(css).not.toMatch(/\.dock-fee\s*\{[^}]*background:\s*(?:var\(--(?:price-bg|signal|cta-bg)\)|#f0c400)/s);
  expect(css).not.toMatch(/\.dock-fee\s*\{[^}]*color:\s*var\(--(?:price|signal|cta-ink)\)/s);
  expect(css).toMatch(/\.dock-fee\[hidden\]\s*\{[^}]*display:\s*none/s);
  expect(css).toMatch(/@media \(max-width: 767px\)[\s\S]*\.dock \.dock-fee\s*\{[^}]*font-size:\s*0\.[89][0-9]?rem/s);
  expect(home).toMatch(/fee\.hidden\s*=\s*item\.paused/);
});

it("hero carousel keeps a shared frame and enlarges only owing and heamc", () => {
  const css = readFileSync("src/styles.css", "utf8");
  const home = readFileSync("src/home.js", "utf8");
  expect(css).toContain("aspect-ratio: 660 / 270");
  expect(css).toMatch(/\.hero-stage img\s*\{[^}]*object-fit:\s*contain/s);
  expect(css).toContain('.hero-stage img[data-product-id="owing"]');
  expect(css).toContain('.hero-stage img[data-product-id="heamc"]');
  expect(css).toMatch(/data-product-id="heamc"[\s\S]*object-fit:\s*cover/);
  expect(css).toMatch(/\.hero-stage\s*\{[^}]*aspect-ratio:\s*660\s*\/\s*270/s);
  expect(css).not.toMatch(/\.hero-stage\s*\{[^}]*max-height/s);
  expect(css).toMatch(/\.hero-stage \.shot-mark\s*\{[^}]*inset:\s*auto\s+\S+\s+\S+\s+auto/s);
  expect(home).toContain("dataset.productId");
});

it("catalog markup links Heamc and shows the paused price", () => {
  const html = catalogMarkup();
  expect(html).toContain("product.html?id=heamc");
  expect(html).toContain("暫停銷售");
  expect(html).toContain("重機板拖車");
  expect(html).not.toContain("台灣重機板拖車");
  expect(html).toContain("超級砂石斗拖車");
  expect(html).not.toContain("台灣超級砂石斗拖車");
});

it("catalog rows show the convenience-store fee under the price for sellable trailers", () => {
  const html = catalogMarkup();
  const css = readFileSync("src/styles.css", "utf8");
  const rowOf = (id) => html.match(new RegExp(`<a class="row" href="\\./product\\.html\\?id=${id}">[\\s\\S]*?<\\/a>`))[0];
  const superRow = rowOf("super");
  const heamcRow = rowOf("heamc");
  expect(superRow).toContain("NT$ 2,500");
  expect(superRow).toMatch(/class="price latin">NT\$ 2,500<\/span>[\s\S]*超商代碼 \+50 元/);
  expect(superRow).toContain("超商代碼 +50 元");
  expect(superRow).not.toContain("超商代碼+50");
  expect(heamcRow).toContain("暫停銷售");
  expect(heamcRow).not.toContain("超商代碼 +50 元");
  for (const item of products) {
    const row = rowOf(item.id);
    if (item.paused) expect(row).not.toContain("超商代碼 +50 元");
    else expect(row).toContain("超商代碼 +50 元");
    expect(row).toContain(`href="./product.html?id=${item.id}"`);
  }
  expect(css).toMatch(/\.row-fee\s*\{[^}]*color:\s*(?:var\(--law\)|#b00018)/s);
  expect(css).toMatch(/html\[data-theme="dark"\]\s*\.row-fee\s*\{[^}]*color:\s*#ff5a5a/s);
  expect(css).not.toMatch(/\.row-fee\s*\{[^}]*color:\s*var\(--mute\)/s);
  expect(css).not.toMatch(/\.row-fee\s*\{[^}]*background:/s);
});

it("catalog rows highlight only the Version chip and keep the rest of the summary", () => {
  const html = catalogMarkup();
  const css = readFileSync("src/styles.css", "utf8");
  const rowOf = (id) => html.match(new RegExp(`<a class="row" href="\\./product\\.html\\?id=${id}">[\\s\\S]*?<\\/a>`))[0];
  const superRow = rowOf("super");
  const flatbedRow = rowOf("flatbed");
  expect(superRow).toContain('<span class="row-ver">Version 1.60</span>');
  expect(superRow).toContain("方/西瓜斗");
  expect(superRow).toContain("獨立貨物(11種)");
  expect(superRow).not.toMatch(/class="row-ver">[^<]*方\/西瓜斗/);
  expect(superRow).toContain('href="./product.html?id=super"');
  expect(flatbedRow).toContain('<span class="row-ver">Version 1.61</span>');
  expect(flatbedRow).toContain("底盤1種(後舉)");
  expect(flatbedRow).toContain("獨立貨物(32種)");
  expect(flatbedRow).not.toContain("Version 1.60");
  for (const item of products) {
    const row = rowOf(item.id);
    const version = item.summary.match(/^Version\s+\S+/)?.[0];
    expect(row).toContain(`href="./product.html?id=${item.id}"`);
    if (version) {
      expect(row).toContain(`<span class="row-ver">${version}</span>`);
      const rest = item.summary.slice(version.length).replace(/^\s*·\s*/, "");
      if (rest) expect(row).toContain(rest);
      expect(row).not.toMatch(new RegExp(`class="row-ver">[^<]*${rest.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
    } else {
      expect(row).not.toContain('class="row-ver"');
      expect(row).not.toContain("Version");
      expect(row).toContain(item.summary);
    }
  }
  expect(css).toMatch(/\.row-ver\s*\{[^}]*background:\s*(?:#f0c400|var\(--signal\))/s);
  expect(css).toMatch(/\.row-ver\s*\{[^}]*color:\s*(?:#0b0d10|#000(?:000)?)/s);
  expect(css).toMatch(/\.row-ver\s*\{[^}]*border:\s*(?:1|2)px solid (?:#0b0d10|#000(?:000)?)/s);
  expect(css).not.toMatch(/\.row-ver\s*\{[^}]*(?:#b00018|#ff5a5a|var\(--law\))/s);
  expect(css).toMatch(/html\[data-theme="dark"\]\s*\.row-ver\s*\{[^}]*(?:background|color|border)/s);
  expect(css).toMatch(/html\[data-theme="dark"\]\s*\.row-ver\s*\{[^}]*color:\s*(?:#0b0d10|#f0c400|#fff|#ffffff)/s);
  expect(css).not.toMatch(/html\[data-theme="dark"\]\s*\.row-ver\s*\{[^}]*(?:#b00018|#ff5a5a|var\(--law\))/s);
  expect(css).toMatch(/\.row-ver\s*\{[^}]*max-width:\s*100%/s);
  expect(css).toMatch(/@media \(max-width: 767px\), \(min-width: 768px\) and \(max-width: 1099px\) and \(orientation: portrait\)[\s\S]*\.row-ver\s*\{[^}]*(?:display:\s*inline-flex|visibility:\s*visible|font-size:)/s);
});

it("does not invent a catalog version chip when the summary has no Version", () => {
  const html = catalogSummaryMarkup("方/西瓜斗 · 獨立貨物(11種)");
  expect(html).toBe("<small>方/西瓜斗 · 獨立貨物(11種)</small>");
  expect(html).not.toContain("Version");
  expect(html).not.toContain("row-ver");
  expect(catalogSummaryMarkup("Version 1.60 · 方/西瓜斗 · 獨立貨物(11種)")).toContain('<span class="row-ver">Version 1.60</span>');
  expect(catalogSummaryMarkup("Version 1.61 · 底盤1種(後舉) · 獨立貨物(32種)")).toContain('<span class="row-ver">Version 1.61</span>');
});

it("catalog row thumbs share one frame and enlarge only owing and heamc", () => {
  const html = catalogMarkup();
  const css = readFileSync("src/styles.css", "utf8");
  for (const item of products) {
    expect(html).toContain(`class="row" href="./product.html?id=${item.id}"`);
    expect(html).toContain(`data-product-id="${item.id}"`);
  }
  expect(css).toMatch(/\.row-shot\s*\{[^}]*aspect-ratio:\s*660\s*\/\s*270/s);
  expect(css).toMatch(/\.row-shot img\s*\{[^}]*object-fit:\s*contain/s);
  expect(css).toContain('.row-shot img[data-product-id="owing"]');
  expect(css).toContain('.row-shot img[data-product-id="heamc"]');
  expect(css).toMatch(/\.row-shot img\[data-product-id="heamc"\][\s\S]*?object-fit:\s*cover/);
  expect(css).toMatch(/\.row-shot img\[data-product-id="owing"\][\s\S]*?width:\s*114%/);
});

it("product pages show one cargo overview image per trailer", () => {
  const css = readFileSync("src/styles.css", "utf8");
  const expected = {
    super: "總覽_01_超級砂石斗.png",
    semi: "總覽_02_預拌拖車.png",
    weird: "總覽_03_怪手板拖車.png",
    owing: "總覽_04_歐翼拖車.png",
    flatbed: "總覽_05_平板拖車.png",
    tank: "總覽_06_氣體槽拖車.png",
    bulk: "總覽_07_散裝槽拖車.png",
    sink: "總覽_08_水槽拖車.png",
    heamc: "總覽_12_重機低板拖車.png"
  };
  for (const item of products) {
    const html = productMarkup(item.id);
    const file = expected[item.id];
    expect(item.cargoImage).toBe(`./figure/cargo/${file}`);
    const cargo = html.match(/<section class="cargo"[\s\S]*?<\/section>/)?.[0] ?? "";
    expect(html).toContain("data-cargo");
    expect(html).toContain("<h2>貨物</h2>");
    expect(html).toContain(item.details.find((line) => line.startsWith("獨立貨物")));
    expect(cargo).not.toContain("<p>");
    expect(cargo).not.toContain("獨立貨物");
    expect(html.match(/<img /g)).toHaveLength(3);
    expect(html).toContain('class="shot-mark"');
    expect(html).toContain("./figure/logo/JH_design_wordmark.png");
    expect(html).toContain(item.cargoImage.split("/").map(encodeURIComponent).join("/").replaceAll("%2E", "."));
    expect(existsSync(item.cargoImage.replace("./", ""))).toBe(true);
    expect(cargo).toContain("cargo-watermark");
    expect(cargo).toContain("background-image: url('./figure/logo/JH_design_watermark.png')");
    expect(cargo).not.toContain("--cargo-mark");
    expect(existsSync("figure/logo/JH_design_watermark.png")).toBe(true);
    expect(html).not.toContain("data-cargo-slot");
    expect(html).not.toContain("cargo-grid");
  }
  expect(productMarkup("missing")).not.toContain("data-cargo");
  expect(css).toMatch(/\.cargo-sheet\s*\{[^}]*width:\s*100%/s);
  expect(css).toMatch(/\.cargo-sheet\s*\{[^}]*height:\s*auto/s);
  expect(css).toMatch(/\.cargo-sheet\s*\{[^}]*object-fit:\s*contain/s);
  expect(css).toMatch(/\.cargo-watermark\s*\{[^}]*rotate\(-?\d+deg\)/s);
  expect(css).toMatch(/\.cargo-watermark\s*\{[^}]*background-size:\s*440px\s+180px/s);
  expect(css).not.toMatch(/\.cargo-watermark\s*\{[^}]*background-image:\s*var\(--cargo-mark\)/s);
  expect(css).not.toMatch(/\.cargo-grid\s*\{/);
});

it("product detail photos share the home frame and enlarge only owing and heamc", () => {
  const css = readFileSync("src/styles.css", "utf8");
  for (const item of products) {
    expect(productMarkup(item.id)).toContain(`data-product-id="${item.id}"`);
  }
  expect(css).toMatch(/\.detail \.shot\s*\{[^}]*aspect-ratio:\s*660\s*\/\s*270/s);
  expect(css).toMatch(/\.detail \.shot img\s*\{[^}]*object-fit:\s*contain/s);
  expect(css).toContain('.detail .shot img[data-product-id="owing"]');
  expect(css).toContain('.detail .shot img[data-product-id="heamc"]');
  expect(css).toMatch(/\.detail \.shot img\[data-product-id="heamc"\][\s\S]*?object-fit:\s*cover/);
  expect(css).toMatch(/\.detail \.shot img\[data-product-id="owing"\][\s\S]*?width:\s*114%/);
  expect(productMarkup("super")).toContain('class="shot-mark"');
  expect(productMarkup("super")).toContain("./figure/logo/JH_design_wordmark.png");
  expect(css).toMatch(/\.detail \.shot \.shot-mark\s*\{[^}]*inset:\s*auto\s+[^;]*bottom|inset:\s*auto\s+\S+\s+\S+\s+auto/s);
  expect(css).toMatch(/@media \(max-width: 1099px\) \{\s*\.detail \{\s*grid-template-columns:\s*1fr/);
});

it("hides the buy button for the paused trailer", () => {
  expect(productMarkup("tank")).toContain("私訊粉專購買");
  expect(productMarkup("tank")).not.toContain("私訊粉專了解特殊審核規則");
  expect(productMarkup("heamc")).toContain("暫停銷售");
  expect(productMarkup("heamc")).not.toContain("私訊粉專購買");
  expect(productMarkup("heamc")).toContain("私訊粉專了解特殊審核規則");
  expect(productMarkup("heamc")).toMatch(/href="https:\/\/www\.facebook\.com\/jh\.3d\.design\.tw\/"[^>]*target="_blank"[^>]*rel="noopener"/);
  expect(productMarkup("missing")).toContain("找不到這款拖車");
});

it("renders official Super lines and trailer add-on modules", () => {
  const superHtml = productMarkup("super");
  for (const line of [
    "Version 1.60",
    "拖車瀏覽器(可查看貨物及預先瀏覽改裝配件)",
    "底盤2種(3軸前/後舉)",
    "車斗2種(方/西瓜斗)",
    "方斗(舉放斗非動畫)",
    "西瓜斗(開收網非動畫)",
    "獨立貨物(11種)",
    "超商代碼 +50 元"
  ]) {
    expect(superHtml).toContain(line);
  }
  const heamcHtml = productMarkup("heamc");
  expect(heamcHtml).toContain("需特殊審核");
  expect(heamcHtml).toContain("重機板收放尾板動畫");
  expect(heamcHtml).toContain("<h1>重機板拖車</h1>");
  expect(heamcHtml).toContain("JH TW Heamc Trailer");
  expect(heamcHtml).not.toContain("台灣重機板拖車");
  expect(heamcHtml).not.toContain("私訊粉專購買");
  expect(heamcHtml).toContain("私訊粉專了解特殊審核規則");
  expect(superHtml).toContain("私訊粉專購買");
  expect(superHtml).not.toContain("私訊粉專了解特殊審核規則");
  expect(superHtml).toContain("<h1>超級砂石斗拖車</h1>");
  expect(superHtml).not.toContain("台灣超級砂石斗拖車");
  for (const id of products.map((item) => item.id)) {
    const html = productMarkup(id);
    expect(html).toContain("以下為購買拖車的附加模組，為本賣場拖車專用!!!");
    expect(html).toContain("JH/NBH Lightpack");
    expect(html).toContain("賣場拖車專用台灣燈包模組");
    expect(html).toContain("JH/NBH Taiwan License Plate");
    expect(html).not.toContain("NBH/JH Lightpack");
    expect(html).not.toContain("NBH/JH Taiwan License Plate");
    expect(html).toContain("賣場拖車專用台灣車牌模組");
    expect(html).toContain("售價 NTD : ----");
    expect(html).toContain("JH trailer wheel accessories");
    expect(html).toContain("賣場拖車專用輪框模組");
    expect(html).toContain("暫停附贈");
  }
});

it("product detail emphasizes the convenience-store fee apart from spec bullets", () => {
  const css = readFileSync("src/styles.css", "utf8");
  for (const item of products) {
    const html = productMarkup(item.id);
    const list = html.match(/<ul>[\s\S]*?<\/ul>/)?.[0] ?? "";
    for (const line of item.details) {
      if (line === "超商代碼 +50 元") {
        expect(list).not.toContain(line);
        expect(html).not.toContain(`<li>${line}</li>`);
        expect(html).toContain(`class="spec-fee">${line}</`);
        expect(html).toMatch(/<\/ul>\s*<p class="spec-fee">超商代碼 \+50 元<\/p>/);
        expect(html).toMatch(/class="spec-fee">超商代碼 \+50 元<\/p>[\s\S]*私訊粉專購買/);
      } else if (/^Version\s/.test(line)) {
        expect(list).toContain(line);
        expect(list).toContain(`<li class="spec-version">${line}</li>`);
      } else {
        expect(list).toContain(`<li>${line}</li>`);
      }
    }
    if (item.paused) {
      expect(html).not.toContain("超商代碼 +50 元");
      expect(html).not.toContain('class="spec-fee"');
    } else {
      expect(html).toContain("超商代碼 +50 元");
      expect(html).not.toContain("超商代碼+50");
    }
  }
  const owing = productMarkup("owing");
  expect(owing).toContain("NT$ 3,000");
  expect(owing).toContain("歐翼車廂開閉動畫及油壓桿動畫");
  expect(owing).toContain("私訊粉專購買");
  expect(owing).toContain("JH/NBH Lightpack");
  expect(css).toMatch(/\.spec-fee\s*\{[^}]*color:\s*(?:var\(--law\)|#b00018)/s);
  expect(css).toMatch(/\.spec-fee\s*\{[^}]*font-weight:\s*(?:800|700|bold)/s);
  expect(css).toMatch(/\.spec-fee\s*\{[^}]*border:\s*(?:1|2)px solid (?:var\(--law\)|#b00018)/s);
  expect(css).toMatch(/html\[data-theme="dark"\]\s*\.spec-fee\s*\{[^}]*color:\s*#ff5a5a/s);
  expect(css).not.toMatch(/\.spec-fee\s*\{[^}]*color:\s*var\(--mute\)/s);
  expect(css).not.toMatch(/\.spec-fee\s*\{[^}]*background:\s*(?:var\(--(?:price-bg|signal|cta-bg)\)|#f0c400)/s);
  expect(css).toMatch(/\.spec-fee\s*\{[^}]*max-width:\s*100%/s);
  expect(css).toMatch(/\.spec-fee\s*\{[^}]*overflow-wrap:\s*anywhere/s);
});

it("product detail shows the version line as a compact yellow chip", () => {
  const css = readFileSync("src/styles.css", "utf8");
  expect(productMarkup("owing")).toContain('<li class="spec-version">Version 1.60</li>');
  expect(productMarkup("owing")).toContain("NT$ 3,000");
  expect(productMarkup("flatbed")).toContain('<li class="spec-version">Version 1.61</li>');
  expect(productMarkup("heamc")).toContain("需特殊審核");
  expect(productMarkup("heamc")).toContain('<li class="spec-version">Version 1.60</li>');
  expect(productMarkup("heamc")).toContain("私訊粉專了解特殊審核規則");
  for (const item of products) {
    const html = productMarkup(item.id);
    const list = html.match(/<ul>[\s\S]*?<\/ul>/)?.[0] ?? "";
    const version = item.details.find((line) => /^Version\s/.test(line));
    if (version) {
      expect(list).toContain(`<li class="spec-version">${version}</li>`);
      expect(list).not.toContain(`<li>${version}</li>`);
      expect(html).toContain(version);
    } else {
      expect(html).not.toContain("spec-version");
    }
    for (const line of item.details) {
      if (line === version || line === "超商代碼 +50 元") continue;
      expect(list).toContain(`<li>${line}</li>`);
    }
    expect(html).toContain(item.priceLabel);
    if (!item.paused) {
      expect(html).toContain("超商代碼 +50 元");
      expect(html).toContain('class="spec-fee"');
      expect(html).toContain("私訊粉專購買");
    }
  }
  expect(css).toMatch(/\.spec li\.spec-version\s*\{[^}]*list-style:\s*none/s);
  expect(css).toMatch(/\.spec li\.spec-version\s*\{[^}]*background:\s*#f0c400/s);
  expect(css).toMatch(/\.spec li\.spec-version\s*\{[^}]*color:\s*#0b0d10/s);
  expect(css).toMatch(/\.spec li\.spec-version\s*\{[^}]*max-width:\s*100%/s);
  expect(css).toMatch(/\.spec li\.spec-version\s*\{[^}]*overflow-wrap:\s*anywhere/s);
  expect(css).toMatch(/html\[data-theme="dark"\]\s*\.spec li\.spec-version\s*\{[^}]*background:\s*#f0c400/s);
  expect(css).toMatch(/html\[data-theme="dark"\]\s*\.spec li\.spec-version\s*\{[^}]*color:\s*#0b0d10/s);
  expect(css).not.toMatch(/\.spec li\.spec-version\s*\{[^}]*color:\s*(?:var\(--law\)|#b00018|#ff5a5a)/s);
  expect(css).not.toMatch(/\.spec li\.spec-version\s*\{[^}]*border:[^;]*(?:var\(--law\)|#b00018|#ff5a5a)/s);
  expect(css).toMatch(/@media \(max-width: 767px\)[\s\S]*\.spec li\.spec-version\s*\{[^}]*font-size:\s*0\.[89][0-9]?rem/s);
});

it("product detail copies the Chinese product name", () => {
  const css = readFileSync("src/styles.css", "utf8");
  const main = readFileSync("src/main.js", "utf8");
  expect(main).toContain("initCopyName");
  expect(productMarkup("missing")).not.toContain("data-copy-name");
  for (const item of products) {
    const html = productMarkup(item.id);
    expect(html).toContain(`<h1>${item.name}</h1>`);
    expect(html).toContain(`data-copy-name="${item.name}"`);
    expect(html).toContain('aria-label="複製名稱"');
    expect(html).toContain('class="copy-icon"');
    expect(html).not.toContain(">複製名稱</button>");
    expect(html).toContain(item.englishName);
    expect(html).not.toContain(`data-copy-name="${item.englishName}"`);
  }
  expect(productMarkup("super")).toContain('data-copy-name="超級砂石斗拖車"');
  expect(productMarkup("heamc")).toContain('data-copy-name="重機板拖車"');
  expect(css).toMatch(/\.copy-name\s*\{[^}]*width:\s*44px/s);
  expect(css).toMatch(/\.copy-name\s*\{[^}]*min-height:\s*44px/s);
  expect(css).toMatch(/\.spec-name\s*\{[^}]*width:\s*fit-content/s);
  expect(css).toMatch(/\.spec-name\s*\{[^}]*align-items:\s*center/s);
  expect(css).toMatch(/\.copy-name\s*\{[^}]*border:\s*0/s);
  expect(css).toMatch(/\.copy-name\[data-copied="true"\]\s*\{[^}]*background:\s*transparent/s);
  expect(css).toMatch(/html\[data-theme="dark"\]\s*\.copy-name\s*\{[^}]*color:\s*#f0c400/s);
  expect(css).not.toMatch(/html\[data-theme="dark"\]\s*\.copy-name\s*\{[^}]*border-color:\s*#f0c400/s);
  expect(css).toMatch(/\.copy-name-status\s*\{[^}]*clip:\s*rect\(0,\s*0,\s*0,\s*0\)/s);
});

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

it("footer keeps the locked copyright in the Latin display font", () => {
  const css = readFileSync("src/styles.css", "utf8");
  const render = readFileSync("src/render.js", "utf8");
  expect(render).toContain("<footer><span>© 2027 JH Design . All rights reserved.</span></footer>");
  expect(css).toMatch(/footer\s*\{[^}]*font-family:\s*"Archivo"/s);
  expect(css).toMatch(/footer\s*\{[^}]*font-stretch:\s*125%/s);
  expect(css).toMatch(/footer\s*\{[^}]*justify-content:\s*center/s);
  expect(css).toMatch(/footer::before\s*\{[^}]*repeating-linear-gradient\(-45deg,\s*#0b0d10 0 6px,\s*#f0c400 6px 12px\)/s);
  expect(css).toMatch(/footer span\s*\{[^}]*white-space:\s*nowrap/s);
  expect(css).toMatch(/@media \(max-width: 767px\)[\s\S]*footer\s*\{[^}]*font-size:\s*0\.68rem/s);
});

it("renders signs and the updated purchase notes", () => {
  const html = notesMarkup();
  expect(html).toContain("購買前必讀");
  expect(html).toContain("Jh Design｜模組購買須知");
  expect(html).toContain("class=\"key\"");
  expect(html).toContain("<h2>授權範圍</h2>");
  expect(html).toContain("<em>01</em>");
  expect(html).not.toContain("一、");
  expect(html).not.toContain("二、");
  expect(html).not.toContain("三、");
  expect(html).not.toContain("四、");
  expect(html).toContain("將模組或其相關檔案上傳、輸入至 AI 工具，進行訓練、生成、修改或衍生創作。");
  expect(html).toContain("取消 Google 雲端硬碟下載連結的共享權限。");
  expect(html).toContain("禁止將檔案輸入 AI 工具進行改作。");
  expect(html).toContain("Google 雲端載點共享權限");
  expect(html).toContain("完成購買即表示您已了解並同意遵守本購買須知。");
  expect(html).not.toContain("無七日鑑賞期");
  expect(html).not.toContain("遊戲內紅點");
  const css = readFileSync("src/styles.css", "utf8");
  expect(css).toMatch(/\.sign em\s*\{[^}]*repeating-linear-gradient\(-45deg,\s*#0b0d10 0 6px,\s*#f0c400 6px 12px\)/s);
  expect(css).toMatch(/\.sign em span\s*\{[^}]*background:\s*#0b0d10/s);
  expect(css).toMatch(/\.sign em span\s*\{[^}]*color:\s*#ffffff/s);
  expect(css).toMatch(/\.sign em span\s*\{[^}]*font-weight:\s*800/s);
});

it("defines phone, tablet, and desktop layout rules", () => {
  const css = readFileSync("src/styles.css", "utf8");
  expect(css).toContain("@media (max-width: 767px)");
  expect(css).toContain("@media (min-width: 768px) and (max-width: 1099px) and (orientation: portrait)");
  expect(css).toContain("@media (min-width: 768px) and (max-width: 1099px) and (orientation: landscape)");
  expect(css).toContain("@media (min-width: 1100px)");
  expect(css).toContain("overflow-x: hidden");
});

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

it("header keeps only the English JH DESIGN wordmark and swaps it with the theme", () => {
  const render = readFileSync("src/render.js", "utf8");
  const theme = readFileSync("src/theme.js", "utf8");
  const css = readFileSync("src/styles.css", "utf8");
  expect(render).toContain('data-wordmark');
  expect(render).toContain('alt="JH DESIGN"');
  expect(render).toContain('./figure/logo/JH_design_wordmark.png');
  expect(render).not.toContain("data-logo");
  expect(render).not.toContain('<span class="latin">JH DESIGN</span>');
  expect(theme).toContain("data-wordmark");
  expect(theme).not.toContain("data-logo");
  expect(theme).toContain("./figure/logo/JH_design_wordmark.png");
  expect(theme).toContain("./figure/logo/JH_design_wordmark_dark.png");
  expect(existsSync("figure/logo/JH_design_wordmark.png")).toBe(true);
  expect(existsSync("figure/logo/JH_design_wordmark_dark.png")).toBe(true);
  expect(css).toMatch(/\.brand img\[data-wordmark\]\s*\{[^}]*height:\s*22px/s);
  expect(css).toMatch(/@media \(max-width: 767px\)[\s\S]*\.brand img\[data-wordmark\]\s*\{[^}]*max-width:/s);
});

it("production build keeps pages and trailer images", () => {
  expect(existsSync("dist/index.html")).toBe(true);
  expect(existsSync("dist/notes.html")).toBe(true);
  expect(existsSync("dist/figure/trailer/2_owing.png")).toBe(true);
  expect(existsSync("dist/figure/cargo/總覽_01_超級砂石斗.png")).toBe(true);
  expect(existsSync("dist/figure/cargo/總覽_05_平板拖車.png")).toBe(true);
  expect(existsSync("dist/figure/cargo/01_super")).toBe(false);
  expect(existsSync("dist/figure/logo/JH_design.png")).toBe(true);
  expect(existsSync("dist/figure/logo/JH_design.jpg")).toBe(true);
  expect(existsSync("dist/figure/logo/JH_design_wordmark.png")).toBe(true);
  expect(existsSync("dist/figure/logo/JH_design_wordmark_dark.png")).toBe(true);
  expect(existsSync("dist/figure/logo/JH_design_watermark.png")).toBe(true);
  expect(readFileSync("dist/assets/" + readdirSync("dist/assets").find((name) => name.endsWith(".js")), "utf8")).toContain("background-image: url('./figure/logo/JH_design_watermark.png')");
  expect(existsSync("figure/logo/JH_design_.png")).toBe(false);
  expect(existsSync("figure/logo/JH_design_.jpg")).toBe(false);
  expect(existsSync("public/figure")).toBe(false);
  expect(existsSync("docs")).toBe(false);
  expect(readFileSync("dist/notes.html", "utf8")).toContain("notes");
  expect(readFileSync("dist/index.html", "utf8")).toContain('rel="icon"');
  expect(readFileSync("dist/index.html", "utf8")).toContain("./figure/logo/JH_design.png");
  expect(readdirSync("dist/assets").some((name) => /^JH_design-.*\.png$/i.test(name))).toBe(false);
});
