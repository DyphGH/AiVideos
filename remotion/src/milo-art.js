// ===== @milozero_ — "Zero: 30 Days to Exist" (série em inglês, formato @caiozerinho) =====
// Arte toda em SVG gerado em código. buildMilo(shotName, t, dur, state) devolve o SVG 1080x1920.
const MZ = {};
let MZ_TALKER = null, MZ_GT = 0, MZ_BG = {};
const mclamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mease = (v) => (v < 0.5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2);
const mpop = (t, t0, d = 0.3) => { const k = mclamp((t - t0) / d, 0, 1); return k <= 0 ? 0 : k < 1 ? 1 + 0.25 * Math.sin(k * Math.PI) * (1 - k) + (k - 1) * 0 : 1; };
const mpopS = (t, t0, d = 0.28) => { const k = mclamp((t - t0) / d, 0, 1); if (k <= 0) return 0; return k < 0.7 ? (k / 0.7) * 1.15 : 1.15 - ((k - 0.7) / 0.3) * 0.15; };
const INK = '#141019';

// ---------- pessoas ----------
// o: {x,y,s,skin,hairC,hair:'twists'|'long'|'short'|'bun'|'curly', top, top2, pants, expr, legs, headphones, phone, walk, flip, lean, crown}
function person(o, t = 0) {
  const s = o.s || 1, skin = o.skin || '#b5764a', hairC = o.hairC || '#1c1410';
  const top = o.top || '#e3a72f', top2 = o.top2 || '#c98d1c', pants = o.pants || '#2f3b63';
  const sw = 10;
  const step = o.walk ? Math.sin(t * 9) : 0;
  let g = '';
  // sombra
  if (o.legs) g += `<ellipse cx="540" cy="1530" rx="230" ry="34" fill="#000" opacity=".22" stroke="none"/>`;
  // cabelo comprido por trás
  if (o.hair === 'long') g += `<path d="M350 470 Q330 250 540 245 Q750 250 730 470 L760 900 Q540 960 320 900 Z" fill="${hairC}" stroke="${INK}" stroke-width="${sw}"/>`;
  // pernas
  if (o.legs) {
    g += `<g transform="rotate(${step * 8} 450 1180)"><rect x="380" y="1150" width="130" height="350" rx="30" fill="${pants}" stroke="${INK}" stroke-width="${sw}"/><path d="M360 1500 Q360 1460 420 1460 L520 1460 Q540 1500 520 1520 L370 1520 Z" fill="#f4f4f4" stroke="${INK}" stroke-width="${sw}"/></g>`;
    g += `<g transform="rotate(${-step * 8} 630 1180)"><rect x="570" y="1150" width="130" height="350" rx="30" fill="${pants}" stroke="${INK}" stroke-width="${sw}"/><path d="M560 1460 L660 1460 Q720 1460 720 1500 L710 1520 L560 1520 Q545 1500 560 1460 Z" fill="#f4f4f4" stroke="${INK}" stroke-width="${sw}"/></g>`;
  }
  // tronco
  const bodyBot = o.legs ? 1200 : 1200;
  g += `<path d="M290 ${bodyBot} Q290 820 400 775 L680 775 Q790 820 790 ${bodyBot} Z" fill="${top}" stroke="${INK}" stroke-width="${sw}"/>`;
  if (!o.flat) g += `<path d="M560 ${bodyBot - 6} L783 ${bodyBot - 6} Q785 825 680 782 L640 782 Q660 1000 560 ${bodyBot - 6} Z" fill="#000" opacity=".14" stroke="none"/><path d="M330 1150 Q300 900 400 790" fill="none" stroke="#fff" stroke-width="14" opacity=".18" stroke-linecap="round"/>`;
  // braços
  const armL = o.armUp ? `<path d="M320 860 Q230 700 260 560" fill="none" stroke="${INK}" stroke-width="86" stroke-linecap="round"/><path d="M320 860 Q230 700 260 560" fill="none" stroke="${top}" stroke-width="66" stroke-linecap="round"/><circle cx="260" cy="545" r="42" fill="${skin}" stroke="${INK}" stroke-width="${sw}"/>`
    : `<path d="M320 840 Q270 980 300 1120" fill="none" stroke="${INK}" stroke-width="86" stroke-linecap="round"/><path d="M320 840 Q270 980 300 1120" fill="none" stroke="${top}" stroke-width="66" stroke-linecap="round"/><circle cx="302" cy="1140" r="40" fill="${skin}" stroke="${INK}" stroke-width="${sw}"/>`;
  const armR = o.phone ? `<path d="M760 840 Q820 960 700 1010" fill="none" stroke="${INK}" stroke-width="86" stroke-linecap="round"/><path d="M760 840 Q820 960 700 1010" fill="none" stroke="${top}" stroke-width="66" stroke-linecap="round"/>
      <g transform="translate(660 940) rotate(-8)"><rect x="-62" y="-110" width="124" height="215" rx="20" fill="#222" stroke="${INK}" stroke-width="9"/><rect x="-50" y="-95" width="100" height="182" rx="10" fill="${o.phoneGlow || '#7fd3ff'}"/>${o.cracked !== false ? '<path d="M-36 -86 L0 -30 L-18 12 L26 52 L10 84 M0 -30 L40 -58" fill="none" stroke="#fff" stroke-width="5"/>' : ''}</g><circle cx="690" cy="1010" r="40" fill="${skin}" stroke="${INK}" stroke-width="${sw}"/>`
    : o.point ? `<path d="M760 840 Q900 800 1000 700" fill="none" stroke="${INK}" stroke-width="86" stroke-linecap="round"/><path d="M760 840 Q900 800 1000 700" fill="none" stroke="${top}" stroke-width="66" stroke-linecap="round"/><circle cx="1005" cy="692" r="40" fill="${skin}" stroke="${INK}" stroke-width="${sw}"/><path d="M1020 680 L1070 640" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M1020 680 L1070 640" stroke="${skin}" stroke-width="16" stroke-linecap="round"/>`
    : `<path d="M760 840 Q810 980 780 1120" fill="none" stroke="${INK}" stroke-width="86" stroke-linecap="round"/><path d="M760 840 Q810 980 780 1120" fill="none" stroke="${top}" stroke-width="66" stroke-linecap="round"/><circle cx="778" cy="1140" r="40" fill="${skin}" stroke="${INK}" stroke-width="${sw}"/>`;
  g += armL;
  // gola / capuz e fios
  if (o.hoodie !== false) g += `<path d="M430 775 Q540 880 650 775" fill="${top2}" stroke="${INK}" stroke-width="${sw}"/><path d="M490 820 L482 950 M590 820 L598 950" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`;
  else g += `<path d="M440 775 L540 900 L640 775" fill="${o.inner || '#fff'}" stroke="${INK}" stroke-width="${sw}"/>`;
  // fones (fita por trás do pescoço)
  if (o.headphones) g += `<path d="M370 790 Q380 700 540 690 Q700 700 710 790" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M370 790 Q380 700 540 690 Q700 700 710 790" fill="none" stroke="#2b2b2b" stroke-width="20" stroke-linecap="round"/>`;
  // pescoço
  g += `<rect x="492" y="660" width="96" height="125" fill="${o.neck || shade(skin)}" stroke="${INK}" stroke-width="${sw}"/>`;
  if (o.headphones) g += `<rect x="335" y="745" width="70" height="95" rx="28" fill="#2b2b2b" stroke="${INK}" stroke-width="${sw}"/><rect x="675" y="745" width="70" height="95" rx="28" fill="#2b2b2b" stroke="${INK}" stroke-width="${sw}"/>`;
  g += armR;
  // orelhas + cara
  g += `<ellipse cx="365" cy="520" rx="36" ry="52" fill="${skin}" stroke="${INK}" stroke-width="${sw}"/><ellipse cx="715" cy="520" rx="36" ry="52" fill="${skin}" stroke="${INK}" stroke-width="${sw}"/>`;
  if (o.earrings) g += `<circle cx="365" cy="590" r="18" fill="none" stroke="#f2c230" stroke-width="8"/><circle cx="715" cy="590" r="18" fill="none" stroke="#f2c230" stroke-width="8"/>`;
  g += `<path d="M368 480 Q368 290 540 290 Q712 290 712 480 Q712 720 540 720 Q368 720 368 480 Z" fill="${skin}" stroke="${INK}" stroke-width="${sw}"/>`;
  if (!o.flat) g += `<path d="M600 300 Q706 330 706 480 Q706 712 540 714 Q650 660 662 490 Q668 360 600 300 Z" fill="#000" opacity=".13" stroke="none"/><ellipse cx="455" cy="395" rx="40" ry="22" fill="#fff" opacity=".16" stroke="none" transform="rotate(-25 455 395)"/>`;
  g += hairFront(o.hair, hairC);
  g += face(o.expr || 'neutral', t, o.lashes, o.blink);
  if (o.blush) g += `<ellipse cx="430" cy="600" rx="32" ry="16" fill="#ff7a8a" opacity=".5" stroke="none"/><ellipse cx="650" cy="600" rx="32" ry="16" fill="#ff7a8a" opacity=".5" stroke="none"/>`;
  if (o.name && o.name === MZ_TALKER && Math.sin(MZ_GT * 26) > -0.2) g += `<ellipse cx="545" cy="645" rx="${26 + 8 * Math.abs(Math.sin(MZ_GT * 13))}" ry="${18 + 14 * Math.abs(Math.sin(MZ_GT * 17))}" fill="#4a1a1a" stroke="${INK}" stroke-width="9"/>`;
  const fl = o.flip ? -1 : 1;
  const ph = (o.x || 0) * 0.013;
  const bob = o.still ? 0 : Math.sin(MZ_GT * 2.6 + ph) * 7 * s * (o.legs ? 0.4 : 1);
  const rot = (o.lean || 0) + (o.still ? 0 : Math.sin(MZ_GT * 1.8 + ph) * 1.6);
  return `<g transform="translate(${o.x} ${o.y + bob}) rotate(${rot}) scale(${s * fl} ${s}) translate(-540 ${o.legs ? -1520 : -1000})">${g}</g>`;
}
function shade(c) { const n = parseInt(c.slice(1), 16); const r = Math.max(0, (n >> 16) - 22), gg = Math.max(0, ((n >> 8) & 255) - 22), b = Math.max(0, (n & 255) - 22); return '#' + ((r << 16) | (gg << 8) | b).toString(16).padStart(6, '0'); }
function hairFront(kind, c) {
  if (kind === 'twists') {
    let d = `<path d="M350 470 Q330 300 450 255 Q540 225 630 255 Q750 300 730 470 Q700 390 640 380 Q540 360 440 380 Q380 390 350 470 Z" fill="${c}" stroke="${INK}" stroke-width="10"/>`;
    [[440, 300], [490, 280], [545, 272], [600, 280], [650, 300], [470, 335], [525, 320], [580, 322], [630, 340]].forEach(([x, y]) => (d += `<circle cx="${x}" cy="${y}" r="21" fill="#2e221b" stroke="none"/>`));
    return d;
  }
  if (kind === 'long') return `<path d="M360 500 Q350 280 540 270 Q730 280 720 500 Q690 380 600 360 Q560 420 470 420 Q400 420 360 500 Z" fill="${c}" stroke="${INK}" stroke-width="10"/><path d="M470 300 Q520 340 600 330" fill="none" stroke="#fff" stroke-width="8" opacity=".35"/>`;
  if (kind === 'bun') return `<circle cx="540" cy="215" r="75" fill="${c}" stroke="${INK}" stroke-width="10"/><path d="M355 470 Q345 290 540 280 Q735 290 725 470 Q690 360 540 350 Q390 360 355 470 Z" fill="${c}" stroke="${INK}" stroke-width="10"/>`;
  if (kind === 'curly') { let d = ''; for (let i = 0; i < 11; i++) { const a = Math.PI + (i / 10) * Math.PI; d += `<circle cx="${540 + Math.cos(a) * 185}" cy="${400 + Math.sin(a) * 150}" r="62" fill="${c}" stroke="${INK}" stroke-width="10"/>`; } return d + `<ellipse cx="540" cy="330" rx="170" ry="80" fill="${c}" stroke="none"/>`; }
  return `<path d="M360 460 Q350 280 540 275 Q730 280 720 460 Q700 380 540 370 Q380 380 360 460 Z" fill="${c}" stroke="${INK}" stroke-width="10"/>`;
}
function face(expr, t, lashes, blink) {
  let brows = `<path d="M425 465 Q465 447 505 463" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M575 463 Q615 447 655 465" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`;
  let ew = 34, eh = 30, pr = 17, mouth = `<path d="M490 640 Q545 662 600 632" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`;
  let eyes = null;
  if (expr === 'shock') { ew = 42; eh = 42; pr = 11; brows = `<path d="M420 430 Q465 410 505 428" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M575 428 Q615 410 660 430" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`; mouth = `<ellipse cx="540" cy="645" rx="30" ry="38" fill="#4a1a1a" stroke="${INK}" stroke-width="10"/>`; }
  if (expr === 'sad') { brows = `<path d="M425 455 Q470 470 505 452" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M575 452 Q610 470 655 455" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`; mouth = `<path d="M495 655 Q545 628 595 655" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`; }
  if (expr === 'pain') { eyes = `<path d="M440 520 L490 505 M440 505 L490 520" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M590 505 L640 520 M590 520 L640 505" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`; mouth = `<path d="M495 650 Q520 630 545 650 Q570 670 595 650" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`; }
  if (expr === 'smug') { brows = `<path d="M425 470 Q465 455 505 468" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M575 455 Q615 440 655 455" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`; eh = 18; mouth = `<path d="M495 640 Q560 670 610 625" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`; }
  if (expr === 'squint') { eh = 18; pr = 14; brows = `<path d="M425 475 Q465 462 505 478" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M575 478 Q615 462 655 475" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`; mouth = `<path d="M505 645 L585 645" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`; }
  if (expr === 'laugh') { eyes = `<path d="M435 525 Q465 495 495 525" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M585 525 Q615 495 645 525" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`; mouth = `<path d="M480 615 Q540 615 600 615 Q590 690 540 690 Q490 690 480 615 Z" fill="#7a1f2a" stroke="${INK}" stroke-width="10"/><path d="M495 620 L585 620" stroke="#fff" stroke-width="14"/>`; }
  if (expr === 'talk') { const k = Math.max(0, Math.abs(Math.sin(t * 13.7)) * 0.75 + Math.sin(t * 5.3) * 0.25); const ry = 6 + 30 * k, rx = 34 - 6 * k; mouth = ry < 9 ? `<path d="M495 642 Q545 660 595 638" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>` : `<ellipse cx="545" cy="645" rx="${rx}" ry="${ry}" fill="#6a1c24" stroke="${INK}" stroke-width="10"/><path d="M${545 - rx * .6} ${645 + ry * .55} Q545 ${645 + ry * .2} ${545 + rx * .6} ${645 + ry * .55}" fill="#e0627a" stroke="none"/>`; }
  if (expr === 'smile') mouth = `<path d="M485 625 Q540 680 600 625" fill="#fff" stroke="${INK}" stroke-width="10"/>`;
  if (blink) eyes = `<path d="M435 520 Q465 532 495 520" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M585 520 Q615 532 645 520" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  if (!eyes) {
    eyes = `<ellipse cx="465" cy="520" rx="${ew}" ry="${eh}" fill="#fff" stroke="${INK}" stroke-width="9"/><ellipse cx="615" cy="520" rx="${ew}" ry="${eh}" fill="#fff" stroke="${INK}" stroke-width="9"/>`;
    if (eh >= 8) eyes += `<circle cx="472" cy="524" r="${Math.max(5, Math.min(pr, eh - 4))}" fill="#2a1a10" stroke="none"/><circle cx="622" cy="524" r="${Math.max(5, Math.min(pr, eh - 4))}" fill="#2a1a10" stroke="none"/><circle cx="478" cy="517" r="5" fill="#fff" stroke="none"/><circle cx="628" cy="517" r="5" fill="#fff" stroke="none"/>`;
    if (lashes) eyes += `<path d="M428 500 L410 488 M502 500 L520 488 M578 500 L560 488 M652 500 L670 488" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  }
  const nose = `<path d="M540 545 Q528 590 545 600" fill="none" stroke="#00000055" stroke-width="9" stroke-linecap="round"/>`;
  return brows + eyes + nose + mouth;
}
const MILO = { name: 'milo', skin: '#b5764a', hair: 'twists', hairC: '#1c1410', top: '#e3a72f', top2: '#c98d1c', pants: '#2f3b63', headphones: true };
const SAARIM = { name: 'saarim', skin: '#d9a27a', hair: 'long', hairC: '#2a1a12', top: '#ff6fa8', top2: '#e0558c', pants: '#2b2b38', hoodie: false, inner: '#fff', lashes: true, earrings: true };
const SKYE = { name: 'skye', skin: '#f1c7a5', hair: 'long', hairC: '#f2d27a', top: '#b48cf0', top2: '#9a70dd', pants: '#f4f4f4', hoodie: false, inner: '#fff', lashes: true, earrings: true, neck: '#e2b28f' };
const KIDS = [
  { skin: '#8d5a3b', hair: 'curly', hairC: '#2a1a12', top: '#e0483a', top2: '#b8382c', pants: '#24304f' },
  { skin: '#f0c9a6', hair: 'short', hairC: '#7a4a24', top: '#3aa676', top2: '#2d8a61', pants: '#3a3a4a' },
  { skin: '#d49a6a', hair: 'bun', hairC: '#3a2418', top: '#3a7bd5', top2: '#2d63b0', pants: '#2b2b38' },
  { skin: '#f6d2b8', hair: 'long', hairC: '#5a3216', top: '#ff8fb1', top2: '#e2789a', pants: '#3a3f6b', lashes: true },
];

