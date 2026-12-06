/* =========================================================
   SAYED · Portfolio
   كل البيانات اللي ممكن تغيّرها موجودة في CONFIG تحت
   ========================================================= */
const CONFIG = {
  // رقم الواتساب بكود الدولة من غير + ومن غير مسافات. مثال: "201012345678"
  // طول ما الرقم فاضي، زراير الواتساب هتفضل مستخبية
  whatsapp: "201278859233",
  email: "sayednona01@gmail.com",
  // لينك قناة اليوتيوب (اختياري). لو فاضي الكارت بيستخبى
  youtube: "",
  // حسابات السوشيال (اختياري). اللي فاضي مش هيظهر
  socials: { instagram: "https://www.instagram.com/sayedelahlawy", tiktok: "", facebook: "", behance: "" },

  // الفيديوهات بالترتيب. type: "video" = فيديو عادي بالعرض · "short" = شورت بالطول
  videos: [
    { id: "6EV0en_V9TQ", type: "video" },
    { id: "MkGX6opNNqg", type: "video" },
    { id: "baXz-o7L5ks", type: "video" },
    { id: "45rm34mXOIM", type: "video" },
    { id: "j17tNbPrqaE", type: "video" },
    { id: "87ycquaL1a8", type: "video" },
    { id: "YLMz5KYgPcU", type: "video" },
    { id: "ID4Yqh5jdpE", type: "video" },
    { id: "Igapj2SZLI0", type: "video" },
    { id: "OMZmaxXVcHY", type: "video" },
    { id: "I4Wb8H0NE9s", type: "video" },
    { id: "0yd_FWPHRXM", type: "short" },
    { id: "Ha8wVUBN_ZA", type: "short" },
    { id: "G0hEdSzLC6Q", type: "short" },
    { id: "us0l16BEGvg", type: "short" },
  ],
};

/* ---------- بيانات الأقسام ---------- */
const ROT = ["ريلز وشورتس", "فيديوهات يوتيوب", "بودكاست", "تلوين سينمائي", "موشن جرافيك"];
const ICONS = {
  reel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z" fill="currentColor"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
  pod: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4M8.5 21.5h7"/></svg>',
  color: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 3a9 9 0 0 1 0 18" fill="currentColor" fill-opacity=".35"/></svg>',
  motion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 18c3-9 7-12 16-13"/><circle cx="20" cy="5" r="1.6" fill="currentColor"/><path d="M4 21h7M4 14l3 1"/></svg>',
};
const SERVICES = [
  { ic: "reel", t: "مونتاج ريلز وشورتس", d: "هوك في أول 3 ثواني، قطعات ماشية على الإيقاع، ترجمة ومؤثرات صوت تخلّي المشاهد يكمّل.", tags: ["REELS", "SHORTS", "TIKTOK"] },
  { ic: "yt", t: "فيديوهات يوتيوب", d: "مونتاج للفيديوهات الطويلة بإيقاع يحافظ على المشاهد لحد آخر الفيديو.", tags: ["YOUTUBE", "VLOG", "16:9"] },
  { ic: "pod", t: "بودكاست", d: "حلقة كاملة بأكتر من كاميرا، ومعاها مقاطع قصيرة جاهزة للنشر.", tags: ["MULTICAM", "CLIPS"] },
  { ic: "color", t: "تلوين", d: "Color Grading يدي الفيديو هوية وإحساس ثابت من أول لقطة لآخرها.", tags: ["DAVINCI", "LOG", "LUTS"] },
  { ic: "motion", t: "موشن جرافيك وترجمة", d: "عناوين متحركة، ترجمة بستايل، وعناصر جرافيك بتشرح وبتشدّ.", tags: ["AFTER EFFECTS", "SUBTITLES"] },
];
const SKILLS = [["Premiere Pro", 95], ["DaVinci Resolve", 88], ["After Effects", 85], ["Sound Design", 82], ["Motion Graphics", 80]];
const STEPS = [
  ["BRIEF", "بتبعتلي الفكرة والفوتيج والمراجع اللي عاجباك، وبنتفق على الستايل والمعاد."],
  ["ROUGH CUT", "أول نسخة بالترتيب والقطعات الأساسية. بتشوفها وتقولّي ملاحظاتك."],
  ["FINAL", "التشطيب: تلوين وصوت وترجمة وموشن، وكل التعديلات اللي اتفقنا عليها."],
  ["DELIVERY", "بتستلم الفيديو بالمقاس والجودة المناسبين لكل منصة، جاهز للنشر."],
];
const FAQ = [
  ["التسليم بياخد قد إيه؟", "على حسب طول الفيديو وكمية الفوتيج. الريلز غالبًا بتخلص بسرعة، والفيديوهات الطويلة بنتفق على معادها من الأول قبل ما نبدأ."],
  ["التعديلات عاملة إزاي؟", "بتوصلك نسخة ROUGH CUT تعلّق عليها، وبعدها بنظبط لحد ما نوصل للنسخة الـ FINAL اللي إنت راضي عنها."],
  ["بتشتغل على أنهي مقاسات؟", "9:16 للريلز والشورتس وتيك توك، و16:9 ليوتيوب، و1:1 أو 4:5 لبوستات إنستجرام وفيسبوك. ولو محتاج نفس الفيديو بأكتر من مقاس بعملهولك."],
  ["أبعتلك الفوتيج إزاي؟", "ارفعه على Google Drive أو WeTransfer وابعتلي اللينك. بلاش واتساب عشان بيضغط الجودة."],
  ["الأسعار عاملة إزاي؟", "السعر بيتحدد حسب نوع الفيديو وطوله والمعاد. ابعت البريف وهرد عليك بسعر واضح قبل ما نبدأ."],
];
const BRIEF = [
  { k: "النوع", q: "نوع الفيديو إيه؟", o: [["ريلز / شورتس", "فيديو قصير بالطول"], ["فيديو يوتيوب", "فيديو طويل بالعرض"], ["بودكاست", "حلقة كاملة أو مقاطع منها"], ["تلوين بس", "Color Grading لفوتيج جاهز"], ["موشن جرافيك", "عناوين وترجمة وأنيميشن"]] },
  { k: "المنصة", q: "هيتنشر فين؟", o: [["تيك توك / ريلز / شورتس", "9:16"], ["يوتيوب", "16:9"], ["أكتر من منصة", "محتاج أكتر من مقاس"], ["لسه مش عارف", "نحددها سوا"]] },
  { k: "الطول", q: "طول الفيديو النهائي قد إيه؟", o: [["أقل من دقيقة", ""], ["من 1 لـ 3 دقايق", ""], ["من 3 لـ 10 دقايق", ""], ["أكتر من 10 دقايق", ""]] },
  { k: "الستايل", q: "عايز الستايل عامل إزاي؟", o: [["سريع وحماسي", "قطعات كتير ومؤثرات"], ["هادي وسينمائي", "ألوان وإيقاع مريح"], ["تعليمي وواضح", "نصوص وتوضيح"], ["سيبها عليك", "أنا أختار المناسب"]] },
  { k: "التسليم", q: "محتاجه إمتى؟", o: [["خلال 48 ساعة", "مستعجل"], ["خلال أسبوع", ""], ["مش مستعجل", ""]] },
  { k: "info", q: "آخر حاجة: اسمك وأي تفاصيل تانية", form: true },
];

