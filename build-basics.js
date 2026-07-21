// notlar/basics.txt (tab ayrılmış, 18 başlık) -> data/basics.js
// Claude çalıştırır: node build-basics.js
const fs = require("fs");
const path = require("path");

const raw = fs.readFileSync(path.join(__dirname, "notlar", "basics.txt"), "utf8");
const lines = raw.split(/\r?\n/);

const groups = [];
let cur = null;
for (const line of lines) {
  const t = line.trim();
  if (!t) continue;
  const h = t.match(/^\d+\.\s+(.+)$/);
  if (h) { cur = { group: h[1].trim(), items: [] }; groups.push(cur); continue; }
  if (/^İngilizce\t/.test(t)) continue; // tablo başlığı
  const cols = t.split("\t").map(c => c.trim());
  if (cur && cols.length >= 2) cur.items.push({ en: cols[0], tr: cols[1] || "", pr: cols[2] || "" });
}

let js = "// OTOMATİK ÜRETİLDİ — node build-basics.js (kaynak: notlar/basics.txt)\n";
js += "window.MONK_BASICS = [\n" + groups.map(g => "  " + JSON.stringify(g)).join(",\n") + "\n];\n";
fs.writeFileSync(path.join(__dirname, "data", "basics.js"), js);
console.log("data/basics.js:", groups.length, "grup,", groups.reduce((s, g) => s + g.items.length, 0), "madde");
groups.forEach(g => console.log(" -", g.group, "(" + g.items.length + ")"));