// ---------- UI ----------
function fmtK(n) { if (n >= 1000 && n < 10000) return n.toLocaleString('en-US'); if (n >= 1e6) return (n / 1e6).toFixed(1).replace('.0', '') + 'M'; if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace('.0', '') + 'K'; return String(n); }
function userIcon(x, y, s, c = INK) { return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-10" r="13" fill="none" stroke="${c}" stroke-width="7"/><path d="M-24 26 Q0 -2 24 26" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/></g>`; }
function crownIcon(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-28 18 L-30 -16 L-14 0 L0 -22 L14 0 L30 -16 L28 18 Z" fill="#f6c744" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`; }
// bolha de seguidores ("👤 48K")
function fbubble(x, y, text, k = 1, gold = false) {
  if (k <= 0) return '';
  const w = 140 + text.length * 36;
  return `<g transform="translate(${x} ${y + Math.sin(MZ_GT * 3 + x * 0.01) * 6}) scale(${k})"><rect x="${-w / 2}" y="-44" width="${w}" height="88" rx="44" fill="${gold ? '#2a2140' : '#fff'}" stroke="${gold ? '#f6c744' : INK}" stroke-width="7"/>${gold ? crownIcon(-w / 2 + 52, 2, 1.1) : userIcon(-w / 2 + 52, 2, 1.25)}<text x="${-w / 2 + 96}" y="22" font-family="A" font-size="62" fill="${gold ? '#f6c744' : INK}" stroke="none">${text}</text></g>`;
}
// HUD do topo (DAY / HOMECOMING IN / FOLLOWERS) estilo Caio
function hud(day, left, foll, t, follPop = -1, noFoll = false) {
  const k = follPop >= 0 ? (t >= follPop ? 1 + 0.25 * Math.max(0, 1 - (t - follPop) / 0.4) : 1) : 1;
  const prog = day / 30;
  return `<g font-family="A" stroke="none">
  <rect x="30" y="70" width="1020" height="150" rx="26" fill="#1b1f33" opacity=".86"/>
  <text x="140" y="112" font-size="26" fill="#9aa3c7" text-anchor="middle" letter-spacing="2">DAY</text>
  <text x="140" y="180" font-size="66" fill="#fff" text-anchor="middle">${day}/30</text>
  <text x="470" y="112" font-size="26" fill="#9aa3c7" text-anchor="middle" letter-spacing="2">HOMECOMING IN</text>
  <text x="470" y="180" font-size="66" fill="#fff" text-anchor="middle">${left} DAYS</text>
  ${noFoll ? '' : `<text x="850" y="112" font-size="26" fill="#9aa3c7" text-anchor="middle" letter-spacing="2">FOLLOWERS</text>`}
  <g transform="translate(850 158) scale(${k})" opacity="${noFoll ? 0 : 1}"><rect x="-130" y="-38" width="260" height="76" rx="38" fill="#fff" stroke="${INK}" stroke-width="5"/>${userIcon(-80, 2, 1.05)}<text x="20" y="22" font-size="56" fill="${foll === 0 ? '#e0483a' : '#1aa860'}" text-anchor="middle">${fmtK(foll)}</text></g>
  <rect x="60" y="236" width="960" height="10" rx="5" fill="#ffffff44"/><rect x="60" y="236" width="${Math.max(14, 960 * prog)}" height="10" rx="5" fill="#4cc3f0"/>
  <text x="1020" y="276" font-size="22" fill="#f6c744" text-anchor="end" letter-spacing="2">@MILOZERO_</text></g>`;
}
function blur(inner, b = 9) { const dx = Math.sin(MZ_GT * 0.7) * 25; return `<g filter="url(#mzb${b})"><g transform="translate(${dx} 0) scale(1.05) translate(-27 -48)">${inner}</g></g>`; }
function defs() { return `<defs><filter id="mzb9" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter><filter id="mzb5"><feGaussianBlur stdDeviation="5"/></filter><filter id="mzgray"><feColorMatrix type="saturate" values="0"/></filter><filter id="mzb18" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="18"/></filter>
<radialGradient id="mzspot" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#3b2f86"/><stop offset="1" stop-color="#120d2e"/></radialGradient>
<linearGradient id="mzglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe9ff" stop-opacity=".75"/><stop offset="1" stop-color="#7fb8d8" stop-opacity=".55"/></linearGradient></defs>`; }
function cam(inner, t, dur, z0 = 1, z1 = 1.06, cx = 540, cy = 960, shake = 0) {
  const z = z0 + (z1 - z0) * mclamp(t / Math.max(dur, 0.01), 0, 1);
  const sx = shake ? Math.sin(t * 80) * shake : 0, sy = shake ? Math.cos(t * 70) * shake : 0;
  return `<g transform="translate(${cx + sx} ${cy + sy}) scale(${z}) translate(${-cx} ${-cy})">${inner}</g>`;
}

// ---------- cenários ----------
function schoolFront(open = 0, sensor = 'idle') {
  let g = `<rect width="1080" height="1920" fill="#e9d7b5"/>`;
  for (let r = 0; r < 26; r++) for (let c = 0; c < 9; c++) g += `<rect x="${(c * 130 + (r % 2) * 65) - 60}" y="${300 + r * 52}" width="122" height="44" rx="4" fill="#dcc59c" stroke="none"/>`;
  g += `<rect x="0" y="1560" width="1080" height="360" fill="#9aa3ad"/><path d="M0 1560 H1080" stroke="${INK}" stroke-width="10"/>`;
  g += `<rect x="40" y="300" width="1000" height="120" fill="#2f4a7a" stroke="${INK}" stroke-width="10"/><text x="540" y="385" font-family="A" font-size="76" fill="#fff" text-anchor="middle" stroke="none" letter-spacing="6">BRIGHTWELL HIGH</text>`;
  // porta dupla de vidro
  g += `<rect x="190" y="520" width="700" height="1045" fill="#59606b" stroke="${INK}" stroke-width="12"/><rect x="215" y="545" width="650" height="1020" fill="#2a2f3a"/>`;
  const off = open * 300;
  g += `<rect x="${220 - off}" y="550" width="318" height="1012" fill="url(#mzglass)" stroke="${INK}" stroke-width="9"/><rect x="${542 + off}" y="550" width="318" height="1012" fill="url(#mzglass)" stroke="${INK}" stroke-width="9"/>`;
  g += `<path d="M${270 - off} 640 L${330 - off} 580 M${270 - off} 720 L${390 - off} 600 M${600 + off} 640 L${660 + off} 580 M${600 + off} 720 L${720 + off} 600" stroke="#fff" stroke-width="10" opacity=".6"/>`;
  // sensor
  const sc = sensor === 'no' ? '#e0483a' : sensor === 'yes' ? '#1fd07a' : '#7c8794';
  g += `<rect x="440" y="455" width="200" height="60" rx="14" fill="#1b1f33" stroke="${INK}" stroke-width="8"/>${userIcon(485, 487, 0.9, '#fff')}<circle cx="590" cy="485" r="17" fill="${sc}" stroke="none"/>`;
  return g;
}
function bus(close) {
  let g = `<rect width="1080" height="1920" fill="#8ec7e8"/><rect y="1500" width="1080" height="420" fill="#6f7680"/>`;
  g += `<rect x="-60" y="520" width="1200" height="980" rx="60" fill="#f6c744" stroke="${INK}" stroke-width="14"/><rect x="-60" y="1180" width="1200" height="40" fill="#1b1b1b"/>`;
  g += `<text x="760" y="640" font-family="A" font-size="64" fill="${INK}" stroke="none" text-anchor="middle">SCHOOL BUS</text>`;
  g += `<rect x="560" y="700" width="420" height="300" rx="20" fill="#bfe9ff" stroke="${INK}" stroke-width="10"/>`;
  const w = 160 * (1 - close);
  g += `<rect x="120" y="660" width="380" height="840" fill="#2a2f3a" stroke="${INK}" stroke-width="10"/><rect x="${120}" y="660" width="${190 - w}" height="840" fill="url(#mzglass)" stroke="${INK}" stroke-width="8"/><rect x="${310 + w}" y="660" width="${190 - w}" height="840" fill="url(#mzglass)" stroke="${INK}" stroke-width="8"/>`;
  g += `<rect x="150" y="560" width="300" height="70" rx="12" fill="#1b1f33" stroke="${INK}" stroke-width="8"/><text x="300" y="612" font-family="A" font-size="44" fill="#e0483a" text-anchor="middle" stroke="none">👤 100+ ONLY</text>`;
  return g;
}
function lunch(red) {
  let g = `<rect width="1080" height="1920" fill="#f3e9d8"/>`;
  for (let i = 0; i < 12; i++) g += `<rect x="${(i % 4) * 270}" y="${1300 + Math.floor(i / 4) * 210}" width="270" height="210" fill="${(i + Math.floor(i / 4)) % 2 ? '#e6d8bf' : '#fbf5ea'}" stroke="none"/>`;
  g += `<rect x="0" y="380" width="1080" height="420" fill="#c9d3dc"/><text x="540" y="470" font-family="A" font-size="70" fill="#2f4a7a" text-anchor="middle" stroke="none">CAFETERIA</text>`;
  g += `<rect x="100" y="880" width="880" height="140" rx="16" fill="#b9c1c9" stroke="${INK}" stroke-width="10"/>`;
  ['#e0483a', '#3aa676', '#f6c744', '#ff8fb1'].forEach((c, i) => (g += `<ellipse cx="${230 + i * 210}" cy="930" rx="80" ry="34" fill="${c}" stroke="${INK}" stroke-width="7"/>`));
  g += `<rect x="760" y="560" width="200" height="300" rx="20" fill="#1b1f33" stroke="${INK}" stroke-width="10"/><rect x="785" y="590" width="150" height="150" rx="12" fill="${red ? '#e0483a' : '#3b4472'}"/>`;
  g += red ? `<text x="860" y="700" font-family="A" font-size="110" fill="#fff" text-anchor="middle" stroke="none">✕</text><text x="860" y="820" font-family="A" font-size="40" fill="#e0483a" text-anchor="middle" stroke="none">DENIED</text>` : '';
  return g;
}
function poster(t) {
  let g = `<rect width="1080" height="1920" fill="url(#mzspot)"/>`;
  for (let i = 0; i < 26; i++) { const x = (i * 97) % 1080, y = 300 + ((i * 211) % 1200), r = 4 + (i % 3) * 3; g += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.3 + 0.3 * Math.sin(t * 4 + i)}" stroke="none"/>`; }
  g += `<g transform="translate(540 760) rotate(-3)"><rect x="-380" y="-360" width="760" height="720" rx="24" fill="#fff4dc" stroke="${INK}" stroke-width="12"/>
  <text x="0" y="-230" font-family="A" font-size="120" fill="#b48cf0" text-anchor="middle" stroke="${INK}" stroke-width="8" paint-order="stroke fill">HOMECOMING</text>
  <text x="0" y="-130" font-family="A" font-size="56" fill="${INK}" text-anchor="middle" stroke="none">IN 30 DAYS · BRIGHTWELL HIGH</text>
  <rect x="-300" y="-70" width="600" height="230" rx="30" fill="#e0483a" stroke="${INK}" stroke-width="10"/>
  ${userIcon(-170, 50, 2.6, '#fff')}<text x="60" y="95" font-family="A" font-size="150" fill="#fff" text-anchor="middle" stroke="none">100K</text>
  <text x="0" y="270" font-family="A" font-size="70" fill="${INK}" text-anchor="middle" stroke="none">OR STAY OUTSIDE</text></g>`;
  // cordão de veludo
  g += `<path d="M60 1420 Q540 1520 1020 1420" fill="none" stroke="#b8382c" stroke-width="26"/><rect x="40" y="1300" width="40" height="420" fill="#f6c744" stroke="${INK}" stroke-width="8"/><rect x="1000" y="1300" width="40" height="420" fill="#f6c744" stroke="${INK}" stroke-width="8"/>`;
  return g;
}
function hallway() {
  if (MZ_BG.hallway) return `<image href="${MZ_BG.hallway}" x="0" y="0" width="1080" height="1920"/>`;
  let g = `<rect width="1080" height="1920" fill="#cfe0ea"/><rect y="1480" width="1080" height="440" fill="#b8a98f"/>`;
  for (let i = 0; i < 6; i++) g += `<rect x="${i * 190 - 20}" y="760" width="170" height="720" rx="8" fill="${['#4cc3f0', '#3a7bd5', '#4cc3f0', '#3a7bd5', '#4cc3f0', '#3a7bd5'][i]}" stroke="${INK}" stroke-width="9"/><rect x="${i * 190 + 30}" y="820" width="70" height="14" rx="7" fill="${INK}" stroke="none"/>`;
  g += `<rect x="80" y="330" width="920" height="340" fill="#fff" stroke="${INK}" stroke-width="10"/><path d="M80 500 H1000 M540 330 V670" stroke="${INK}" stroke-width="8"/>`;
  return g;
}

// ---------- telemóvel ----------
function phone(inner, x = 540, y = 1000, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-360" y="-640" width="720" height="1280" rx="70" fill="#15151c" stroke="${INK}" stroke-width="12"/><rect x="-330" y="-610" width="660" height="1220" rx="46" fill="#fff"/><clipPath id="mzph"><rect x="-330" y="-610" width="660" height="1220" rx="46"/></clipPath><g clip-path="url(#mzph)">${inner}</g><rect x="-70" y="-596" width="140" height="30" rx="15" fill="#15151c"/></g>`;
}
function avatarCircle(x, y, r, kind = 'milo') {
  const o = kind === 'milo' ? MILO : kind === 'skye' ? SKYE : KIDS[2];
  return `<clipPath id="mzav${x}${y}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#2b2160"/><g clip-path="url(#mzav${x}${y})">${person({ ...o, x, y: y + r * 1.35, s: r / 330, expr: kind === 'skye' ? 'smug' : 'neutral', headphones: kind === 'milo' })}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="6"/>`;
}

// ---------- planos ----------
MZ.door = (t, dur) => { // 0 · Milo bate na porta que não abre
  const hit = mclamp((t - 0.35) / 0.25, 0, 1);
  const bounce = t > 0.6 ? Math.max(0, 1 - (t - 0.6) / 0.6) : 0;
  const sensor = t > 0.45 ? 'no' : 'idle';
  let o = schoolFront(0, sensor);
  const mx = 540, my = 1580 - 0 + bounce * -10;
  o += person({ ...MILO, x: mx, y: 1600, s: 0.7, legs: true, expr: t > 0.55 ? 'pain' : 'neutral', walk: t < 0.45, lean: -bounce * 6 }, t);
  if (t > 0.5 && t < 2.2) { const k = mpopS(t, 0.5); o += `<g transform="translate(800 900) scale(${k * 0.8})"><path d="M0 -120 L30 -40 L110 -60 L50 0 L120 60 L30 40 L0 120 L-30 40 L-120 60 L-50 0 L-110 -60 L-30 -40 Z" fill="#fff" stroke="${INK}" stroke-width="8"/><text x="0" y="22" font-family="A" font-size="64" fill="#e0483a" text-anchor="middle" stroke="none">BONK</text></g>`; }
  if (t > 0.55) o += fbubble(540, 640, '0', mpopS(t, 0.55));
  return cam(o, t, dur, 1.0, 1.08, 540, 1100, t > 0.5 && t < 0.8 ? 6 : 0);
};
MZ.others = (t, dur) => { // 1 · outros passam, a porta abre
  const cyc = (t * 0.9) % 1, open = t < 0.25 ? 0 : 1 - Math.abs(Math.sin(t * 2.1)) * 0.15;
  let o = schoolFront(open, 'yes');
  const list = [[KIDS[0], '48K'], [KIDS[1], '312'], [KIDS[3], '9.4K']];
  list.forEach(([k, lab], i) => {
    const tt = t - i * 0.85; if (tt < 0) return;
    const x = 1250 - tt * 520, y = 1600 + i * 10;
    o += person({ ...k, x, y, s: 0.6, legs: true, walk: true, expr: 'smile' }, t);
    o += fbubble(x, y - 1275 * 0.6 - 70, lab, mpopS(tt, 0.05));
  });
  return cam(o, t, dur, 1.0, 1.05);
};
MZ.face0 = (t, dur) => { // 2 · close-up, "0" faz pop
  let o = blur(schoolFront(0, 'no'), 18);
  o += `<rect width="1080" height="1920" fill="#0b0820" opacity=".35"/>`;
  o += person({ ...MILO, x: 540, y: 1700, s: 1.35, expr: 'sad', phone: true, blink: t > 1.2 && t < 1.32 }, t);
  o += fbubble(540, 560, '0', mpopS(t, 0.55, 0.35) * 1.5);
  return cam(o, t, dur, 1.0, 1.07, 540, 900);
};
MZ.bus = (t, dur) => {
  const c = mease(mclamp((t - 0.1) / 0.35, 0, 1));
  let o = bus(c);
  o += person({ ...MILO, x: 320, y: 1640, s: 0.62, legs: true, expr: c > 0.9 ? 'shock' : 'neutral' }, t);
  return cam(o, t, dur, 1.04, 1.1, 300, 1100, c > 0.95 && t < 0.6 ? 5 : 0);
};
MZ.lunch = (t, dur) => {
  let o = lunch(t > 0.2);
  o += person({ ...MILO, x: 520, y: 1900, s: 0.95, expr: t > 0.25 ? 'sad' : 'neutral', phone: true, phoneGlow: '#e0483a' }, t);
  return cam(o, t, dur, 1.0, 1.06, 700, 900, t > 0.2 && t < 0.4 ? 5 : 0);
};
MZ.poster = (t, dur) => {
  let o = poster(t);
  o += person({ ...MILO, x: 540, y: 2050, s: 0.95, expr: 'sad', flip: false }, t);
  return cam(o, t, dur, 1.0, 1.08, 540, 800);
};
MZ.days = (t, dur) => { // HUD "30 DAYS" grande
  let o = `<rect width="1080" height="1920" fill="url(#mzspot)"/>`;
  const k = mpopS(t, 0.05, 0.35);
  o += `<g transform="translate(540 930) scale(${k * (1 + 0.03 * Math.sin(t * 8))})" font-family="A" stroke="none"><rect x="-360" y="-260" width="720" height="440" rx="40" fill="#1b1f33" stroke="#4cc3f0" stroke-width="10"/><text x="0" y="-150" font-size="54" fill="#9aa3c7" text-anchor="middle" letter-spacing="4">HOMECOMING IN</text><text x="0" y="110" font-size="280" fill="#fff" text-anchor="middle">30</text></g>`;
  o += `<g transform="translate(540 1380)">${fbubble(0, 0, '100K NEEDED', 0.9 * mpopS(t, 0.4))}</g>`;
  return o;
};
MZ.skye = (t, dur) => { // Skye entra, portas abrem sozinhas
  const open = mease(mclamp(t / 0.5, 0, 1));
  let o = blur(hallway(), 5);
  o += `<rect width="1080" height="1920" fill="#fff" opacity="${0.1 + 0.05 * Math.sin(t * 6)}"/>`;
  // rapazes a olhar
  o += blur(person({ ...KIDS[1], x: 120, y: 1760, s: 0.55, legs: true, expr: 'shock' }, t), 5);
  o += blur(person({ ...KIDS[0], x: 960, y: 1760, s: 0.55, legs: true, expr: 'shock', flip: true }, t), 5);
  const x = 540, slow = Math.sin(t * 3) * 6;
  o += person({ ...SKYE, x, y: 1760 + slow, s: 0.8, legs: true, walk: true, expr: 'smug', phone: true, cracked: false, phoneGlow: '#ff8fb1' }, t * 0.5);
  o += fbubble(540, 600, '2.7M', mpopS(t, 0.5, 0.35) * 1.25, true);
  for (let i = 0; i < 8; i++) { const a = t * 1.5 + i; o += `<path d="M${540 + Math.cos(a) * 420} ${700 + Math.sin(a * 1.3) * 500} l8 -24 l8 24 l24 8 l-24 8 l-8 24 l-8 -24 l-24 -8 Z" fill="#fff" opacity=".8" stroke="none"/>`; }
  return cam(o, t, dur, 1.0, 1.05, 540, 1100);
};
MZ.skyeLook = (t, dur) => { // olha para o número… e ri
  const laugh = t > 2.05;
  let o = blur(hallway(), 18);
  o += blur(person({ ...KIDS[3], x: 170, y: 1450, s: 0.65, expr: laugh ? 'laugh' : 'smug' }, t), 9);
  o += blur(person({ ...KIDS[2], x: 910, y: 1450, s: 0.65, expr: laugh ? 'laugh' : 'smug', flip: true }, t), 9);
  o += person({ ...SKYE, x: 540, y: 1700, s: 1.3, expr: laugh ? 'laugh' : 'squint' }, t);
  if (laugh) for (let i = 0; i < 3; i++) o += `<text x="${780 + i * 60}" y="${720 - i * 70 - ((t * 120) % 60)}" font-family="A" font-size="70" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke fill">HA</text>`;
  o += fbubble(540, 560, '2.7M', 1.2, true);
  return cam(o, t, dur, 1.0, 1.08, 540, 800, laugh && t < 2.3 ? 4 : 0);
};
MZ.zeros = (t, dur) => { // "Zeros don't exist." a apontar
  let o = blur(hallway(), 18);
  o += `<rect width="1080" height="1920" fill="#3a0a14" opacity=".35"/>`;
  o += person({ ...SKYE, x: 470, y: 1700, s: 1.25, expr: 'smug', point: true }, t);
  return cam(o, t, dur, 1.06, 1.0, 540, 900);
};
MZ.viral = (t, dur) => { // Reel viral: views a subir e comentários
  const views = Math.round(Math.min(1, t / 3.2) ** 0.6 * 1.2e6);
  let inner = `<rect x="-330" y="-610" width="660" height="1220" fill="#111"/>`;
  // mini-cena do bonk dentro do reel
  inner += `<g transform="translate(-330 -560) scale(0.611)">${schoolFront(0, 'no')}${person({ ...MILO, x: 540, y: 1600, s: 0.7, legs: true, expr: 'pain' }, 0)}</g>`;
  inner += `<rect x="-330" y="250" width="660" height="360" fill="#000" opacity=".55"/>`;
  inner += `<g font-family="A" stroke="none">${avatarCircle(-270, -540, 34, 'skye')}<text x="-222" y="-528" font-size="36" fill="#fff">skye.monroe</text><text x="-222" y="-492" font-size="26" fill="#f6c744">2.7M followers</text>`;
  inner += `<rect x="-300" y="170" width="${120 + String(fmtK(views)).length * 30}" height="60" rx="30" fill="#000" opacity=".7"/><text x="-270" y="212" font-size="40" fill="#fff">▶ ${fmtK(views)}</text>`;
  const cm = [['jake_r', 'lmaooo who is that 💀'], ['ava.x', 'imagine having 0 followers'], ['noah_k', 'the door said NO'], ['mia.b', 'bro is literally invisible']];
  cm.forEach(([u, c], i) => { const k = mpopS(t, 0.6 + i * 0.6); if (k <= 0) return; const y = 300 + i * 74 - Math.max(0, t - 3) * 0; inner += `<g transform="translate(-300 ${y}) scale(${k})"><rect x="0" y="-36" width="600" height="64" rx="14" fill="#fff"/><text x="18" y="8" font-size="28" fill="#666">${u}</text><text x="${30 + u.length * 15}" y="8" font-size="30" fill="${INK}">${c}</text></g>`; });
  inner += `</g>`;
  let o = `<rect width="1080" height="1920" fill="url(#mzspot)"/>`;
  o += phone(inner, 540, 1020, 1.0, -3 + Math.sin(t * 2) * 1.5);
  return cam(o, t, dur, 1.0, 1.05);
};
MZ.profile = (t, dur) => { // perfil com 0 seguidores
  let inner = `<rect x="-330" y="-610" width="660" height="1220" fill="#14141c"/>`;
  inner += `<g font-family="A" stroke="none">${avatarCircle(0, -330, 120, 'milo')}<text x="0" y="-160" font-size="56" fill="#fff" text-anchor="middle">Milo</text>`;
  [['0', 'posts', -200], ['0', 'followers', 0], ['3', 'following', 200]].forEach(([n, l, x]) => (inner += `<text x="${x}" y="-60" font-size="74" fill="#fff" text-anchor="middle">${n}</text><text x="${x}" y="-15" font-size="28" fill="#9aa3c7" text-anchor="middle">${l}</text>`));
  const ring = mclamp((t - 0.4) / 0.5, 0, 1);
  inner += `<ellipse cx="0" cy="-70" rx="120" ry="82" fill="none" stroke="#e0483a" stroke-width="9" stroke-dasharray="${760 * ring} 800"/>`;
  inner += `<rect x="-280" y="40" width="560" height="80" rx="20" fill="#4cc3f0"/><text x="0" y="96" font-size="44" fill="${INK}" text-anchor="middle">Follow</text>`;
  inner += `<text x="0" y="230" font-size="44" fill="#fff" text-anchor="middle">No followers yet</text><text x="0" y="280" font-size="28" fill="#9aa3c7" text-anchor="middle">When someone follows Milo, they'll show up here.</text></g>`;
  let o = `<rect width="1080" height="1920" fill="#0d0b16"/>`;
  o += phone(inner, 540, 1030, 1.0, 0);
  return cam(o, t, dur, 1.0, 1.08, 540, 900);
};
MZ.counter = (t, dur) => { // 0 → 1
  const one = t > 2.95;
  let o = blur(hallway(), 18);
  o += `<rect width="1080" height="1920" fill="#0b0820" opacity=".3"/>`;
  o += person({ ...MILO, x: 540, y: 1700, s: 1.3, expr: one ? 'shock' : 'sad', phone: true, phoneGlow: one ? '#1fd07a' : '#7fd3ff' }, t);
  const shake = !one && t > 1.8 ? Math.sin(t * 60) * 6 : 0;
  o += `<g transform="translate(${shake} 0)">${fbubble(540, 520, one ? '1' : '0', (one ? mpopS(t, 2.95, 0.35) : 1) * 1.6)}</g>`;
  if (one) for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r = 160 + (t - 2.95) * 500; o += `<circle cx="${540 + Math.cos(a) * r}" cy="${520 + Math.sin(a) * r * 0.6}" r="12" fill="${i % 2 ? '#f6c744' : '#4cc3f0'}" stroke="none" opacity="${Math.max(0, 1 - (t - 2.95) * 1.2)}"/>`; }
  return cam(o, t, dur, 1.0, 1.06, 540, 800);
};
MZ.notif = (t, dur) => { // notificação jaybird_07
  let o = blur(hallway(), 18);
  o += `<rect width="1080" height="1920" fill="#0b0820" opacity=".45"/>`;
  o += person({ ...MILO, x: 540, y: 1900, s: 1.3, expr: 'shock' }, t);
  const k = mpopS(t, 0.9, 0.35);
  const y = 760 + (1 - Math.min(1, k)) * -200;
  if (k > 0) o += `<g transform="translate(540 ${y}) scale(${k})" font-family="A" stroke="none"><rect x="-470" y="-120" width="940" height="240" rx="40" fill="#fff" stroke="${INK}" stroke-width="8"/>${avatarCircle(-360, 0, 72, 'kid')}<text x="-260" y="-18" font-size="64" fill="${INK}">jaybird_07</text><text x="-260" y="52" font-size="44" fill="#666">started following you</text><rect x="250" y="-40" width="180" height="80" rx="20" fill="#4cc3f0"/><text x="340" y="16" font-size="40" fill="${INK}" text-anchor="middle">Follow back</text></g>`;
  return cam(o, t, dur, 1.0, 1.05, 540, 900);
};
MZ.end = (t, dur, st) => { // fecho fixo: seguidores do Milo = seguidores desta conta + comenta
  let o = `<rect width="1080" height="1920" fill="url(#mzspot)"/>`;
  let inner = `<rect x="-330" y="-610" width="660" height="1220" fill="#fff"/><g font-family="A" stroke="none">`;
  inner += `<text x="-300" y="-520" font-size="40" fill="${INK}">milozero_</text>${avatarCircle(-200, -390, 90, 'milo')}`;
  const f = st && st.foll ? st.foll.toLocaleString('en-US') : 1;
  [[String(st && st.posts || 1), 'posts', -10], [String(f), 'followers', 120], ['0', 'following', 250]].forEach(([n, l, x]) => (inner += `<text x="${x}" y="-395" font-size="52" fill="${INK}" text-anchor="middle">${n}</text><text x="${x}" y="-355" font-size="24" fill="#777" text-anchor="middle">${l}</text>`));
  inner += `<text x="-300" y="-250" font-size="30" fill="${INK}">Milo "Zero" | 30 Days</text><text x="-300" y="-210" font-size="24" fill="#555">In my town, 0 followers = you don't exist 0️⃣</text>`;
  const pulse = 1 + 0.06 * Math.sin(t * 9);
  inner += `<g transform="translate(-120 -130) scale(${pulse})"><rect x="-180" y="-38" width="360" height="76" rx="16" fill="#3d7bff"/><text x="0" y="16" font-size="40" fill="#fff" text-anchor="middle">Follow</text></g><rect x="80" y="-168" width="220" height="76" rx="16" fill="#eee"/><text x="190" y="-116" font-size="36" fill="${INK}" text-anchor="middle">Message</text>`;
  for (let i = 0; i < 6; i++) inner += `<rect x="${-330 + (i % 3) * 222}" y="${-60 + Math.floor(i / 3) * 300}" width="216" height="294" fill="${i === 0 ? '#2b2160' : '#e6e6ee'}"/>`;
  inner += `<text x="-222" y="100" font-size="34" fill="#fff" text-anchor="middle">EP. ${st && st.posts || 1}</text></g>`;
  o += phone(inner, 540, 1080, 0.86, 0);
  // seta para o Follow
  const ax = 540 + (-120) * 0.86, ay = 1080 + (-130) * 0.86, bob = Math.sin(t * 8) * 18;
  o += `<g transform="translate(${ax + 30} ${ay + 120 + bob}) rotate(-20)"><path d="M0 0 L-50 70 L-18 70 L-18 170 L18 170 L18 70 L50 70 Z" fill="#f6c744" stroke="${INK}" stroke-width="9"/></g>`;
  // faixa
  const k = mpopS(t, 0.15, 0.3);
  o += `<g transform="translate(540 380) scale(${k}) rotate(-2)" font-family="A" stroke="none"><rect x="-500" y="-95" width="1000" height="190" rx="28" fill="#1aa860" stroke="${INK}" stroke-width="9"/><text x="0" y="-15" font-size="60" fill="#fff" text-anchor="middle">MILO'S FOLLOWERS =</text><text x="0" y="62" font-size="60" fill="#f6c744" text-anchor="middle">THIS ACCOUNT'S FOLLOWERS</text></g>`;
  // caixa de comentário (a partir de "Comment")
  const cstart = st && st.cstart != null ? st.cstart : dur - 1.75;
  if (t > cstart) { const kk = mpopS(t, cstart, 0.3), blink = Math.floor(t * 3) % 2; o += `<g transform="translate(540 1720) scale(${kk})" font-family="A" stroke="none"><rect x="-480" y="-70" width="960" height="140" rx="70" fill="#fff" stroke="${blink ? '#f6c744' : INK}" stroke-width="10"/><text x="-420" y="18" font-size="50" fill="#888">${(st && st.cbox) || 'Say something to Milo…'}</text><text x="380" y="22" font-size="64" text-anchor="middle">💬</text></g>`; }
  return o;
};
const MZ_ORDER = ['door', 'others', 'face0', 'bus', 'lunch', 'poster', 'days', 'skye', 'skyeLook', 'zeros', 'viral', 'profile', 'counter', 'notif', 'end'];
function buildMilo(name, t, dur, st) {
  MZ_TALKER = st.talker || null; MZ_GT = st.gt || t; MZ_BG = st.bgs || {};
  let body = MZ[name](t, dur, st);
  if (name !== 'end' && !st.noCam) {
    const pk = t < 0.28 ? 1.14 - 0.14 * mease(t / 0.28) : 1;
    const z = pk * (1 + 0.035 * mclamp(t / Math.max(dur, 0.1), 0, 1));
    const r = Math.sin(st.gt * 1.1) * 0.7, dx = Math.sin(st.gt * 0.9) * 10, dy = Math.cos(st.gt * 1.3) * 8;
    body = `<g transform="translate(${540 + dx} ${960 + dy}) rotate(${r}) scale(${z}) translate(-540 -960)">${body}</g>`;
    if (t < 0.1) body += `<rect width="1080" height="1920" fill="#fff" opacity="${0.35 * (1 - t / 0.1)}"/>`;
  }
  const showHud = !['end', 'story1', 'story3', 'milestone', 'storyLive', 'storyTomorrow', 'storyTomorrow4', 'reply'].includes(name) || st.hud;
  return `${defs()}<g stroke-linejoin="round" stroke-linecap="round">${body}</g>${showHud ? hud(st.day, st.left, st.foll, st.gt, st.follPop, st.noFoll) : ''}`;
}


// ===================== STORIES (formato caiozerinho) =====================
function rays(t = 0, c1 = '#2a1f6e', c2 = '#3a2c8f') {
  let g = `<rect width="1080" height="1920" fill="${c1}"/>`;
  const n = 18, rot = t * 14;
  for (let i = 0; i < n; i++) { const a0 = ((i / n) * 360 + rot) * Math.PI / 180, a1 = (((i + 0.5) / n) * 360 + rot) * Math.PI / 180; g += `<polygon points="540,960 ${540 + Math.cos(a0) * 2400},${960 + Math.sin(a0) * 2400} ${540 + Math.cos(a1) * 2400},${960 + Math.sin(a1) * 2400}" fill="${c2}" opacity=".55" stroke="none"/>`; }
  g += `<radialGradient id="mzvig" cx="50%" cy="50%" r="70%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0b0820" stop-opacity=".75"/></radialGradient><rect width="1080" height="1920" fill="url(#mzvig)"/>`;
  const sp = (x, y, r, c = '#f6c744') => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z" fill="${c}" stroke="none"/>`;
  g += sp(120, 640, 26, '#fff') + sp(950, 560, 22) + sp(110, 820, 16) + sp(990, 1180, 20, '#fff') + sp(140, 1500, 18);
  g += `<g opacity=".35" font-family="A" stroke="none"><circle cx="80" cy="1100" r="36" fill="none" stroke="#9aa3c7" stroke-width="5" stroke-dasharray="8 8"/><text x="80" y="1118" font-size="44" fill="#9aa3c7" text-anchor="middle">0</text><circle cx="1000" cy="1520" r="36" fill="none" stroke="#9aa3c7" stroke-width="5" stroke-dasharray="8 8"/><text x="1000" y="1538" font-size="44" fill="#9aa3c7" text-anchor="middle">0</text></g>`;
  return g;
}
function bigPill(x, y, text, k = 1, gold = false) {
  const w = 230 + text.length * 66;
  return `<g transform="translate(${x} ${y}) scale(${k})" font-family="A" stroke="none"><rect x="${-w / 2}" y="-85" width="${w}" height="170" rx="85" fill="${gold ? '#2a2140' : '#1b1f33'}" stroke="${gold ? '#f6c744' : '#fff'}" stroke-width="12"/>${gold ? crownIcon(-w / 2 + 105, 4, 2.4) : userIcon(-w / 2 + 100, -4, 2.0, '#fff')}<text x="${-w / 2 + 190}" y="45" font-size="130" fill="${gold ? '#f6c744' : '#fff'}">${text}</text></g>`;
}
function tag(x, y, text, k = 1, fill = '#fff', fg = INK, stroke = '#4cc3f0') {
  const w = 120 + text.length * 34;
  return `<g transform="translate(${x} ${y}) scale(${k})" font-family="A" stroke="none"><rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="52" fill="${fill}" stroke="${stroke}" stroke-width="10"/><text x="0" y="22" font-size="62" fill="${fg}" text-anchor="middle" letter-spacing="2">${text}</text></g>`;
}
function bigText(lines, y, size = 150) { // lines: [[texto, cor]]
  return lines.map(([s, c], i) => `<text x="540" y="${y + i * size * 1.12}" font-family="A" font-size="${size}" fill="${c}" text-anchor="middle" stroke="${INK}" stroke-width="22" paint-order="stroke fill" stroke-linejoin="round">${s}</text>`).join('');
}
function banner(y, text, t = 0) {
  return `<g transform="translate(0 ${y}) rotate(-3 540 0)"><rect x="-40" y="-75" width="1160" height="150" fill="#4cf0f0" stroke="${INK}" stroke-width="10"/><text x="540" y="45" font-family="A" font-size="110" fill="${INK}" text-anchor="middle" stroke="none">${text}</text></g>`;
}
// Story 1 — anúncio da manhã
MZ.story1 = (t, dur, st) => {
  let o = rays(t);
  o += tag(540, 360, 'SOMEONE SAID…', 1, '#fff', INK, '#f6c744');
  o += person({ ...MILO, x: 540, y: 1330, s: 0.95, expr: 'shock', phone: true, phoneGlow: '#1fd07a' }, t);
  o += bigText([["STAND NEXT TO ME", '#fff'], ['= +10 FOLLOWERS', '#4cf0f0']], 1230, 112);
  o += `<text x="540" y="1475" font-family="A" font-size="54" fill="#fff" text-anchor="middle" stroke="${INK}" stroke-width="10" paint-order="stroke fill">is it real? i'm testing it tonight.</text>`;
  o += banner(1610, 'EP. 2 · TONIGHT', t);
  return o;
};
// Gigante (ep. 2 e teaser)
MZ.giant = (t, dur, st) => {
  const land = 0.9, dd = mease(mclamp(t / land, 0, 1));
  const shake = t > land && t < land + 0.45 ? 9 : t < land ? 3 : 0;
  let g = blur(hallway(), 5);
  const gy = 1720 - (1 - dd) * 1500;
  g += person({ ...KIDS[0], top: '#e0483a', x: 540, y: gy, s: 1.75, expr: t > land + 0.2 ? 'smile' : 'neutral', blink: t > land + 1.2 && t < land + 1.35 }, t);
  g += person({ ...MILO, x: 830, y: 1880, s: 0.4, legs: true, expr: 'shock', flip: true }, t);
  g += `<rect width="1080" height="1920" fill="#000" opacity="${t < land ? 0.25 * (1 - dd) : 0}"/>`;
  if (t > land && !st.noName) g += fbubble(540, 380, st.giantName || 'dmv_prodzz', mpopS(t, land + 0.1, 0.35) * 1.25, true);
  if (t > land && t < land + 0.7) g += `<g opacity="${1 - (t - land) / 0.7}">${[...Array(8)].map((_, i) => `<circle cx="${100 + i * 125}" cy="${1700 + (i % 2) * 40}" r="${40 + (t - land) * 160}" fill="#d9cdb4" stroke="none"/>`).join('')}</g>`;
  return cam(g, t, dur, 1.0, 1.05, 540, 1200, shake);
};
// Teaser das 18h (vídeo curto)
MZ.teaser2 = (t, dur, st) => {
  let o = MZ.giant(t, dur, { ...st, noName: true });
  if (t > 2.6) { const k = mpopS(t, 2.6, 0.3); o += `<g transform="translate(540 1300) scale(${k}) translate(-540 -1300)">${banner(1300, 'EP. 2 · TONIGHT', t)}</g>`; }
  return o;
};

// ===================== EP. 2 =====================
const JADE = { name: 'jade', skin: '#c68642', hair: 'curly', hairC: '#1a1010', top: '#2fb37a', top2: '#23915f', pants: '#2b2b38', hoodie: false, inner: '#fff', lashes: true, earrings: true };
function confetti(t, t0, cx = 540, cy = 700, n = 22) {
  if (t < t0) return '';
  const k = t - t0; let g = '';
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + i, v = 420 + (i % 5) * 90; const x = cx + Math.cos(a) * v * k, y = cy + Math.sin(a) * v * k * 0.8 + 600 * k * k; g += `<rect x="${x}" y="${y}" width="22" height="12" rx="3" fill="${['#f6c744', '#4cc3f0', '#ff6fa8', '#1fd07a'][i % 4]}" transform="rotate(${i * 40 + k * 400} ${x} ${y})" opacity="${Math.max(0, 1 - k / 1.6)}" stroke="none"/>`; }
  return g;
}
MZ.thousand = (t, dur, st) => {
  let o = rays(t);
  const target = st.foll0, k = mclamp((t - 0.9) / 1.0, 0, 1), n = Math.round(990 + (target - 990) * (1 - Math.pow(1 - k, 3)));
  o += person({ ...MILO, x: 540, y: 1700, s: 1.25, expr: t > 1.85 ? 'smile' : 'shock', phone: true, phoneGlow: '#1fd07a' }, t);
  o += bigPill(540, 600, t < 0.9 ? '990' : n.toLocaleString('en-US'), (t > 1.8 ? 1 + 0.12 * Math.max(0, 1 - (t - 1.8) / 0.3) : 1) * 0.9);
  o += confetti(t, 1.8, 540, 600);
  return o;
};
MZ.test10 = (t, dur, st) => {
  const walk = mclamp(t / 2.8, 0, 1);
  let o = blur(hallway(), 5);
  o += person({ ...KIDS[2], x: 700, y: 1760, s: 0.6, legs: true, expr: t > 4.2 ? 'smile' : 'neutral', flip: true }, t);
  o += fbubble(700, 900, 'jaykell2025', mpopS(t, 0.4) * 0.85);
  o += person({ ...MILO, x: 120 + walk * 300, y: 1760, s: 0.6, legs: true, walk: walk < 1, expr: t > 4.2 ? 'shock' : 'neutral' }, t);
  if (t > 4.2) { const k = mpopS(t, 4.2, 0.3); o += `<g transform="translate(420 1050) scale(${k})" font-family="A" stroke="none"><rect x="-150" y="-80" width="300" height="160" rx="40" fill="#1fd07a" stroke="${INK}" stroke-width="10"/><text x="0" y="45" font-size="120" fill="#fff" text-anchor="middle">+10</text></g>`; o += confetti(t, 4.2, 420, 1050, 14); }
  return cam(o, t, dur, 1.0, 1.08, 450, 1300);
};
function angel(x, y, s, t) {
  const fl = Math.sin(t * 14) * 10;
  return `<g transform="translate(${x} ${y + Math.sin(t * 3) * 8}) scale(${s})">
  <path d="M-30 0 Q-120 ${-60 - fl} -150 ${20 - fl} Q-90 20 -30 30 Z" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M30 0 Q120 ${-60 - fl} 150 ${20 - fl} Q90 20 30 30 Z" fill="#fff" stroke="${INK}" stroke-width="8"/>
  <path d="M-45 20 Q0 -10 45 20 L60 130 L-60 130 Z" fill="#fff" stroke="${INK}" stroke-width="8"/>
  <circle cx="0" cy="-40" r="48" fill="#f0c9a6" stroke="${INK}" stroke-width="8"/>
  <path d="M-48 -52 Q0 -110 48 -52 Q20 -75 -48 -52 Z" fill="#f2d27a" stroke="${INK}" stroke-width="7"/>
  <ellipse cx="0" cy="-118" rx="46" ry="13" fill="none" stroke="#f6c744" stroke-width="10"/>
  <circle cx="-16" cy="-38" r="7" fill="${INK}"/><circle cx="16" cy="-38" r="7" fill="${INK}"/><path d="M-14 -14 Q0 -4 14 -14" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`;
}
function turtle(x, y, s, t, flip = 1) {
  const w = Math.sin(t * 10) * 25;
  return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><ellipse cx="0" cy="40" rx="150" ry="30" fill="#000" opacity=".2"/>
  <ellipse cx="-110" cy="25" rx="30" ry="18" fill="#7fc85a" stroke="${INK}" stroke-width="8"/><ellipse cx="90" cy="30" rx="30" ry="18" fill="#7fc85a" stroke="${INK}" stroke-width="8"/>
  <g transform="rotate(${-40 + w} 110 -30)"><ellipse cx="150" cy="-60" rx="22" ry="45" fill="#7fc85a" stroke="${INK}" stroke-width="8"/></g>
  <path d="M-130 20 Q-130 -110 0 -110 Q130 -110 130 20 Z" fill="#3d8b37" stroke="${INK}" stroke-width="10"/>
  <path d="M-60 -95 L-40 -40 L40 -40 L60 -95 M-40 -40 L-80 15 M40 -40 L80 15 M-40 -40 L0 10 L40 -40" fill="none" stroke="#2a6726" stroke-width="8"/>
  <circle cx="-165" cy="-30" r="48" fill="#7fc85a" stroke="${INK}" stroke-width="8"/><circle cx="-180" cy="-42" r="10" fill="${INK}"/><path d="M-195 -15 Q-180 -5 -165 -15" fill="none" stroke="${INK}" stroke-width="6"/></g>`;
}
MZ.shout = (t, dur, st) => {
  let o = rays(t);
  o += person({ ...MILO, x: 540, y: 1950, s: 1.05, expr: 'smile', point: false, armUp: true }, t);
  const names = st.names || [];
  names.forEach(([n, at], i) => {
    const k = mpopS(t, at, 0.22); if (k <= 0 || t > st.turtleAt) return;
    const x = [300, 780, 330, 760, 300, 780, 540][i % 7], y = 470 + i * 118 + Math.sin(t * 5 + i) * 6, rot = (i % 2 ? 4 : -4) + Math.sin(t * 6 + i * 2) * 2;
    o += `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" font-family="A" stroke="none"><rect x="-260" y="-52" width="520" height="104" rx="52" fill="#fff" stroke="${INK}" stroke-width="8"/>${userIcon(-200, 2, 1.25)}<text x="-150" y="22" font-size="${n.length > 12 ? 46 : 56}" fill="${INK}">@${n}</text></g>`;
  });
  if (t > st.turtleAt) {
    const k = mpopS(t, st.turtleAt, 0.3);
    o += `<rect width="1080" height="1920" fill="#000" opacity=".35"/>`;
    o += `<g transform="translate(540 1150) scale(${k}) translate(-540 -1150)">${turtle(330, 1150, 1.55, t)}${turtle(780, 1190, 1.35, t + 0.4, -1)}</g>`;
    o += fbubble(540, 720, 'lordday_905', k * 1.3);
  }
  return o;
};
MZ.skye2 = (t, dur, st) => {
  let o = blur(hallway(), 18);
  o += `<rect width="1080" height="1920" fill="#3a0a14" opacity="${t > 1.6 ? 0.3 : 0.1}"/>`;
  o += person({ ...SKYE, x: 520, y: 1700, s: 1.3, expr: t > 1.6 ? 'smug' : 'squint', point: t > 3.3 }, t);
  o += fbubble(540, 560, '2.7M', mpopS(t, 0.2) * 1.2, true);
  if (t > 1.7 && t < 3.3) o += `<g transform="translate(860 760) rotate(8) scale(${mpopS(t, 1.7)})">${fbubble(0, 0, fmtK(st.foll0 || 1000), 0.9)}<text x="0" y="-70" font-family="A" font-size="46" fill="#fff" text-anchor="middle" stroke="${INK}" stroke-width="8" paint-order="stroke fill">lol</text></g>`;
  return cam(o, t, dur, 1.0, 1.08, 540, 900);
};
MZ.laugh = (t, dur, st) => {
  let o = blur(hallway(), 9);
  KIDS.forEach((k, i) => { o += blur(person({ ...k, x: [140, 940, 260, 820][i], y: [1500, 1500, 1900, 1900][i], s: 0.7, expr: 'laugh', flip: i % 2 === 1 }, t + i), 5); });
  o += person({ ...SKYE, x: 900, y: 1350, s: 0.55, expr: 'laugh', flip: true }, t);
  o += person({ ...MILO, x: 540, y: 1800, s: 1.05, expr: 'sad' }, t);
  for (let i = 0; i < 6; i++) o += `<text x="${120 + (i * 173) % 860}" y="${560 + (i % 3) * 140 - ((t * 140 + i * 30) % 80)}" font-family="A" font-size="${70 + (i % 2) * 20}" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke fill" transform="rotate(${i % 2 ? 8 : -8} ${120 + (i * 173) % 860} 600)">HA</text>`;
  return cam(o, t, dur, 1.0, 1.06, 540, 1100, 3);
};
MZ.angel = (t, dur, st) => {
  let o = blur(hallway(), 18);
  o += `<rect width="1080" height="1920" fill="#0b0820" opacity=".3"/>`;
  o += person({ ...MILO, x: 540, y: 1700, s: 1.3, expr: t > 2.6 ? 'shock' : 'neutral' }, t);
  const k = mpopS(t, 0.35, 0.35);
  if (k > 0) { o += `<g transform="translate(900 820) scale(${k})">${angel(0, 0, 0.9, t)}</g>`; o += fbubble(740, 560, 'coop_ersport8', k * 0.85); }
  if (t > 1.6) for (let i = 0; i < 3; i++) o += `<path d="M${760 - i * 30} ${880 + i * 12} q-20 -10 -40 0" fill="none" stroke="#fff" stroke-width="7" opacity="${0.5 + 0.5 * Math.sin(t * 8 + i)}"/>`;
  return cam(o, t, dur, 1.0, 1.06, 600, 900);
};
MZ.jade = (t, dur, st) => {
  let o = blur(hallway(), 18);
  o += blur(person({ ...SKYE, x: 140, y: 1450, s: 0.75, expr: 'squint' }, t), 5);
  o += `<rect width="1080" height="1920" fill="#0b2a1c" opacity=".2"/>`;
  o += person({ ...JADE, x: 600, y: 1700, s: 1.3, expr: 'smile' }, t);
  o += fbubble(600, 560, '1.9M', mpopS(t, 0.3) * 1.2);
  o += `<g transform="translate(600 430) scale(${mpopS(t, 0.5)})" font-family="A" stroke="none"><text x="0" y="0" font-size="56" fill="#1fd07a" text-anchor="middle" stroke="${INK}" stroke-width="10" paint-order="stroke fill">JADE RIVERA</text></g>`;
  return cam(o, t, dur, 1.06, 1.0, 600, 900);
};

