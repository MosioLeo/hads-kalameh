/* مشترک بین تلویزیون و کنترل پنل — نسخه‌ی مسابقه */
const $ = id => document.getElementById(id);
const fa = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const norm = s => String(s || '').replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[ً-ْٰ‌‍\s\-ـ]/g, '');
const chars = s => Array.from(norm(s));
const MAX = 6, LEVELS = [4, 5, 6];
const MULT = {4: 10, 5: 15, 6: 20};
const points = (len, tries) => Math.max(1, 7 - tries) * (MULT[len] || 10);
const WORDS = {"خنده‌دار": ["قلقلک", "شلوارک", "دمپایی", "پیژامه", "کله‌پاچه", "خروپف", "سکسکه", "بادکنک", "فرفره", "پشمک", "گوگولی", "شیطونک", "خمیازه", "شلغم", "کدوتنبل", "شلخته", "پاپیون", "دستپاچه", "دلقک", "آروغ", "عطسه", "کچل", "هالو", "جیغ‌جیغو", "غرغرو", "تنبلی", "خوابالو", "کلاه‌گیس", "قهقهه", "دماغ", "سبیل", "لپ‌گلی", "وروجک", "فسقلی", "بامزه", "شکمو", "زبون‌دراز", "دمپختک"], "خوراکی": ["بستنی", "شکلات", "زولبیا", "بامیه", "فالوده", "شیرینی", "آبنبات", "ساندویچ", "سمبوسه", "شله‌زرد", "پرتقال", "نارنگی", "خیارشور", "هندوانه", "خربزه", "لواشک", "پیتزا", "ماکارونی", "کباب", "حلیم", "ترشی", "مربا", "کوفته", "کلوچه", "باقلوا", "آش‌رشته", "ته‌دیگ", "قیمه", "دلمه", "پفیلا", "ژله", "کیک", "پنیر", "گردو", "پسته"], "حیوون": ["زرافه", "کانگورو", "خرگوش", "سنجاب", "پنگوئن", "کرگدن", "لاک‌پشت", "هزارپا", "سوسمار", "قورباغه", "اسب‌آبی", "شترمرغ", "بوقلمون", "عنکبوت", "پروانه", "گورخر", "دلفین", "مارمولک", "طوطی", "خفاش", "کفتار", "گوسفند", "جغد", "هشت‌پا", "فیل", "پلنگ", "میمون", "کوسه", "خرچنگ", "سوسک"], "وسایل": ["یخچال", "قابلمه", "مسواک", "دوچرخه", "کمربند", "گلدان", "صندلی", "بخاری", "اتوبوس", "هواپیما", "تختخواب", "دفترچه", "عینک", "بالش", "پنکه", "کفگیر", "آبپاش", "جاروبرقی", "ماهیتابه", "قوری", "سماور", "چمدان", "موبایل", "کلید", "دستکش", "بادبزن", "آینه", "ترازو"], "جاها": ["اصفهان", "شیراز", "تبریز", "همدان", "استانبول", "پاریس", "سینما", "رستوران", "نانوایی", "دریاچه", "کوهستان", "بیابان", "آرایشگاه", "بیمارستان", "آشپزخانه", "فرودگاه", "مدرسه", "کتابخانه", "باغ‌وحش", "استخر", "قبرس", "جزیره", "پارکینگ", "کلیسا", "بازار"]};
const store = { get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } }, set(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return fa(Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')); };

/* ---------- صدا: موزیک و افکت به سبک مسابقه‌های تلویزیونی ---------- */
/* هر نت: «میدی:ضرب» ؛ ۰ یعنی سکوت. انواع صدا: موج‌های ساده، pad (دو اره‌ای کوک‌شده)، click (های‌هت/تیک)، snare */
const FX = [
  {n:'شروع دور', bpm:120, v:[
    {w:'sawtooth', g:.10, lp:2400, sl:12, s:'48:2'},
    {w:'snare', g:.35, st:.5, s:'0:1.5 60:.25 60:.25'},
    {w:'sine', g:.5, sl:-24, st:.5, s:'0:2 40:1'},
    {w:'pad', g:.07, lp:1800, s:'0:2 60:2'}, {w:'pad', g:.07, lp:1800, s:'0:2 67:2'}]},
  {n:'باخت', bpm:76, v:[
    {w:'sawtooth', g:.13, lp:1100, s:'55:1 54:1 53:1 52:3', vib:1},
    {w:'sine', g:.45, sl:-12, st:.6, s:'0:3 28:3'}]},
  {n:'برد', bpm:132, v:[
    {w:'sawtooth', g:.08, lp:2600, st:.7, s:'60:.33 64:.33 67:.34 72:1 0:.25 72:.25 76:2.5'},
    {w:'pad', g:.06, lp:2200, att:.05, s:'0:1 64:3.5'}, {w:'pad', g:.06, lp:2200, att:.05, s:'0:1 67:3.5'}, {w:'pad', g:.05, lp:2200, att:.05, s:'0:1 72:3.5'},
    {w:'sine', g:.5, sl:-24, st:.4, s:'0:1 40:.5 0:.5 40:.5 0:1'},
    {w:'snare', g:.3, st:.6, s:'0:1 70:1 0:.5 70:.25 70:.25'}]},
  {n:'جواب درست', bpm:120, v:[
    {w:'sine', g:.18, st:1, s:'84:.4 91:1.6'}, {w:'triangle', g:.08, st:1, s:'0:.4 96:1.6'}]},
  {n:'جواب غلط', bpm:120, v:[
    {w:'square', g:.06, lp:900, st:.95, s:'38:.6 0:.15 37:1.4'}, {w:'square', g:.05, lp:900, st:.95, s:'45:.6 0:.15 44:1.4'}]},
  {n:'تعلیق', bpm:120, v:[
    {w:'snare', g:.18, st:.6, s:'70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 0:.5 70:1'},
    {w:'sine', g:.55, sl:-24, st:.6, s:'0:3.5 38:1'},
    {w:'pad', g:.06, lp:1500, att:1.5, s:'45:3 0:1.5'}, {w:'pad', g:.06, lp:1500, att:1.5, s:'51:3 0:1.5'}]},
  {n:'ضربه‌ی دراماتیک', bpm:80, v:[
    {w:'sawtooth', g:.12, lp:900, st:.8, s:'45:.5 0:.25 48:.5 0:.25 44:3'},
    {w:'sine', g:.55, sl:-18, st:.5, s:'33:.5 0:.25 36:.5 0:.25 32:2'},
    {w:'snare', g:.25, st:.4, s:'70:.5 0:.25 70:.5 0:.25 70:1'}]},
  {n:'تیک‌تاک ۱۰ ثانیه', bpm:60, v:[
    {w:'click', g:.5, s:'96:1 86:1 96:1 86:1 96:1 86:1 96:1 86:1 96:1 86:1'},
    {w:'sine', g:.2, st:.15, s:'33:1 33:1 33:1 33:1 33:1 35:1 35:1 36:1 37:1 38:1'}]},
  {n:'زنگ پایان وقت', bpm:100, v:[
    {w:'square', g:.06, lp:1600, st:.9, s:'76:.5 0:.1 76:.5 0:.1 76:1.5'}, {w:'square', g:.05, lp:1600, st:.9, s:'83:.5 0:.1 83:.5 0:.1 83:1.5'}]},
  {n:'هیجان', bpm:140, v:[
    {w:'sawtooth', g:.08, lp:2000, sl:24, s:'36:4'},
    {w:'snare', g:.2, st:.5, s:'70:.5 70:.5 70:.5 70:.5 70:.25 70:.25 70:.25 70:.25 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125 70:.125'},
    {w:'sine', g:.55, sl:-24, st:.5, s:'0:4 36:1'}]}
];

/* موزیک‌های پس‌زمینه: هر میزان ۱۶ قدم؛ x صدا، . سکوت */
const CHORD = {m: [0,3,7], M: [0,4,7], m7: [0,3,7,10], sus: [0,5,7], '7': [0,4,7,10]};
const BG_DEFS = [
  {n:'تعلیق استودیو', bpm:100, prog:[[45,'m'],[41,'M'],[38,'m'],[40,'M']], bass:'x.x.x.x.x.x.x.x.', bassLp:500,
    arp:'0.2.1.2.0.2.1.2.', arpW:'sine', arpG:.05, arpOct:24, kick:'x.......x.......', snare:'................', hat:'..x...x...x...x.', pad:1},
  {n:'تیک‌تاک ساعت', bpm:120, prog:[[45,'m'],[45,'m'],[46,'M'],[40,'7']], bass:'x...............', bassLp:300,
    arp:'', kick:'x.......x.......', snare:'', hat:'', tick:'x...x...x...x...', pad:1},
  {n:'دور سرعت', bpm:140, prog:[[38,'m'],[34,'M'],[36,'M'],[33,'M']], bass:'xxoxxxoxxxoxxxox', bassLp:800,
    arp:'0120012001200120', arpW:'square', arpG:.025, arpOct:36, kick:'x...x...x...x...', snare:'....x.......x...', hat:'xxxxxxxxxxxxxxxx', pad:0},
  {n:'صندلی داغ', bpm:88, prog:[[40,'m'],[40,'m'],[36,'M'],[35,'7']], bass:'x.....x.........', bassLp:350,
    arp:'', kick:'x.x.......x.x...', snare:'', hat:'..............x.', pad:1},
  {n:'نور و صحنه', bpm:118, prog:[[41,'m'],[37,'M'],[44,'M'],[39,'M']], bass:'x.xxx.xxx.xxx.xx', bassLp:900,
    arp:'0.1.2.1.0.1.2.1.', arpW:'sawtooth', arpG:.03, arpOct:24, kick:'x...x...x...x...', snare:'....x.......x...', hat:'..x...x...x...x.', pad:1},
  {n:'فکر کن!', bpm:96, prog:[[43,'m7'],[48,'m7'],[46,'M'],[45,'sus']], bass:'x...x...x...x...', bassLp:450,
    arp:'0123012301230123', arpW:'triangle', arpG:.045, arpOct:24, kick:'x.......x.......', snare:'', hat:'', tick:'..x...x...x...x.', pad:0},
  {n:'لحظه‌ی حساس', bpm:64, prog:[[38,'m'],[38,'sus'],[34,'M'],[33,'7']], bass:'x...............', bassLp:250,
    arp:'', kick:'x..x............', snare:'', hat:'', pad:1},
  {n:'فینال', bpm:150, prog:[[45,'m'],[41,'M'],[43,'M'],[40,'M']], bass:'x.xox.xox.xox.xo', bassLp:900,
    arp:'0.1.2.0.1.2.0.1.', arpW:'sawtooth', arpG:.03, arpOct:24, kick:'x...x...x...x...', snare:'....x.......x.xx', hat:'x.x.x.x.x.x.x.x.', pad:1},
  {n:'خبر فوری', bpm:110, prog:[[38,'m'],[38,'m'],[41,'M'],[40,'M']], bass:'x..x..x...x..x..', bassLp:600,
    arp:'0..1..2...0..1..', arpW:'square', arpG:.035, arpOct:24, kick:'x..x..x...x.....', snare:'....x.......x...', hat:'..x...x...x...x.', pad:1},
  {n:'ضرب‌آهنگ مسابقه', bpm:126, prog:[[45,'m7'],[43,'M'],[41,'M'],[40,'m']], bass:'..x...x...x...x.', bassLp:700,
    arp:'0.2.1...0.2.1...', arpW:'square', arpG:.03, arpOct:24, kick:'x...x...x...x...', snare:'....x.......x...', hat:'..x...x...x...x.', pad:1}
];
function buildBg(d){
  const B = [], A = [], K = [], S = [], H = [], T = [], P = [[], [], []];
  const step = (pat, i) => pat && pat[i] && pat[i] !== '.';
  d.prog.forEach(([root, q]) => {
    const tones = CHORD[q];
    for (let i = 0; i < 16; i++){
      const b = d.bass[i];
      B.push((b === 'x' ? root - 12 : b === 'o' ? root : 0) + ':.25');
      const a = d.arp ? d.arp[i] : '.';
      A.push((a && a !== '.' ? root + d.arpOct + tones[(+a) % tones.length] : 0) + ':.25');
      K.push((step(d.kick, i) ? 36 : 0) + ':.25');
      S.push((step(d.snare, i) ? 70 : 0) + ':.25');
      H.push((step(d.hat, i) ? 102 : 0) + ':.25');
      T.push((step(d.tick, i) ? (i % 8 ? 88 : 96) : 0) + ':.25');
    }
    for (let k = 0; k < 3; k++) P[k].push((root + 12 + tones[k % tones.length]) + ':4');
  });
  const v = [{w: 'sawtooth', g: .14, lp: d.bassLp, st: .8, s: B.join(' ')}];
  if (d.arp) v.push({w: d.arpW, g: d.arpG, st: .7, lp: d.arpW === 'sawtooth' || d.arpW === 'square' ? 2400 : 0, s: A.join(' ')});
  v.push({w: 'sine', g: .45, sl: -24, st: .5, s: K.join(' ')});
  if (d.snare) v.push({w: 'snare', g: .16, st: .5, s: S.join(' ')});
  if (d.hat) v.push({w: 'click', g: .1, s: H.join(' ')});
  if (d.tick) v.push({w: 'click', g: .3, s: T.join(' ')});
  if (d.pad) P.forEach(p => v.push({w: 'pad', g: .035, lp: 1300, att: .6, st: 1, s: p.join(' ')}));
  return {n: d.n, bpm: d.bpm, v};
}
const BG = BG_DEFS.map(buildBg);

let actx = null, noiseBuf = null, noiseLong = null;
const CH = { bg: {m: null, t: 0, vol: .5}, fx: {m: null, t: 0, vol: .7} };
function audioCtx(){
  if (!actx){ try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return null; } }
  if (actx.state !== 'running') { try { actx.resume(); } catch(e){} }
  return actx;
}
const mf = m => 440 * Math.pow(2, (m - 69) / 12);
let ducked = false;
function duck(on){ ducked = on; const m = CH.bg.m; if (m && actx) try { m.gain.setTargetAtTime(on ? CH.bg.vol * .35 : CH.bg.vol, actx.currentTime, .08); } catch(e){} }
function stopCh(name){
  const ch = CH[name]; clearTimeout(ch.t);
  if (ch.m){ try { const m = ch.m; m.gain.setTargetAtTime(0, actx.currentTime, .05); setTimeout(() => m.disconnect(), 300); } catch(e){} ch.m = null; }
  if (name === 'fx') duck(false);
}
function setVol(name, v){ CH[name].vol = v; const m = CH[name].m; if (m) try { m.gain.setTargetAtTime(name === 'bg' && ducked ? v * .35 : v, actx.currentTime, .05); } catch(e){} }
function noise(c, long){
  if (long){ if (!noiseLong){ noiseLong = c.createBuffer(1, c.sampleRate * .5, c.sampleRate); const a = noiseLong.getChannelData(0); for (let k = 0; k < a.length; k++) a[k] = Math.random() * 2 - 1; } return noiseLong; }
  if (!noiseBuf){ noiseBuf = c.createBuffer(1, c.sampleRate * .04, c.sampleRate); const a = noiseBuf.getChannelData(0); for (let k = 0; k < a.length; k++) a[k] = (Math.random() * 2 - 1) * (1 - k / a.length); }
  return noiseBuf;
}
function schedule(c, bus, tune, t0){
  let end = 0;
  tune.v.forEach(v => {
    const beat = 60 / tune.bpm, notes = v.s.trim().split(/\s+/).map(x => x.split(':').map(Number));
    let out = bus;
    if (v.lp){ out = c.createBiquadFilter(); out.type = 'lowpass'; out.frequency.value = v.lp; out.connect(bus); }
    let t = t0;
    for (let r = 0; r < (v.r || 1); r++) notes.forEach(([m, b], idx) => {
      const d = b * beat;
      if (m > 0){
        const len = Math.max(.03, d * (v.st || .9)), g = c.createGain(), att = Math.min(v.att || .01, len * .6);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v.g, t + att);
        if (v.w === 'snare' || v.w === 'click'){ g.gain.exponentialRampToValueAtTime(.001, t + len); }
        else { g.gain.setValueAtTime(v.g, t + Math.max(att + .01, len - .05)); g.gain.linearRampToValueAtTime(0, t + len); }
        g.connect(out);
        if (v.w === 'click' || v.w === 'snare'){
          const n = c.createBufferSource(), f = c.createBiquadFilter();
          n.buffer = noise(c, v.w === 'snare');
          if (v.w === 'snare'){ f.type = 'highpass'; f.frequency.value = 1200; } else { f.type = 'bandpass'; f.frequency.value = mf(m); f.Q.value = 8; }
          n.connect(f); f.connect(g); n.start(t); n.stop(t + len + .02);
        } else {
          const oscs = v.w === 'pad' ? [-9, 9] : [0];
          oscs.forEach(det => {
            const o = c.createOscillator(); o.type = v.w === 'pad' ? 'sawtooth' : v.w; o.detune.value = det; o.frequency.setValueAtTime(mf(m), t);
            if (v.sl) o.frequency.exponentialRampToValueAtTime(mf(m + v.sl), t + len);
            if (v.vib && idx === notes.length - 1){ const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 6; lg.gain.value = mf(m) * .03; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + len); }
            o.connect(g); o.start(t); o.stop(t + len + .02);
          });
        }
      }
      t += d;
    });
    end = Math.max(end, t - t0);
  });
  return end;
}
function playOn(name, tune, loop, onEnd){
  const c = audioCtx(); if (!c || !tune) return;
  const ch = CH[name]; stopCh(name);
  ch.m = c.createGain(); ch.m.gain.value = name === 'bg' && ducked ? ch.vol * .35 : ch.vol; ch.m.connect(c.destination);
  const bus = ch.m;
  if (name === 'fx') duck(true);
  const run = t0 => {
    const len = schedule(c, bus, tune, t0);
    ch.t = setTimeout(() => {
      if (ch.m !== bus) return;
      if (loop) run(t0 + len);
      else { ch.m = null; setTimeout(() => { try { bus.disconnect(); } catch(e){} }, 400); if (name === 'fx') duck(false); if (onEnd) onEnd(); }
    }, Math.max(50, (t0 + len - c.currentTime - .25) * 1000));
  };
  run(c.currentTime + .06);
}
function sting(c, p, n){
  const score = (c + p * .5) / Math.max(1, n);
  let t;
  if (score === 0) t = {bpm: 120, v: [{w: 'square', g: .06, lp: 800, st: .95, s: '40:.35 0:.1 39:.8'}]};
  else if (score < .5) t = {bpm: 120, v: [{w: 'sine', g: .16, st: 1, s: '76:.25 79:.75'}]};
  else t = {bpm: 120, v: [{w: 'sine', g: .16, st: 1, s: '79:.2 84:.2 88:.8'}, {w: 'triangle', g: .06, st: 1, s: '0:.4 91:.8'}]};
  playOn('fx', t, false);
}


