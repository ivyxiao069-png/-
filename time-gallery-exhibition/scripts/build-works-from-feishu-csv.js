#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const inputPath = process.argv[2];
const outputPath = process.argv[3] || "works.generated.js";

if (!inputPath) {
  console.error("Usage: node scripts/build-works-from-feishu-csv.js <feishu-export.csv> [output.js]");
  process.exit(1);
}

const zoneMap = {
  "成长展区": "growth",
  "创作展区": "creation",
  "行动展区": "action",
  "生活展区": "life",
  "未来展区": "future"
};

const statusMap = {
  "已通过": "approved",
  "待审核": "draft",
  "暂不展示": "hidden"
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (quoted) {
      if (char === "\"" && next === "\"") {
        value += "\"";
        index += 1;
      } else if (char === "\"") {
        quoted = false;
      } else {
        value += char;
      }
      continue;
    }

    if (char === "\"") {
      quoted = true;
    } else if (char === ",") {
      row.push(value);
      value = "";
    } else if (char === "\n") {
      row.push(value);
      rows.push(row);
      row = [];
      value = "";
    } else if (char !== "\r") {
      value += char;
    }
  }

  if (value || row.length) {
    row.push(value);
    rows.push(row);
  }

  return rows.filter(item => item.some(cell => cell.trim()));
}

function toRecords(rows) {
  const headers = rows[0].map(header => header.trim());
  return rows.slice(1).map(row => {
    const record = {};
    headers.forEach((header, index) => {
      record[header] = (row[index] || "").trim();
    });
    return record;
  });
}

function splitList(value) {
  if (!value) return [];
  return value
    .split(/[;；,，]/)
    .map(item => item.trim())
    .filter(Boolean);
}

function normalizeLogoTone(value) {
  const tone = String(value || "").trim().toLowerCase();
  if (["red", "light", "gold", "dark"].includes(tone)) return tone;
  const map = {
    "品牌红": "red",
    "浅色": "light",
    "浅金": "gold",
    "金色": "gold",
    "深色": "dark",
    "墨黑": "dark"
  };
  return map[value] || "red";
}

function isTruthy(value) {
  return ["是", "true", "TRUE", "1", "yes", "YES"].includes(String(value).trim());
}

function fallbackArt(index) {
  const arts = [
    "linear-gradient(135deg, #c72828, #f6d9a8 48%, #405d77)",
    "linear-gradient(135deg, #293f31, #e9c878 52%, #b12824)",
    "linear-gradient(135deg, #7e1e1f, #d8aa52, #31546a)",
    "linear-gradient(135deg, #f8ead4, #b84538 48%, #4e6b58)",
    "linear-gradient(135deg, #273c4d, #f2d08e 44%, #c72828)"
  ];
  return arts[index % arts.length];
}

function mapRecord(record, index) {
  const zoneName = record["作品所属展区"] || "成长展区";
  const id = record["投稿编号"] || `work-${String(index + 1).padStart(3, "0")}`;
  return {
    id,
    status: statusMap[record["审核状态"]] || "draft",
    title: record["作品标题"] || "未命名作品",
    author: record["昵称"] || "参展人",
    zone: zoneMap[zoneName] || "growth",
    zoneName,
    desc: record["一句话策展语"] || "这是一件正在被整理和看见的半年度作品。",
    keywords: splitList(record["上半年关键词"]),
    docUrl: record["飞书文档链接"] || "",
    coverUrl: record["封面图"] || "",
    coverAltUrls: splitList(record["备用封面图"]),
    logoTone: normalizeLogoTone(record["Logo色调"]),
    wechatQrUrl: record["微信二维码"] || "",
    contactNote: record["连接说明"] || "扫码连接作者，围绕作品继续交流。",
    likes: Number(record["初始点赞数"] || 0),
    badges: splitList(record["勋章"]),
    featured: isTruthy(record["是否精选"]),
    art: fallbackArt(index)
  };
}

const input = fs.readFileSync(inputPath, "utf8");
const rows = parseCsv(input);
const records = toRecords(rows);
const works = records
  .map(mapRecord)
  .filter(work => work.status === "approved");

const output = `window.galleryWorks = ${JSON.stringify(works, null, 2)};\n`;
fs.writeFileSync(outputPath, output);

console.log(`Generated ${works.length} approved works -> ${path.resolve(outputPath)}`);