// Story "EP. 2 IS LIVE" (23h)
MZ.storyLive = (t, dur, st) => {
  let o = rays(t);
  o += tag(540, 370, `EPISODE ${st.day} IS LIVE`, 1, '#fff', INK, '#4cf0f0');
  o += bigText([[st.l1 || 'IT ACTUALLY', '#fff'], [st.l2 || 'WORKED.', '#4cf0f0']], 600, 140);
  o += person({ ...MILO, x: 540, y: 1560, s: 0.95, expr: 'shock', phone: true, phoneGlow: '#1fd07a', still: true }, t);
  o += `<g transform="translate(840 980) rotate(8)" font-family="A" stroke="none"><rect x="-130" y="-70" width="260" height="140" rx="36" fill="#1fd07a" stroke="${INK}" stroke-width="10"/><text x="0" y="40" font-size="104" fill="#fff" text-anchor="middle">+10</text></g>`;
  o += bigText([[`WATCH EP. ${st.day} ⬇`, '#fff']], 1560, 110);
  return o;
};
// Story "TOMORROW" (23:30)
MZ.storyTomorrow = (t, dur, st) => {
  let o = rays(t, '#1d2a4f', '#243766');
  o += tag(540, 370, 'TOMORROW', 1, '#fff', INK, '#f6c744');
  o += bigText([['SHOULD MILO', '#fff'], ['TALK TO JADE?', '#1fd07a']], 600, 130);
  o += `<g transform="translate(0 0)">${person({ ...MILO, x: 290, y: 1500, s: 0.62, expr: 'shock', still: true }, t)}</g>`;
  o += person({ ...JADE, x: 790, y: 1500, s: 0.62, expr: 'smile', flip: true, still: true }, t);
  o += fbubble(790, 920, '1.9M', 1);
  o += `<text x="540" y="820" font-family="A" font-size="52" fill="#f6c744" text-anchor="middle" stroke="${INK}" stroke-width="8" paint-order="stroke fill">and skye is watching…</text>`;
  return o;
};

