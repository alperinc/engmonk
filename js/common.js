// English Monk — tüm sayfaların ortak yardımcıları
// 1) Sesli telaffuz (Web Speech API)  2) Hatalarım deposu  3) Offline (service worker) kaydı
(function () {
  // ---------- 1) Sesli telaffuz ----------
  let voice = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    const vs = speechSynthesis.getVoices();
    voice = vs.find(v => /en[-_]US/i.test(v.lang) && /Samantha|Google|Natural|Aria|Jenny/i.test(v.name))
      || vs.find(v => /en[-_]US/i.test(v.lang))
      || vs.find(v => /^en/i.test(v.lang)) || null;
  }
  if ("speechSynthesis" in window) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }
  window.monkSpeak = function (text) {
    if (!("speechSynthesis" in window) || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/\.\.\./g, " "));
    u.lang = "en-US"; u.rate = 0.9;
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  };
  const attr = s => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  // Sayfalar HTML üretirken çağırır: sayBtn("hello")
  window.sayBtn = function (text) {
    if (!("speechSynthesis" in window) || !text) return "";
    return '<button type="button" class="say" data-say="' + attr(text) + '" aria-label="Dinle">' + ICON + "</button>";
  };
  // Capture fazında yakala: kartın kendi tıklamasını (ör. çevirme) tetiklemesin
  document.addEventListener("click", function (e) {
    const b = e.target.closest && e.target.closest("[data-say]");
    if (!b) return;
    e.stopPropagation(); e.preventDefault();
    window.monkSpeak(b.getAttribute("data-say"));
  }, true);

  // ---------- 2) Hatalarım ----------
  // Soru nesnesi kendi kendine yeter: {prompt, sub, correct, options}
  const KEY = "monk_mistakes", MAX = 300;
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } };
  const write = a => { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-MAX))); } catch (e) {} };
  const id = q => q.prompt + "|" + q.correct;
  window.MonkMistakes = {
    list: read,
    count: () => read().length,
    add(q) {
      if (!q || !q.prompt || !q.options) return;
      const a = read().filter(x => id(x) !== id(q));
      a.push({ prompt: q.prompt, sub: q.sub || "", correct: q.correct, options: q.options, say: q.say || "" });
      write(a);
    },
    remove(q) { if (q) write(read().filter(x => id(x) !== id(q))); },
    clear() { write([]); }
  };

  // ---------- 3) Offline / kurulabilir uygulama ----------
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