/* ---------- أدوات ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = matchMedia("(hover: none)").matches;
const VIDEOS = CONFIG.videos.map((v, i) => ({
  ...v, i,
  title: v.title || `REEL ${String(i + 1).padStart(2, "0")}`,
  url: v.type === "short" ? `https://youtube.com/shorts/${v.id}` : `https://youtu.be/${v.id}`,
  embed: `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`,
  thumb: `https://i.ytimg.com/vi/${v.id}/sddefault.jpg`,
  thumb2: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
}));
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200);
}
function thumbImg(v, cls = "") {
  return `<img class="yt-th ${cls}" src="${v.thumb}" data-alt="${v.thumb2}" alt="" loading="lazy" decoding="async">`;
}
// sddefault مش موجودة لكل الفيديوهات: لو رجعت صورة يوتيوب الرمادية الصغيرة أو فشلت، نبدّل لـ hqdefault
document.addEventListener("load", (e) => { const im = e.target; if (im.classList?.contains("yt-th") && im.naturalWidth <= 120 && im.dataset.alt) { im.src = im.dataset.alt; im.dataset.alt = ""; } }, true);
document.addEventListener("error", (e) => { const im = e.target; if (!im.classList?.contains("yt-th")) return; if (im.dataset.alt) { im.src = im.dataset.alt; im.dataset.alt = ""; } else im.remove(); }, true);

/* =========================================================
   الصوت: كله معمول بالكود (Web Audio)، مفيش ملفات صوت
   ========================================================= */
const S = (() => {
  let ctx, master, rev, noiseBuf, on = true, amb = null, last = {};
  try { on = localStorage.getItem("sayed-sound") !== "off"; } catch (e) {}
  const PENTA = [0, 2, 4, 7, 9];
  const thr = (k, ms) => { const n = performance.now(); if (last[k] && n - last[k] < ms) return false; last[k] = n; return true; };

  function init() {
    if (ctx) { if (ctx.state === "suspended" && !document.hidden) ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.connect(ctx.destination);
    master = ctx.createGain(); master.gain.value = on ? 0.9 : 0; master.connect(comp);
    rev = ctx.createConvolver(); rev.buffer = impulse(3, 2.4);
    const rg = ctx.createGain(); rg.gain.value = 0.5; rev.connect(rg).connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    ambient();
  }
  function impulse(sec, decay) {
    const len = ctx.sampleRate * sec, b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return b;
  }
  function bus(pan = 0, wet = 0.35) {
    const g = ctx.createGain();
    let node = g;
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); node = p; }
    node.connect(master);
    const w = ctx.createGain(); w.gain.value = wet; node.connect(w).connect(rev);
    return { g, pan: node.pan };
  }
  function tone(f, o = {}) {
    if (!ctx || !on) return;
    const { dur = 0.25, type = "sine", vol = 0.12, pan = 0, wet = 0.35, att = 0.006, to = 0, delay = 0 } = o;
    const t = ctx.currentTime + delay, b = bus(pan, wet), osc = ctx.createOscillator(), env = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(f, t);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
    env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(vol, t + att); env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(env).connect(b.g); osc.start(t); osc.stop(t + dur + 0.05);
  }
  function noise(o = {}) {
    if (!ctx || !on) return;
    const { dur = 0.5, from = 400, to = 2400, vol = 0.1, pan = 0, panTo = null, q = 1.2, wet = 0.4, delay = 0, type = "bandpass" } = o;
    const t = ctx.currentTime + delay, b = bus(pan, wet), src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), env = ctx.createGain();
    src.buffer = noiseBuf; src.loop = true; f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
    env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35); env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    if (panTo !== null && b.pan) b.pan.linearRampToValueAtTime(clamp(panTo, -1, 1), t + dur);
    src.connect(f).connect(env).connect(b.g); src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }
  function ambient() {
    if (amb) return;
    const t = ctx.currentTime, g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 4);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 380;
    g.connect(lp).connect(master); const w = ctx.createGain(); w.gain.value = 0.4; lp.connect(w).connect(rev);
    [55, 82.4, 110.3].forEach((f, i) => { const o = ctx.createOscillator(); o.type = i === 2 ? "triangle" : "sine"; o.frequency.value = f; o.detune.value = (i - 1) * 7; const og = ctx.createGain(); og.gain.value = i === 2 ? 0.25 : 0.5; o.connect(og).connect(g); o.start(); });
    // هوا خفيف
    const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 500; bp.Q.value = 0.8;
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.07; lg.gain.value = 260; lfo.connect(lg).connect(bp.frequency); lfo.start();
    const ng = ctx.createGain(); ng.gain.value = 0.22; n.connect(bp).connect(ng).connect(g); n.start();
    amb = g;
    // رنّات بعيدة
    const chime = () => { if (on && !document.hidden) { const f = 660 * Math.pow(2, PENTA[Math.random() * 5 | 0] / 12) * (Math.random() < 0.5 ? 1 : 2); tone(f, { dur: 3.2, vol: 0.022, wet: 0.95, att: 0.4, pan: Math.random() * 1.6 - 0.8 }); } setTimeout(chime, 4000 + Math.random() * 6000); };
    setTimeout(chime, 3000);
  }
  const api = {
    get on() { return on; }, init,
    toggle() {
      on = !on; try { localStorage.setItem("sayed-sound", on ? "on" : "off"); } catch (e) {}
      if (ctx) master.gain.setTargetAtTime(on ? 0.9 : 0, ctx.currentTime, 0.08);
      if (on) { init(); tone(880, { dur: 0.2, vol: 0.1 }); tone(1320, { dur: 0.3, vol: 0.08, delay: 0.08 }); }
      return on;
    },
    suspend(h) { if (!ctx) return; h ? ctx.suspend() : ctx.resume(); },
    hover() { if (thr("hover", 55)) tone(1250 + Math.random() * 200, { dur: 0.07, vol: 0.035, wet: 0.2 }); },
    click() { if (!thr("click", 40)) return; tone(720, { dur: 0.12, vol: 0.09, to: 480, type: "triangle", wet: 0.25 }); noise({ dur: 0.05, from: 3000, to: 5000, vol: 0.04, wet: 0.1, type: "highpass" }); },
    tick(v = 0.05) { if (thr("tick", 28)) noise({ dur: 0.035, from: 3500, to: 4200, vol: v, q: 6, wet: 0.1 }); },
    whoosh(v = 0.08, pan = 0) { noise({ dur: 0.6, from: 300, to: 2600, vol: v, pan: -pan, panTo: pan, q: 0.9 }); },
    section() { if (thr("sec", 700)) noise({ dur: 0.9, from: 200, to: 1200, vol: 0.035, q: 0.7, wet: 0.6 }); },
    menu(open) { noise({ dur: 0.5, from: open ? 300 : 2000, to: open ? 2200 : 300, vol: 0.08, q: 0.8 }); },
    meteor(x, strong) {
      const p = x * 2 - 1, v = strong ? 0.16 : 0.06;
      noise({ dur: 1.1, from: 3200, to: 500, vol: v, pan: p, panTo: -p * 0.6, q: 1.6, wet: 0.6 });
      tone(90, { dur: 0.9, vol: v * 0.9, to: 38, delay: 1.0, pan: -p * 0.6, wet: 0.7 });
      noise({ dur: 0.6, from: 400, to: 120, vol: v * 0.5, delay: 1.0, type: "lowpass", q: 0.5, wet: 0.7 });
    },
    star() { if (thr("star", 110)) tone(2200 + Math.random() * 1800, { dur: 0.5, vol: 0.018, wet: 0.9, pan: Math.random() * 2 - 1 }); },
    note(i) { if (!thr("note", 60)) return; const st = PENTA[i % 5] + 12 * ((i / 5) | 0); tone(392 * Math.pow(2, st / 12), { dur: 0.55, vol: 0.07, wet: 0.6, type: "triangle" }); },
    fling() { if (thr("fling", 400)) noise({ dur: 0.8, from: 500, to: 2800, vol: 0.09, q: 0.8 }); },
    open() { noise({ dur: 0.45, from: 400, to: 3000, vol: 0.08 }); tone(520, { dur: 0.4, vol: 0.08, to: 1040, delay: 0.05 }); },
    close() { noise({ dur: 0.4, from: 2600, to: 300, vol: 0.07 }); tone(700, { dur: 0.3, vol: 0.06, to: 350 }); },
    swipe(dir) { noise({ dur: 0.35, from: 800, to: 2400, vol: 0.08, pan: dir, panTo: -dir }); },
    opt(step) { tone(330 * Math.pow(2, PENTA[step % 5] / 12 + ((step / 5) | 0)), { dur: 0.35, vol: 0.1, type: "triangle" }); },
    done() { [0, 4, 7, 12, 16].forEach((s, k) => tone(523 * Math.pow(2, s / 12), { dur: 0.6, vol: 0.09, delay: k * 0.11, type: "triangle", wet: 0.55 })); },
    error() { tone(196, { dur: 0.16, vol: 0.09, type: "square", wet: 0.1 }); tone(165, { dur: 0.22, vol: 0.09, type: "square", delay: 0.14, wet: 0.1 }); },
    faq(open) { tone(open ? 520 : 780, { dur: 0.25, vol: 0.07, to: open ? 780 : 520, type: "triangle" }); },
    rise() { tone(260, { dur: 1.3, vol: 0.05, to: 900, att: 0.2, wet: 0.5 }); },
    copy() { tone(990, { dur: 0.12, vol: 0.08 }); tone(1480, { dur: 0.2, vol: 0.08, delay: 0.09 }); },
  };
  return api;
})();