/* ---------- بازی‌ها و بانک محتوا ---------- */
const MODES = [
  {id: 'word', n: 'حدس کلمه', d: '۶ خونه، ۶ فرصت؛ رنگ‌ها راهنمایی می‌کنن'},
  {id: 'hang', n: 'حرف به حرف', d: 'حرف بگن؛ هر حرف غلط یه جون کم می‌کنه'},
  {id: 'scr', n: 'کلمه‌ی به‌هم‌ریخته', d: 'حروف قاطیه؛ هر کی زودتر درستش کنه'},
  {id: 'rid', n: 'چیستان مرحله‌ای', d: 'راهنماها یکی‌یکی باز می‌شن'},
  {id: 'mime', n: 'پانتومیم و توضیح', d: 'کلمه فقط روی گوشی؛ یه نفر اجرا می‌کنه'},
  {id: 'num', n: 'حدس عدد', d: 'نزدیک‌ترین جواب برنده‌ست'},
  {id: 'img', n: 'تصویر کم‌کم واضح', d: 'عکس تار کم‌کم باز می‌شه'}
];
const MODE_N = Object.fromEntries(MODES.map(m => [m.id, m.n]));
const RIDDLES = [
  {a: 'زرافه', h: ['یه حیوونه', 'توی آفریقا زندگی می‌کنه', 'تنش خال‌خالیه', 'گردنش از همه درازتره']},
  {a: 'هندوانه', h: ['یه خوراکیه', 'تابستون زیاد می‌خوریمش', 'بیرونش سبزه، توش قرمز', 'شب یلدا حتماً سر سفره‌ست']},
  {a: 'چتر', h: ['یه وسیله‌ست', 'معمولاً بیرون از خونه لازمش داری', 'باز و بسته می‌شه', 'روزهای بارونی نجاتت می‌ده']},
  {a: 'مسواک', h: ['هر روز باهاش سر و کار داری', 'کوچیک و دسته‌داره', 'صبح و شب ازش استفاده می‌کنی', 'با خمیر دندون رفیقه']},
  {a: 'پنگوئن', h: ['یه حیوونه', 'جاهای خیلی سرد زندگی می‌کنه', 'پرنده‌ست ولی پرواز نمی‌کنه', 'انگار کت‌وشلوار پوشیده']},
  {a: 'ساعت', h: ['همه جا پیداش می‌شه', 'دست داره ولی دست نیست', 'هیچ‌وقت وای‌نمی‌سته', 'تیک‌تاک می‌کنه']},
  {a: 'آینه', h: ['توی هر خونه‌ای هست', 'شیشه‌ایه', 'هر کاری بکنی همونو تکرار می‌کنه', 'صبح‌ها جلوش موهاتو شونه می‌کنی']},
  {a: 'کفش', h: ['یه جفتن', 'بندی یا بی‌بند', 'دم در درشون میاری', 'پات می‌کنی']},
  {a: 'بادکنک', h: ['تو جشن‌ها زیاد می‌بینیش', 'رنگارنگه', 'با فوت بزرگ می‌شه', 'با سوزن می‌ترکه']},
  {a: 'ماهی', h: ['یه حیوونه', 'سفره‌ی هفت‌سین بدون اون نمی‌شه', 'پا نداره ولی خیلی تند می‌ره', 'تو آب زندگی می‌کنه']},
  {a: 'یخچال', h: ['تو آشپزخونه‌ست', 'بزرگ و برقیه', 'درش رو که باز کنی چراغش روشن می‌شه', 'توش همیشه سرده']},
  {a: 'ستاره', h: ['خیلی دوره', 'هزارتاشو با هم می‌بینی', 'روزها گم می‌شه', 'شب‌ها تو آسمون چشمک می‌زنه']},
  {a: 'پیتزا', h: ['یه خوراکیه', 'اصلش ایتالیاییه', 'گرد و برش‌خورده‌ست', 'پنیرش کش میاد']},
  {a: 'دوچرخه', h: ['وسیله‌ی رفت‌وآمده', 'بنزین نمی‌خواد', 'دو تا چرخ داره', 'باید رکاب بزنی']},
  {a: 'عنکبوت', h: ['یه جونوره', 'بعضیا ازش می‌ترسن', 'هشت تا پا داره', 'تار می‌تنه']},
  {a: 'کلید', h: ['کوچیکه و تو جیبت جا می‌شه', 'معمولاً دسته‌ای پیداش می‌شه', 'گمش کنی پشت در می‌مونی', 'قفل رو باز می‌کنه']},
  {a: 'مداد', h: ['تو کیف هر بچه مدرسه‌ای هست', 'چوبیه', 'هر چی بیشتر کار کنه کوتاه‌تر می‌شه', 'باهاش می‌نویسی و پاکش می‌کنی']},
  {a: 'فیل', h: ['یه حیوونه', 'خیلی سنگینه', 'گوش‌های بزرگی داره', 'خرطوم داره']},
  {a: 'سماور', h: ['تو خونه‌های ایرانی پیداش می‌شه', 'فلزیه و برق یا گاز می‌خواد', 'قوری روش می‌شینه', 'چای تازه دم ازش درمیاد']},
  {a: 'تلفن', h: ['همه دارنش', 'باهاش صدای آدم‌های دور رو می‌شنوی', 'زنگ می‌خوره', 'الو؟']},
  {a: 'بستنی', h: ['یه خوراکیه', 'شیرینه', 'تابستون آب می‌شه', 'سرد و قیفی یا چوبیه']},
  {a: 'استخر', h: ['یه جاست', 'مایو می‌خواد', 'آبش آبیه', 'شنا می‌کنی']}
];
const NUMQ = [
  {q: 'ایران چند تا استان داره؟', a: 31, u: 'استان'},
  {q: 'ارتفاع قله‌ی دماوند چند متره؟', a: 5609, u: 'متر'},
  {q: 'ارتفاع قله‌ی اورست چند متره؟', a: 8849, u: 'متر'},
  {q: 'برج میلاد چند متر ارتفاع داره؟', a: 435, u: 'متر'},
  {q: 'سازمان ملل چند تا کشور عضو داره؟', a: 193, u: 'کشور'},
  {q: 'بدن یه آدم بزرگسال چند تا استخون داره؟', a: 206, u: 'استخوان'},
  {q: 'پیانو چند تا کلید داره؟', a: 88, u: 'کلید'},
  {q: 'الفبای فارسی چند تا حرف داره؟', a: 32, u: 'حرف'},
  {q: 'آب در چند درجه‌ی فارنهایت می‌جوشه؟', a: 212, u: 'درجه'},
  {q: 'فاصله‌ی زمین تا ماه حدوداً چند هزار کیلومتره؟', a: 384, u: 'هزار کیلومتر'},
  {q: 'سال کبیسه چند روزه؟', a: 366, u: 'روز'},
  {q: 'یه شبانه‌روز چند دقیقه‌ست؟', a: 1440, u: 'دقیقه'}
];
const FA_KEYS = Array.from('آابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی');
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
MODES.push(
  {id: 'q20', n: 'بیست سؤالی', d: 'فقط با سؤال بله/نه کلمه رو پیدا کنن'},
  {id: 'emo', n: 'حدس با شکلک', d: 'شکلک‌ها یکی‌یکی می‌آن؛ چی می‌گن؟'},
  {id: 'prov', n: 'ضرب‌المثل ناقص', d: 'کلمه‌ها یکی‌یکی رو می‌شن'},
  {id: 'tf', n: 'درست یا غلط', d: 'همه رأی می‌دن؛ هر کی درست بگه امتیاز می‌گیره'},
  {id: 'odd', n: 'کدوم فرق داره؟', d: 'از ۴ تا، یکی به بقیه نمی‌خوره'}
);
MODES.forEach(m => MODE_N[m.id] = m.n);
const EMOJIS = [
  {e: ['❄️', '⛄', '🧣'], a: 'زمستون', c: 'فصل'},
  {e: ['🐟', '🌿', '🍚'], a: 'سبزی‌پلو با ماهی', c: 'خوراکی'},
  {e: ['🍉', '🌙', '📜'], a: 'شب یلدا', c: 'مناسبت'},
  {e: ['🪞', '🌱', '🐟', '🍎'], a: 'سفره‌ی هفت‌سین', c: 'مناسبت'},
  {e: ['🔥', '🏃', '🎆'], a: 'چهارشنبه‌سوری', c: 'مناسبت'},
  {e: ['🦁', '👑', '🌅'], a: 'شیرشاه', c: 'فیلم'},
  {e: ['🚢', '🧊', '💔'], a: 'تایتانیک', c: 'فیلم'},
  {e: ['🕷️', '🧑', '🏙️'], a: 'مرد عنکبوتی', c: 'فیلم'},
  {e: ['🐀', '👨‍🍳', '🍲'], a: 'موش سرآشپز', c: 'فیلم'},
  {e: ['🐠', '🔍', '🌊'], a: 'در جستجوی نمو', c: 'فیلم'},
  {e: ['🏠', '🎈', '👴'], a: 'بالا', c: 'فیلم'},
  {e: ['⏰', '=', '💰'], a: 'وقت طلاست', c: 'ضرب‌المثل'},
  {e: ['💧', '💧', '🌊'], a: 'قطره قطره جمع گردد، وانگهی دریا شود', c: 'ضرب‌المثل'},
  {e: ['🐟', '🌊', '🕐', '✨'], a: 'ماهی رو هر وقت از آب بگیری تازه‌ست', c: 'ضرب‌المثل'},
  {e: ['👀', '➡️', '💔'], a: 'از دل برود هر آنکه از دیده برفت', c: 'ضرب‌المثل'},
  {e: ['🐔', '🏠', '🦢'], a: 'مرغ همسایه غازه', c: 'ضرب‌المثل'},
  {e: ['☀️', '🏖️', '🍦'], a: 'تابستون', c: 'فصل'},
  {e: ['📚', '🎒', '🏫'], a: 'اول مهر', c: 'مناسبت'},
  {e: ['⚽', '🏆', '🌍'], a: 'جام جهانی', c: 'ورزش'},
  {e: ['🦷', '🪥', '🌙'], a: 'مسواک زدن قبل از خواب', c: 'کار روزمره'}
];
const PROVERBS = [
  'هر که بامش بیش برفش بیشتر',
  'آب که از سر گذشت چه یک وجب چه صد وجب',
  'کار نیکو کردن از پر کردن است',
  'جوجه رو آخر پاییز می‌شمرن',
  'دیوار موش داره موش هم گوش داره',
  'تا تنور داغه نون رو بچسبون',
  'از این ستون به اون ستون فرجه',
  'یه سوزن به خودت بزن یه جوالدوز به مردم',
  'کار از محکم‌کاری عیب نمی‌کنه',
  'ماهی رو هر وقت از آب بگیری تازه‌ست',
  'دست بالای دست بسیاره',
  'شاهنامه آخرش خوشه',
  'نابرده رنج گنج میسر نمی‌شود',
  'هر که طاووس خواهد جور هندوستان کشد',
  'با یه گل بهار نمی‌شه',
  'گر صبر کنی ز غوره حلوا سازی',
  'عاقبت گرگ‌زاده گرگ شود',
  'سنگ بزرگ علامت نزدنه',
  'یه دست صدا نداره',
  'خواستن توانستن است'
];
const TFQ = [
  {s: 'هشت‌پا سه تا قلب داره', a: 1, x: 'دو تا برای آبشش‌ها، یکی برای کل بدن'},
  {s: 'شترمرغ وقتی می‌ترسه سرش رو توی خاک می‌کنه', a: 0, x: 'یه افسانه‌ست؛ فقط برای مراقبت از تخم‌ها سر خم می‌کنه'},
  {s: 'دیوار چین از فضا با چشم غیرمسلح دیده می‌شه', a: 0, x: 'خیلی باریکه؛ فضانوردها هم ندیدنش'},
  {s: 'عسل اگه درست نگه داشته بشه تقریباً هیچ‌وقت خراب نمی‌شه', a: 1, x: 'توی مقبره‌های باستانی هم عسل سالم پیدا شده'},
  {s: 'گوجه‌فرنگی از نظر گیاه‌شناسی میوه‌ست', a: 1, x: 'چون دونه داره و از گل درمیاد'},
  {s: 'خون توی رگ‌ها آبیه', a: 0, x: 'همیشه قرمزه؛ فقط از زیر پوست آبی دیده می‌شه'},
  {s: 'رعد و برق هیچ‌وقت دو بار به یه جا نمی‌زنه', a: 0, x: 'برج‌های بلند هر سال بارها صاعقه می‌خورن'},
  {s: 'حافظه‌ی ماهی قرمز فقط سه ثانیه‌ست', a: 0, x: 'ماهی قرمز چیزها رو تا چند ماه یادش می‌مونه'},
  {s: 'گردن زرافه و آدم تعداد مهره‌ی یکسانی داره', a: 1, x: 'هر دو هفت تا مهره‌ی گردن دارن'},
  {s: 'خفاش کوره', a: 0, x: 'خفاش‌ها می‌بینن؛ فقط از پژواک صدا هم کمک می‌گیرن'},
  {s: 'زهره (ونوس) داغ‌ترین سیاره‌ی منظومه‌ی شمسیه', a: 1, x: 'جوّ غلیظش گرما رو حبس می‌کنه، حتی از عطارد داغ‌تره'},
  {s: 'دریای خزر بزرگ‌ترین دریاچه‌ی دنیاست', a: 1, x: 'از نظر مساحت از همه‌ی دریاچه‌ها بزرگ‌تره'},
  {s: 'پایتخت استرالیا سیدنیه', a: 0, x: 'پایتختش کانبراست'},
  {s: 'نور خورشید حدود ۸ دقیقه طول می‌کشه تا به زمین برسه', a: 1, x: 'حدود ۸ دقیقه و ۲۰ ثانیه'},
  {s: 'کوسه پستانداره', a: 0, x: 'کوسه ماهیه'},
  {s: 'دلفین پستانداره', a: 1, x: 'با شش نفس می‌کشه و به بچه‌ش شیر می‌ده'},
  {s: 'روی کوه‌های بلند آب زودتر (با دمای کمتر) می‌جوشه', a: 1, x: 'چون فشار هوا کمتره'},
  {s: 'شاهنامه رو سعدی سروده', a: 0, x: 'شاهنامه از فردوسیه'},
  {s: 'الماس از کربن ساخته شده', a: 1, x: 'همون عنصری که توی زغال هم هست'},
  {s: 'عنکبوت حشره‌ست', a: 0, x: 'حشره‌ها شش تا پا دارن، عنکبوت هشت تا'}
];
const ODDQ = [
  {i: ['سیب', 'موز', 'هویج', 'پرتقال'], o: 2, w: 'هویج سبزیه، بقیه میوه‌ان'},
  {i: ['شیر', 'ببر', 'پلنگ', 'گاو'], o: 3, w: 'گاو علف‌خواره، بقیه گوشت‌خوارن'},
  {i: ['تهران', 'شیراز', 'استانبول', 'تبریز'], o: 2, w: 'استانبول توی ترکیه‌ست'},
  {i: ['قرمز', 'آبی', 'میز', 'سبز'], o: 2, w: 'میز رنگ نیست'},
  {i: ['دلفین', 'نهنگ', 'کوسه', 'فک'], o: 2, w: 'کوسه ماهیه، بقیه پستاندارن'},
  {i: ['ویولن', 'گیتار', 'سه‌تار', 'طبل'], o: 3, w: 'طبل سیم نداره'},
  {i: ['مریخ', 'زهره', 'ماه', 'مشتری'], o: 2, w: 'ماه قمره، بقیه سیاره‌ان'},
  {i: ['فوتبال', 'والیبال', 'شطرنج', 'بسکتبال'], o: 2, w: 'شطرنج توپ نداره'},
  {i: ['عقاب', 'پنگوئن', 'گنجشک', 'کبوتر'], o: 1, w: 'پنگوئن پرواز نمی‌کنه'},
  {i: ['چنگال', 'قاشق', 'کارد', 'بشقاب'], o: 3, w: 'بشقاب ظرفه، بقیه قاشق و چنگالن'},
  {i: ['۲', '۳', '۹', '۵'], o: 2, w: '۹ عدد اول نیست'},
  {i: ['اسفند', 'تیر', 'دوشنبه', 'مهر'], o: 2, w: 'دوشنبه روزه، بقیه ماهن'},
  {i: ['حافظ', 'سعدی', 'مولوی', 'ابن‌سینا'], o: 3, w: 'ابن‌سینا بیشتر پزشک و فیلسوف بود'},
  {i: ['نیل', 'آمازون', 'دماوند', 'کارون'], o: 2, w: 'دماوند کوهه، بقیه رودن'},
  {i: ['اسب', 'گورخر', 'الاغ', 'گوزن'], o: 3, w: 'گوزن شاخ داره و از خانواده‌ی اسب نیست'},
  {i: ['یخچال', 'اجاق', 'لباسشویی', 'کاناپه'], o: 3, w: 'کاناپه برق نمی‌خواد'},
  {i: ['ژاپن', 'چین', 'برزیل', 'کره'], o: 2, w: 'برزیل توی آمریکای جنوبیه'},
  {i: ['مثلث', 'مربع', 'دایره', 'پنج‌ضلعی'], o: 2, w: 'دایره ضلع نداره'}
];


