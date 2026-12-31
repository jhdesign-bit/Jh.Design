import { describe, expect, it } from "vitest";
import { addonCopy, buyCopy, notesCopy } from "../src/copy.js";

describe("copy", () => {
  it("keeps buy steps, stores, and payment fee", () => {
    expect(buyCopy.intro).toContain("售價另加超商代碼 50 元");
    expect(buyCopy.steps).toHaveLength(4);
    expect(buyCopy.stores.map((store) => store.kiosk)).toEqual(["ibon", "Famiport", "Life-ET", "OK·go"]);
    expect(buyCopy.links.kiosk).toBe("https://support.ecpay.com.tw/4920/#kiosk");
  });

  it("keeps the updated module purchase notes in full", () => {
    const text = JSON.stringify(notesCopy);
    expect(notesCopy.heading).toBe("Jh Design｜模組購買須知");
    expect(notesCopy.signs.length).toBeGreaterThanOrEqual(6);
    expect(notesCopy.sections.map((section) => section.title)).toEqual([
      "授權範圍",
      "禁止事項",
      "違規處理",
      "購買確認",
      "禁止事項",
      "違規處理"
    ]);
    expect(notesCopy.sections.map((section) => section.title).join("")).not.toMatch(/[一二三四五六七八九十]、/);
    for (const clause of [
      "模組僅授權購買者本人使用，不得轉讓或提供他人使用。",
      "模組內之原創模型、貼圖及相關設計的著作權均屬 Jh Design 所有，購買模組不代表取得其著作權。",
      "如模組附有「自定義塗裝／自定義貼圖」檔案，購買者僅可修改指定檔案供個人使用，不得另行發布、分享或販售。",
      "未經 Jh Design 書面授權，禁止以下行為：",
      "拆解、解包模組，或擷取其中的模型、貼圖及相關檔案。",
      "擅自修改模型、貼圖或設定檔，但前述允許自定義的檔案除外。",
      "拆取、移植或挪用模組部件至其他模組。",
      "以任何形式分享、轉發、交換、共用、轉載、轉讓或二次販售模組。",
      "將模組或其相關檔案上傳、輸入至 AI 工具，進行訓練、生成、修改或衍生創作。",
      "如經查證購買者有上述違規行為，Jh Design 有權採取以下措施：",
      "終止購買者的模組使用授權。",
      "取消 Google 雲端硬碟下載連結的共享權限。",
      "停止提供後續模組更新及技術支援。",
      "將違規者列入黑名單，拒絕其未來購買任何 Jh Design 模組。",
      "視侵權情節，依法追究相關法律責任。",
      "因違反授權條款而遭終止使用授權者，除依法應予退款之情形外，恕不退款。",
      "請於購買前詳細閱讀並確認上述條款。完成購買即表示您已了解並同意遵守本購買須知。",
      "感謝您對 Jh Design 的支持，請尊重原創設計與開發成果，共同維護良好的模組創作環境。",
      "禁止拆解、解包模組，或擷取模型、貼圖等檔案。",
      "禁止私自修改模型、貼圖或設定檔。",
      "禁止拆取部件用於其他模組。",
      "禁止分享、轉發、交換、共用、轉載或二次販售。",
      "禁止將檔案輸入 AI 工具進行改作。",
      "經查證有上述行為，我們有權終止您的模組使用權並列入黑名單。",
      "模組僅販售予購買者本人使用。如發現模組外流給他人使用，將終止該購買者的 Google 雲端載點共享權限，並停止提供後續模組更新。由於模組於購買時已完成交付且可正常使用，該筆交易視為完成，恕不退款。"
    ]) {
      expect(text).toContain(clause);
    }
    expect(text).not.toContain("無七日鑑賞期");
    expect(text).not.toContain("遊戲內紅點");
  });

  it("keeps add-on module names and the paused wheel gift status", () => {
    expect(addonCopy.heading).toBe("以下為購買拖車的附加模組，為本賣場拖車專用!!!");
    expect(addonCopy.modules.map((mod) => mod.name)).toEqual([
      "JH/NBH Lightpack",
      "JH/NBH Taiwan License Plate",
      "JH trailer wheel accessories"
    ]);
    expect(addonCopy.modules[0].price).toBe("購買拖車的附加模組 售價 NTD : ----");
    expect(addonCopy.modules[1].price).toBe("購買拖車的附加模組 售價 NTD : ----");
    expect(addonCopy.modules[2].price).toBe("購買拖車的附加模組 售價 NTD : 暫停附贈");
  });
});