// Story "TOMORROW" do ep. 4 (23:30) — consegue chegar aos 2,000 e sentar-se com a Jade? Espaço livre para o sticker de sondagem.
MZ.storyTomorrow4 = (t, dur, st) => {
  let o = rays(t, '#1d2a4f', '#243766');
  o += tag(540, 330, 'TOMORROW', mpopS(t, 0.05, 0.3), '#fff', INK, '#f6c744');
  o += bigText([['CAN MILO HIT', '#fff'], ['2,000?', '#1fd07a']], 560, 128);
  // barra de progresso até 2,000
  const goal = 2000, f = st.foll || 1700, k = mclamp((t - 0.4) / 1.2, 0, 1), fill = (f / goal) * (1 - Math.pow(1 - k, 3));
  const shown = Math.round(f * (1 - Math.pow(1 - k, 3)));
  o += `<g font-family="A" stroke="none"><rect x="140" y="790" width="800" height="70" rx="35" fill="#141019" stroke="#fff" stroke-width="8"/><rect x="150" y="800" width="${780 * fill}" height="50" rx="25" fill="#1fd07a"/>
  <text x="540" y="842" font-size="44" fill="#fff" text-anchor="middle" stroke="${INK}" stroke-width="8" paint-order="stroke fill">${shown.toLocaleString('en-US')} / 2,000</text></g>`;
  // espaço para a sondagem
  o += `<rect x="170" y="960" width="740" height="250" rx="36" fill="none" stroke="#ffffff55" stroke-width="5" stroke-dasharray="18 14"/>`;
  // Milo e Jade à mesa
  o += person({ ...MILO, x: 300, y: 1790, s: 0.62, expr: 'shock', still: true }, t);
  o += person({ ...JADE, x: 790, y: 1790, s: 0.62, expr: 'smile', flip: true, still: true }, t);
  o += `<rect x="60" y="1730" width="960" height="70" rx="18" fill="#8a5a3a" stroke="${INK}" stroke-width="9"/><rect x="120" y="1795" width="40" height="200" fill="#6e4429" stroke="${INK}" stroke-width="8"/><rect x="920" y="1795" width="40" height="200" fill="#6e4429" stroke="${INK}" stroke-width="8"/>`;
  o += fbubble(870, 1330, '1.9M', mpopS(t, 0.5));
  if (t > 1.0) o += `<g transform="translate(470 1300) rotate(-4) scale(${mpopS(t, 1.0)})" font-family="A" stroke="none"><rect x="-230" y="-48" width="460" height="96" rx="30" fill="#fff" stroke="#1fd07a" stroke-width="8"/><text x="0" y="18" font-size="46" fill="${INK}" text-anchor="middle">"…and you sit with me."</text></g>`;
  o += `<text x="540" y="915" font-family="A" font-size="50" fill="#ff4a5a" text-anchor="middle" stroke="${INK}" stroke-width="9" paint-order="stroke fill" opacity="${t > 1.6 ? 1 : 0}">but skye has a plan…</text>`;
  return o;
};
// Story 1 do ep. 3 (13h) — vai falar com a Jade
MZ.story3 = (t, dur, st) => {
  // layout compacto: espaço livre entre y≈1150 e y≈1720 para os stickers (contagem + perguntas)
  let o = rays(t, '#1d3a2c', '#24513a');
  o += tag(540, 320, 'TODAY I DO IT', 0.8, '#fff', INK, '#1fd07a');
  o += bigText([["I'M TALKING TO", '#fff'], ['JADE.', '#1fd07a']], 480, 92);
  o += person({ ...MILO, x: 330, y: 1050, s: 0.38, expr: 'shock', still: true }, t);
  o += person({ ...JADE, x: 750, y: 1050, s: 0.38, expr: 'smile', flip: true, still: true }, t);
  o += fbubble(330, 670, (st.foll || 0).toLocaleString('en-US'), 0.7);
  o += fbubble(750, 670, '1.9M', 0.7);
  o += `<text x="540" y="890" font-family="A" font-size="72" fill="#f6c744" text-anchor="middle" stroke="${INK}" stroke-width="12" paint-order="stroke fill">VS</text>`;
  o += `<text x="540" y="1110" font-family="A" font-size="44" fill="#fff" text-anchor="middle" stroke="${INK}" stroke-width="9" paint-order="stroke fill">the angel said so. wish me luck.</text>`;
  o += banner(1800, `EP. ${st.day} · TONIGHT`, t);
  return o;
};