/* حرف خالی = '' ؛ علامت‌ها: c درست، p جابجا، a نیست، e خالی */
function evaluate(g, s){
  const m = g.map(ch => ch ? 'a' : 'e'), left = {};
  s.forEach((ch, i) => { if (g[i] === ch) m[i] = 'c'; else left[ch] = (left[ch] || 0) + 1; });
  g.forEach((ch, i) => { if (ch && m[i] !== 'c' && left[ch] > 0){ m[i] = 'p'; left[ch]--; } });
  return m;
}
function rowNote(m){
  const c = m.filter(x => x === 'c').length, p = m.filter(x => x === 'p').length;
  if (c === m.length) return 'درسته!';
  const out = [];
  if (c) out.push(fa(c) + ' درست');
  if (p) out.push(fa(p) + ' جابجا');
  return out.length ? out.join(' · ') : 'هیچی';
}

function clean(d){
  if (!d || typeof d !== 'object' || d.v !== 2) return null;
  let g = null;
  if (d.g && typeof d.g === 'object'){ try { const j = JSON.stringify(d.g); if (j.length < 30000) g = JSON.parse(j); } catch(e){} }
  const arr = x => Array.isArray(x) ? x : [];
  const len = Math.min(8, Math.max(3, parseInt(d.len, 10) || 4));
  return {
    v: 2, id: String(d.id || '').slice(0, 40), len,
    players: arr(d.players).slice(0, 16).map(p => ({ n: String(p && p.n || '').slice(0, 24), s: Number(p && p.s) || 0, lv: LEVELS.includes(p && p.lv) ? p.lv : 4, done: !!(p && p.done) })),
    cur: Number.isInteger(d.cur) ? d.cur : -1,
    rows: arr(d.rows).slice(0, MAX).map(r => ({
      l: arr(r && r.l).slice(0, len).map(x => String(x || '').slice(0, 2)),
      m: arr(r && r.m).slice(0, len).map(x => ['c','p','a','e'].includes(x) ? x : 'e')
    })),
    status: ['idle','ready','play','won','lost'].includes(d.status) ? d.status : 'idle',
    reason: d.reason === 'time' ? 'time' : '',
    answer: d.answer ? String(d.answer).slice(0, 16) : null,
    hint: d.hint ? String(d.hint).slice(0, 80) : '',
    timer: d.timer && typeof d.timer === 'object' ? { rem: Math.max(0, Number(d.timer.rem) || 0), run: !!d.timer.run, tot: Math.max(1000, Number(d.timer.tot) || 120000) } : { rem: 0, run: false, tot: 120000 },
    last: d.last && typeof d.last === 'object' ? { who: String(d.last.who || '').slice(0, 24), pts: Number(d.last.pts) || 0, up: !!d.last.up } : null,
    mus: d.mus && typeof d.mus === 'object' ? { i: Math.max(-1, Math.min(FX.length - 1, parseInt(d.mus.i, 10))), k: Number(d.mus.k) || 0 } : null,
    bg: d.bg && typeof d.bg === 'object' ? { i: Math.max(-1, Math.min(BG.length - 1, parseInt(d.bg.i, 10))), k: Number(d.bg.k) || 0 } : null,
    ping: d.ping && typeof d.ping === 'object' ? { c: +d.ping.c || 0, p: +d.ping.p || 0, n: +d.ping.n || 1, k: Number(d.ping.k) || 0 } : null,
    vol: Math.max(0, Math.min(1, Number(d.vol ?? .7))),
    bgv: Math.max(0, Math.min(1, Number(d.bgv ?? .4))),
    mode: MODES.some(m => m.id === d.mode) ? d.mode : 'word',
    g,
    t: Number(d.t) || 0
  };
}