/* زرار الصوت + أول ضغطة */
const sndBtn = $("#sndBtn"), sndHint = $("#sndHint");
function sndUI() { sndBtn.setAttribute("aria-pressed", S.on); document.body.classList.toggle("snd-on", S.on); sndBtn.setAttribute("aria-label", S.on ? "اقفل الصوت" : "شغّل الصوت"); }
sndUI(); if (!S.on) sndHint.classList.add("gone");
setTimeout(() => sndHint.classList.add("gone"), 9000);
sndBtn.addEventListener("click", (e) => { e.stopPropagation(); S.toggle(); sndUI(); sndHint.classList.add("gone"); });
addEventListener("pointerdown", () => { S.init(); sndHint.classList.add("gone"); }, { capture: true });
addEventListener("keydown", () => S.init(), { capture: true, once: true });
document.addEventListener("visibilitychange", () => S.suspend(document.hidden));

/* أصوات الهوفر والضغط لكل العناصر التفاعلية */
const INTER = "a,button,.card,.opt,summary,.svc,.c-card,.chip";
document.addEventListener("pointerover", (e) => {
  if (touch) return; const el = e.target.closest(INTER);
  if (el && !el.contains(e.relatedTarget)) S.hover();
});
document.addEventListener("click", (e) => {
  const el = e.target.closest(INTER);
  if (el && !el.matches("[data-snd=none],[data-snd=none] *") && !el.closest("[data-snd=none]")) S.click();
});

/* =========================================================
   شاشة التحميل
   ========================================================= */
document.body.classList.add("loading");
(() => {
  const fill = $("#ldFill"), pc = $("#ldPc"), ld = $("#loader");
  let p = 0, ready = false, t0 = performance.now();
  addEventListener("load", () => (ready = true));
  setTimeout(() => (ready = true), 2000);
  (function step() {
    const target = ready && performance.now() - t0 > 900 ? 100 : 88;
    p = Math.min(target, p + (target - p) * 0.06 + 0.4);
    fill.style.width = p + "%"; pc.textContent = Math.round(p);
    if (p < 99.5) return requestAnimationFrame(step);
    pc.textContent = 100;
    setTimeout(() => {
      ld.classList.add("open"); document.body.classList.remove("loading");
      document.dispatchEvent(new Event("sayed:ready"));
      setTimeout(() => ld.classList.add("done"), 1100);
    }, 200);
  })();
})();

/* =========================================================
   رسم المحتوى
   ========================================================= */
$("#yr").textContent = new Date().getFullYear();
{ const me = $("#me"); me.addEventListener("error", () => me.remove()); if (me.complete && !me.naturalWidth) me.remove(); }
$("#svcGrid").innerHTML = SERVICES.map((s, i) => `
  <article class="svc tilt rv">
    <span class="n en">${String(i + 1).padStart(2, "0")}</span>
    <div class="ic">${ICONS[s.ic]}</div>
    <h3>${s.t}</h3><p>${s.d}</p>
    <div class="tags">${s.tags.map((t) => `<span>${t}</span>`).join("")}</div>
  </article>`).join("");
$("#skills").innerHTML = `<p class="num en">SKILLS</p>` + SKILLS.map(([n, v]) => `
  <div class="sk-row"><div class="sk-top"><span class="en">${n}</span><b>${v}%</b></div><div class="sk-bar"><i data-w="${v}"></i></div></div>`).join("");
$("#procTrack").innerHTML = STEPS.map(([t, d], i) => `
  <div class="step${i ? "" : " act"}"><span class="sn">${String(i + 1).padStart(2, "0")}</span><h3>${t}</h3><p>${d}</p></div>`).join("");
$("#faqList").innerHTML = FAQ.map(([q, a]) => `<details class="rv"><summary data-snd="none">${q}</summary><p>${a}</p></details>`).join("");

/* الجمل اللي بتتبدل في الهيرو */
(() => {
  const el = $("#rot"); let i = 0;
  setInterval(() => { el.classList.add("out"); setTimeout(() => { i = (i + 1) % ROT.length; el.textContent = ROT[i]; el.classList.remove("out"); }, 350); }, 2600);
})();

/* =========================================================
   الماوس + الزراير المغناطيس + الكروت اللي بتميل
   ========================================================= */