// Story de marco de seguidores (1K, 2K, 3K…) — agradecimento
MZ.milestone = (t, dur, st) => {
  const M = st.milestone || 1000, prev = M - (st.step || 1000);
  let o = rays(t, '#5a3a0c', '#7a5212');
  o += tag(540, 330, 'WE DID IT', 0.9, '#fff', INK, '#f6c744');
  const c0 = st.countFrom ?? 0.3, c1 = st.countEnd ?? 1.7, pa = st.popAt ?? 1.7;
  const k = mclamp((t - c0) / (c1 - c0), 0, 1), n = Math.round(prev + (M - prev) * (1 - Math.pow(1 - k, 3)));
  const pop = t > pa ? 1 + 0.15 * Math.max(0, 1 - (t - pa) / 0.3) : 1;
  o += `<g transform="translate(540 620) scale(${pop})"><text x="0" y="0" font-family="A" font-size="260" fill="#f6c744" text-anchor="middle" stroke="${INK}" stroke-width="26" paint-order="stroke fill" stroke-linejoin="round">${n.toLocaleString('en-US')}</text></g>`;
  o += bigText([['FOLLOWERS', '#fff']], 760, 110);
  o += person({ ...MILO, x: 540, y: 1340, s: 0.5, expr: t > pa ? 'laugh' : 'shock', phone: true, phoneGlow: '#1fd07a', still: true }, t);
  o += confetti(t, pa, 540, 560, 26);
  if (!st.noLine) o += `<text x="540" y="1420" font-family="A" font-size="64" fill="#fff" text-anchor="middle" stroke="${INK}" stroke-width="12" paint-order="stroke fill">THANK YOU. I EXIST BECAUSE OF YOU.</text>`;
  o += banner(1800, `NEXT STOP: ${(M + (st.step || 1000)).toLocaleString('en-US')}`, t);
  return o;
};