function drawGrid(el, S, flipFrom, notes){
  el.style.setProperty('--n', S.len);
  el.textContent = '';
  for (let r = 0; r < MAX; r++){
    const wrap = document.createElement('div'); wrap.className = 'rw';
    const row = document.createElement('div'); row.className = 'row';
    const done = S.rows[r];
    for (let i = 0; i < S.len; i++){
      const t = document.createElement('div'); t.className = 'tile';
      if (done){
        t.textContent = done.l[i] || ''; t.classList.add(done.m[i] || 'e');
        if (flipFrom != null && r >= flipFrom){ t.classList.add('flip'); t.style.animationDelay = (i * 120) + 'ms'; }
      }
      row.appendChild(t);
    }
    wrap.appendChild(row);
    if (notes){
      const n = document.createElement('div'); n.className = 'note';
      n.textContent = done ? rowNote(done.m) : '';
      wrap.appendChild(n);
    }
    el.appendChild(wrap);
  }
}

function setConn(el, on, text){
  el.textContent = '';
  const d = document.createElement('span'); d.className = 'dot' + (on ? ' on' : '');
  el.append(d, text);
}

/* ---------- اتصال زنده از راه سرور عمومی پیام ---------- */
const ROOM = 'hadskalameh-meisam-d4c5d123f01bdd9e';
const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
function connectSync(onMsg, onStatus){
  if (!window.mqtt){ onStatus(false); return { publish(){}, up: () => false }; }
  const id = 'wg' + Math.random().toString(16).slice(2, 10);
  const clients = BROKERS.map((url, n) => {
    const c = mqtt.connect(url, { clientId: id + n, reconnectPeriod: 3000, connectTimeout: 8000, clean: true });
    c.on('connect', () => { c.subscribe(ROOM + '/#'); onStatus(true); });
    c.on('close', () => onStatus(clients.some(x => x.connected)));
    c.on('error', () => {});
    c.on('message', (topic, buf) => { try { onMsg(topic.split('/').pop(), JSON.parse(buf.toString())); } catch(e){} });
    return c;
  });
  return {
    publish(sub, obj, retain){ const p = JSON.stringify(obj); clients.forEach(c => { if (c.connected) c.publish(ROOM + '/' + sub, p, { retain: !!retain, qos: 0 }); }); },
    up: () => clients.some(c => c.connected)
  };
}
