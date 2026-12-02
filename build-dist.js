// Yayın paketi: siteye gereken dosyaları dist/ klasörüne kopyalar + offline service worker üretir.
// Çalıştır: node build-dist.js   →   dist/ klasörünü Netlify/Cloudflare'e yükle.
// Ham notlar (notlar/), build script'leri ve büyük kaynak logo pakete GİRMEZ.
const fs = require("fs");
const path = require("path");

const ROOT = __dirname, DIST = path.join(ROOT, "dist");
const pages = ["index.html", "verbs.html", "basics.html", "commons.html", "arena.html"];
const data = ["words.js", "topics.js", "notes.js", "verbs.js", "speaking.js", "basics.js", "commons.js"];
const files = [
  ...pages,
  "manifest.webmanifest",
  "css/theme.css",
  "js/common.js",
  ...data.map(d => "data/" + d),
  "assets/logo-sm.png", "assets/icon-192.png", "assets/icon-512.png",
  "assets/apple-touch-icon.png", "assets/favicon-16x16.png", "assets/favicon-32x32.png"
];

fs.rmSync(DIST, { recursive: true, force: true });
for (const f of files) {
  const src = path.join(ROOT, f);
  if (!fs.existsSync(src)) { console.error("EKSİK DOSYA:", f); process.exit(1); }
  const dst = path.join(DIST, f);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

// Offline: her yayında yeni sürüm → eski önbellek otomatik silinir
const version = new Date().toISOString().replace(/[-:T.Z]/g, "").slice(0, 14);
const sw = `// OTOMATİK ÜRETİLDİ — node build-dist.js
const CACHE = "monk-${version}";
const ASSETS = ${JSON.stringify(["./", ...files], null, 2)};
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).catch(() =>
      e.request.mode === "navigate" ? caches.match("index.html") : undefined))
  );
});
`;
fs.writeFileSync(path.join(DIST, "sw.js"), sw);

const size = files.concat("sw.js").reduce((s, f) => s + fs.statSync(path.join(DIST, f)).size, 0);
console.log("dist/ hazır — " + (files.length + 1) + " dosya, " + (size / 1024).toFixed(0) + " KB" +
  " · sürüm " + version);
