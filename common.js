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

/* ---------- آهنگ‌های طنز: با صدای ساخته‌شده در مرورگر ---------- */
const TUNES = [
 {n:'دلقک بازیگوش', bpm:170, v:[
  {w:'square', g:.09, r:2, s:'72:1 74:.5 76:.5 72:1 67:1 69:.5 71:.5 72:.5 74:.5 76:2 77:1 76:.5 74:.5 72:1 69:1 67:.5 69:.5 71:.5 74:.5 72:2'},
  {w:'triangle', g:.22, r:2, s:'48:1 55:1 48:1 55:1 53:1 57:1 48:1 55:1 53:1 60:1 50:1 57:1 43:1 50:1 48:2'}]},
 {n:'شیپور باخت', bpm:66, v:[
  {w:'sawtooth', g:.16, lp:1400, r:1, s:'67:1 66:1 65:1 64:4', vib:1}]},
 {n:'تشویق برنده', bpm:140, v:[
  {w:'square', g:.09, r:1, s:'60:.33 64:.33 67:.34 72:1 67:.5 72:.5 0:.25 76:.25 79:3'},
  {w:'triangle', g:.22, r:1, s:'48:.33 52:.33 55:.34 48:1 55:1 0:.25 48:.25 43:1 48:2'}]},
 {n:'فنرهای جهنده', bpm:150, v:[
  {w:'sine', g:.22, sl:24, r:4, s:'48:.5 0:.25 53:.5 0:.25 45:.5 0:.5 50:.75 0:.75'},
  {w:'triangle', g:.18, r:4, s:'36:.5 0:1 31:.5 0:2'}]},
 {n:'تیک‌تاک استرس', bpm:132, v:[
  {w:'click', g:.5, r:12, s:'90:1 78:1'},
  {w:'sine', g:.25, r:6, s:'33:.25 0:1.75 33:.25 0:.75 34:.25 0:.75'}]},
 {n:'اردک دستپاچه', bpm:180, v:[
  {w:'square', g:.08, sl:-6, st:.6, r:3, s:'64:.5 64:.5 0:.5 62:.25 62:.25 64:.5 67:.5 0:.5 60:.5 60:.25 62:.25 64:.5 62:.5 60:1'},
  {w:'triangle', g:.2, r:3, s:'36:1 43:1 36:1 43:1 41:1 43:1'}]},
 {n:'فیل رقاص', bpm:150, v:[
  {w:'sawtooth', g:.14, lp:700, r:2, s:'43:2 47:1 50:2 47:1 48:2 45:1 41:3 43:2 47:1 50:2 53:1 52:2 48:1 43:3'},
  {w:'triangle', g:.12, r:2, s:'0:1 67:.5 71:.5 0:1 67:.5 71:.5 0:1 69:.5 72:.5 0:1 65:.5 69:.5 0:1 67:.5 71:.5 0:1 71:.5 74:.5 0:1 72:.5 76:.5 0:1 67:1'}]},
 {n:'تعقیب کارتونی', bpm:200, v:[
  {w:'square', g:.07, st:.7, r:3, s:'60:.25 61:.25 62:.25 63:.25 64:.25 65:.25 66:.25 67:.25 72:.5 0:.5 71:.25 70:.25 69:.25 68:.25 67:.25 66:.25 65:.25 64:.25 60:.5 0:.5'},
  {w:'triangle', g:.22, r:6, s:'36:.5 0:.5 43:.5 0:.5 36:.5 0:.5 42:.5 0:.5'}]},
 {n:'پنگوئن تنبل', bpm:84, v:[
  {w:'triangle', g:.2, sl:-1, r:2, s:'67:.75 64:.25 60:1 0:.5 62:.5 64:.75 62:.25 60:1.5 0:.5 65:.75 64:.25 62:1 0:.5 59:.5 60:2'},
  {w:'sine', g:.25, r:4, s:'36:1 43:1 41:1 43:1'}]},
 {n:'جوجه‌های عجول', bpm:220, v:[
  {w:'sine', g:.16, st:.5, r:3, s:'84:.25 0:.25 86:.25 0:.25 88:.5 84:.25 0:.25 91:.5 0:.5 89:.25 88:.25 86:.25 84:.25 86:.5 0:.5'},
  {w:'square', g:.05, r:6, s:'48:.5 0:.5 55:.5 0:.5'}]},
 {n:'جدول مسابقه', loop:1, bpm:118, v:[
  {w:'sawtooth', g:.12, lp:900, r:4, s:'36:.5 36:.5 43:.5 36:.5 41:.5 41:.5 43:.5 38:.5'},
  {w:'square', g:.035, st:.6, r:2, s:'60:.25 63:.25 67:.25 72:.25 60:.25 63:.25 67:.25 72:.25 65:.25 68:.25 72:.25 77:.25 67:.25 70:.25 74:.25 79:.25'},
  {w:'click', g:.25, r:16, s:'98:.5 90:.5'}]},
 {n:'وقت فکر کردن', loop:1, bpm:92, v:[
  {w:'sine', g:.28, r:8, s:'33:1 0:1'},
  {w:'click', g:.4, r:16, s:'96:1'},
  {w:'triangle', g:.07, r:1, s:'0:4 64:1 0:1 63:1 0:1 0:4 67:1 0:1 66:1 0:1'}]},
 {n:'هیجان دور آخر', loop:1, bpm:150, v:[
  {w:'sawtooth', g:.12, lp:1100, r:4, s:'38:.25 38:.25 50:.25 38:.25 38:.25 50:.25 41:.25 43:.25'},
  {w:'square', g:.04, st:.5, r:2, s:'74:.5 72:.5 74:.5 77:.5 76:.5 74:.5 72:.5 69:.5'},
  {w:'click', g:.22, r:16, s:'100:.25 90:.25'}]},
 {n:'شوی شاد', loop:1, bpm:126, v:[
  {w:'triangle', g:.22, r:2, s:'48:.5 0:.5 55:.5 0:.5 53:.5 0:.5 55:.5 0:.5 45:.5 0:.5 52:.5 0:.5 50:.5 0:.5 55:.5 0:.5'},
  {w:'square', g:.05, st:.7, r:1, s:'72:.5 76:.5 79:.5 76:.5 77:1 74:1 72:.5 76:.5 79:.5 84:.5 83:1 79:1 81:.5 79:.5 77:.5 76:.5 74:1 76:.5 77:.5 79:.5 77:.5 76:.5 74:.5 72:2'},
  {w:'click', g:.2, r:16, s:'96:.5 0:.5'}]}
];
let actx = null, master = null, mStopT = 0, noiseBuf = null;
function audioCtx(){
  if (!actx){ try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return null; } }
  if (actx.state !== 'running') { try { actx.resume(); } catch(e){} }
  return actx;
}
const mf = m => 440 * Math.pow(2, (m - 69) / 12);
function stopTune(quick){ clearTimeout(mStopT); if (master){ try { master.gain.setTargetAtTime(0, actx.currentTime, .05); const m = master; setTimeout(() => m.disconnect(), 300); } catch(e){} master = null; } }
function playTune(i, vol, onEnd){
  const c = audioCtx(); if (!c) return 0;
  stopTune(true);
  master = c.createGain(); master.gain.value = vol; master.connect(c.destination);
  const t0 = c.currentTime + .06; let end = 0;
  TUNES[i].v.forEach(v => {
    const beat = 60 / TUNES[i].bpm, notes = v.s.trim().split(/\s+/).map(x => x.split(':').map(Number));
    let bus = master;
    if (v.lp){ bus = c.createBiquadFilter(); bus.type = 'lowpass'; bus.frequency.value = v.lp; bus.connect(master); }
    let t = t0;
    for (let r = 0; r < (v.r || 1); r++) notes.forEach(([m, b], idx) => {
      const d = b * beat;
      if (m > 0){
        const len = d * (v.st || .9), g = c.createGain();
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v.g, t + .01);
        g.gain.setValueAtTime(v.g, t + Math.max(.02, len - .04)); g.gain.linearRampToValueAtTime(0, t + len);
        g.connect(bus);
        if (v.w === 'click'){
          if (!noiseBuf){ noiseBuf = c.createBuffer(1, c.sampleRate * .04, c.sampleRate); const a = noiseBuf.getChannelData(0); for (let k = 0; k < a.length; k++) a[k] = (Math.random() * 2 - 1) * (1 - k / a.length); }
          const n = c.createBufferSource(), f = c.createBiquadFilter(); n.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = mf(m); f.Q.value = 8;
          n.connect(f); f.connect(g); n.start(t);
        } else {
          const o = c.createOscillator(); o.type = v.w; o.frequency.setValueAtTime(mf(m), t);
          if (v.sl) o.frequency.exponentialRampToValueAtTime(mf(m + v.sl), t + len);
          if (v.vib && idx === notes.length - 1){ const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 6; lg.gain.value = mf(m) * .03; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + len); }
          o.connect(g); o.start(t); o.stop(t + len + .02);
        }
      }
      t += d;
    });
    end = Math.max(end, t - t0);
  });
  mStopT = setTimeout(() => { if (TUNES[i].loop){ playTune(i, master ? master.gain.value : vol, onEnd); return; } master = null; if (onEnd) onEnd(); }, (end - .02) * 1000);
  return end;
}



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
    timer: d.timer && typeof d.timer === 'object' ? { rem: Math.max(0, Number(d.timer.rem) || 0), run: !!d.timer.run } : { rem: 0, run: false },
    last: d.last && typeof d.last === 'object' ? { who: String(d.last.who || '').slice(0, 24), pts: Number(d.last.pts) || 0, up: !!d.last.up } : null,
    mus: d.mus && typeof d.mus === 'object' ? { i: Math.max(-1, Math.min(TUNES.length - 1, parseInt(d.mus.i, 10))), k: Number(d.mus.k) || 0 } : null,
    vol: Math.max(0, Math.min(1, Number(d.vol ?? .7))),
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