// Resposta do Milo a respostas de stories
MZ.reply = (t, dur, st) => {
  let o = rays(t);
  const k = mpopS(t, 0.05, 0.3);
  const txt = st.replyText || '', lines = [];
  let cur = ''; txt.split(' ').forEach((w) => { if ((cur + ' ' + w).trim().length > 26) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }); if (cur.trim()) lines.push(cur.trim());
  const h = 130 + lines.length * 70;
  o += `<g transform="translate(540 ${330 + h / 2}) scale(${k}) rotate(-2)" font-family="A" stroke="none"><rect x="-440" y="${-h / 2}" width="880" height="${h}" rx="40" fill="#fff" stroke="${INK}" stroke-width="10"/>
  ${userIcon(-370, -h / 2 + 62, 1.3)}<text x="-320" y="${-h / 2 + 80}" font-size="50" fill="#666">@${st.replyUser}</text>
  ${lines.map((l, i) => `<text x="0" y="${-h / 2 + 170 + i * 70}" font-size="64" fill="${INK}" text-anchor="middle" font-family="A, 'Noto Color Emoji'">${l}</text>`).join('')}</g>`;
  o += `<g transform="translate(160 ${330 + h + 80})"><text x="0" y="0" font-family="A" font-size="44" fill="#f6c744" stroke="${INK}" stroke-width="8" paint-order="stroke fill">replied to your story</text></g>`;
  o += person({ ...MILO, x: 540, y: 1760, s: 1.15, expr: 'neutral' }, t);
  o += `<g transform="translate(0 0)">${banner(1700, 'EP. 2 · TONIGHT', t)}</g>`;
  return o;
};