if (!touch) {
  const cur = $("#cur"), dot = $("#curDot"), lbl = $("#curLbl");
  let mx = -100, my = -100, cx = -100, cy = -100, lastX = 0, lastY = 0, lastT = 0;
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY; document.body.classList.add("has-cur");
    dot.style.transform = `translate(${mx}px,${my}px)`;
    const now = performance.now(), sp = Math.hypot(mx - lastX, my - lastY) / Math.max(1, now - lastT);
    if (sp > 2.2 && !e.target.closest(INTER + ",#ring,.strip,.cmp,.bf")) S.star();
    lastX = mx; lastY = my; lastT = now;
    const t = e.target.closest("[data-cursor]");
    const label = t ? (t.dataset.cursorNow || t.dataset.cursor) : "";
    cur.classList.toggle("big", !!label); if (label) lbl.textContent = label;
  });
  document.addEventListener("pointerleave", () => document.body.classList.remove("has-cur"));
  addEventListener("scroll", () => cur.classList.remove("big"), { passive: true });
  (function loop() { cx = lerp(cx, mx, 0.2); cy = lerp(cy, my, 0.2); cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();

  document.addEventListener("pointermove", (e) => {
    const m = e.target.closest(".mag");
    $$(".mag.magon").forEach((x) => { if (x !== m) { x.classList.remove("magon"); x.style.transform = ""; } });
    if (m) { const r = m.getBoundingClientRect(); m.classList.add("magon"); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`; }
    const tl = e.target.closest(".tilt");
    $$(".tilt.hov").forEach((x) => { if (x !== tl) { x.classList.remove("hov"); x.style.setProperty("--rx", "0deg"); x.style.setProperty("--ry", "0deg"); } });
    if (tl) {
      const r = tl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tl.classList.add("hov"); tl.style.setProperty("--rx", `${(0.5 - y) * 8}deg`); tl.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
      tl.style.setProperty("--mx", `${x * 100}%`); tl.style.setProperty("--my", `${y * 100}%`);
    }
  });
}

/* =========================================================
   الهيدر + القايمة
   ========================================================= */
(() => {
  const h = $("#hdr"), b = $("#burger"), m = $("#mnav"); let ly = 0;
  addEventListener("scroll", () => {
    const y = scrollY; h.classList.toggle("scrolled", y > 30);
    h.classList.toggle("hide", y > 300 && y > ly && !m.classList.contains("open")); ly = y;
  }, { passive: true });
  const set = (o) => { m.classList.toggle("open", o); b.setAttribute("aria-expanded", o); m.setAttribute("aria-hidden", !o); document.body.style.overflow = o ? "hidden" : ""; S.menu(o); };
  b.addEventListener("click", () => set(!m.classList.contains("open")));
  $$("a", m).forEach((a) => a.addEventListener("click", () => set(false)));
})();

/* =========================================================
   الظهور مع السكرول + العدادات + المهارات
   ========================================================= */
let ioReady = false;
document.addEventListener("sayed:ready", () => (ioReady = true));
const io = new IntersectionObserver((ents) => ents.forEach((e) => {
  if (!e.isIntersecting) return;
  const el = e.target; el.classList.add("in"); io.unobserve(el);
  if (el.classList.contains("sec-head") && ioReady) S.section();
  if (el.id === "skills") { $$(".sk-bar i", el).forEach((b, k) => setTimeout(() => (b.style.width = b.dataset.w + "%"), k * 120)); S.rise(); }
}), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
$$(".rv").forEach((el) => io.observe(el));

const countIO = new IntersectionObserver((ents) => ents.forEach((e) => {
  if (!e.isIntersecting) return; countIO.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = 1700;
  (function f(t) { const p = clamp((t - t0) / dur, 0, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0);
}), { threshold: 0.6 });
document.addEventListener("sayed:ready", () => $$("[data-count]").forEach((el) => countIO.observe(el)));

/* الكلام اللي بينوّر كلمة كلمة */
(() => {
  const p = $("#words"); p.innerHTML = p.textContent.trim().split(/\s+/).map((w) => `<span>${esc(w)}</span> `).join("");
  const ws = $$("span", p); let lit = -1;
  const upd = () => {
    const r = p.getBoundingClientRect(), pr = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35), 0, 1);
    const n = Math.round(pr * ws.length); if (n === lit) return; lit = n;
    ws.forEach((w, i) => w.classList.toggle("lit", i < n));
  };
  addEventListener("scroll", upd, { passive: true }); upd();
})();

/* =========================================================
   طريقة الشغل: بتتحرك بالعرض مع السكرول على الكمبيوتر
   ========================================================= */
(() => {
  const sec = $("#process"), track = $("#procTrack"), fill = $("#procFill"), steps = $$(".step", track); let act = 0;
  const upd = () => {
    if (innerWidth <= 900) { track.style.transform = ""; return; }
    const r = sec.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight), 0, 1);
    const max = Math.max(0, track.scrollWidth - track.parentElement.clientWidth + 80);
    track.style.transform = `translateX(${p * max}px)`; fill.style.width = p * 100 + "%";
    const a = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999 + 0.12));
    if (a !== act) { steps[act].classList.remove("act"); steps[a].classList.add("act"); act = a; S.swipe(0.4); }
  };
  addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
})();

/* =========================================================
   مقارنة التلوين
   ========================================================= */
(() => {
  const scene = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3557"/><stop offset=".45" stop-color="#c4677a"/><stop offset=".72" stop-color="#f4a259"/><stop offset="1" stop-color="#f6d186"/></linearGradient>
<radialGradient id="g" cx=".62" cy=".62" r=".35"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient></defs>
<rect width="1600" height="800" fill="url(#s)"/><rect width="1600" height="800" fill="url(#g)"/><circle cx="990" cy="500" r="90" fill="#ffe7a8"/>
<path d="M0 560 L180 430 L330 520 L520 360 L720 520 L900 420 L1080 540 L1280 380 L1460 500 L1600 440 V800 H0Z" fill="#6b3a5b"/>
<path d="M0 640 L240 520 L460 620 L700 500 L960 640 L1200 540 L1420 630 L1600 560 V800 H0Z" fill="#3b2447"/>
<path d="M0 720 Q400 650 800 700 T1600 690 V800 H0Z" fill="#1b1430"/>
<g fill="#120d22"><rect x="380" y="560" width="14" height="140"/><circle cx="387" cy="545" r="16"/><path d="M372 600 L350 660 M402 600 L424 660" stroke="#120d22" stroke-width="10"/></g></svg>`);
  const v = VIDEOS[0], bg = `url("https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg"), url("${scene}")`;
  $$(".cmp-img").forEach((el) => (el.style.backgroundImage = bg));
  const r = $("#cmpRange"), b = $("#cmpBefore"), line = $("#cmpLine"); let lastV = 50;
  const upd = () => { const p = 100 - +r.value; b.style.clipPath = `inset(0 0 0 ${p}%)`; line.style.left = p + "%"; if (Math.abs(+r.value - lastV) >= 4) { S.tick(0.06); lastV = +r.value; } };
  r.addEventListener("input", upd); upd();
})();

/* =========================================================
   الشغل: الشريط + الفلتر + عرض الكل
   ========================================================= */
let workList = VIDEOS;
function cardHTML(v, forceShort) {
  const s = forceShort || v.type === "short";
  return `<button class="card ${s ? "s" : "v"}" data-i="${v.i}" data-cursor="شغّل" data-snd="none" aria-label="شغّل ${v.title}">
    <div class="th"><span class="ph-n">${String(v.i + 1).padStart(2, "0")}</span>${thumbImg(v, forceShort && v.type !== "short" ? "lb" : "")}</div>
    <span class="pl"></span>
    <div class="meta"><b>${v.title}</b><span>${v.type === "short" ? "SHORT" : "VIDEO"}</span></div></button>`;
}
const strip = $("#strip");
function renderWork() { strip.innerHTML = workList.map((v) => cardHTML(v)).join(""); strip.scrollTo({ left: 0 }); }
renderWork();
$$(".chip").forEach((c) => c.addEventListener("click", () => {
  $$(".chip").forEach((x) => x.classList.toggle("on", x === c));
  workList = c.dataset.f === "all" ? VIDEOS : VIDEOS.filter((v) => v.type === c.dataset.f); renderWork();
}));
$("#wAll").addEventListener("click", (e) => {
  const on = strip.classList.toggle("all"); e.currentTarget.setAttribute("aria-pressed", on);
  e.currentTarget.textContent = on ? "اعرضهم كشريط" : "عرض الكل"; $("#wPrev").disabled = $("#wNext").disabled = on;
});
const stepW = () => (strip.querySelector(".card")?.offsetWidth || 300) + 16;
$("#wNext").addEventListener("click", () => strip.scrollBy({ left: -stepW(), behavior: "smooth" }));
$("#wPrev").addEventListener("click", () => strip.scrollBy({ left: stepW(), behavior: "smooth" }));
(() => {
  let down = false, sx = 0, sl = 0, moved = 0, lastIdx = 0;
  strip.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || strip.classList.contains("all")) return; down = true; moved = 0; sx = e.clientX; sl = strip.scrollLeft; });
  addEventListener("pointermove", (e) => {
    if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
    if (moved > 6) { strip.classList.add("drag"); strip.scrollLeft = sl - dx; }
  });
  addEventListener("pointerup", () => { if (!down) return; down = false; setTimeout(() => strip.classList.remove("drag"), 0); });
  strip.addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c && moved < 7) openModal(+c.dataset.i); moved = 0; });
  strip.addEventListener("scroll", () => { const i = Math.round(Math.abs(strip.scrollLeft) / 180); if (i !== lastIdx) { lastIdx = i; S.tick(0.04); } }, { passive: true });
})();

