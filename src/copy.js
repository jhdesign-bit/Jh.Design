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

export const addonCopy = {
  heading: "以下為購買拖車的附加模組，為本賣場拖車專用!!!",
  modules: [
    {
      name: "NBH/JH Lightpack",
      description: "賣場拖車專用台灣燈包模組",
      price: "購買拖車的附加模組 售價 NTD : ----"
    },
    {
      name: "NBH/JH Taiwan License Plate",
      description: "賣場拖車專用台灣車牌模組",
      price: "購買拖車的附加模組 售價 NTD : ----"
    },
    {
      name: "JH trailer wheel accessories",
      description: "賣場拖車專用輪框模組",
      price: "購買拖車的附加模組 售價 NTD : 暫停附贈"
    }
  ]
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
