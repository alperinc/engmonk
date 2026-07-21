// notlar/10.07.2026.txt (örnek cümleler + kategori) + V3 referansı  ->  data/verbs.js
// Claude çalıştırır: node build-verbs.js
const fs = require("fs");
const path = require("path");

// V1, Türkçe, V2 (past simple), V3 (past participle), irregular(1/0)
const REF = [
["be","olmak","was/were","been",1],["have","sahip olmak","had","had",1],["do","yapmak","did","done",1],["say","demek","said","said",1],["go","gitmek","went","gone",1],
["get","almak","got","gotten",1],["make","yapmak","made","made",1],["know","bilmek","knew","known",1],["think","düşünmek","thought","thought",1],["take","almak","took","taken",1],
["see","görmek","saw","seen",1],["come","gelmek","came","come",1],["want","istemek","wanted","wanted",0],["look","bakmak","looked","looked",0],["use","kullanmak","used","used",0],
["find","bulmak","found","found",1],["give","vermek","gave","given",1],["tell","söylemek","told","told",1],["work","çalışmak","worked","worked",0],["call","aramak","called","called",0],
["try","denemek","tried","tried",0],["ask","sormak","asked","asked",0],["need","ihtiyaç duymak","needed","needed",0],["feel","hissetmek","felt","felt",1],["become","olmak","became","become",1],
["leave","ayrılmak","left","left",1],["put","koymak","put","put",1],["mean","kastetmek","meant","meant",1],["keep","tutmak","kept","kept",1],["let","izin vermek","let","let",1],
["begin","başlamak","began","begun",1],["help","yardım etmek","helped","helped",0],["show","göstermek","showed","shown",1],["hear","duymak","heard","heard",1],["play","oynamak","played","played",0],
["run","koşmak","ran","run",1],["move","hareket etmek","moved","moved",0],["live","yaşamak","lived","lived",0],["believe","inanmak","believed","believed",0],["bring","getirmek","brought","brought",1],
["happen","olmak","happened","happened",0],["write","yazmak","wrote","written",1],["sit","oturmak","sat","sat",1],["stand","ayakta durmak","stood","stood",1],["lose","kaybetmek","lost","lost",1],
["pay","ödemek","paid","paid",1],["meet","buluşmak","met","met",1],["buy","satın almak","bought","bought",1],["learn","öğrenmek","learned","learned",0],["eat","yemek","ate","eaten",1],
["drink","içmek","drank","drunk",1],["sleep","uyumak","slept","slept",1],["walk","yürümek","walked","walked",0],["drive","sürmek","drove","driven",1],["read","okumak","read","read",1],
["speak","konuşmak","spoke","spoken",1],["listen","dinlemek","listened","listened",0],["watch","izlemek","watched","watched",0],["open","açmak","opened","opened",0],["close","kapatmak","closed","closed",0],
["stop","durmak","stopped","stopped",0],["start","başlamak","started","started",0],["send","göndermek","sent","sent",1],["build","inşa etmek","built","built",1],["understand","anlamak","understood","understood",1],
["remember","hatırlamak","remembered","remembered",0],["forget","unutmak","forgot","forgotten",1],["decide","karar vermek","decided","decided",0],["wait","beklemek","waited","waited",0],["change","değiştirmek","changed","changed",0],
["finish","bitirmek","finished","finished",0],["follow","takip etmek","followed","followed",0],["create","oluşturmak","created","created",0],["like","sevmek","liked","liked",0],["love","aşık olmak","loved","loved",0],
["hate","nefret etmek","hated","hated",0],["hope","ummak","hoped","hoped",0],["enjoy","zevk almak","enjoyed","enjoyed",0],["sell","satmak","sold","sold",1],["reach","ulaşmak","reached","reached",0],
["stay","kalmak","stayed","stayed",0],["win","kazanmak","won","won",1],["break","kırmak","broke","broken",1],["fix","tamir etmek","fixed","fixed",0],["check","kontrol etmek","checked","checked",0],
["save","kaydetmek","saved","saved",0],["die","ölmek","died","died",0],["kill","öldürmek","killed","killed",0],["grow","büyümek","grew","grown",1],["hold","tutmak","held","held",1],
["turn","dönmek","turned","turned",0],["spend","harcamak","spent","spent",1],["talk","konuşmak","talked","talked",0],["explain","açıklamak","explained","explained",0],["answer","cevaplamak","answered","answered",0],
["pass","geçmek","passed","passed",0],["carry","taşımak","carried","carried",0],["fly","uçmak","flew","flown",1],["fall","düşmek","fell","fallen",1],["sing","şarkı söylemek","sang","sung",1],
["cook","yemek yapmak","cooked","cooked",0],["fight","dövüşmek","fought","fought",1],["catch","yakalamak","caught","caught",1],["teach","öğretmek","taught","taught",1],["pick","seçmek","picked","picked",0]
];

// Notu ayrıştır: her fiil için kategori + 2 örnek cümle
const raw = fs.readFileSync(path.join(__dirname, "notlar", "10.07.2026.txt"), "utf8");
const seg = raw.split("\n").map(l => l.trim()).filter(l => l.length > 0);
const CATRE = /^(\S+)\s+(Temel|Iletisim|Hareket|Dusunce|Algi|Is|Gunluk)$/;

const headers = [];
seg.forEach((l, i) => { if (CATRE.test(l)) headers.push(i); });

const info = {};
for (let h = 0; h < headers.length; h++) {
  const s = headers[h], e = headers[h + 1] != null ? headers[h + 1] : seg.length;
  const block = seg.slice(s, e);
  const m = block[0].match(CATRE);
  const v1 = m[1], cat = m[2];
  const rest = block.slice(3); // 0:tr 1:Gecmis 2..: örnekler
  const ex = [];
  for (let k = 0; k + 1 < rest.length; k += 2) ex.push({ en: rest[k], tr: rest[k + 1] });
  if (!info[v1]) info[v1] = { cat, ex: ex.slice(0, 2) };
}

const out = REF.map(r => {
  const [v1, tr, v2, v3, irr] = r;
  const x = info[v1] || { cat: "Temel", ex: [] };
  return { v1, tr, v2, v3, irr, cat: x.cat, ex: x.ex };
});

const withEx = out.filter(v => v.ex.length).length;
let js = "// OTOMATİK ÜRETİLDİ — node build-verbs.js (notlar/10.07.2026.txt + V3 referansı)\n";
js += "// { v1, tr, v2(past), v3(past participle), irr(1=düzensiz), cat, ex:[{en,tr}] }\n";
js += "window.MONK_VERB_CATS = {Temel:\"Temel\",Iletisim:\"İletişim\",Hareket:\"Hareket\",Dusunce:\"Düşünce\",Algi:\"Algı\",Is:\"İş\",Gunluk:\"Günlük\"};\n";
js += "window.MONK_VERBS = [\n";
js += out.map(v => "  " + JSON.stringify(v)).join(",\n");
js += "\n];\n";
fs.writeFileSync(path.join(__dirname, "data", "verbs.js"), js);
console.log("data/verbs.js üretildi — " + out.length + " fiil, " + withEx + " tanesinde örnek cümle var.");
const noEx = out.filter(v => !v.ex.length).map(v => v.v1);
if (noEx.length) console.log("Örneksiz:", noEx.join(", "));