/* =========================================================
   مودال الفيديو: الشورتس بالطول 9:16 والفيديوهات بالعرض 16:9
   ========================================================= */
const modal = $("#modal"), mFrame = $("#mFrame"); let mIdx = -1, lastFocus = null;
function openModal(i, silent) {
  const v = VIDEOS[(i + VIDEOS.length) % VIDEOS.length]; mIdx = v.i;
  if (modal.hidden) { lastFocus = document.activeElement; modal.hidden = false; document.body.style.overflow = "hidden"; if (!silent) S.open(); }
  mFrame.className = "m-frame " + (v.type === "short" ? "s" : "v");
  mFrame.innerHTML = `<div class="m-fb" style="background-image:linear-gradient(rgba(11,19,43,.7),rgba(11,19,43,.85)),url('${v.thumb2}')"><div><p>لو الفيديو مظهرش، افتحه على يوتيوب</p><a class="btn btn-sm" href="${v.url}" target="_blank" rel="noopener">افتح على يوتيوب</a></div></div>
    <iframe src="${v.embed}" title="${v.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  $("#mTitle").textContent = `${v.title} · ${String(v.i + 1).padStart(2, "0")}/${VIDEOS.length}`;
  $("#mYt").href = v.url; $(".m-x").focus({ preventScroll: true });
}
function closeModal() { if (modal.hidden) return; S.close(); modal.hidden = true; mFrame.innerHTML = ""; document.body.style.overflow = ""; lastFocus?.focus?.({ preventScroll: true }); }
function navModal(d) { S.swipe(d); openModal(mIdx + d, true); }
modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
$("#mNext").addEventListener("click", () => navModal(1));
$("#mPrev").addEventListener("click", () => navModal(-1));
$$("#mNext,#mPrev,.m-x").forEach((b) => (b.dataset.snd = "none"));
addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") navModal(1);
  if (e.key === "ArrowRight") navModal(-1);
});

/* =========================================================
   البريف: سؤال واحد في كل مرة
   ========================================================= */
(() => {
  const body = $("#bfBody"), back = $("#bfBack"), stepEl = $("#bfStep"), prog = $("#bfProg");
  let step = 0; const ans = {}; let info = { name: "", notes: "" };
  const N = BRIEF.length;
  function render() {
    back.disabled = step === 0; stepEl.textContent = step < N ? `${step + 1} / ${N}` : "DONE";
    prog.style.width = (Math.min(step, N) / N) * 100 + "%";
    body.style.animation = "none"; body.offsetHeight; body.style.animation = "";
    if (step >= N) return result();
    const q = BRIEF[step];
    if (q.form) {
      body.innerHTML = `<h3>${q.q}</h3>
        <div class="fld" id="fName"><label for="bName">اسمك</label><input id="bName" autocomplete="name" value="${esc(info.name)}"></div>
        <p class="err-msg">اكتب اسمك عشان أعرف أرد على مين</p>
        <div class="fld"><label for="bNotes">تفاصيل أو لينكات مراجع (اختياري)</label><textarea id="bNotes">${esc(info.notes)}</textarea></div>
        <button class="btn mag" id="bGo" data-snd="none">اعمل البريف</button>`;
      $("#bGo").addEventListener("click", submit);
      $("#bName").addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
      return;
    }
    body.innerHTML = `<h3>${q.q}</h3><div class="opts">${q.o.map(([t, s], i) => `
      <button class="opt${ans[q.k] === t ? " sel" : ""}" data-v="${esc(t)}" data-snd="none"><span class="k en">${i + 1}</span><span>${t}${s ? `<small>${s}</small>` : ""}</span></button>`).join("")}</div>`;
    $$(".opt", body).forEach((b) => b.addEventListener("click", () => {
      ans[q.k] = b.dataset.v; $$(".opt", body).forEach((x) => x.classList.toggle("sel", x === b)); S.opt(step);
      setTimeout(() => { step++; render(); }, 300);
    }));
  }
  function submit() {
    info = { name: $("#bName").value.trim(), notes: $("#bNotes").value.trim() };
    const f = $("#fName");
    if (!info.name) { f.classList.remove("err"); f.offsetWidth; f.classList.add("err"); S.error(); $("#bName").focus(); return; }
    step++; S.done(); render();
  }
  function text() {
    return [`بريف مشروع جديد — SAYED`, ``, `الاسم: ${info.name}`, ...BRIEF.filter((q) => !q.form).map((q) => `${q.k}: ${ans[q.k] || "—"}`), info.notes ? `تفاصيل: ${info.notes}` : ""].filter((x) => x !== "").join("\n");
  }
  function tips() {
    const t = [], p = ans["المنصة"] || "", ty = ans["النوع"] || "";
    if (p.includes("تيك") || ty.includes("ريلز")) t.push("صوّر بالطول 9:16 بدقة 1080×1920 أو أعلى، وخلّي الوش في نص الكادر.");
    if (p.includes("يوتيوب") || ty.includes("يوتيوب")) t.push("صوّر بالعرض 16:9 بدقة 1080p أو 4K، وثبّت الكاميرا على حامل.");
    if (p.includes("أكتر")) t.push("صوّر بالعرض وسيب مساحة حوالين الشخص، عشان أقدر أطلع منه مقاس بالطول كمان.");
    if (ty.includes("بودكاست")) t.push("كل كاميرا وكل مايك يتسجّل في ملف لوحده، وابدأ التسجيل بتصفيقة عشان المزامنة.");
    if (ty.includes("تلوين")) t.push("لو الكاميرا بتدعم Log صوّر بيه، وابعت الملفات الأصلية من غير أي فلتر.");
    t.push("سيب 2 لـ 3 ثواني قبل وبعد كل لقطة.", "الصوت نص الفيديو: استخدم مايك قريب أو سجّل الصوت لوحده.", "ارفع الفوتيج على Google Drive أو WeTransfer، مش واتساب عشان بيضغط الجودة.");
    return t;
  }
  function result() {
    const tx = text(), wa = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(tx)}` : "";
    const mail = `mailto:${CONFIG.email}?subject=${encodeURIComponent("بريف مشروع جديد — " + info.name)}&body=${encodeURIComponent(tx)}`;
    body.innerHTML = `<div class="res"><h3>البريف جاهز يا ${esc(info.name)}</h3><pre id="bfTxt"></pre>
      <div class="tips"><h4>نصايح للفوتيج</h4><ul>${tips().map((x) => `<li>${x}</li>`).join("")}</ul></div>
      <div class="res-act">${wa ? `<a class="btn mag" href="${wa}" target="_blank" rel="noopener">ابعته واتساب</a>` : ""}
        <a class="btn ${wa ? "btn-ghost" : ""} mag" href="${mail}">ابعته إيميل</a>
        <button class="btn btn-ghost" id="bfCopy" data-snd="none">انسخ البريف</button>
        <button class="btn btn-ghost" id="bfAgain">ابدأ من الأول</button></div>
      <p class="lead" style="font-size:14px">لو زرار الإيميل مفتحش حاجة، انسخ البريف وابعته على <span class="en">${esc(CONFIG.email)}</span></p></div>`;
    $("#bfTxt").textContent = tx;
    $("#bfCopy").addEventListener("click", () => copy(tx, "اتنسخ البريف"));
    $("#bfAgain").addEventListener("click", () => { step = 0; for (const k in ans) delete ans[k]; info = { name: "", notes: "" }; render(); });
  }
  back.addEventListener("click", () => { if (step > 0) { step--; render(); } });
  render();
})();

