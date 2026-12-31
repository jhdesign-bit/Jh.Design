import { describe, expect, it } from "vitest";
import { getProduct, products } from "../src/products.js";

describe("products", () => {
  it("lists nine trailers with locked prices and files", () => {
    expect(products).toHaveLength(9);
    expect(products.map((item) => item.name)).toEqual([
      "超級砂石斗拖車",
      "歐翼拖車",
      "預拌拖車",
      "平板拖車",
      "氣體槽拖車",
      "怪手板拖車",
      "散裝槽拖車",
      "水槽拖車",
      "重機板拖車"
    ]);
    expect(products.some((item) => item.name.includes("台灣"))).toBe(false);
    expect(getProduct("super").name).toBe("超級砂石斗拖車");
    expect(getProduct("heamc").name).toBe("重機板拖車");
    expect(getProduct("heamc").englishName).toBe("JH TW Heamc Trailer");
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
    expect(getProduct("flatbed").summary).toContain("獨立貨物(32種)");
    expect(getProduct("flatbed").details).toContain("獨立貨物(32種)");
    expect(getProduct("flatbed").cargoImage).toBe("./figure/cargo/總覽_05_平板拖車.png");
    expect(getProduct("super").details).toEqual([
      "Version 1.60",
      "拖車瀏覽器(可查看貨物及預先瀏覽改裝配件)",
      "底盤2種(3軸前/後舉)",
      "車斗2種(方/西瓜斗)",
      "方斗(舉放斗非動畫)",
      "西瓜斗(開收網非動畫)",
      "獨立貨物(11種)",
      "超商代碼 +50 元"
    ]);
    expect(getProduct("heamc").details).toEqual([
      "需特殊審核",
      "Version 1.60",
      "拖車瀏覽器(可查看貨物及預先瀏覽改裝配件)",
      "底盤1種(前舉)",
      "動態腳架升降",
      "重機板收放尾板動畫",
      "獨立貨物(10種)"
    ]);
  });
});
