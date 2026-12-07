/* Listen – เกมฝึกฟังและเรียนภาษาอังกฤษ (PWA) */
(() => {
  "use strict";
  const D = window.LISTEN_DATA, LV = D.levels, ST = D.stations;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- ข้อมูลเกม ---------- */
  const ITEMS = LV.map((lv, li) => {
    const o = {};
    ST.forEach((s) => { o[s.key] = lv.items[s.key].map((a) => ({ en: a[0], th: a[1], gap: a[2], d: [a[3], a[4]], key: s.key, li })); });
    return o;
  });
  const allOf = (li) => ST.flatMap((s) => ITEMS[li][s.key]);
  const sid = (lv, key) => lv.id + "-" + key;
  const stTitle = (key) => (key === "boss" ? "ด่านใหญ่" : ST.find((s) => s.key === key).title);

  /* ---------- บันทึกความคืบหน้า ---------- */
  const KEY = "listen.v1";
  const DEF = () => ({ xp: 0, streak: 0, last: "", day: { d: "", xp: 0 }, done: {}, open: [], set: { accent: "en-US", rate: 0.9, thai: true, sound: true }, stat: { ans: 0, ok: 0 } });
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      const d = DEF();
      return Object.assign(d, s, { set: Object.assign(d.set, s && s.set) });
    } catch (e) { return DEF(); }
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ไม่เป็นไร */ } };
  const dstr = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const yest = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dstr(d); };
  const curStreak = () => (S.last === dstr() || S.last === yest() ? S.streak : 0);
  const dayXP = () => (S.day.d === dstr() ? S.day.xp : 0);
  const GOAL = 60;
  function addXP(n) {
    const t = dstr();
    if (S.last !== t) { S.streak = S.last === yest() ? S.streak + 1 : 1; S.last = t; }
    if (S.day.d !== t) S.day = { d: t, xp: 0 };
    S.day.xp += n; S.xp += n;
  }

  /* ---------- ไอคอน ---------- */
  const ICON = {
    plane: '<path d="M21 3 3 11l7 2 2 7z"/><path d="m10 13 11-10"/>',
    bed: '<path d="M3 19V6M3 15h18v4M21 15v-2.5A2.5 2.5 0 0 0 18.5 10H11v5"/><circle cx="7" cy="12" r="1.6"/>',
    food: '<path d="M7 3v7M4.5 3v4.5a2.5 2.5 0 0 0 5 0V3M7 10v11M17 21V3c-2.2 1.5-3 4-3 7h3"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 13h18"/>',
    flag: '<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    speaker: '<path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    fire: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.2 1 2 2 2 0-3-.5-5 1-8z"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    heart: '<path d="M12 21s-7-4.6-9.3-9A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 9.3 6c-2.3 4.4-9.3 9-9.3 9z"/>',
    install: '<path d="M12 3v12M7 10l5 5 5-5M5 20h14"/>'
  };
  const svg = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`;

  /* ---------- เสียงเอฟเฟกต์ ---------- */
  let ac;
  function tone(f, dur, t0 = 0, type = "sine", vol = 0.14) {
    if (!S.set.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + t0;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.03);
    } catch (e) { /* ไม่เป็นไร */ }
  }
  const sfx = {
    ok: () => { tone(660, 0.12); tone(880, 0.18, 0.09); },
    bad: () => { tone(220, 0.22, 0, "sawtooth", 0.08); tone(165, 0.28, 0.12, "sawtooth", 0.08); },
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.24, i * 0.1)),
    thud: () => tone(90, 0.28, 0, "triangle", 0.3)
  };

  /* ---------- เสียงอ่าน (Text-to-Speech) ---------- */
  const TTS = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let voices = [];
  const loadVoices = () => { if (TTS) voices = speechSynthesis.getVoices() || []; };
  if (TTS) { loadVoices(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", loadVoices); }
  function voiceFor(lang) {
    const l = lang.toLowerCase(), pre = l.slice(0, 2);
    const norm = (v) => v.lang.toLowerCase().replace("_", "-");
    const ex = voices.filter((v) => norm(v) === l);
    const pool = ex.length ? ex : voices.filter((v) => norm(v).startsWith(pre));
    if (!pool.length) return null;
    return pool.find((v) => /natural|neural|google|enhanced|premium/i.test(v.name)) || pool.find((v) => !v.localService) || pool[0];
  }
  let seq = 0;
  const setSpeaking = (on) => document.body.classList.toggle("speaking", !!on);
  function stopSpeech() { seq++; if (TTS) speechSynthesis.cancel(); setSpeaking(false); }
  function say(text, lang, rate) {
    return new Promise((res) => {
      if (!TTS || !text) return res();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang; u.rate = rate;
      const v = voiceFor(lang); if (v) u.voice = v;
      let done = false;
      const fin = () => { if (done) return; done = true; clearTimeout(tm); res(); };
      const tm = setTimeout(fin, 20000);
      u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u);
    });
  }
  async function speak(parts) {
    const my = ++seq;
    if (TTS) speechSynthesis.cancel();
    setSpeaking(true);
    await sleep(160);
    for (const p of parts) {
      if (my !== seq) return;
      await say(p.t, p.lang, p.rate);
      if (my !== seq) return;
      await sleep(260);
    }
    if (my === seq) setSpeaking(false);
  }
  const thClean = (t) => t.replace(/[“”"()\/]/g, " ");
  const en = (t, slow) => ({ t, lang: S.set.accent, rate: slow ? 0.6 : S.set.rate });
  const th = (t) => ({ t: thClean(t), lang: "th-TH", rate: 1 });
  const sayEN = (t, slow) => speak([en(t, slow)]);
  const sayBoth = (it) => speak(S.set.thai ? [en(it.en), th(it.th)] : [en(it.en)]);
  // มือถือบางเครื่อง (เช่น iOS) ต้องเริ่มเสียงจากการแตะของผู้เล่นก่อน
  let unlocked = false;
  function unlockSpeech() {
    if (unlocked || !TTS) return; unlocked = true;
    try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } catch (e) { /* ไม่เป็นไร */ }
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); } catch (e) { /* ไม่เป็นไร */ }
  }
  addEventListener("pointerdown", unlockSpeech, { once: false, passive: true });
  addEventListener("keydown", unlockSpeech, { passive: true });

  /* ---------- มุมมอง ---------- */
  let fxRun = 0;
  function show(id) {
    fxRun++; // หยุดคอนเฟตตีที่ยังค้างอยู่
    { const c = $("#fx"); c.getContext("2d").clearRect(0, 0, c.width, c.height); }
    ["home", "game", "result"].forEach((v) => { $("#" + v).hidden = v !== id; });
    window.scrollTo(0, 0);
    if (id === "home") renderHome();
  }

  /* ---------- แผ่นป๊อปอัป ---------- */
  let sheetDismiss = true;
  function openSheet(html, dismissable = true) {
    const s = $("#sheet"); sheetDismiss = dismissable;
    s.innerHTML = `<div class="panel" role="dialog" aria-modal="true">${html}</div>`;
    s.hidden = false; document.body.classList.add("lock");
    const f = s.querySelector("[data-focus]"); if (f) f.focus();
    return s;
  }
  function closeSheet() { const s = $("#sheet"); s.hidden = true; s.innerHTML = ""; document.body.classList.remove("lock"); }
  $("#sheet").addEventListener("click", (e) => { if (e.target.id === "sheet" && sheetDismiss) closeSheet(); });

  /* ---------- หน้าแรก: แผนที่การเดินทาง ---------- */
  function lvOpen(i) {
    if (i === 0 || S.open.includes(LV[i].id)) return true;
    const p = LV[i - 1];
    return ST.filter((s) => S.done[sid(p, s.key)]).length >= 2;
  }
  const bossOpen = (i) => lvOpen(i) && ST.every((s) => S.done[sid(LV[i], s.key)]);
  const starsOf = (n) => "★".repeat(n) + "☆".repeat(3 - n);

  function stopHtml(li, key, icon) {
    const lv = LV[li], rec = S.done[sid(lv, key)];
    const open = key === "boss" ? bossOpen(li) : lvOpen(li);
    const cls = rec ? "done" : open ? "todo" : "locked";
    const label = `${lv.id} ${stTitle(key)}${rec ? " ผ่านแล้ว " + rec.stars + " ดาว" : open ? "" : " ยังล็อกอยู่"}`;
    return `<li><button class="stop ${key === "boss" ? "boss" : ""} ${cls}" data-li="${li}" data-key="${key}" aria-label="${esc(label)}">
      <span class="node">${svg(rec ? "check" : open ? icon : "lock")}</span>
      <span class="nm">${stTitle(key)}</span><span class="st" aria-hidden="true">${rec ? starsOf(rec.stars) : ""}</span></button></li>`;
  }

  function renderHome() {
    const goalPct = Math.min(100, Math.round((dayXP() / GOAL) * 100));
    const lines = LV.map((lv, i) => {
      const open = lvOpen(i);
      const n = ST.filter((s) => S.done[sid(lv, s.key)]).length;
      const stops = ST.map((s) => stopHtml(i, s.key, s.icon)).join("") + stopHtml(i, "boss", "flag");
      return `<section class="line ${open ? "" : "locked"}" style="--c:${lv.color}">
        <div class="line-head"><span class="badge">${lv.id}</span>
          <div><h2>${lv.name}</h2><p>${lv.en} · ${lv.blurb}</p></div>
          <div class="tag">${open ? `ผ่าน ${n}/4` : svg("lock") + "ล็อก"}</div></div>
        <ol class="stops">${stops}</ol></section>`;
    }).join("");
    $("#home").innerHTML = `
      <header class="top">
        <div class="brand"><span class="brand-mark" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 26 26"><g fill="#FFC629"><rect x="2" y="10" width="3.6" height="6" rx="1.8"/><rect x="7.6" y="5" width="3.6" height="16" rx="1.8"/><rect x="13.2" y="8" width="3.6" height="10" rx="1.8"/><rect x="18.8" y="3" width="3.6" height="20" rx="1.8"/></g></svg></span>
          <div><h1>Listen</h1><p>ฟัง เรียน จำ ไปทีละสถานี</p></div></div>
        <div class="chips"><span class="chip" title="เล่นต่อเนื่อง">${svg("fire")}${curStreak()} วัน</span><span class="chip xp" title="คะแนนสะสม">${svg("bolt")}${S.xp} XP</span></div>
      </header>
      <div class="goal ${goalPct >= 100 ? "met" : ""}"><div class="goal-row"><span>เป้าหมายวันนี้</span><span>${Math.min(dayXP(), GOAL)}/${GOAL} XP</span></div>
        <div class="bar" role="progressbar" aria-valuenow="${goalPct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${goalPct}%"></i></div></div>
      ${lines}
      <div class="foot"><button class="btn" id="btnSet">${svg("gear")} ตั้งค่าเสียงและเกม</button><button class="btn" id="btnInst" ${standalone() ? "hidden" : ""}>${svg("install")} ติดตั้งเป็นแอป</button></div>`;
    $("#btnSet").onclick = openSettings;
    $("#btnInst").onclick = installApp;
    $("#home").querySelectorAll(".stop").forEach((b) => { b.onclick = () => onStop(+b.dataset.li, b.dataset.key); });
  }

  function onStop(li, key) {
    const lv = LV[li];
    const open = key === "boss" ? bossOpen(li) : lvOpen(li);
    if (!open) {
      if (key === "boss" && lvOpen(li)) {
        openSheet(`<h3>ด่านใหญ่ ${lv.id} ยังล็อกอยู่</h3><p>ผ่านครบทั้ง 4 สถานีของระดับ ${lv.id} ก่อน แล้วด่านนี้จะเปิด</p><div class="row"><button class="btn primary" id="sx" data-focus>เข้าใจแล้ว</button></div>`);
        $("#sx").onclick = closeSheet;
      } else placementSheet(li);
      return;
    }
    const boss = key === "boss", rec = S.done[sid(lv, key)];
    openSheet(`<h3>${lv.id} · ${stTitle(key)}</h3>
      <p class="scene">${boss ? "รวมทุกสถานีของระดับนี้ ตอบพลาดได้แค่ 2 ครั้ง" : esc(lv.scenes[key])}</p>
      <div class="meta"><span class="chip">${boss ? "10 ข้อ" : "8 ข้อ"}</span><span class="chip">${svg("heart")}${boss ? 3 : 5} ดวง</span>${rec ? `<span class="chip">ดีที่สุด ${starsOf(rec.stars)}</span>` : ""}</div>
      <p class="small" style="margin-top:12px">เปิดเสียงไว้ ระบบจะอ่านโจทย์ให้ฟัง และอ่านต้นฉบับพร้อมคำแปลไทยเมื่อคุณตอบถูก</p>
      <div class="row"><button class="btn" id="sx">ไว้ทีหลัง</button><button class="btn primary" id="sg" data-focus>เริ่มเดินทาง</button></div>`);
    $("#sx").onclick = closeSheet;
    $("#sg").onclick = () => { unlockSpeech(); closeSheet(); start(li, key); };
  }

  function placementSheet(li) {
    const lv = LV[li];
    openSheet(`<h3>ระดับ ${lv.id} (${lv.name}) ยังล็อกอยู่</h3>
      <p>ผ่านอย่างน้อย 2 สถานีของระดับก่อนหน้าเพื่อปลดล็อก หรือถ้าคุณเก่งแล้ว ลองทดสอบข้ามระดับได้เลย</p>
      <p class="small" style="margin-top:10px">ทดสอบ 5 ข้อ ตอบถูก 4 ข้อขึ้นไป จะปลดล็อกระดับ ${lv.id} และระดับก่อนหน้าทั้งหมด</p>
      <div class="row"><button class="btn" id="sx">ปิด</button><button class="btn primary" id="sg" data-focus>ทดสอบข้ามระดับ</button></div>`);
    $("#sx").onclick = closeSheet;
    $("#sg").onclick = () => { unlockSpeech(); closeSheet(); start(li, "boss", "placement"); };
  }

  /* ---------- ติดตั้งแอป ---------- */
  let deferred = null;
  const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; });
  addEventListener("appinstalled", () => { deferred = null; const b = $("#btnInst"); if (b) b.hidden = true; });
  async function installApp() {
    if (deferred) { deferred.prompt(); try { await deferred.userChoice; } catch (e) { /* ไม่เป็นไร */ } deferred = null; return; }
    const how = isIOS()
      ? "แตะปุ่ม <b>แชร์</b> ใน Safari แล้วเลือก <b>เพิ่มลงในหน้าจอโฮม</b>"
      : /android/i.test(navigator.userAgent)
        ? "เปิดเมนู <b>⋮</b> ของเบราว์เซอร์ แล้วเลือก <b>ติดตั้งแอป</b> หรือ <b>เพิ่มลงในหน้าจอหลัก</b>"
        : "กดไอคอนติดตั้งที่ท้ายช่องที่อยู่เว็บ หรือเปิดเมนู <b>⋮</b> แล้วเลือก <b>ติดตั้ง Listen</b> (Chrome / Edge)";
    openSheet(`<h3>ติดตั้ง Listen</h3><p>${how}</p><p class="small" style="margin-top:10px">ติดตั้งแล้วจะเปิดได้จากหน้าจอหลักเหมือนแอปทั่วไป และเล่นได้แม้ไม่มีอินเทอร์เน็ต</p><div class="row"><button class="btn primary" id="sx" data-focus>เข้าใจแล้ว</button></div>`);
    $("#sx").onclick = closeSheet;
  }

  /* ---------- ตั้งค่า ---------- */
  function openSettings() {
    const enV = voiceFor(S.set.accent), thV = voiceFor("th-TH");
    openSheet(`<h3>ตั้งค่า</h3>
      ${TTS ? "" : '<p class="small" style="color:var(--bad)">เบราว์เซอร์นี้ไม่รองรับเสียงอ่าน จะแสดงเป็นข้อความอย่างเดียว</p>'}
      <div class="field"><span class="lbl">สำเนียงอังกฤษ</span><div class="seg"><button data-acc="en-US" aria-pressed="${S.set.accent === "en-US"}">อเมริกัน</button><button data-acc="en-GB" aria-pressed="${S.set.accent === "en-GB"}">อังกฤษ</button></div></div>
      <div class="field"><label for="rate">ความเร็วเสียงอังกฤษ <span id="rv" class="small">${S.set.rate.toFixed(2)}x</span></label><input id="rate" type="range" min="0.6" max="1.1" step="0.05" value="${S.set.rate}"></div>
      <div class="field"><label class="sw"><span>อ่านคำแปลไทยเมื่อตอบถูก</span><input id="thai" type="checkbox" ${S.set.thai ? "checked" : ""}></label>
        <label class="sw"><span>เสียงเอฟเฟกต์</span><input id="snd" type="checkbox" ${S.set.sound ? "checked" : ""}></label></div>
      <p class="small">เสียงอังกฤษ: ${enV ? esc(enV.name) : "เสียงเริ่มต้นของเครื่อง"}<br>เสียงไทย: ${thV ? esc(thV.name) : "ไม่พบในเครื่องนี้ (จะแสดงคำแปลเป็นข้อความ ติดตั้งเสียงไทยได้ที่การตั้งค่า Text-to-speech ของเครื่อง)"}</p>
      <div class="row"><button class="btn" id="tst">${svg("speaker")} ลองฟังเสียง</button><button class="btn danger" id="rst">ล้างความคืบหน้า</button></div>
      <div class="row"><button class="btn primary" id="ok" data-focus>เสร็จแล้ว</button></div>`);
    const p = $("#sheet");
    p.querySelectorAll("[data-acc]").forEach((b) => { b.onclick = () => { S.set.accent = b.dataset.acc; save(); openSettings(); }; });
    $("#rate").oninput = (e) => { S.set.rate = +e.target.value; $("#rv").textContent = S.set.rate.toFixed(2) + "x"; save(); };
    $("#thai").onchange = (e) => { S.set.thai = e.target.checked; save(); };
    $("#snd").onchange = (e) => { S.set.sound = e.target.checked; save(); };
    $("#tst").onclick = () => { unlockSpeech(); sayBoth({ en: "Where is my gate?", th: "ประตูขึ้นเครื่องของฉันอยู่ที่ไหน" }); };
    $("#rst").onclick = () => {
      openSheet(`<h3>ล้างความคืบหน้าทั้งหมด?</h3><p>คะแนน ดาว และระดับที่ปลดล็อกจะหายไป การทำคืนไม่ได้</p><div class="row"><button class="btn" id="sx" data-focus>ยกเลิก</button><button class="btn danger" id="sy">ล้างทั้งหมด</button></div>`);
      $("#sx").onclick = openSettings;
      $("#sy").onclick = () => { const set = S.set; S = DEF(); S.set = set; save(); closeSheet(); renderHome(); };
    };
    $("#ok").onclick = () => { stopSpeech(); closeSheet(); };
  }

  /* ---------- ตัวเกม ---------- */
  const W = [
    { listen: 3, meaning: 3, gap: 3, order: 2 },
    { listen: 3, meaning: 2, gap: 3, order: 3 },
    { listen: 2, meaning: 2, gap: 2, order: 3, dict: 2 },
    { listen: 2, meaning: 1, gap: 2, order: 3, dict: 3 },
    { listen: 1, meaning: 1, gap: 2, order: 3, dict: 4 },
    { listen: 1, meaning: 1, gap: 2, order: 3, dict: 4 }
  ];
  function chooseType(li, prev, avoid) {
    let e = Object.entries(W[li]).filter(([t]) => t !== prev && t !== avoid);
    if (!e.length) e = Object.entries(W[li]);
    let r = Math.random() * e.reduce((a, [, w]) => a + w, 0);
    for (const [t, w] of e) { if ((r -= w) <= 0) return t; }
    return e[0][0];
  }
  const words = (s) => s.split(/\s+/);
  let G = null, clockTimer = null;

  function start(li, key, mode = "station") {
    stopSpeech();
    let pool, total, hearts;
    if (mode === "placement") { pool = pick(allOf(li), 5); total = 5; hearts = 99; }
    else if (key === "boss") { pool = pick(allOf(li), 10); total = 10; hearts = 3; }
    else { const b = shuffle(ITEMS[li][key]); pool = b.concat(pick(b, 2)); total = 8; hearts = 5; }
    pool.forEach((it) => { it.last = null; });
    G = { mode, li, key, lv: LV[li], total, hearts, maxHearts: hearts, queue: pool.map((item) => ({ item })), correct: 0, wrong: 0, combo: 0, best: 0, xp: 0, asked: 0, prev: null, q: null, busy: false, wasOpen: LV[li + 1] ? lvOpen(li + 1) : true };
    $("#game").style.setProperty("--c", G.lv.color);
    $("#game").innerHTML = `
      <div class="gbar"><button class="x" id="quit" aria-label="ออกจากด่าน">${svg("close")}</button>
        <div class="route" role="progressbar" aria-label="ความคืบหน้า"><i id="rt"></i></div><div class="hearts" id="hearts" aria-live="polite"></div></div>
      <div class="gmeta"><span>${G.lv.id} · ${mode === "placement" ? "ทดสอบข้ามระดับ" : stTitle(key)}</span><span id="combo"></span></div>
      <div id="stage"></div><div id="fb" hidden></div>`;
    $("#quit").onclick = () => {
      openSheet(`<h3>ออกจากด่านนี้?</h3><p>ความคืบหน้าในด่านนี้จะหายไป</p><div class="row"><button class="btn" id="sx" data-focus>เล่นต่อ</button><button class="btn danger" id="sy">ออก</button></div>`);
      $("#sx").onclick = closeSheet;
      $("#sy").onclick = () => { closeSheet(); stopSpeech(); clearClock(); G = null; show("home"); };
    };
    show("game"); next();
  }

  function updateHud() {
    $("#rt").style.width = Math.min(100, (G.correct / G.total) * 100) + "%";
    $("#hearts").innerHTML = G.mode === "placement" ? "" : Array.from({ length: G.maxHearts }, (_, i) => svg("heart", i < G.hearts ? "" : "gone")).join("");
    $("#combo").innerHTML = G.combo >= 2 ? `<span class="combo">คอมโบ ×${G.combo}</span>` : "";
  }

  function next() {
    closeFb(); clearClock();
    if (G.mode === "placement" ? G.correct + G.wrong >= G.total : false) return finish();
    if (G.mode !== "placement" && G.hearts <= 0) return finish(false);
    if (!G.queue.length) return finish(true);
    const e = G.queue.shift();
    G.q = makeQ(e); G.q.entry = e; G.asked++; G.busy = false;
    renderQ(); updateHud();
  }

  function makeQ(e) {
    const it = e.item, li = G.li;
    let type = chooseType(li, G.prev, it.last);
    if (type === "order" && words(it.en).length > 20) type = "meaning";
    G.prev = type; it.last = type;
    const same = ITEMS[li][it.key].filter((x) => x !== it);
    const q = { type, it, speed: false };
    if (type === "listen") q.opts = shuffle([{ t: it.en, ok: true }, ...pick(same, 3).map((x) => ({ t: x.en }))]);
    if (type === "meaning") q.opts = shuffle([{ t: it.th, ok: true }, ...pick(same, 3).map((x) => ({ t: x.th }))]);
    if (type === "gap") q.opts = shuffle([{ t: it.gap, ok: true }, { t: it.d[0] }, { t: it.d[1] }]);
    if (type === "order") q.tiles = shuffle(words(it.en).map((w, i) => ({ w, i })));
    if (G.mode !== "placement" && li >= 1 && G.asked > 1 && (type === "listen" || type === "meaning" || type === "gap") && Math.random() < 0.22) {
      q.speed = true; q.time = Math.max(14, Math.round(9 + words(it.en).length * 0.8));
    }
    return q;
  }

  const optsHtml = (list, cls = "") => `<div class="opts ${cls}">` + list.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o.t)}</span></button>`).join("") + "</div>";
  const eqHtml = '<span class="eq" aria-hidden="true"><b></b><b></b><b></b><b></b></span>';
  const playersHtml = `<div class="players"><button class="play" id="play" aria-label="ฟังประโยค">${svg("speaker")}</button><button class="slow" id="slow">ฟังช้าๆ</button>${eqHtml}</div>`;

  function renderQ() {
    const q = G.q, it = q.it;
    let ask = "", top = "", stub = "";
    if (q.type === "listen") {
      ask = "ฟังแล้วเลือกประโยคที่ได้ยิน"; top = playersHtml; stub = optsHtml(q.opts);
    } else if (q.type === "meaning") {
      ask = "ประโยคนี้แปลว่าอะไร"; top = `<p class="big-en">${esc(it.en)}</p>` + playersHtml; stub = optsHtml(q.opts);
    } else if (q.type === "gap") {
      const m = new RegExp("(^|[^A-Za-z'])(" + it.gap + ")(?![A-Za-z'])", "i").exec(it.en);
      const at = m.index + m[1].length;
      const sentence = esc(it.en.slice(0, at)) + '<span class="blank" aria-label="ช่องว่าง">&nbsp;</span>' + esc(it.en.slice(at + it.gap.length));
      ask = "เลือกคำที่เติมช่องว่างได้ถูกต้อง";
      top = `<p class="big-en">${sentence}</p>${G.li <= 2 ? `<p class="hint">${esc(it.th)}</p>` : ""}`;
      stub = optsHtml(q.opts, "row3");
    } else if (q.type === "order") {
      ask = "เรียงคำให้เป็นประโยคภาษาอังกฤษ"; top = `<p class="big-th">${esc(it.th)}</p>`;
      stub = `<div class="slots" id="slots" aria-label="ประโยคของคุณ"></div><div class="bank" id="bank"></div><button class="btn dark block" id="chk" disabled>ตรวจคำตอบ</button>`;
    } else {
      ask = "พิมพ์สิ่งที่ได้ยิน"; top = playersHtml;
      stub = `<textarea class="type-in" id="typed" rows="2" placeholder="พิมพ์ประโยคภาษาอังกฤษ" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false"></textarea><button class="btn dark block" id="chk" style="margin-top:12px">ตรวจคำตอบ</button>`;
    }
    $("#stage").innerHTML = `<article class="ticket" aria-live="polite">
      ${q.speed ? `<div class="speed"><span>${svg("bolt")} ด่วน! XP คูณสอง</span><span id="tleft">${q.time}</span></div><div class="clock"><i id="clk"></i></div>` : ""}
      <div class="t-top"><p class="ask">${ask}</p>${top}</div>
      <div class="perf" aria-hidden="true"><i></i></div><div class="t-stub">${stub}</div></article>`;
    bindQ(q);
    if (q.speed) startClock(q.time);
    if (q.type === "listen" || q.type === "meaning" || q.type === "dict") sayEN(it.en);
  }

  function bindQ(q) {
    const it = q.it, st = $("#stage");
    const play = $("#play"), slow = $("#slow");
    if (play) play.onclick = () => sayEN(it.en);
    if (slow) slow.onclick = () => sayEN(it.en, true);
    if (q.opts) {
      st.querySelectorAll(".opt").forEach((b) => {
        b.onclick = () => {
          if (G.busy) return;
          const i = +b.dataset.i, ok = !!q.opts[i].ok;
          st.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (q.opts[+x.dataset.i].ok) x.classList.add("right"); });
          if (!ok) b.classList.add("wrong");
          resolve(ok);
        };
      });
    }
    if (q.type === "order") {
      const placed = [];
      const bank = $("#bank"), slots = $("#slots"), chk = $("#chk");
      const draw = () => {
        bank.innerHTML = q.tiles.map((t) => `<button class="tile ${placed.includes(t.i) ? "ghost" : ""}" data-i="${t.i}" ${placed.includes(t.i) ? "tabindex=-1" : ""}>${esc(t.w)}</button>`).join("");
        slots.innerHTML = placed.map((i) => `<button class="tile" data-p="${i}">${esc(it.en.split(/\s+/)[i])}</button>`).join("");
        bank.querySelectorAll(".tile").forEach((b) => { b.onclick = () => { if (G.busy || placed.includes(+b.dataset.i)) return; placed.push(+b.dataset.i); draw(); }; });
        slots.querySelectorAll(".tile").forEach((b) => { b.onclick = () => { if (G.busy) return; placed.splice(placed.indexOf(+b.dataset.p), 1); draw(); }; });
        chk.disabled = placed.length !== q.tiles.length;
      };
      draw();
      chk.onclick = () => {
        if (G.busy || chk.disabled) return;
        const got = placed.map((i) => it.en.split(/\s+/)[i]).join(" ").toLowerCase();
        const ok = got === it.en.toLowerCase();
        slots.classList.add(ok ? "right" : "wrong");
        chk.disabled = true;
        resolve(ok, { you: placed.map((i) => it.en.split(/\s+/)[i]).join(" ") });
      };
    }
    if (q.type === "dict") {
      const inp = $("#typed"), chk = $("#chk");
      const go = () => {
        if (G.busy) return;
        const v = inp.value.trim(); if (!v) { inp.focus(); return; }
        inp.disabled = true; chk.disabled = true;
        resolve(sameText(v, it.en), { you: v });
      };
      chk.onclick = go;
      inp.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); go(); } };
      if (matchMedia("(hover: hover) and (pointer: fine)").matches) setTimeout(() => inp.focus(), 50);
    }
  }

  /* เทียบคำตอบพิมพ์: ไม่สนตัวพิมพ์ใหญ่เล็ก/เครื่องหมาย และยอมให้พิมพ์ผิดนิดหน่อยในประโยคยาว */
  const norm = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/-/g, " ").replace(/[^a-z0-9' ]/g, "").replace(/\s+/g, " ").trim();
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function sameText(a, b) { const x = norm(a), y = norm(b); return lev(x, y) <= Math.floor(y.length / 18); }

  /* ตัวจับเวลาของรอบด่วน */
  function startClock(sec) {
    const bar = $("#clk"), lbl = $("#tleft"); let left = sec;
    bar.style.transition = `width ${sec}s linear`;
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = "0%"; }));
    clockTimer = setInterval(() => {
      left--; if (lbl) lbl.textContent = Math.max(left, 0);
      if (left <= 0) { clearClock(); if (!G.busy) { $("#stage").querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (G.q.opts && G.q.opts[+x.dataset.i].ok) x.classList.add("right"); }); resolve(false, { timeout: true }); } }
    }, 1000);
  }
  function clearClock() { if (clockTimer) { clearInterval(clockTimer); clockTimer = null; } }

  function resolve(ok, info = {}) {
    if (G.busy) return; G.busy = true; clearClock();
    const q = G.q, it = q.it; let gain = 0;
    S.stat.ans++;
    if (ok) {
      G.correct++; G.combo++; G.best = Math.max(G.best, G.combo); S.stat.ok++;
      gain = 10 + Math.min(G.combo - 1, 5) * 2; if (q.speed) gain *= 2;
      addXP(gain); G.xp += gain; sfx.ok();
    } else {
      G.wrong++; G.combo = 0; sfx.bad();
      if (navigator.vibrate) navigator.vibrate(120);
      if (G.mode !== "placement") { G.hearts--; G.queue.push({ item: it }); const h = $("#hearts"); h.classList.remove("shake"); void h.offsetWidth; h.classList.add("shake"); }
    }
    save(); updateHud();
    showFb(ok, gain, info);
    setTimeout(() => { if (G && G.q === q) { if (ok) sayBoth(it); else sayEN(it.en); } }, 250);
  }

  function showFb(ok, gain, info) {
    const it = G.q.it, f = $("#fb");
    const head = ok ? "ถูกต้อง!" : info.timeout ? "หมดเวลา" : "ยังไม่ใช่";
    const last = G.mode === "placement" ? G.correct + G.wrong >= G.total : G.hearts <= 0 || (!G.queue.length);
    f.innerHTML = `<div class="fb ${ok ? "ok" : "bad"}" role="status">
      <div class="fb-head"><strong>${head}</strong>${gain ? `<span class="gain">+${gain} XP</span>` : ""}</div>
      <p class="en">${esc(it.en)}</p><p class="th">${esc(it.th)}</p>
      ${!ok && info.you ? `<p class="you">คุณตอบ: ${esc(info.you)}</p>` : ""}
      <div class="fb-act"><button class="btn" id="again">${svg("speaker")} ฟังอีกครั้ง ${eqHtml}</button><button class="btn go" id="nx" data-focus>${last ? "ดูผล" : "ต่อไป"}</button></div></div>`;
    f.hidden = false;
    $("#again").onclick = () => (ok ? sayBoth(it) : speak(S.set.thai ? [en(it.en), th(it.th)] : [en(it.en)]));
    $("#nx").onclick = next;
    $("#nx").focus({ preventScroll: true });
  }
  function closeFb() { const f = $("#fb"); if (f) { f.hidden = true; f.innerHTML = ""; } }

  /* ---------- สรุปผล ---------- */
  function nextTarget() {
    const li = G.li;
    for (const s of ST) if (lvOpen(li) && !S.done[sid(LV[li], s.key)]) return { li, key: s.key };
    if (bossOpen(li) && !S.done[sid(LV[li], "boss")]) return { li, key: "boss" };
    if (li + 1 < LV.length && lvOpen(li + 1)) { const s = ST.find((x) => !S.done[sid(LV[li + 1], x.key)]); if (s) return { li: li + 1, key: s.key }; }
    return null;
  }

  function finish(passed) {
    stopSpeech(); clearClock(); closeFb();
    const g = G, lv = g.lv;
    let stars = 0, unlockedLv = null, title = "", sub = "";
    if (g.mode === "placement") {
      passed = g.correct >= 4;
      if (passed) { for (let i = 0; i <= g.li; i++) if (!S.open.includes(LV[i].id)) S.open.push(LV[i].id); title = `ปลดล็อกระดับ ${lv.id} แล้ว`; sub = "เก่งมาก เลือกสถานีที่อยากเริ่มได้เลย"; }
      else { title = "ยังไม่ผ่านการทดสอบ"; sub = `ตอบถูก ${g.correct}/${g.total} ต้องถูกอย่างน้อย 4 ข้อ ลองเล่นระดับก่อนหน้าเพื่อเก็บประสบการณ์ก่อนนะ`; }
    } else if (passed) {
      stars = g.wrong <= 1 ? 3 : g.wrong <= 3 ? 2 : 1;
      const id = sid(lv, g.key), old = S.done[id];
      S.done[id] = { stars: Math.max(stars, old ? old.stars : 0) };
      if (g.li + 1 < LV.length && !g.wasOpen && lvOpen(g.li + 1)) unlockedLv = LV[g.li + 1];
      title = `ผ่านด่าน${g.key === "boss" ? "ใหญ่" : stTitle(g.key)}แล้ว`; sub = stars === 3 ? "แทบไม่พลาดเลย" : "เล่นซ้ำเพื่อเก็บดาวเพิ่มได้";
    } else { title = "หัวใจหมดแล้ว"; sub = "ไม่เป็นไร ฟังอีกรอบแล้วลองใหม่ได้เลย"; }
    save();
    const tgt = passed && g.mode !== "placement" ? nextTarget() : null;
    $("#result").style.setProperty("--c", lv.color);
    $("#result").innerHTML = `<div class="res">
      <div class="stamp ${passed ? "" : "fail"}"><b>${lv.id}</b><span>${passed ? (g.mode === "placement" ? "ปลดล็อก" : esc(stTitle(g.key))) : "ยังไม่ผ่าน"}</span><small>${dstr()}</small></div>
      <h2>${title}</h2><p>${sub}</p>
      ${g.mode !== "placement" && passed ? `<p class="stars" aria-label="${stars} ดาว">${[1, 2, 3].map((n) => `<span class="${n <= stars ? "" : "off"}">★</span>`).join("")}</p>` : ""}
      <div class="facts"><div class="fact"><b>${g.correct}</b><span>ตอบถูก</span></div><div class="fact"><b>${g.wrong}</b><span>ตอบพลาด</span></div><div class="fact"><b>×${g.best}</b><span>คอมโบ</span></div><div class="fact"><b>+${g.xp}</b><span>XP</span></div></div>
      ${unlockedLv ? `<p class="unlock">ปลดล็อกระดับ ${unlockedLv.id} (${unlockedLv.name}) แล้ว!</p>` : ""}
      <div class="acts">
        ${tgt ? `<button class="btn primary" id="nt" data-focus>ไปด่านต่อไป: ${LV[tgt.li].id} ${stTitle(tgt.key)}</button>` : ""}
        <button class="btn ${tgt ? "" : "primary"}" id="rp">${passed && g.mode !== "placement" ? "เล่นซ้ำเพื่อเก็บดาว" : "ลองอีกครั้ง"}</button>
        <button class="btn" id="hm">กลับแผนที่</button></div></div>`;
    show("result");
    $("#hm").onclick = () => { G = null; show("home"); };
    $("#rp").onclick = () => start(g.li, g.key, g.mode);
    if ($("#nt")) $("#nt").onclick = () => start(tgt.li, tgt.key);
    if (passed) { sfx.win(); setTimeout(sfx.thud, 300); confetti(); }
    G = null;
  }

  function confetti() {
    if (reduced) return;
    const c = $("#fx"), x = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
    const cols = ["#FFC629", "#0E2233", "#00806B", "#2F55D4", "#C42A6B", "#FF7A3D"];
    const P = Array.from({ length: 130 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.5, vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 4, s: 6 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: cols[(Math.random() * cols.length) | 0] }));
    let t = 0; const run = fxRun;
    (function f() {
      if (run !== fxRun) return;
      x.clearRect(0, 0, c.width, c.height);
      P.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
      if (++t < 170) requestAnimationFrame(f); else x.clearRect(0, 0, c.width, c.height);
    })();
  }

  /* ---------- คีย์ลัดบนคอมพิวเตอร์ ---------- */
  addEventListener("keydown", (e) => {
    if (!G || !$("#sheet").hidden) return;
    const typing = document.activeElement && document.activeElement.tagName === "TEXTAREA";
    if (!$("#fb").hidden) { if (e.key === "Enter" && document.activeElement !== $("#again")) { e.preventDefault(); $("#nx").click(); } return; }
    if (typing) return;
    if (/^[1-4]$/.test(e.key)) { const b = $("#stage").querySelectorAll(".opt")[+e.key - 1]; if (b && !b.disabled) b.click(); }
    else if (e.key === "Enter") { const c = $("#chk"); if (c && !c.disabled) c.click(); }
    else if (e.key === " " && $("#play") && document.activeElement.tagName !== "BUTTON") { e.preventDefault(); $("#play").click(); }
  });

  /* ---------- เริ่มต้น ---------- */
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => { /* ไม่เป็นไร */ }); });
  }
  show("home");
  window.__listen = { LV, ITEMS, start, get S() { return S; }, get G() { return G; } };
})();