/* =========================================================
   الأسئلة + التواصل + النسخ
   ========================================================= */
$$(".faq details").forEach((d) => d.addEventListener("toggle", () => S.faq(d.open)));
async function copy(t, msg) {
  try { await navigator.clipboard.writeText(t); }
  catch (e) { const a = document.createElement("textarea"); a.value = t; a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (_) {} a.remove(); }
  S.copy(); toast(msg);
}
(() => {
  $("#cMail").textContent = CONFIG.email;
  $("#cMailBtn").href = `mailto:${CONFIG.email}`;
  $("#cCopy").dataset.snd = "none";
  $("#cCopy").addEventListener("click", () => copy(CONFIG.email, "اتنسخ الإيميل"));
  if (CONFIG.whatsapp) {
    const a = $("#cWa"); a.hidden = false; a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("أهلاً Sayed، عايز أعمل فيديو")}`;
    $("#cWaNum").textContent = "+" + CONFIG.whatsapp;
  }
  if (CONFIG.youtube) $("#cYt").href = CONFIG.youtube; else $("#cYt").remove();
  const names = { instagram: "INSTAGRAM", tiktok: "TIKTOK", facebook: "FACEBOOK", behance: "BEHANCE" };
  $("#socials").innerHTML = Object.entries(CONFIG.socials).filter(([, u]) => u).map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" class="mag">${names[k] || k}</a>`).join("");
})();

/* =========================================================
   Three.js: خلفية الفضاء + حلقة الريلز
   ========================================================= */
