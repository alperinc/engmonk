// notlar/commons.txt (PDF dökümü, 2 sütunlu) -> data/commons.js
// Claude çalıştırır: node build-commons.js
const fs = require("fs");
const path = require("path");

let raw = fs.readFileSync(path.join(__dirname, "notlar", "commons.txt"), "utf8");

// Header/footer çöplerini temizle
const junk = [
  /İngilizcede En Çok Kullanılan.*$/gm,
  /–\s*YÖKDİL.*$/gm,
  /Hibrit Online Eğitim/g,
  /S\.No EN Okunuş TR( S\.No EN Okunuş TR)?/g,
  /İlk 40 sözcük/g,
  /prepositionlar yani edatlardır.*$/gm,
  /^\s*\d{1,3}\s*$/gm // tek başına sayfa numarası satırları
];
junk.forEach(re => { raw = raw.replace(re, " "); });

// Tek akış yap
const flow = raw.replace(/\s+/g, " ");

// Giriş başlangıcı: sıra no (noktasız) + ASCII İngilizce kelime.
// TR içindeki "1.Ürün" gibi kalıplar noktalı olduğundan eşleşmez.
const entryRe = /(?<![\d.])(\d{1,4}) (?=[A-Z][a-zA-Z'’.-]* )/g;

const marks = [];
let m;
while ((m = entryRe.exec(flow)) !== null) {
  marks.push({ n: parseInt(m[1], 10), start: m.index, wordStart: entryRe.lastIndex });
}

// Sıra numarası doğrulaması: görülmemiş ve 1..2600 aralığında olanları al
const seen = new Set();
const valid = marks.filter(x => x.n >= 1 && x.n <= 2600 && !seen.has(x.n) && seen.add(x.n));

const out = [];
for (let i = 0; i < valid.length; i++) {
  const seg = flow.slice(valid[i].wordStart, i + 1 < valid.length ? valid[i + 1].start : flow.length).trim();
  const toks = seg.split(" ");
  if (toks.length < 2) continue;
  const en = toks[0].replace(/[’]/g, "'");
  const pr = toks[1];
  const tr = toks.slice(2).join(" ").trim();
  if (!/^[A-Za-z'.-]+$/.test(en)) continue;
  out.push({ n: valid[i].n, en, pr, tr });
}
out.sort((a, b) => a.n - b.n);

// tr boş kalanlar (okunuş=tr birleşmiş olabilir) raporla
const empty = out.filter(x => !x.tr);
let js = "// OTOMATİK ÜRETİLDİ — node build-commons.js (kaynak: notlar/commons.txt)\n";
js += "window.MONK_COMMONS = [\n" + out.map(x => "  " + JSON.stringify(x)).join(",\n") + "\n];\n";
fs.writeFileSync(path.join(__dirname, "data", "commons.js"), js);
console.log("data/commons.js:", out.length, "kelime | boş TR:", empty.length, empty.slice(0, 8).map(x => x.n + ":" + x.en).join(", "));
console.log("ilk:", JSON.stringify(out[0]), "\nson:", JSON.stringify(out[out.length - 1]));
