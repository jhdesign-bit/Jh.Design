import { cargoByProduct } from "./cargo.js";

const browser = "拖車瀏覽器(可查看貨物及預先瀏覽改裝配件)";
const stand = "動態腳架升降";
export const fee = "超商代碼 +50 元";

export const products = [
  {
    id: "super",
    name: "超級砂石斗拖車",
    englishName: "JH TW Super Trailer",
    priceLabel: "NT$ 2,500",
    image: "./figure/trailer/1_super.png",
    summary: "Version 1.60 · 方/西瓜斗 · 獨立貨物(11種)",
    details: [
      "Version 1.60",
      browser,
      "底盤2種(3軸前/後舉)",
      "車斗2種(方/西瓜斗)",
      "方斗(舉放斗非動畫)",
      "西瓜斗(開收網非動畫)",
      "獨立貨物(11種)",
      fee
    ],
    paused: false
  },
  {
    id: "owing",
    name: "歐翼拖車",
    englishName: "JH TW Owing Trailer",
    priceLabel: "NT$ 3,000",
    image: "./figure/trailer/2_owing.png",
    summary: "Version 1.60 · 開閉動畫 · 獨立貨物(10種)",
    details: [
      "Version 1.60",
      browser,
      "車廂1種",
      "底盤1種(3軸)",
      "歐翼車廂開閉動畫及油壓桿動畫",
      stand,
      "4K AO",
      "獨立貨物(10種)",
      fee
    ],
    paused: false
  },
  {
    id: "semi",
    name: "預拌拖車",
    englishName: "JH TW Semi Trailer",
    priceLabel: "NT$ 2,300",
    image: "./figure/trailer/3_semi.png",
    summary: "Version 1.60 · 滾桶動畫旋轉 · 獨立貨物(7種)",
    details: [
      "Version 1.60",
      browser,
      "底盤1種",
      "滾桶動畫旋轉",
      stand,
      "獨立貨物(7種)",
      fee
    ],
    paused: false
  },
  {
    id: "flatbed",
    name: "平板拖車",
    englishName: "JH TW Flatbed Trailer",
    priceLabel: "NT$ 2,000",
    image: "./figure/trailer/4_flatbed.png",
    summary: "Version 1.61 · 底盤1種(後舉) · 獨立貨物(32種)",
    details: [
      "Version 1.61",
      browser,
      "底盤1種(後舉)",
      stand,
      "獨立貨物(32種)",
      fee
    ],
    paused: false
  },
  {
    id: "tank",
    name: "氣體槽拖車",
    englishName: "JH TW Tank Trailer",
    priceLabel: "NT$ 2,300",
    image: "./figure/trailer/5_tank.png",
    summary: "Version 1.60 · 危險旗子配件 · 獨立貨物(9種)",
    details: [
      "Version 1.60",
      browser,
      "底盤1種(後舉)",
      "危險旗子配件",
      stand,
      "獨立貨物(9種)",
      fee
    ],
    paused: false
  },
  {
    id: "weird",
    name: "怪手板拖車",
    englishName: "JH TW Weird Trailer",
    priceLabel: "NT$ 2,000",
    image: "./figure/trailer/6_weird.png",
    summary: "Version 1.60 · 動態腳架升降 · 獨立貨物(9種)",
    details: [
      "Version 1.60",
      browser,
      "底盤1種",
      stand,
      "獨立貨物(9種)",
      fee
    ],
    paused: false
  },
  {
    id: "bulk",
    name: "散裝槽拖車",
    englishName: "JH TW Bulk Trailer",
    priceLabel: "NT$ 2,345",
    image: "./figure/trailer/7_bulk.png",
    summary: "Version 1.60 · 底盤1種(後舉) · 獨立貨物(4種)",
    details: [
      "Version 1.60",
      browser,
      "底盤1種(後舉)",
      stand,
      "獨立貨物(4種)",
      fee
    ],
    paused: false
  },
  {
    id: "sink",
    name: "水槽拖車",
    englishName: "JH TW Sink Trailer",
    priceLabel: "NT$ 1,800",
    image: "./figure/trailer/8_sink.png",
    summary: "Version 1.60 · 底盤1種(後舉) · 獨立貨物(4種)",
    details: [
      "Version 1.60",
      browser,
      "底盤1種(後舉)",
      stand,
      "獨立貨物(4種)",
      fee
    ],
    paused: false
  },
  {
    id: "heamc",
    name: "重機板拖車",
    englishName: "JH TW Heamc Trailer",
    priceLabel: "暫停銷售",
    image: "./figure/trailer/12_heamc.png",
    summary: "Version 1.60 · 需特殊審核 · 獨立貨物(10種)",
    details: [
      "需特殊審核",
      "Version 1.60",
      browser,
      "底盤1種(前舉)",
      stand,
      "重機板收放尾板動畫",
      "獨立貨物(10種)"
    ],
    paused: true
  }
].map((item) => ({ ...item, cargoImage: cargoByProduct[item.id] || "" }));

export function getProduct(id) {
  return products.find((item) => item.id === id) ?? null;
}
