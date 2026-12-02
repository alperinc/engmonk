# English Monk

Mobil öncelikli, kurulumsuz İngilizce çalışma uygulaması. Sunucu ve build aracı gerektirmez; düz HTML + JS.

## Bölümler

| Sekme | İçerik |
|---|---|
| **Kelimeler** | Günlük çalışmalardan çıkan kelime ve kalıplar, arama + tür filtresi |
| **Konular** | Grammar konuları ve günlük notlar |
| **Temel** | 105 fiil (V1/V2/V3), 200+ örnek cümle, konuşma soruları, zamanlar |
| **Basics** | 18 başlıkta 205 temel ifade + 50 soruluk quiz |
| **Sözlük** | En sık kullanılan 2500+ kelime, okunuş ve Türkçesi + 50 soruluk quiz |
| **Arena** | Botlara karşı canlı yarışma odaları, "Hatalarım" tekrar odası |

Her İngilizce ifadenin yanındaki 🔊 butonu cihazın kendi sesiyle telaffuz eder (internet gerekmez). Quiz'lerde ve Arena'da yanlış yapılan sorular kaydedilir; 5 hata birikince Arena'da **Hatalarım** odası açılır, doğru bildiğin soru listeden düşer.

## Yerelde kullanım

`index.html`'i çift tıklayıp aç. (Offline/kurulum özelliği yalnızca yayındaki sitede çalışır.)

## Veriyi güncelleme

Ham kaynaklar `notlar/` altındadır, aşağıdaki script'ler bunlardan `data/*.js` üretir:

```
node build-notes.js     # notlar/YYYY-MM-DD.md   → data/notes.js
node build-verbs.js     # notlar/10.07.2026.txt  → data/verbs.js
node build-basics.js    # notlar/basics.txt      → data/basics.js
node build-commons.js   # notlar/commons.txt     → data/commons.js
```

## Yayınlama

```
node build-dist.js
```

Bu komut siteye gereken dosyaları `dist/` klasörüne toplar (~430 KB) ve offline çalışma için `sw.js` üretir. Ham notlar, script'ler ve büyük kaynak logo pakete girmez.

**En kolay yol — Netlify Drop:** https://app.netlify.com/drop adresine `dist` klasörünü sürükle-bırak. Birkaç saniyede `https://...netlify.app` adresi verir. Güncellemek için `node build-dist.js` çalıştırıp yeni `dist`'i aynı sitenin "Deploys" sekmesine sürükle.

Alternatifler: Cloudflare Pages (direct upload) veya GitHub Pages — hepsinde yayın klasörü `dist`.

Site HTTPS üzerinden açıldıktan sonra iPhone'da Safari → Paylaş → **Ana Ekrana Ekle** ile uygulama gibi kurulur ve internetsiz de açılır.