function hasGL() { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } }
function ringFallback() {
  $("#ring").remove(); const fb = $("#ringFallback"); fb.hidden = false;
  fb.innerHTML = VIDEOS.map((v) => cardHTML(v, true)).join("");
  fb.addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) openModal(+c.dataset.i); });
  $(".ring-hint").innerHTML = '<span class="en">SCROLL</span> اسحب الصف · دوس على أي فيديو يشتغل';
}
let THREE = null;
if (hasGL()) {
  try { THREE = await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"); } catch (e) { THREE = null; }
}
if (THREE) THREE.ColorManagement.enabled = false;
if (!THREE) { $("#space").remove(); ringFallback(); }
else { try { initSpace(); } catch (e) { console.warn(e); $("#space")?.remove(); } try { initRing(); } catch (e) { console.warn(e); ringFallback(); } }

/* ---------- خلفية الفضاء ---------- */
function initSpace() {
  const canvas = $("#space");
  const R = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  R.setPixelRatio(Math.min(devicePixelRatio, 1.25)); R.setClearColor(0x0b132b, 1);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, 1, 3000);
  const mouse = new THREE.Vector2(0, 0), mouseS = new THREE.Vector2(0, 0); let scroll = 0, scrollS = 0;

  // السديم
  const neb = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthWrite: false, depthTest: false,
    uniforms: { uT: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uM: { value: mouseS }, uS: { value: 0 } },
    vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `precision highp float;uniform float uT,uS;uniform vec2 uRes,uM;varying vec2 vUv;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
      void main(){vec2 uv=vUv;vec2 p=uv*vec2(uRes.x/uRes.y,1.)*1.5;p+=uM*.07;p.y+=uS*.18;float t=uT*.018;
        float q=fbm(p+vec2(t,-t*.6));float r=fbm(p*1.3+q*1.9+vec2(-t*.7,t));
        vec3 c=mix(vec3(.043,.075,.169),vec3(.067,.098,.2),uv.y);
        c=mix(c,vec3(.11,.145,.255),smoothstep(.38,.85,r)*.95);
        c=mix(c,vec3(.227,.314,.42),smoothstep(.58,.98,r)*.5);
        float g=smoothstep(.6,1.,fbm(p*.8-q*1.2+vec2(t*.5,0.)));
        c+=vec3(.357,.753,.745)*g*.2;
        c*=1.-.38*length(uv-vec2(.5,.55));
        gl_FragColor=vec4(c,1.);}`,
  }));
  neb.frustumCulled = false; neb.renderOrder = -10; scene.add(neb);

  // النجوم
  const N = innerWidth < 700 ? 1400 : 2800, pos = new Float32Array(N * 3), aS = new Float32Array(N), aP = new Float32Array(N), aD = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const d = Math.random(); aD[i] = d;
    pos[i * 3] = (Math.random() - 0.5) * 2600; pos[i * 3 + 1] = (Math.random() - 0.5) * 1800; pos[i * 3 + 2] = -150 - d * 1300;
    aS[i] = Math.random() < 0.06 ? 3.2 + Math.random() * 2 : 1 + Math.random() * 1.6; aP[i] = Math.random() * 6.28;
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); sg.setAttribute("aS", new THREE.BufferAttribute(aS, 1));
  sg.setAttribute("aP", new THREE.BufferAttribute(aP, 1)); sg.setAttribute("aD", new THREE.BufferAttribute(aD, 1));
  const starMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uM: { value: mouseS }, uMn: { value: new THREE.Vector2(9, 9) }, uS: { value: 0 }, uAsp: { value: 1 }, uPR: { value: R.getPixelRatio() } },
    vertexShader: `uniform float uT,uS,uAsp,uPR;uniform vec2 uM,uMn;attribute float aS,aP,aD;varying float vA;varying float vN;
      void main(){vec3 p=position;float par=1.-aD*.85;
        p.xy+=uM*vec2(60.,40.)*par;p.x+=uT*(2.+par*6.);p.x=mod(p.x+1300.,2600.)-1300.;
        p.y=mod(p.y+uS*.55*par+900.,1800.)-900.;
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
        vec2 nd=gl_Position.xy/gl_Position.w;float d=length((nd-uMn)*vec2(uAsp,1.));
        vN=smoothstep(.22,0.,d);
        float tw=.55+.45*sin(uT*(1.2+aP*.4)+aP*3.);vA=tw*(1.-aD*.55);
        gl_PointSize=aS*uPR*(420./-mv.z)*(1.+vN*1.8)*(.8+.3*tw);}`,
    fragmentShader: `varying float vA;varying float vN;void main(){vec2 c=gl_PointCoord-.5;float d=length(c);float a=smoothstep(.5,0.,d);a*=a;
      vec3 col=mix(vec3(.92,.95,.96),vec3(.357,.753,.745),vN);gl_FragColor=vec4(col,a*vA*(1.+vN));}`,
  });
  scene.add(new THREE.Points(sg, starMat));

  // الكواكب
  const planetVS = `varying vec3 vN;varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vN=normalize(normalMatrix*normal);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`;
  const planetFS = `uniform vec3 cA,cB;uniform float uF,uT;varying vec3 vN;varying vec2 vUv;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){float b=sin(vUv.y*uF+n(vUv*vec2(8.,30.)+uT*.02)*3.)*.5+.5;vec3 c=mix(cA,cB,b);
      vec3 L=normalize(vec3(-.6,.5,.7));float dif=clamp(dot(vN,L),0.,1.);c*=.12+dif*1.05;
      float rim=pow(1.-clamp(vN.z,0.,1.),3.);c+=vec3(.357,.753,.745)*rim*.55;gl_FragColor=vec4(c,1.);}`;
  const ringVS = `varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
  const ringFS = `uniform float r0,r1;uniform vec3 c;varying vec2 vP;void main(){float r=(length(vP)-r0)/(r1-r0);
      float a=(.35+.35*sin(r*40.)*sin(r*13.))*smoothstep(0.,.08,r)*smoothstep(1.,.85,r);gl_FragColor=vec4(c,a*.75);}`;
  const P = [
    { r: 46, a: 0x3a506b, b: 0x5bc0be, f: 14, ring: true, side: 1, z: -700, frac: 0.02, sp: 0.35, yo: 0.28 },
    { r: 30, a: 0x1c2541, b: 0x3a506b, f: 22, ring: false, side: -1, z: -520, frac: 0.25, sp: 0.55, yo: 0 },
    { r: 70, a: 0x0b132b, b: 0x5bc0be, f: 9, ring: true, side: 1, z: -900, frac: 0.5, sp: 0.45, yo: -0.05 },
    { r: 38, a: 0x3a506b, b: 0xeaf2f4, f: 18, ring: false, side: -1, z: -620, frac: 0.78, sp: 0.6, yo: 0.1 },
  ].map((o) => {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.SphereGeometry(o.r, 48, 32), new THREE.ShaderMaterial({ vertexShader: planetVS, fragmentShader: planetFS, uniforms: { cA: { value: new THREE.Color(o.a) }, cB: { value: new THREE.Color(o.b) }, uF: { value: o.f }, uT: { value: 0 } } }));
    g.add(m); o.mesh = m;
    if (o.ring) {
      const rg = new THREE.Mesh(new THREE.RingGeometry(o.r * 1.35, o.r * 2.3, 128), new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, vertexShader: ringVS, fragmentShader: ringFS, uniforms: { r0: { value: o.r * 1.35 }, r1: { value: o.r * 2.3 }, c: { value: new THREE.Color(0x9fd8d6) } } }));
      rg.rotation.x = -1.2; rg.rotation.y = 0.3; g.add(rg);
    }
    g.rotation.z = (Math.random() - 0.5) * 0.5; scene.add(g); o.g = g; return o;
  });

  // الشهب
  const meteors = [], mGeo = new THREE.PlaneGeometry(1, 1).translate(-0.5, 0, 0);
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(mGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 0 } },
      vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float uA;varying vec2 vUv;void main(){float t=pow(vUv.x,2.5);float w=1.-abs(vUv.y-.5)*2.;w=pow(w,2.);
        vec3 c=mix(vec3(.357,.753,.745),vec3(1.),pow(vUv.x,8.));gl_FragColor=vec4(c,t*w*uA);}` }));
    m.visible = false; scene.add(m); meteors.push({ m, life: 0 });
  }
  const MZ = -400;
  function worldAt(nx, ny, z) { const h = 2 * Math.tan((cam.fov * Math.PI) / 360) * -z; return new THREE.Vector3((nx * h * cam.aspect) / 2, (ny * h) / 2, z); }
  function spawn(nx, ny, strong) {
    const o = meteors.find((x) => x.life <= 0); if (!o) return;
    const p = worldAt(nx, ny, MZ), dir = new THREE.Vector2(nx > 0 ? -1 : 1, -0.55 - Math.random() * 0.35).normalize();
    o.p = p; o.d = dir; o.v = (strong ? 900 : 650) + Math.random() * 300; o.len = strong ? 220 : 160; o.life = 1; o.dur = 1.2 + Math.random() * 0.5;
    o.m.visible = true; o.m.rotation.z = Math.atan2(dir.y, dir.x); o.m.scale.set(1, strong ? 3.2 : 2.4, 1); o.m.position.copy(p);
    S.meteor((nx + 1) / 2, strong);
  }
  let nextAuto = 2.5;
  addEventListener("pointerdown", (e) => {
    if (e.target.closest("a,button,input,textarea,label,summary,details,#ring,.card,.cmp,.bf,.strip,#modal,.skills,.svc,.c-card,.stats,.step,#mnav,.snd,header")) return;
    spawn((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1, true);
  });
  addEventListener("pointermove", (e) => {
    mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    starMat.uniforms.uMn.value.copy(mouse);
  }, { passive: true });
  addEventListener("scroll", () => (scroll = scrollY), { passive: true });

  function resize() {
    const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    neb.material.uniforms.uRes.value.set(w, h); starMat.uniforms.uAsp.value = w / h;
  }
  addEventListener("resize", resize); resize();

  const clock = new THREE.Clock(); let t = 0;
  (function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05); t += dt * (reduced ? 0.3 : 1);
    mouseS.lerp(mouse, 0.04); scrollS = lerp(scrollS, scroll, 0.12);
    neb.material.uniforms.uT.value = t; neb.material.uniforms.uS.value = scrollS / innerHeight;
    starMat.uniforms.uT.value = t; starMat.uniforms.uS.value = scrollS;
    const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    P.forEach((o, i) => {
      const hz = 2 * Math.tan((cam.fov * Math.PI) / 360) * -o.z, wpp = hz / innerHeight;
      const anchor = o.frac * maxS;
      o.g.position.set(o.side * (hz * cam.aspect * 0.36 + (cam.aspect < 1 ? o.r * 1.1 : 0)) + mouseS.x * 20 * (i + 1), -(anchor - scrollS) * o.sp * wpp + o.yo * hz + mouseS.y * 14 * (i + 1), o.z);
      o.mesh.rotation.y = t * 0.08 * (i % 2 ? -1 : 1); o.mesh.material.uniforms.uT.value = t;
    });
    if (!reduced) { nextAuto -= dt; if (nextAuto <= 0) { nextAuto = 3 + Math.random() * 4.5; spawn(Math.random() * 1.6 - 0.8, 0.5 + Math.random() * 0.5, false); } }
    meteors.forEach((o) => {
      if (o.life <= 0) return; o.life -= dt / o.dur;
      o.m.position.x += o.d.x * o.v * dt; o.m.position.y += o.d.y * o.v * dt;
      const k = Math.min(1, (1 - o.life) * 5); o.m.scale.x = o.len * k;
      o.m.material.uniforms.uA.value = Math.sin(Math.PI * clamp(1 - o.life, 0, 1)) * 1.2;
      if (o.life <= 0) o.m.visible = false;
    });
    R.render(scene, cam);
  })();
}

