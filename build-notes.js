// notlar/*.md  ->  data/notes.js  (Claude çalıştırır: node build-notes.js)
// notlar klasöründeki "YYYY-MM-DD.md" dosyalarını okuyup uygulamanın yüklediği
// data/notes.js dosyasını üretir. Başlık = ilk "# " satırı.
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "notlar");
const files = fs.readdirSync(dir).filter((f) => /^\d{4}-\d{2}-\d{2}\.md$/.test(f)).sort();

const notes = files.map((f) => {
  const md = fs.readFileSync(path.join(dir, f), "utf8").replace(/^\n+/, "");
  const date = f.replace(/\.md$/, "");
  const m = md.match(/^#\s+(.+)$/m);
  const title = m ? m[1].trim() : date;
  const esc = md.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  return { date, title, esc };
});

let out = "// OTOMATİK ÜRETİLDİ — notlar/*.md dosyalarından (node build-notes.js).\n";
out += "// Elle düzenleme; bunun yerine notlar/ içindeki .md dosyasını düzenle.\n";
out += "window.MONK_NOTES = [\n";
out += notes
  .map((n) => `  { "date": ${JSON.stringify(n.date)}, "title": ${JSON.stringify(n.title)}, "md": \`${n.esc}\` }`)
  .join(",\n");
out += "\n];\n";

fs.writeFileSync(path.join(__dirname, "data", "notes.js"), out);
console.log("data/notes.js üretildi — " + notes.length + " not: " + notes.map((n) => n.date).join(", "));
