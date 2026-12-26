import { describe, expect, it } from "vitest";
import { addonCopy, buyCopy, lawUrl, notesCopy } from "../src/copy.js";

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

  it("keeps add-on module names and the paused wheel gift status", () => {
    expect(addonCopy.heading).toBe("以下為購買拖車的附加模組，為本賣場拖車專用!!!");
    expect(addonCopy.modules.map((mod) => mod.name)).toEqual([
      "NBH/JH Lightpack",
      "NBH/JH Taiwan License Plate",
      "JH trailer wheel accessories"
    ]);
    expect(addonCopy.modules[0].price).toBe("購買拖車的附加模組 售價 NTD : ----");
    expect(addonCopy.modules[1].price).toBe("購買拖車的附加模組 售價 NTD : ----");
    expect(addonCopy.modules[2].price).toBe("購買拖車的附加模組 售價 NTD : 暫停附贈");
  });
});