// ===================== EP. 3 =====================
const SINGER = { name: 'gabby', skin: '#c98b5e', hair: 'long', hairC: '#1a1010', top: '#d8232f', top2: '#b01b26', pants: '#d8232f', hoodie: false, inner: '#d8232f', lashes: true, earrings: true };
function nightStreet(t = 0) {
  if (MZ_BG.street) return `<image href="${MZ_BG.street}" x="0" y="0" width="1080" height="1920"/>`;
  let g = `<rect width="1080" height="1920" fill="#141a3a"/>`;
  for (let i = 0; i < 40; i++) g += `<circle cx="${(i * 137) % 1080}" cy="${(i * 89) % 700}" r="${2 + (i % 3)}" fill="#fff" opacity="${0.4 + 0.4 * Math.sin(t * 3 + i)}" stroke="none"/>`;
  g += `<circle cx="880" cy="220" r="80" fill="#f4f1d0" stroke="none"/>`;
  const B = [[-20, 520, 260], [230, 420, 240], [460, 600, 200], [650, 380, 220], [860, 500, 240]];
  B.forEach(([x, y, w], i) => { g += `<rect x="${x}" y="${y}" width="${w}" height="${1300 - y}" fill="${['#2a2f5a', '#323a6e', '#262b52', '#2f3566', '#2a2f5a'][i]}" stroke="${INK}" stroke-width="8"/>`;
    for (let r = 0; r < 10; r++) for (let c = 0; c < 3; c++) { const lit = ((r * 7 + c * 3 + i) % 5) < 2; g += `<rect x="${x + 25 + c * (w - 50) / 3}" y="${y + 40 + r * 75}" width="${(w - 50) / 3 - 20}" height="45" rx="4" fill="${lit ? '#f6d36b' : '#1b1f3a'}" stroke="none"/>`; } });
  g += `<rect y="1300" width="1080" height="620" fill="#3a3f52"/><rect y="1300" width="1080" height="40" fill="#5a6075"/>`;
  for (let i = 0; i < 6; i++) g += `<rect x="${i * 200 + 20}" y="1640" width="120" height="18" rx="9" fill="#f6c744" stroke="none"/>`;
  return g;
}
function clockBoard(x, y, txt, red, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" font-family="A" stroke="none"><rect x="-260" y="-110" width="520" height="220" rx="24" fill="#0b0b12" stroke="${INK}" stroke-width="12"/><text x="0" y="62" font-size="170" fill="${red ? '#ff3b4a' : '#f6c744'}" text-anchor="middle">${txt}</text><rect x="-8" y="110" width="16" height="200" fill="#444"/></g>`;
}
function eraser(x, y, s = 1, rot = -12) { // borracha "de verdade": bloco rosa com cinta de papel, faces com volume
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M-210 -40 L-170 -95 L250 -95 L210 -40 Z" fill="#ffc2d3" stroke="${INK}" stroke-width="10"/>
  <path d="M210 -40 L250 -95 L250 40 L210 95 Z" fill="#d9738f" stroke="${INK}" stroke-width="10"/>
  <rect x="-210" y="-40" width="420" height="135" rx="10" fill="#ff8fb1" stroke="${INK}" stroke-width="10"/>
  <path d="M-80 -40 L-40 -95 L130 -95 L90 -40 Z" fill="#cfe3ff" stroke="${INK}" stroke-width="8"/>
  <path d="M90 -40 L130 -95 L130 40 L90 95 Z" fill="#8fb2e8" stroke="${INK}" stroke-width="8"/>
  <rect x="-80" y="-40" width="170" height="135" fill="#3a7bd5" stroke="${INK}" stroke-width="8"/>
  <text x="5" y="45" font-family="A" font-size="46" fill="#fff" text-anchor="middle" stroke="none">DELETE</text>
  <path d="M-200 70 Q-150 88 -100 70" fill="none" stroke="#c45a78" stroke-width="8" opacity=".6"/>
  <ellipse cx="-150" cy="-10" rx="40" ry="10" fill="#fff" opacity=".35" stroke="none"/></g>`;
}
function shavings(t, t0, t1, x, y0, y1) { // aparas de borracha que caem enquanto apaga
  if (t < t0) return ''; let g = '';
  for (let i = 0; i < 30; i++) { const born = t0 + (i / 30) * (t1 - t0); if (t < born) continue; const k = t - born, px = x + ((i * 53) % 260) - 130, py = y0 + (y1 - y0) * (i / 30) + 40 + 700 * k * k;
    g += `<path d="M${px} ${py} q12 -10 24 0 q-6 10 -18 6" fill="none" stroke="${i % 3 ? '#e0839f' : '#9aa0ad'}" stroke-width="9" stroke-linecap="round" opacity="${Math.max(0, 1 - k / 1.3)}" transform="rotate(${i * 47} ${px} ${py})"/>`; }
  return g;
}
function headNum(x, y, txt, k = 1, col = INK) {
  if (k <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${k})" font-family="A" stroke="none"><circle cx="0" cy="0" r="62" fill="#fff" stroke="${INK}" stroke-width="9"/><text x="0" y="34" font-size="96" fill="${col}" text-anchor="middle">${txt}</text></g>`;
}
function grayDefs() { return `<filter id="mzgray"><feColorMatrix type="saturate" values="0"/></filter>`; }
function crumbs(t, t0, x, y) {
  if (t < t0) return ''; const k = t - t0; let g = '';
  for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + (i - 13) * 0.18, v = 300 + (i % 5) * 120; g += `<rect x="${x + Math.cos(a) * v * k}" y="${y + Math.sin(a) * v * k + 900 * k * k}" width="${16 + i % 3 * 6}" height="${12 + i % 2 * 6}" fill="${i % 2 ? '#9aa0ad' : '#c7cbd4'}" opacity="${Math.max(0, 1 - k / 1.2)}" stroke="none"/>`; }
  return g;
}
// 1 · meia-noite: a borracha desce e apaga o miúdo com 0 (de cima para baixo, a esfregar)
MZ.midnight = (t, dur) => {
  let o = nightStreet(t);
  const done = t > 2.6;
  o += clockBoard(300, 560, done ? '00:00' : '23:59', done, 0.85);
  const KX = 700, top = 760, bot = 1620;
  const rub = mclamp((t - 2.75) / 0.85, 0, 1);               // progresso do apagar (cabeça → pés)
  const ey = t < 2.75 ? 250 + mease(mclamp((t - 2.15) / 0.6, 0, 1)) * (top - 250) : top + rub * (bot - top);
  const ex = KX + (t > 2.75 && rub < 1 ? Math.sin(t * 62) * 110 : 0);
  if (rub < 1) {
    const cy = top - 60 + rub * (bot - top + 60);
    o += `<clipPath id="mzerase"><rect x="0" y="${cy}" width="1080" height="1920"/></clipPath><g clip-path="url(#mzerase)"><g filter="url(#mzgray)">${person({ ...KIDS[1], x: KX, y: 1600, s: 0.55, legs: true, expr: t > 2.2 ? 'shock' : 'sad' }, t)}</g>${rub <= 0 ? headNum(KX, 640, '0', 1, '#e0483a') : ''}</g>`;
  }
  o += shavings(t, 2.75, 3.6, KX, top, bot);
  o += eraser(ex, ey - 95, 0.75, -10 + Math.sin(t * 62) * 4 * (rub > 0 && rub < 1));
  if (done) o += `<rect width="1080" height="1920" fill="#ff1a2e" opacity="${0.18 * Math.max(0, Math.sin((t - 2.6) * 10))}"/>`;
  return cam(o, t, dur, 1.0, 1.08, 660, 1150, rub > 0 && rub < 1 ? 4 : 0);
};
// 2 · "quase fui eu": Milo cinzento com 0 → ganha cor e o número sobe
MZ.almost = (t, dur, st) => {
  let o = nightStreet(t);
  const c = mclamp((t - 1.5) / 0.8, 0, 1);
  const P = { ...MILO, x: 540, y: 1750, s: 1.15, expr: c > 0.5 ? 'smile' : 'sad', phone: true, phoneGlow: '#1fd07a' };
  o += `<g filter="url(#mzgray)">${person(P, t)}</g>`;
  if (c > 0) o += `<g opacity="${c}">${person(P, t)}</g>`;
  const n = Math.round((st.foll || 0) * mease(c));
  o += c <= 0 ? headNum(540, 470, '0', 1.6, '#e0483a') : fbubble(540, 470, n.toLocaleString('en-US'), 1.3);
  if (c > 0 && c < 1) o += `<rect width="1080" height="1920" fill="#fff6c8" opacity="${0.45 * Math.sin(c * Math.PI)}"/>`;
  return cam(o, t, dur, 1.05, 1.0, 540, 1000);
};
// 3 · Milo atravessa o corredor até à Jade
MZ.walk = (t, dur, st) => {
  let o = hallway();
  const w = mclamp(t / 1.7, 0, 1);
  o += person({ ...JADE, x: 820, y: 1700, s: 0.62, legs: true, expr: 'neutral', flip: true }, t);
  o += fbubble(820, 820, '1.9M', mpopS(t, 0.2) * 0.9);
  o += person({ ...MILO, x: 120 + w * 420, y: 1720, s: 0.62, legs: true, walk: w < 1, expr: 'neutral' }, t);
  o += fbubble(120 + w * 420, 840, fmtK(st.foll || 0), 0.8);
  return cam(o, t, dur, 1.0, 1.07, 600, 1300);
};
function cafeDoor(state, open) {
  if (!MZ_BG.cafe) return cafeDoorFlat(state, open);
  const X0 = 248, Y0 = 768, X1 = 829, Y1 = 1443, Wd = X1 - X0, Hd = Y1 - Y0, hw = Wd / 2;
  let g = `<image href="${MZ_BG.cafe}" x="0" y="0" width="1080" height="1920"/>`;
  g += `<text x="541" y="555" font-family="A" font-size="92" fill="#fff" text-anchor="middle" stroke="none" transform="rotate(1.5 541 520)">CAFETERIA</text>`;
  g += `<g transform="translate(540 ${Y0 - 60}) rotate(1.5)"><rect x="-230" y="-50" width="460" height="100" rx="16" fill="#0b0b12" stroke="${INK}" stroke-width="8"/><text x="0" y="28" font-family="A" font-size="66" fill="#f6c744" text-anchor="middle" stroke="none">MIN: 2,000 👤</text></g>`;
  g += `<rect x="${X0}" y="${Y0}" width="${Wd}" height="${Hd}" fill="#f3e9d0" opacity="${open}"/>`;
  const off = open * hw * 0.95;
  g += `<rect x="${X0 - off}" y="${Y0}" width="${hw}" height="${Hd}" fill="url(#mzglass)" stroke="${INK}" stroke-width="8"/><rect x="${X0 + hw + off}" y="${Y0}" width="${hw}" height="${Hd}" fill="url(#mzglass)" stroke="${INK}" stroke-width="8"/>`;
  const sc = state === 'no' ? '#e0483a' : state === 'yes' ? '#1fd07a' : '#7c8794';
  g += `<circle cx="${X1 + 70}" cy="${Y0 + 160}" r="30" fill="${sc}" stroke="${INK}" stroke-width="7"/>`;
  return g;
}
function cafeDoorFlat(state, open) {
  let g = `<rect width="1080" height="1920" fill="#d9cdb4"/>`;
  for (let r = 0; r < 26; r++) for (let c = 0; c < 9; c++) g += `<rect x="${(c * 130 + (r % 2) * 65) - 60}" y="${260 + r * 52}" width="122" height="44" rx="4" fill="#cdbf9f" stroke="none"/>`;
  g += `<rect x="0" y="1560" width="1080" height="360" fill="#b8a98f"/>`;
  g += `<rect x="80" y="250" width="920" height="150" fill="#2f4a7a" stroke="${INK}" stroke-width="10"/><text x="540" y="355" font-family="A" font-size="88" fill="#fff" text-anchor="middle" stroke="none">CAFETERIA</text>`;
  g += `<rect x="290" y="440" width="500" height="120" rx="18" fill="#0b0b12" stroke="${INK}" stroke-width="10"/><text x="540" y="525" font-family="A" font-size="78" fill="#f6c744" text-anchor="middle" stroke="none">MIN: 2,000 👤</text>`;
  g += `<rect x="190" y="600" width="700" height="965" fill="#59606b" stroke="${INK}" stroke-width="12"/><rect x="215" y="625" width="650" height="940" fill="#2a2f3a"/>`;
  const off = open * 300;
  g += `<rect x="${220 - off}" y="630" width="318" height="932" fill="url(#mzglass)" stroke="${INK}" stroke-width="9"/><rect x="${542 + off}" y="630" width="318" height="932" fill="url(#mzglass)" stroke="${INK}" stroke-width="9"/>`;
  const sc = state === 'no' ? '#e0483a' : state === 'yes' ? '#1fd07a' : '#7c8794';
  g += `<circle cx="940" cy="900" r="38" fill="${sc}" stroke="${INK}" stroke-width="8"/>`;
  return g;
}
// 4 · porta "MIN: 2,000": a Jade entra, o Milo fica de fora
MZ.cafe = (t, dur, st) => {
  const jadeIn = mclamp((t - 0.5) / 1.2, 0, 1), open = t > 0.4 && t < 1.9 ? 1 : 0;
  const state = t < 0.4 ? 'idle' : t < 1.9 ? 'yes' : t > 2.4 ? 'no' : 'idle';
  let o = cafeDoor(state, open);
  if (jadeIn < 1) o += person({ ...JADE, x: 600, y: 1700 - jadeIn * 230, s: 0.5 - jadeIn * 0.15, legs: true, walk: true, expr: 'smile', flip: true }, t);
  const mw = mclamp((t - 1.7) / 0.7, 0, 1), bounce = t > 2.4 ? Math.max(0, 1 - (t - 2.4) / 0.5) : 0;
  o += person({ ...MILO, x: 100 + mw * 400, y: 1760, s: 0.52, legs: true, walk: mw > 0 && mw < 1, expr: t > 2.45 ? 'pain' : 'neutral', lean: -bounce * 7 }, t);
  if (t > 2.4) { o += fbubble(500, 930, fmtK(st.foll || 0), mpopS(t, 2.4)); const k = mpopS(t, 2.45); o += `<g transform="translate(540 1180) scale(${k}) rotate(-6)" font-family="A" stroke="none"><rect x="-260" y="-80" width="520" height="160" rx="20" fill="#e0483a" stroke="${INK}" stroke-width="10"/><text x="0" y="45" font-size="120" fill="#fff" text-anchor="middle">DENIED</text></g>`; }
  return cam(o, t, dur, 1.0, 1.06, 540, 1200, t > 2.4 && t < 2.7 ? 6 : 0);
};
// 5 · a Skye acusa: FAKE
MZ.fake = (t, dur, st) => {
  let o = blur(hallway(), 9);
  o += `<rect width="1080" height="1920" fill="#3a0a14" opacity="${t > 1.6 ? 0.3 : 0.12}"/>`;
  const enter = mclamp(t / 0.6, 0, 1);
  o += person({ ...MILO, x: 240, y: 1820, s: 0.75, expr: t > 2.5 ? 'shock' : 'neutral' }, t);
  o += person({ ...SKYE, x: 1300 - enter * 560, y: 1720, s: 1.15, expr: 'smug', point: t > 1.6, flip: true }, t);
  o += fbubble(740, 520, '2.7M', mpopS(t, 0.4) * 1.1, true);
  if (t > 2.6) { const k = mpopS(t, 2.6, 0.25); o += `<g transform="translate(300 1100) rotate(-14) scale(${k})" font-family="A" stroke="none"><rect x="-230" y="-95" width="460" height="190" rx="16" fill="none" stroke="#e0483a" stroke-width="16"/><text x="0" y="58" font-size="160" fill="#e0483a" text-anchor="middle">FAKE</text></g>`; }
  if (t > 3.6) { const k = mpopS(t, 3.6, 0.25); o += `<g transform="translate(300 1400) rotate(8) scale(${k})" font-family="A" stroke="none"><rect x="-210" y="-70" width="420" height="140" rx="16" fill="#f6c744" stroke="${INK}" stroke-width="10"/><text x="0" y="45" font-size="104" fill="${INK}" text-anchor="middle">$1 EACH</text></g>`; }
  return cam(o, t, dur, 1.0, 1.08, 600, 1000, t > 2.6 && t < 2.85 ? 5 : 0);
};
// 6 · todos olham; a Jade pergunta
MZ.stare = (t, dur, st) => {
  let o = blur(hallway(), 9);
  if (t < 2.4) {
    KIDS.slice(0, 3).forEach((k, i) => { o += person({ ...k, x: [150, 930, 290][i], y: [1450, 1450, 1880][i], s: 0.62, expr: 'squint', flip: i % 2 === 1 }, t + i); });
    o += person({ ...MILO, x: 540, y: 1650, s: 0.85, expr: 'sad' }, t);
    // Saarim (cameo): a única que não desconfia — sorri e dá força
    o += person({ ...SAARIM, x: 800, y: 1890, s: 0.66, expr: 'smile', flip: true, armUp: t > 0.6 }, t);
    o += fbubble(830, 1395, 'saarim', mpopS(t, 0.3) * 1.05);
    if (t > 0.7) o += `<g transform="translate(830 1290) rotate(4) scale(${mpopS(t, 0.7)})"><text x="0" y="0" font-family="A" font-size="58" fill="#ff6fa8" text-anchor="middle" stroke="${INK}" stroke-width="10" paint-order="stroke fill">I believe you!</text></g>`;
    for (let i = 0; i < 3; i++) o += `<g opacity="${0.6 + 0.4 * Math.sin(t * 6 + i)}"><text x="${[150, 930, 330, 760][i]}" y="${[1000, 1000, 1430, 1430][i]}" font-family="A" font-size="70" fill="#fff" text-anchor="middle" stroke="${INK}" stroke-width="8" paint-order="stroke fill">👀</text></g>`;
  } else {
    o += `<rect width="1080" height="1920" fill="#0b2a1c" opacity=".25"/>`;
    o += person({ ...JADE, x: 560, y: 1760, s: 1.3, expr: 'sad' }, t);
    o += fbubble(560, 560, '1.9M', 1.1);
  }
  return cam(o, t, dur, 1.0, 1.05, 540, 1000);
};
// 7 · Milo levanta o telemóvel: "Watch."
MZ.phoneUp = (t, dur, st) => {
  let o = rays(t, '#1d2a4f', '#243766');
  const up = mease(mclamp(t / 0.6, 0, 1));
  o += person({ ...MILO, x: 540, y: 1900 - up * 120, s: 1.15, expr: t > 1.8 ? 'smug' : 'neutral', phone: true, phoneGlow: '#1fd07a', blink: t > 1.0 && t < 1.12 }, t);
  if (t > 1.9) o += `<circle cx="${540 + 120 * 1.15}" cy="${1900 - up * 120 - 60 * 1.15}" r="${(t - 1.9) * 900}" fill="#1fd07a" opacity="${Math.max(0, 0.5 - (t - 1.9))}"/>`;
  return cam(o, t, dur, 1.0, 1.12, 600, 1250);
};
function cbubble(x, y, name, text, k, rot = 0) {
  if (k <= 0) return '';
  const lines = []; let cur = '';
  text.split(' ').forEach((w) => { if ((cur + ' ' + w).trim().length > 30) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }); if (cur.trim()) lines.push(cur.trim());
  const w = Math.max(380, Math.min(860, 70 + Math.max(name.length * 24, ...lines.map((l) => l.length * 23)))), h = 90 + lines.length * 48;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" font-family="A, 'Noto Color Emoji'" stroke="none"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="34" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M${-w / 2 + 60} ${h / 2 - 4} L${-w / 2 + 40} ${h / 2 + 40} L${-w / 2 + 100} ${h / 2 - 4} Z" fill="#fff" stroke="${INK}" stroke-width="8"/>${userIcon(-w / 2 + 48, -h / 2 + 40, 0.9)}<text x="${-w / 2 + 88}" y="${-h / 2 + 54}" font-size="36" fill="#3d7bff">@${name}</text>${lines.map((l, i) => `<text x="${-w / 2 + 30}" y="${-h / 2 + 104 + i * 48}" font-size="42" fill="${INK}">${l}</text>`).join('')}</g>`;
}
// 8 · chovem comentários reais com nome
MZ.comments = (t, dur, st) => {
  let o = rays(t, '#1d2a4f', '#243766');
  o += person({ ...MILO, x: 540, y: 1960, s: 1.0, expr: 'smile', armUp: true }, t);
  const L = st.comments || [];
  L.forEach(([n, txt], i) => {
    const n9 = L.length > 7, at = 0.1 + i * (n9 ? 0.2 : 0.28), k = mpopS(t, at, 0.2);
    const x = [400, 660, 420, 640, 440, 640, 460, 650, 430][i % 9], y = (n9 ? [330, 478, 626, 774, 922, 1070, 1218, 1366, 1514] : [380, 530, 690, 870, 1060, 1240, 1390])[i] + Math.sin(t * 4 + i) * 6;
    o += cbubble(x, y, n, txt, k * 0.95, i % 2 ? 3 : -3);
  });
  return o;
};
function mic(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s}) rotate(-25)"><rect x="-14" y="0" width="28" height="160" rx="12" fill="#2b2b2b" stroke="${INK}" stroke-width="8"/><circle cx="0" cy="-20" r="44" fill="#9aa0ad" stroke="${INK}" stroke-width="8"/><path d="M-36 -36 L36 -4 M-36 -4 L36 -36" stroke="${INK}" stroke-width="4"/></g>`; }
function notes(t, x, y) { let g = ''; for (let i = 0; i < 6; i++) { const k = (t * 0.7 + i / 6) % 1; g += `<text x="${x + Math.sin(i * 2 + t * 2) * 260}" y="${y - k * 700}" font-size="${80 + (i % 2) * 30}" fill="${['#ff6fa8', '#f6c744', '#4cf0f0'][i % 3]}" opacity="${1 - k}" stroke="${INK}" stroke-width="6" paint-order="stroke fill" text-anchor="middle">${i % 2 ? '♪' : '♫'}</text>`; } return g; }
// 9 · entra a cantora (holofote, todos viram-se)
MZ.singerIn = (t, dur, st) => {
  let o = `<rect width="1080" height="1920" fill="#120d2e"/>` + `<g opacity=".5">${hallway()}</g>`;
  o += `<path d="M540 -100 L180 1700 L900 1700 Z" fill="#fff6c8" opacity="${0.25 * mclamp(t / 0.4, 0, 1)}"/>`;
  const w = mclamp(t / 1.2, 0, 1);
  o += person({ ...SINGER, x: 1250 - w * 710, y: 1640, s: 0.68, legs: true, walk: w < 1, expr: 'smile', flip: true }, t);
  if (t > 0.9) o += fbubble(540, 720, '10.1K', mpopS(t, 0.9) * 0.9, true);
  if (t > 1.1) o += `<g transform="translate(540 600) scale(${mpopS(t, 1.1)})"><text x="0" y="0" font-family="A" font-size="60" fill="#ff6fa8" text-anchor="middle" stroke="${INK}" stroke-width="9" paint-order="stroke fill">@${st.singer || 'singer'}</text></g>`;
  o += person({ ...KIDS[0], x: 120, y: 1900, s: 0.6, expr: 'shock', flip: true }, t) + person({ ...KIDS[3], x: 960, y: 1900, s: 0.6, expr: 'shock' }, t);
  return cam(o, t, dur, 1.0, 1.06, 540, 1200);
};
// 10 · ela canta
MZ.sing = (t, dur, st) => {
  let o = rays(t, '#5a0f2a', '#7a1a3a');
  o += notes(t, 540, 1300);
  o += person({ ...SINGER, x: 540, y: 1780, s: 1.2, expr: 'laugh', armUp: true }, t);
  o += mic(330, 1080, 1.3);
  o += fbubble(540, 470, '10.1K', 1.1, true);
  o += `<text x="540" y="380" font-family="A" font-size="56" fill="#ff6fa8" text-anchor="middle" stroke="${INK}" stroke-width="9" paint-order="stroke fill">@${st.singer || 'singer'}</text>`;
  o += person({ ...SKYE, x: 960, y: 1950, s: 0.55, expr: 'shock', flip: true }, t);
  return cam(o, t, dur, 1.0, 1.08, 540, 1000);
};
// 11 · Skye a perder seguidores
MZ.skyeLose = (t, dur, st) => {
  let o = blur(hallway(), 9);
  o += `<rect width="1080" height="1920" fill="#3a0a14" opacity=".25"/>`;
  o += person({ ...SKYE, x: 540, y: 1760, s: 1.25, expr: t > 0.8 ? 'shock' : 'squint' }, t);
  const n = Math.round(2700000 - Math.pow(t, 1.6) * 1800);
  o += `<g transform="translate(540 520)" font-family="A" stroke="none"><rect x="-330" y="-80" width="660" height="160" rx="80" fill="#2a2140" stroke="#f6c744" stroke-width="10"/>${crownIcon(-250, 4, 1.6)}<text x="40" y="45" font-size="110" fill="#f6c744" text-anchor="middle">${n.toLocaleString('en-US')}</text></g>`;
  for (let i = 0; i < 10; i++) { const k = (t * 1.3 + i / 10) % 1; o += `<text x="${200 + (i * 113) % 700}" y="${700 + k * 600}" font-family="A" font-size="64" fill="#ff3b4a" opacity="${1 - k}" text-anchor="middle" stroke="${INK}" stroke-width="7" paint-order="stroke fill">-1</text>`; }
  return cam(o, t, dur, 1.0, 1.06, 540, 900, 2);
};
// 12 · a Jade sorri
MZ.jadeSmile = (t, dur, st) => {
  let o = blur(hallway(), 18);
  o += `<rect width="1080" height="1920" fill="#0b2a1c" opacity=".2"/>`;
  o += person({ ...JADE, x: 560, y: 1760, s: 1.3, expr: 'smile', blush: t > 1.2, blink: t > 0.8 && t < 0.92 }, t);
  o += fbubble(560, 560, '1.9M', 1.1);
  for (let i = 0; i < 5; i++) { const k = (t * 0.5 + i / 5) % 1; o += `<text x="${200 + i * 170}" y="${1500 - k * 900}" font-size="70" opacity="${1 - k}" text-anchor="middle">💚</text>`; }
  return cam(o, t, dur, 1.0, 1.07, 560, 900);
};
export {buildMilo};