/* ---------- حلقة الريلز ---------- */
function initRing() {
  const canvas = $("#ring"), wrap = canvas.parentElement;
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 1.75)); R.setClearColor(0x000000, 0);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const N = VIDEOS.length, RAD = Math.max(4.2, N * 0.3), CW = 1.3, CH = CW * 16 / 9;
  const group = new THREE.Group(); scene.add(group);

  // توهج تحت الحلقة
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(RAD * 3.2, RAD * 3.2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 vUv;void main(){float d=length(vUv-.5)*2.;float a=smoothstep(1.,0.,d)*.42;float ring=smoothstep(.04,0.,abs(d-.62))*.5;gl_FragColor=vec4(.357,.753,.745,a*a+ring*.35);}` }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = -CH / 2 - 0.35; scene.add(glow);

  const cardVS = `varying vec2 vUv;varying float vZ;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vZ=w.z;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const cardFS = `uniform sampler2D map;uniform float uH,uR,uZ0,uZ1;uniform vec2 uSz;varying vec2 vUv;varying float vZ;
    float sd(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
    void main(){vec2 p=(vUv-.5)*uSz;float d=sd(p,uSz*.5,uR);if(d>0.)discard;
      float dep=smoothstep(uZ0,uZ1,vZ);vec3 c;
      if(gl_FrontFacing){c=texture2D(map,vUv).rgb*mix(.16,1.,dep);}else{c=vec3(.11,.145,.255)*mix(.35,.9,dep);}
      float bd=smoothstep(-.06,-.035,d);c=mix(c,vec3(.357,.753,.745),bd*max(uH,.12*dep));
      c+=vec3(.357,.753,.745)*uH*.07;gl_FragColor=vec4(c,1.);}`;

  function drawCard(cv, v, img) {
    const g = cv.getContext("2d"), W = cv.width, H = cv.height; g.direction = "ltr";
    const gr = g.createLinearGradient(0, 0, W, H); const hue = [["#3A506B", "#1C2541"], ["#1C2541", "#0B132B"], ["#5BC0BE", "#1C2541"]][v.i % 3];
    gr.addColorStop(0, hue[0]); gr.addColorStop(1, hue[1]); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    if (img) {
      const sw = img.naturalWidth, sh = img.naturalHeight;
      const bandH = v.type === "short" ? sh : sh * 0.75, by = (sh - bandH) / 2, cw = bandH * 9 / 16, sx = (sw - cw) / 2;
      g.drawImage(img, sx, by, cw, bandH, 0, 0, W, H);
    } else {
      g.fillStyle = "rgba(234,242,244,.08)"; g.font = `800 ${W * 0.42}px Montserrat, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(String(v.i + 1).padStart(2, "0"), W / 2, H * 0.42);
    }
    const sh = g.createLinearGradient(0, H * 0.55, 0, H); sh.addColorStop(0, "rgba(11,19,43,0)"); sh.addColorStop(1, "rgba(11,19,43,.9)");
    g.fillStyle = sh; g.fillRect(0, H * 0.55, W, H * 0.45);
    g.fillStyle = "rgba(91,192,190,.92)"; g.beginPath(); g.arc(W / 2, H / 2, W * 0.13, 0, 7); g.fill();
    g.fillStyle = "#0B132B"; g.beginPath(); const r = W * 0.055; g.moveTo(W / 2 - r * 0.7, H / 2 - r); g.lineTo(W / 2 + r * 1.1, H / 2); g.lineTo(W / 2 - r * 0.7, H / 2 + r); g.fill();
    g.fillStyle = "#EAF2F4"; g.font = `800 ${W * 0.075}px Montserrat, sans-serif`; g.textAlign = "left"; g.textBaseline = "alphabetic";
    g.fillText(v.title, W * 0.08, H * 0.93);
    g.fillStyle = "#5BC0BE"; g.font = `600 ${W * 0.05}px Montserrat, sans-serif`; g.textAlign = "right";
    g.fillText(v.type === "short" ? "SHORT" : "VIDEO", W * 0.92, H * 0.93);
  }
  const cards = VIDEOS.map((v, i) => {
    const cv = document.createElement("canvas"); cv.width = 360; cv.height = 640; drawCard(cv, v, null);
    const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4;
    const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: cardVS, fragmentShader: cardFS,
      uniforms: { map: { value: tex }, uH: { value: 0 }, uR: { value: 0.09 }, uSz: { value: new THREE.Vector2(CW, CH) }, uZ0: { value: -RAD }, uZ1: { value: RAD } } });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), mat);
    const a = (i / N) * Math.PI * 2; m.position.set(Math.sin(a) * RAD, 0, Math.cos(a) * RAD); m.rotation.y = a; m.userData = { i, a, h: 0, s: 1 };
    group.add(m);
    // صورة الفيديو من يوتيوب (لو اتمنعت بتفضل الكارت المرسوم)
    const load = (src, next) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => { if (im.naturalWidth <= 120 && next) return load(next); try { drawCard(cv, v, im); tex.needsUpdate = true; } catch (e) {} }; im.onerror = () => next && load(next); im.src = src; };
    load(v.thumb, v.thumb2);
    return m;
  });

  let rot = 0, vel = 0, drag = false, sx = 0, lastX = 0, moved = 0, hov = -1, front = -1, visible = true, pDown = false;
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  function pick(e) { const r = canvas.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, cam);
    const hit = ray.intersectObjects(cards)[0]; if (!hit) return -1; const wp = new THREE.Vector3(); hit.object.getWorldPosition(wp); return wp.z > 0 ? hit.object.userData.i : -1; }
  canvas.addEventListener("pointerdown", (e) => { pDown = true; drag = false; moved = 0; sx = lastX = e.clientX; vel = 0; });
  addEventListener("pointermove", (e) => {
    if (pDown) {
      const dx = e.clientX - lastX; lastX = e.clientX; moved = Math.max(moved, Math.abs(e.clientX - sx));
      if (moved > 5) { drag = true; rot += dx * 0.0055; vel = dx * 0.0055; }
      return;
    }
    if (e.target !== canvas) { if (hov !== -1) { hov = -1; canvas.dataset.cursorNow = ""; } return; }
    const h = pick(e); if (h !== hov) { hov = h; if (h >= 0) S.note(h); }
    canvas.dataset.cursorNow = h >= 0 ? "شغّل" : "اسحب";
  });
  const up = (e) => {
    if (!pDown) return; pDown = false;
    if (!drag && moved < 6 && e.type === "pointerup") { const i = pick(e); if (i >= 0) openModal(i); }
    else if (Math.abs(vel) > 0.03) S.fling();
    drag = false;
  };
  addEventListener("pointerup", up); addEventListener("pointercancel", up);
  canvas.tabIndex = 0;
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { vel = -0.06; } if (e.key === "ArrowRight") { vel = 0.06; }
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(front); }
  });

  new IntersectionObserver((en) => (visible = en[0].isIntersecting), { threshold: 0 }).observe(wrap);
  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight; R.setSize(w, h, false); cam.aspect = w / h;
    const fit = w < 600 ? 0.98 : w < 900 ? 1.12 : 1; cam.position.set(0, 1.9 * fit, (RAD + 7.2) * fit); cam.lookAt(0, -1.05, 0); cam.updateProjectionMatrix();
  }
  addEventListener("resize", resize); resize();

  const clock = new THREE.Clock(), step = (Math.PI * 2) / N;
  (function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05); if (!visible) return;
    if (!pDown) { rot += vel + (hov >= 0 ? 0.0006 : reduced ? 0.0008 : 0.0028) * dt * 60; vel *= 0.95; }
    group.rotation.y = rot;
    const f = ((Math.round(-rot / step) % N) + N) % N; if (f !== front) { if (front !== -1) S.tick(0.035); front = f; }
    cards.forEach((m) => {
      const u = m.userData, target = u.i === hov ? 1 : 0; u.h = lerp(u.h, target, 0.15);
      m.material.uniforms.uH.value = u.h; const s = 1 + u.h * 0.16; m.scale.set(s, s, 1);
      m.position.y = Math.sin(clock.elapsedTime * 0.8 + u.i) * 0.06 + u.h * 0.12;
    });
    R.render(scene, cam);
  })();
}
