// Original illustrations for blog guides.
// covers: full-scene SVGs (1200×630) rendered to PNG at build time (/blog/<slug>/cover.png) — no text, so they render anywhere.
// figures: inline SVG diagrams/charts placed inside articles; they use currentColor so they follow light/dark mode.

const INK = '#0e1726', AMBER = '#ffb547', CREAM = '#fff8ee', BLUE = '#5b8def';
const S = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;

const wrap = (bg: string, inner: string, dark = false) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">` +
  `<rect width="1200" height="630" fill="${bg}"/>` +
  `<circle cx="1090" cy="70" r="170" fill="#fff" opacity="${dark ? 0.05 : 0.35}"/>` +
  `<circle cx="110" cy="580" r="210" fill="#fff" opacity="${dark ? 0.04 : 0.3}"/>` +
  `<circle cx="180" cy="120" r="10" fill="${AMBER}"/><circle cx="1040" cy="520" r="14" fill="${AMBER}"/><circle cx="230" cy="170" r="5" fill="${dark ? '#fff' : INK}" opacity=".5"/>` +
  inner + `</svg>`;

// deterministic pseudo-random for textures
const rand = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function mulch() {
  const r = rand(7);
  let chips = '';
  for (let i = 0; i < 70; i++) {
    const x = 400 + r() * 380, y = 360 + r() * 140;
    const top = 520 - (1 - Math.abs((x - 590) / 200)) * 190;
    if (y < top + 20) continue;
    chips += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${(14 + r() * 16).toFixed(0)}" height="6" rx="3" fill="${r() > 0.5 ? '#b47b52' : '#6e432a'}" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
  }
  const bag = (x: number, y: number, w: number, h: number, band: string) =>
    `<path d="M${x} ${y + 26} Q${x} ${y} ${x + 26} ${y} L${x + w - 26} ${y} Q${x + w} ${y} ${x + w} ${y + 26} L${x + w + 8} ${y + h - 20} Q${x + w + 8} ${y + h} ${x + w - 14} ${y + h} L${x - 6} ${y + h} Q${x - 26} ${y + h} ${x - 22} ${y + h - 22} Z" fill="#fff" ${S}/>` +
    `<path d="M${x + 6} ${y + 16} L${x + 18} ${y + 4} L${x + 30} ${y + 16} L${x + 42} ${y + 4} L${x + 54} ${y + 16} L${x + 66} ${y + 4} L${x + 78} ${y + 16} L${x + 90} ${y + 4} L${x + 102} ${y + 16} L${x + 114} ${y + 4} L${x + 126} ${y + 16}" fill="none" stroke="${INK}" stroke-width="4" opacity=".35"/>` +
    `<rect x="${x - 4}" y="${y + h * 0.38}" width="${w + 8}" height="${h * 0.28}" fill="${band}" ${S}/>` +
    `<path d="M${x + w / 2} ${y + h * 0.43} q 26 18 0 44 q -26 -26 0 -44z" fill="#6ab04c" stroke="${INK}" stroke-width="4"/>`;
  const cube = `<g transform="translate(860 110)"><path d="M0 40 L80 0 L160 40 L80 80 Z" fill="${AMBER}" ${S}/><path d="M0 40 L80 80 L80 170 L0 130 Z" fill="#ffd48a" ${S}/><path d="M160 40 L80 80 L80 170 L160 130 Z" fill="#f59e0b" ${S}/></g>`;
  return wrap('#dff3b8',
    `<ellipse cx="600" cy="540" rx="470" ry="30" fill="${INK}" opacity=".08"/>` +
    `<path d="M380 525 Q470 330 600 330 Q730 330 820 525 Z" fill="#8a5a3b" ${S}/>` + chips +
    bag(200, 300, 150, 225, AMBER) + bag(850, 330, 130, 195, '#cdeee0') + cube +
    `<path d="M560 300 l14 -120" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M548 330 q26 -50 52 0 q-26 20 -52 0z" fill="#9aa3ad" ${S}/>`);
}

function gravel() {
  const r = rand(11);
  let stones = '';
  for (let i = 0; i < 48; i++) {
    const x = 300 + r() * 380, y = 200 + r() * 70, rr = 12 + r() * 12;
    const c = ['#9aa3ad', '#c3c9cf', '#7d8691', '#b4bcc4'][Math.floor(r() * 4)];
    stones += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rr.toFixed(0)}" ry="${(rr * 0.8).toFixed(0)}" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
  }
  let pile = '';
  for (let i = 0; i < 26; i++) {
    const x = 930 + r() * 170, y = 440 + r() * 70; if (y < 520 - (1 - Math.abs((x - 1015) / 90)) * 90) continue;
    pile += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="11" ry="9" fill="${['#9aa3ad', '#c3c9cf', '#7d8691'][i % 3]}" stroke="${INK}" stroke-width="3"/>`;
  }
  return wrap('#d3e6ff',
    `<ellipse cx="600" cy="560" rx="520" ry="26" fill="${INK}" opacity=".08"/>` +
    `<path d="M290 250 Q480 150 690 250 Z" fill="#aab2bb" ${S}/>` + stones +
    `<path d="M250 250 L720 250 L690 430 L290 430 Z" fill="${AMBER}" ${S}/>` +
    `<path d="M330 290 L660 290 M320 340 L650 340 M310 390 L640 390" stroke="${INK}" stroke-width="5" opacity=".25"/>` +
    `<path d="M720 300 L860 300 L900 360 L900 440 L720 440 Z" fill="#fff" ${S}/><path d="M745 320 L845 320 L875 365 L745 365 Z" fill="#9cc8ff" ${S}/>` +
    `<rect x="260" y="430" width="660" height="34" rx="10" fill="${INK}"/>` +
    `<circle cx="370" cy="500" r="54" fill="${INK}"/><circle cx="370" cy="500" r="20" fill="#fff"/><circle cx="800" cy="500" r="54" fill="${INK}"/><circle cx="800" cy="500" r="20" fill="#fff"/>` +
    `<path d="M930 520 Q1015 400 1100 520 Z" fill="#aab2bb" ${S}/>` + pile);
}

function ac() {
  const wave = (y: number) => `<path d="M400 ${y} q 50 -24 100 0 t 100 0 t 100 0 t 100 0" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`;
  const flake = (cx: number, cy: number, s: number) => [0, 60, 120].map((a) => `<line x1="${cx - s}" y1="${cy}" x2="${cx + s}" y2="${cy}" stroke="${INK}" stroke-width="8" stroke-linecap="round" transform="rotate(${a} ${cx} ${cy})"/>`).join('') + `<circle cx="${cx}" cy="${cy}" r="10" fill="${AMBER}" stroke="${INK}" stroke-width="5"/>`;
  return wrap('#d3e6ff',
    `<rect x="290" y="120" width="620" height="190" rx="40" fill="#fff" ${S}/>` +
    `<rect x="330" y="250" width="540" height="28" rx="14" fill="${INK}" opacity=".15"/><rect x="330" y="160" width="300" height="14" rx="7" fill="${INK}" opacity=".1"/>` +
    `<circle cx="860" cy="170" r="12" fill="${AMBER}" stroke="${INK}" stroke-width="4"/>` +
    wave(360) + wave(420) + wave(480) + flake(950, 450, 60) +
    `<circle cx="250" cy="460" r="72" fill="${AMBER}" ${S}/><circle cx="250" cy="460" r="48" fill="none" stroke="${INK}" stroke-width="5" opacity=".4"/>` +
    `<path d="M268 432 q-18 -12 -34 0 q-12 14 16 26 q30 12 16 28 q-16 12 -36 -2 M251 420 v84" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`);
}

function waterHeater() {
  return wrap('#ffd9c8',
    `<ellipse cx="600" cy="555" rx="300" ry="22" fill="${INK}" opacity=".08"/>` +
    `<rect x="540" y="60" width="18" height="80" fill="${INK}"/><rect x="642" y="60" width="18" height="80" fill="${INK}"/>` +
    `<rect x="470" y="120" width="260" height="400" rx="70" fill="#fff" ${S}/>` +
    `<rect x="470" y="330" width="260" height="70" fill="${AMBER}" ${S}/>` +
    `<circle cx="600" cy="225" r="42" fill="${CREAM}" ${S}/><path d="M600 225 L624 205" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M572 240 A32 32 0 0 1 628 240" fill="none" stroke="#ff7a59" stroke-width="6"/>` +
    `<rect x="510" y="515" width="30" height="34" rx="6" fill="${INK}"/><rect x="660" y="515" width="30" height="34" rx="6" fill="${INK}"/>` +
    `<path d="M300 210 L250 330 L300 330 L270 450 L370 290 L315 290 L350 210 Z" fill="${AMBER}" ${S}/>` +
    `<path d="M930 450 Q850 400 880 320 Q900 350 915 340 Q900 270 960 220 Q960 290 1000 320 Q1030 400 930 450 Z" fill="#ff7a59" ${S}/><path d="M932 430 Q895 400 915 360 Q935 385 950 370 Q975 405 932 430Z" fill="${AMBER}"/>` +
    `<path d="M600 430 Q570 470 600 490 Q630 470 600 430Z" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>`);
}

function dryer() {
  return wrap('#e4ddff',
    `<ellipse cx="600" cy="560" rx="290" ry="22" fill="${INK}" opacity=".08"/>` +
    `<rect x="400" y="110" width="400" height="440" rx="40" fill="#fff" ${S}/><line x1="400" y1="200" x2="800" y2="200" ${S}/>` +
    `<circle cx="720" cy="155" r="22" fill="${CREAM}" ${S}/><circle cx="460" cy="155" r="9" fill="${AMBER}"/><circle cx="495" cy="155" r="9" fill="${AMBER}" opacity=".5"/>` +
    `<circle cx="600" cy="370" r="135" fill="#cfd8ea" stroke="${INK}" stroke-width="8"/><circle cx="600" cy="370" r="100" fill="#b9c6df" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M530 400 Q560 310 640 330 Q690 350 660 410 Q620 450 570 430" fill="#ffd5e1" stroke="${INK}" stroke-width="5"/><path d="M560 360 Q600 300 650 360" fill="none" stroke="${AMBER}" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M560 330 L640 330" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>` +
    [270, 310, 350].map((x) => `<path d="M${x} 420 q-20 -30 0 -60 t0 -60 t0 -60" fill="none" stroke="${AMBER}" stroke-width="12" stroke-linecap="round"/>`).join('') +
    `<circle cx="950" cy="250" r="78" fill="#fff" ${S}/><path d="M950 250 L950 200 M950 250 L985 270" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`);
}

function percent() {
  const bars = [[300, 120], [420, 190], [540, 250], [660, 330]].map(([x, h], i) => `<rect x="${x}" y="${500 - h}" width="90" height="${h}" rx="14" fill="${i === 3 ? AMBER : '#fff'}" ${S}/>`).join('');
  return wrap('#ffe6b3',
    `<line x1="250" y1="500" x2="800" y2="500" ${S}/>` + bars +
    `<path d="M300 400 L450 330 L560 300 L760 150" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M720 140 L770 140 L770 190" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<circle cx="920" cy="300" r="44" fill="#fff" ${S}/><circle cx="1040" cy="460" r="44" fill="#fff" ${S}/><line x1="1060" y1="260" x2="900" y2="500" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>`);
}

function gamingPc() {
  const E = `stroke="#3b4660" stroke-width="6" stroke-linejoin="round"`;
  return wrap('#1b2335',
    `<rect x="230" y="130" width="500" height="300" rx="22" fill="#0e1726" ${E}/><rect x="255" y="155" width="450" height="250" rx="10" fill="#2b3a67"/>` +
    `<path d="M255 405 L380 280 L450 340 L550 230 L705 380 L705 405 Z" fill="#c084fc" opacity=".8"/><path d="M255 405 L420 330 L520 380 L705 300 L705 405 Z" fill="${AMBER}" opacity=".85"/><circle cx="640" cy="210" r="22" fill="#fff" opacity=".8"/>` +
    `<rect x="440" y="430" width="80" height="50" fill="#3b4660"/><rect x="380" y="476" width="200" height="16" rx="8" fill="#3b4660"/>` +
    `<rect x="300" y="510" width="380" height="40" rx="10" fill="#2a3550"/>` + Array.from({ length: 12 }, (_, i) => `<rect x="${314 + i * 30}" y="520" width="22" height="8" rx="3" fill="#475578"/>`).join('') +
    `<rect x="800" y="120" width="210" height="430" rx="24" fill="#0e1726" ${E}/><rect x="822" y="142" width="166" height="386" rx="14" fill="#141c2e" stroke="#2a3550" stroke-width="3"/>` +
    [[905, 230, '#7dd3fc'], [905, 350, '#c084fc'], [905, 465, AMBER]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="48" fill="none" stroke="${c}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="12" fill="${c}"/>`).join('') +
    `<path d="M150 300 L110 400 L150 400 L125 500 L210 360 L165 360 L195 300 Z" fill="${AMBER}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`, true);
}

function navy() {
  let ticks = '';
  for (let i = 0; i < 9; i++) ticks += `<line x1="${510 + i * 22}" y1="${336}" x2="${510 + i * 22}" y2="${348}" stroke="${INK}" stroke-width="3"/>`;
  return wrap('#c8eef0',
    `<ellipse cx="600" cy="565" rx="260" ry="20" fill="${INK}" opacity=".08"/>` +
    `<circle cx="600" cy="130" r="56" fill="#fff" ${S}/><rect x="572" y="182" width="56" height="44" fill="#fff" ${S}/>` +
    `<path d="M470 240 Q600 210 730 240 L740 300 L705 300 L700 430 Q600 455 500 430 L495 300 L460 300 Z" fill="#fff" ${S}/>` +
    `<path d="M505 430 L520 560 L585 560 L600 450 L615 560 L680 560 L695 430" fill="#fff" ${S}/>` +
    `<ellipse cx="600" cy="208" rx="40" ry="11" fill="none" stroke="${AMBER}" stroke-width="12"/>` +
    `<ellipse cx="600" cy="342" rx="108" ry="18" fill="none" stroke="${AMBER}" stroke-width="16"/>` + ticks +
    `<ellipse cx="600" cy="425" rx="104" ry="16" fill="none" stroke="${AMBER}" stroke-width="10" stroke-dasharray="22 12" opacity=".8"/>` +
    `<path d="M708 345 Q820 360 880 420" fill="none" stroke="${AMBER}" stroke-width="16"/>` +
    `<circle cx="920" cy="450" r="72" fill="${AMBER}" ${S}/><circle cx="920" cy="450" r="26" fill="#fff" ${S}/><rect x="860" y="510" width="40" height="18" rx="6" fill="${INK}"/>`);
}

function dehumidifier() {
  const drop = (x: number, y: number, s = 1) => `<path d="M${x} ${y} Q${x - 24 * s} ${y + 36 * s} ${x} ${y + 52 * s} Q${x + 24 * s} ${y + 36 * s} ${x} ${y}Z" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>`;
  return wrap('#e8efff',
    `<ellipse cx="600" cy="560" rx="230" ry="20" fill="${INK}" opacity=".08"/>` +
    `<path d="M550 120 Q600 80 650 120" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` +
    `<rect x="470" y="120" width="260" height="430" rx="34" fill="#fff" ${S}/>` +
    [170, 195, 220, 245].map((y) => `<rect x="505" y="${y}" width="190" height="10" rx="5" fill="${INK}" opacity=".18"/>`).join('') +
    `<rect x="530" y="285" width="140" height="60" rx="12" fill="${INK}"/><rect x="548" y="303" width="60" height="24" rx="5" fill="${AMBER}"/><circle cx="640" cy="315" r="9" fill="${AMBER}" opacity=".6"/>` +
    `<rect x="500" y="390" width="200" height="130" rx="18" fill="#cfe3ff" ${S}/><path d="M503 470 Q550 455 600 470 T697 470 L697 505 Q697 517 685 517 L515 517 Q503 517 503 505 Z" fill="${BLUE}" opacity=".85"/>` +
    `<circle cx="280" cy="280" r="86" fill="#fff" ${S}/><path d="M220 300 A64 64 0 0 1 340 300" fill="none" stroke="#e5e7eb" stroke-width="14"/><path d="M220 300 A64 64 0 0 1 300 230" fill="none" stroke="${AMBER}" stroke-width="14"/><path d="M280 300 L312 250" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="280" cy="300" r="10" fill="${INK}"/>` +
    drop(880, 170) + drop(960, 280, 0.8) + drop(860, 360, 1.1) + drop(1000, 420, 0.7) + drop(250, 430, 0.8));
}

function driveway() {
  const r = rand(23);
  let stones = '';
  for (let i = 0; i < 160; i++) {
    const y = 330 + r() * 260, t = (y - 330) / 260, half = 60 + t * 260, x = 600 + (r() * 2 - 1) * half;
    stones += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(4 + t * 7).toFixed(1)}" ry="${(3 + t * 5).toFixed(1)}" fill="${['#9aa3ad', '#c3c9cf', '#7d8691', '#b4bcc4'][i % 4]}"/>`;
  }
  return wrap('#dff3b8',
    `<path d="M540 330 L660 330 L920 630 L280 630 Z" fill="#d7d2c8"/>` + stones +
    `<path d="M540 330 L660 330 L920 630 L280 630 Z" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<rect x="470" y="170" width="260" height="160" fill="#fff" ${S}/><path d="M440 180 L600 80 L760 180 Z" fill="${AMBER}" ${S}/>` +
    `<rect x="560" y="240" width="80" height="90" rx="6" fill="#9cc8ff" ${S}/><line x1="600" y1="240" x2="600" y2="330" stroke="${INK}" stroke-width="4"/>` +
    `<rect x="490" y="200" width="44" height="40" rx="4" fill="#9cc8ff" stroke="${INK}" stroke-width="4"/><rect x="666" y="200" width="44" height="40" rx="4" fill="#9cc8ff" stroke="${INK}" stroke-width="4"/>` +
    `<circle cx="300" cy="330" r="70" fill="#6ab04c" ${S}/><rect x="292" y="390" width="16" height="70" fill="#8a5a3b"/>` +
    `<circle cx="940" cy="320" r="60" fill="#6ab04c" ${S}/><rect x="932" y="370" width="16" height="70" fill="#8a5a3b"/>` +
    `<g transform="translate(980 470)"><rect x="0" y="0" width="120" height="70" rx="12" fill="#fff" ${S}/><path d="M18 46 L102 46 M18 26 L80 26" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".3"/></g>`);
}

function spaceHeater() {
  const fins = Array.from({ length: 7 }, (_, i) => `<rect x="${430 + i * 50}" y="200" width="40" height="270" rx="20" fill="${i % 2 ? '#fff' : CREAM}" ${S}/>`).join('');
  return wrap('#ffd9c8',
    `<ellipse cx="600" cy="545" rx="280" ry="22" fill="${INK}" opacity=".08"/>` + fins +
    `<rect x="420" y="470" width="360" height="30" rx="12" fill="${INK}"/><circle cx="460" cy="520" r="18" fill="${INK}"/><circle cx="740" cy="520" r="18" fill="${INK}"/>` +
    `<rect x="760" y="250" width="70" height="110" rx="14" fill="${AMBER}" ${S}/><circle cx="795" cy="290" r="16" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="795" cy="334" r="6" fill="#ff7a59"/>` +
    [470, 560, 650].map((x) => `<path d="M${x} 170 q-20 -28 0 -56 t0 -56" fill="none" stroke="#ff7a59" stroke-width="12" stroke-linecap="round"/>`).join('') +
    `<g transform="translate(240 200)"><rect x="-22" y="0" width="44" height="200" rx="22" fill="#fff" ${S}/><circle cx="0" cy="220" r="38" fill="#ff7a59" ${S}/><rect x="-8" y="70" width="16" height="140" fill="#ff7a59"/></g>` +
    `<circle cx="960" cy="440" r="64" fill="${AMBER}" ${S}/><path d="M976 416 q-16 -11 -30 0 q-11 12 14 23 q27 11 14 25 q-14 11 -32 -2 M961 404 v74" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`);
}

function topsoil() {
  const r = rand(5);
  let crumbs = '';
  for (let i = 0; i < 40; i++) crumbs += `<circle cx="${(330 + r() * 300).toFixed(0)}" cy="${(250 + r() * 50).toFixed(0)}" r="${(4 + r() * 6).toFixed(0)}" fill="${r() > 0.5 ? '#4a3222' : '#6e4a32'}"/>`;
  const sprout = (x: number) => `<path d="M${x} 330 v-40" stroke="#3f8f3a" stroke-width="6" stroke-linecap="round"/><path d="M${x} 300 q-26 -6 -30 -30 q26 2 30 30z M${x} 296 q24 -8 28 -32 q-26 4 -28 32z" fill="#6ab04c" stroke="${INK}" stroke-width="3"/>`;
  return wrap('#ffe6b3',
    `<ellipse cx="600" cy="560" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    `<path d="M300 300 Q480 210 660 300 Z" fill="#5a3b27" ${S}/>` + crumbs +
    `<path d="M280 300 L680 300 L620 430 L340 430 Z" fill="${AMBER}" ${S}/>` +
    `<path d="M300 330 L170 400" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M320 310 L200 360" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="480" cy="490" r="52" fill="${INK}"/><circle cx="480" cy="490" r="18" fill="#fff"/><path d="M400 430 L460 470 M560 430 L500 470" stroke="${INK}" stroke-width="8"/>` +
    `<rect x="800" y="420" width="300" height="110" rx="10" fill="#b47b52" ${S}/><rect x="812" y="410" width="276" height="26" rx="6" fill="#5a3b27" stroke="${INK}" stroke-width="4"/>` +
    `<line x1="900" y1="420" x2="900" y2="530" stroke="${INK}" stroke-width="4" opacity=".4"/><line x1="1000" y1="420" x2="1000" y2="530" stroke="${INK}" stroke-width="4" opacity=".4"/>` +
    `<g transform="translate(0 80)">${sprout(860)}${sprout(950)}${sprout(1040)}</g>`);
}

function tdee() {
  return wrap('#cdeee0',
    `<ellipse cx="600" cy="560" rx="440" ry="22" fill="${INK}" opacity=".08"/>` +
    `<circle cx="600" cy="330" r="190" fill="#fff" ${S}/><circle cx="600" cy="330" r="140" fill="${CREAM}" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M470 330 A130 130 0 0 1 730 330" fill="none" stroke="#e5e7eb" stroke-width="22"/><path d="M470 330 A130 130 0 0 1 680 230" fill="none" stroke="${AMBER}" stroke-width="22" stroke-linecap="round"/>` +
    `<path d="M600 330 L668 262" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><circle cx="600" cy="330" r="16" fill="${INK}"/>` +
    `<path d="M560 420 Q600 380 640 420 Q630 470 600 480 Q570 470 560 420Z" fill="#ff7a59" stroke="${INK}" stroke-width="5"/><path d="M584 440 Q600 418 616 440 Q612 462 600 464 Q588 462 584 440Z" fill="${AMBER}"/>` +
    `<g transform="translate(200 360)"><path d="M0 60 q0 -70 60 -70 q60 0 60 70 q0 60 -60 70 q-60 -10 -60 -70z" fill="#ff7a59" ${S}/><path d="M60 -10 q4 -26 24 -34" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M66 -20 q26 -18 40 4 q-26 10 -40 -4z" fill="#6ab04c" stroke="${INK}" stroke-width="4"/></g>` +
    `<g transform="translate(880 400)"><rect x="0" y="40" width="200" height="22" rx="8" fill="${INK}"/><rect x="10" y="0" width="36" height="102" rx="10" fill="${AMBER}" ${S}/><rect x="154" y="0" width="36" height="102" rx="10" fill="${AMBER}" ${S}/><rect x="-14" y="22" width="22" height="58" rx="8" fill="${INK}"/><rect x="192" y="22" width="22" height="58" rx="8" fill="${INK}"/></g>`);
}

function dishwasher() {
  const plates = [0, 1, 2, 3, 4].map((i) => `<ellipse cx="${480 + i * 60}" cy="250" rx="14" ry="56" fill="#fff" stroke="${INK}" stroke-width="5"/>`).join('');
  const bubble = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${BLUE}" stroke-width="5" opacity=".9"/>`;
  return wrap('#d3e6ff',
    `<ellipse cx="600" cy="560" rx="300" ry="22" fill="${INK}" opacity=".08"/>` +
    `<rect x="400" y="110" width="400" height="330" rx="30" fill="#fff" ${S}/><rect x="400" y="110" width="400" height="56" rx="30" fill="${CREAM}" ${S}/>` +
    `<circle cx="740" cy="138" r="12" fill="${AMBER}" stroke="${INK}" stroke-width="4"/><rect x="440" y="130" width="120" height="16" rx="8" fill="${INK}" opacity=".15"/>` +
    `<rect x="430" y="190" width="340" height="230" rx="16" fill="#e8efff" stroke="${INK}" stroke-width="4"/>` + plates +
    `<path d="M440 320 L760 320" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M450 330 L470 400 M750 330 L730 400" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M400 440 L800 440 L860 540 L340 540 Z" fill="${AMBER}" ${S}/><path d="M420 470 L780 470" stroke="${INK}" stroke-width="5" opacity=".25"/>` +
    bubble(880, 200, 34) + bubble(950, 290, 22) + bubble(900, 360, 14) + bubble(320, 240, 26) + bubble(270, 320, 16) +
    `<path d="M1000 380 L960 470 L995 470 L975 560 L1050 440 L1012 440 L1035 380 Z" fill="${AMBER}" ${S}/>`);
}

function dateDiff() {
  // calendar grid with a start and end day circled, linked by an arc; hourglass at the side
  let cells = '';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
    const x = 330 + c * 66, y = 250 + r * 54, idx = r * 7 + c;
    const inRange = idx >= 9 && idx <= 25, weekend = c >= 5;
    cells += `<rect x="${x}" y="${y}" width="54" height="42" rx="10" fill="${inRange ? (weekend ? '#ffe2b0' : '#ffd48a') : weekend ? '#eef1f5' : '#fff'}" stroke="${INK}" stroke-width="3"/>`;
  }
  const ring = (idx: number) => { const x = 330 + (idx % 7) * 66 + 27, y = 250 + Math.floor(idx / 7) * 54 + 21; return `<circle cx="${x}" cy="${y}" r="34" fill="none" stroke="${BLUE}" stroke-width="7"/>`; };
  return wrap('#ffe9d6',
    `<ellipse cx="600" cy="560" rx="380" ry="22" fill="${INK}" opacity=".08"/>` +
    `<rect x="300" y="130" width="520" height="410" rx="34" fill="#fff" ${S}/>` +
    `<path d="M300 210 L300 164 Q300 130 334 130 L786 130 Q820 130 820 164 L820 210 Z" fill="#ff7a59" ${S}/>` +
    `<rect x="380" y="96" width="22" height="70" rx="11" fill="${INK}"/><rect x="718" y="96" width="22" height="70" rx="11" fill="${INK}"/>` +
    cells + ring(9) + ring(25) +
    `<path d="M905 140 L1015 140 M905 380 L1015 380" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M915 145 Q915 230 960 260 Q1005 230 1005 145 Z M915 375 Q915 290 960 260 Q1005 290 1005 375 Z" fill="${CREAM}" ${S}/>` +
    `<path d="M935 175 Q960 215 985 175 Z" fill="${AMBER}"/><path d="M925 370 Q960 320 995 370 Z" fill="${AMBER}"/><path d="M960 262 L960 340" stroke="${AMBER}" stroke-width="5"/>` +
    `<g transform="translate(150 330)"><circle cx="0" cy="0" r="70" fill="${AMBER}" ${S}/><circle cx="0" cy="0" r="52" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M0 0 L0 -34 M0 0 L26 14" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="0" r="7" fill="${INK}"/></g>`);
}

function flooring() {
  // a floor of staggered planks, an open box of boards and a tape measure
  const r = rand(23);
  let planks = '';
  const cols = ['#d9a066', '#c98d55', '#e4b07a', '#b97b45'];
  for (let row = 0; row < 6; row++) {
    const y = 300 + row * 40, off = (row * 137) % 220;
    let x = 140 - off;
    while (x < 1060) {
      const w = 180 + Math.floor(r() * 120);
      const x0 = Math.max(140, x), x1 = Math.min(1060, x + w);
      if (x1 - x0 > 10) planks += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="40" fill="${cols[Math.floor(r() * 4)]}" stroke="${INK}" stroke-width="3"/>`;
      x += w;
    }
  }
  const box = `<g transform="translate(250 150)"><path d="M0 60 L170 60 L170 190 L0 190 Z" fill="${AMBER}" ${S}/><path d="M170 60 L230 30 L230 160 L170 190 Z" fill="#f59e0b" ${S}/>` +
    `<rect x="20" y="10" width="180" height="22" rx="4" fill="#e4b07a" ${S} transform="rotate(-8 20 10)"/><rect x="40" y="-10" width="180" height="22" rx="4" fill="#c98d55" ${S} transform="rotate(-14 40 -10)"/>` +
    `<path d="M0 60 L60 30 L230 30 L170 60 Z" fill="#ffd48a" ${S}/><rect x="30" y="105" width="110" height="34" rx="8" fill="#fff" stroke="${INK}" stroke-width="4"/></g>`;
  const tape = `<g transform="translate(830 170)"><rect x="0" y="0" width="130" height="130" rx="30" fill="#ff7a59" ${S}/><circle cx="65" cy="65" r="30" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="65" cy="65" r="8" fill="${INK}"/>` +
    `<path d="M130 100 L250 100 L250 124 L130 124 Z" fill="#ffe26a" stroke="${INK}" stroke-width="4"/>` +
    [150, 170, 190, 210, 230].map((x, i) => `<path d="M${x} 100 v${i % 2 ? 8 : 14}" stroke="${INK}" stroke-width="3"/>`).join('') + `<rect x="246" y="94" width="10" height="36" rx="3" fill="${INK}"/></g>`;
  return wrap('#e8e1ff',
    `<ellipse cx="600" cy="560" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    `<rect x="140" y="300" width="920" height="240" rx="6" fill="#d9a066" ${S}/>` + planks +
    `<rect x="140" y="300" width="920" height="240" rx="6" fill="none" ${S}/>` + box + tape);
}

function tiles() {
  // a tiled floor with grout lines, a stack of spare tiles, a notched trowel and tile spacers
  const r = rand(31);
  const cols = ['#9fd8d0', '#7cc4ba', '#bfe6e0', '#5bb0a5'];
  let grid = '';
  for (let row = 0; row < 4; row++) for (let col = 0; col < 9; col++) {
    const x = 150 + col * 100, y = 330 + row * 52;
    grid += `<rect x="${x + 5}" y="${y + 4}" width="90" height="44" rx="4" fill="${cols[Math.floor(r() * 4)]}" stroke="${INK}" stroke-width="3"/>`;
  }
  const stack = `<g transform="translate(230 150)">` + [0, 1, 2, 3].map((i) => `<path d="M0 ${120 - i * 22} L120 ${90 - i * 22} L220 ${120 - i * 22} L100 ${150 - i * 22} Z" fill="${i % 2 ? '#bfe6e0' : '#9fd8d0'}" ${S}/><path d="M0 ${120 - i * 22} L100 ${150 - i * 22} L100 ${164 - i * 22} L0 ${134 - i * 22} Z" fill="#5bb0a5" ${S}/><path d="M100 ${150 - i * 22} L220 ${120 - i * 22} L220 ${134 - i * 22} L100 ${164 - i * 22} Z" fill="#7cc4ba" ${S}/>`).join('') + `</g>`;
  const trowel = `<g transform="translate(760 120) rotate(12)"><path d="M0 60 L200 60 L200 150 L0 150 Z" fill="#c3c9cf" ${S}/>` +
    [20, 50, 80, 110, 140, 170].map((x) => `<path d="M${x} 150 l12 0 l-6 12 z" fill="${INK}"/>`).join('') +
    `<path d="M100 60 L100 30" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><rect x="40" y="0" width="120" height="34" rx="17" fill="${AMBER}" ${S}/></g>`;
  const spacer = (x: number, y: number) => `<path d="M${x - 6} ${y - 20} h12 v14 h14 v12 h-14 v14 h-12 v-14 h-14 v-12 h14 z" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  return wrap('#ffe9d6',
    `<ellipse cx="600" cy="565" rx="500" ry="22" fill="${INK}" opacity=".08"/>` +
    `<rect x="150" y="330" width="900" height="208" rx="6" fill="#fff" ${S}/>` + grid +
    `<rect x="150" y="330" width="900" height="208" rx="6" fill="none" ${S}/>` + stack + trowel +
    spacer(640, 250) + spacer(690, 285) + spacer(600, 300));
}

function paint() {
  // a wall half-painted in a fresh colour, an open paint can, a roller and a tray
  const wall = `<rect x="150" y="90" width="900" height="400" rx="8" fill="#fff" ${S}/>` +
    `<path d="M150 98 Q150 90 158 90 L640 90 L640 490 L158 490 Q150 490 150 482 Z" fill="#7cc4ba"/>` +
    `<path d="M640 90 L640 470 q-14 18 -28 0 L612 490" fill="none"/>` +
    `<path d="M640 90 L655 90 L655 300 q0 22 -8 22 q-7 0 -7 -22 Z" fill="#7cc4ba"/><path d="M640 90 L640 410 q0 26 9 26 q9 0 9 -26 L658 330" fill="#7cc4ba"/>` +
    `<rect x="150" y="90" width="900" height="400" rx="8" fill="none" ${S}/>` +
    `<rect x="150" y="470" width="900" height="20" fill="#e8e1ff" ${S}/>`;
  const roller = `<g transform="translate(720 150) rotate(-12)"><rect x="0" y="0" width="190" height="62" rx="20" fill="#7cc4ba" ${S}/>` +
    `<path d="M190 31 L230 31 L230 120 L120 120 L120 200" fill="none" stroke="${INK}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<rect x="104" y="196" width="32" height="110" rx="14" fill="${AMBER}" ${S}/></g>`;
  const can = `<g transform="translate(250 330)"><ellipse cx="100" cy="30" rx="100" ry="28" fill="#5bb0a5" ${S}/>` +
    `<path d="M0 30 L0 190 Q100 226 200 190 L200 30 Q100 58 0 30 Z" fill="#c3c9cf" ${S}/>` +
    `<path d="M0 80 Q100 108 200 80 L200 150 Q100 178 0 150 Z" fill="${AMBER}" ${S}/>` +
    `<ellipse cx="100" cy="30" rx="80" ry="18" fill="#7cc4ba" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M10 40 q4 40 14 40 q10 0 10 -30" fill="#7cc4ba" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M0 30 Q-30 -60 100 -70 Q230 -60 200 30" fill="none" stroke="${INK}" stroke-width="5"/></g>`;
  const tray = `<g transform="translate(560 470)"><path d="M0 0 L260 0 L230 70 L40 70 Z" fill="#9aa3ad" ${S}/><path d="M20 12 L150 12 L140 52 L46 52 Z" fill="#7cc4ba" stroke="${INK}" stroke-width="4"/>` +
    [170, 195, 220].map((x) => `<path d="M${x} 10 l-14 50" stroke="${INK}" stroke-width="3" opacity=".5"/>`).join('') + `</g>`;
  return wrap('#fff1c9',
    `<ellipse cx="600" cy="575" rx="520" ry="22" fill="${INK}" opacity=".08"/>` + wall + can + tray + roller);
}

function concrete() {
  // a fresh slab inside wooden forms with a bull float, a stack of premix bags and a wheelbarrow of wet concrete
  const r = rand(43);
  let speckle = '';
  for (let i = 0; i < 60; i++) {
    const x = 250 + r() * 560, y = 345 + r() * 120;
    speckle += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2 + r() * 3).toFixed(1)}" fill="${INK}" opacity=".14"/>`;
  }
  const slab = `<path d="M200 330 L860 330 L940 480 L120 480 Z" fill="#c3c9cf" ${S}/>` +
    `<path d="M120 480 L940 480 L940 510 L120 510 Z" fill="#d9a066" ${S}/><path d="M200 330 L860 330 L860 312 L200 312 Z" fill="#e3b27c" ${S}/>` +
    `<path d="M200 312 L120 480 L104 480 L186 312 Z" fill="#e3b27c" ${S}/><path d="M860 312 L940 480 L956 480 L874 312 Z" fill="#e3b27c" ${S}/>` +
    speckle + `<path d="M300 380 Q420 360 540 380 M480 430 Q620 410 760 430" fill="none" stroke="#fff" stroke-width="6" opacity=".6" stroke-linecap="round"/>`;
  const flt = `<g transform="translate(520 360) rotate(-8)"><rect x="-90" y="0" width="180" height="26" rx="8" fill="#9aa3ad" ${S}/><path d="M0 0 L130 -230" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M0 0 L130 -230" stroke="${AMBER}" stroke-width="4" stroke-linecap="round"/></g>`;
  const bag = (x: number, y: number) => `<g transform="translate(${x} ${y})"><path d="M0 14 Q0 0 14 0 L156 0 Q170 0 170 14 L174 64 Q174 78 160 78 L10 78 Q-4 78 -4 64 Z" fill="#fff" ${S}/><rect x="0" y="26" width="170" height="26" fill="${AMBER}" stroke="${INK}" stroke-width="4"/><circle cx="85" cy="39" r="7" fill="${INK}"/></g>`;
  const bags = bag(985, 432) + bag(995, 356) + bag(980, 280);
  const barrow = `<g transform="translate(170 96)"><path d="M0 40 L230 40 L190 130 L40 130 Z" fill="${BLUE}" ${S}/><path d="M10 40 Q115 0 220 40 Z" fill="#9aa3ad" ${S}/>` +
    `<circle cx="70" cy="160" r="30" fill="${INK}"/><circle cx="70" cy="160" r="12" fill="#c3c9cf"/><path d="M190 130 L260 160 M40 130 L20 170" stroke="${INK}" stroke-width="9" stroke-linecap="round"/></g>`;
  return wrap('#e4ecf7',
    `<ellipse cx="560" cy="560" rx="520" ry="26" fill="${INK}" opacity=".08"/>` + slab + flt + bags + barrow);
}

function refrigerator() {
  const flake = (x: number, y: number, r: number) => [0, 60, 120].map((a) => { const t = (a * Math.PI) / 180, dx = Math.cos(t) * r, dy = Math.sin(t) * r; return `<path d="M${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)} L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`; }).join('');
  return wrap('#dff1ec',
    `<ellipse cx="560" cy="575" rx="260" ry="20" fill="${INK}" opacity=".08"/>` +
    `<rect x="420" y="70" width="280" height="495" rx="30" fill="#fff" ${S}/>` +
    `<path d="M420 235 L700 235" ${S}/>` +
    `<rect x="455" y="110" width="14" height="90" rx="7" fill="${INK}"/><rect x="455" y="270" width="14" height="140" rx="7" fill="${INK}"/>` +
    `<rect x="560" y="120" width="100" height="70" rx="12" fill="#e8efff" stroke="${INK}" stroke-width="4"/>` + flake(610, 155, 22) +
    `<rect x="440" y="560" width="30" height="14" rx="4" fill="${INK}"/><rect x="650" y="560" width="30" height="14" rx="4" fill="${INK}"/>` +
    // open-door glimpse: shelf contents on the right
    `<path d="M700 235 L860 270 L860 540 L700 565 Z" fill="${CREAM}" ${S}/>` +
    `<path d="M715 330 L845 320 M715 430 L845 425" stroke="${INK}" stroke-width="5" opacity=".35"/>` +
    `<rect x="735" y="275" width="26" height="48" rx="8" fill="${AMBER}" stroke="${INK}" stroke-width="4"/><rect x="775" y="285" width="44" height="34" rx="8" fill="#9ad4c2" stroke="${INK}" stroke-width="4"/>` +
    `<circle cx="750" cy="405" r="18" fill="#ff8a65" stroke="${INK}" stroke-width="4"/><rect x="785" y="378" width="40" height="44" rx="6" fill="#fff" stroke="${INK}" stroke-width="4"/>` +
    // plug and cord
    `<path d="M420 500 Q330 520 300 470 Q270 420 230 430" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
    `<rect x="190" y="410" width="44" height="40" rx="8" fill="${AMBER}" ${S}/><path d="M190 420 L170 420 M190 440 L170 440" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
    // energy meter / coin
    `<circle cx="260" cy="250" r="70" fill="${AMBER}" ${S}/><circle cx="260" cy="250" r="46" fill="none" stroke="${INK}" stroke-width="5" opacity=".35"/>` +
    `<path d="M1000 210 L960 300 L995 300 L975 390 L1050 270 L1012 270 L1035 210 Z" fill="${AMBER}" ${S}/>` +
    flake(960, 470, 26) + flake(320, 120, 16));
}

function tv() {
  return wrap('#e6e9ff',
    `<ellipse cx="600" cy="560" rx="300" ry="20" fill="${INK}" opacity=".08"/>` +
    // stand / console
    `<rect x="330" y="470" width="540" height="80" rx="16" fill="#c9b18f" ${S}/><path d="M600 480 L600 540" ${S}/>` +
    `<circle cx="580" cy="510" r="6" fill="${INK}"/><circle cx="620" cy="510" r="6" fill="${INK}"/>` +
    // TV
    `<path d="M560 440 L540 470 M640 440 L660 470" ${S}/>` +
    `<rect x="300" y="110" width="600" height="335" rx="22" fill="${INK}" ${S}/>` +
    `<rect x="322" y="130" width="556" height="292" rx="10" fill="#8fc6ff"/>` +
    // landscape scene on screen
    `<circle cx="760" cy="200" r="34" fill="${AMBER}"/>` +
    `<path d="M322 360 L430 260 L520 330 L620 230 L760 350 L878 290 L878 422 L322 422 Z" fill="#6fbf8f"/>` +
    `<path d="M322 395 Q500 360 650 395 T878 385 L878 422 L322 422 Z" fill="#3f9a6a"/>` +
    `<path d="M440 175 q15 -15 30 0 q15 -15 30 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` +
    // remote
    `<rect x="900" y="470" width="44" height="120" rx="16" fill="#fff" ${S} transform="rotate(-18 922 530)"/>` +
    `<circle cx="915" cy="495" r="8" fill="#ff8a65" transform="rotate(-18 922 530)"/>` +
    // plug and cord
    `<path d="M330 520 Q250 540 230 490 Q210 440 170 450" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
    `<rect x="130" y="430" width="44" height="40" rx="8" fill="${AMBER}" ${S}/><path d="M130 440 L110 440 M130 460 L110 460" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
    // coin and bolt
    `<circle cx="180" cy="270" r="66" fill="${AMBER}" ${S}/><circle cx="180" cy="270" r="42" fill="none" stroke="${INK}" stroke-width="5" opacity=".35"/>` +
    `<path d="M1040 150 L1000 240 L1035 240 L1015 330 L1090 210 L1052 210 L1075 150 Z" fill="${AMBER}" ${S}/>`);
}

function ceilingFan() {
  const blade = (rot: number) =>
    `<g transform="rotate(${rot} 600 250)"><path d="M620 238 L640 232 Q840 205 900 236 Q905 258 880 268 Q760 290 640 270 L620 262 Z" fill="#c9a27a" ${S} vector-effect="non-scaling-stroke"/><path d="M660 250 Q760 244 860 246" fill="none" stroke="${INK}" stroke-width="3" opacity=".25"/></g>`;
  return wrap('#d8f1ef',
    // ceiling
    `<rect x="0" y="0" width="1200" height="60" fill="#fff" opacity=".7"/><path d="M0 60 L1200 60" stroke="${INK}" stroke-width="6"/>` +
    // downrod and canopy
    `<path d="M560 60 L640 60 L625 90 L575 90 Z" fill="#fff" ${S}/><rect x="591" y="88" width="18" height="120" fill="#fff" ${S}/>` +
    // blades (foreshortened ellipse layout)
    `<g transform="translate(600 250) scale(1 0.32) translate(-600 -250)">` + blade(20) + blade(110) + blade(200) + blade(290) + `</g>` +
    // motor housing
    `<ellipse cx="600" cy="250" rx="95" ry="42" fill="#fff" ${S}/><rect x="520" y="225" width="160" height="30" fill="#fff"/><path d="M505 250 L505 232 Q600 196 695 232 L695 250" fill="#fff" ${S}/>` +
    // light kit
    `<path d="M560 290 L640 290 L620 330 L580 330 Z" fill="#fff" ${S}/><circle cx="600" cy="352" r="30" fill="#fff4c2" ${S}/>` +
    `<circle cx="600" cy="352" r="70" fill="${AMBER}" opacity=".18"/>` +
    // pull chain
    `<path d="M650 285 L650 360" stroke="${INK}" stroke-width="4" stroke-dasharray="4 6"/><circle cx="650" cy="368" r="8" fill="${AMBER}" ${S}/>` +
    // airflow lines
    `<path d="M430 420 q20 30 0 60 q-20 30 0 60" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" opacity=".7"/>` +
    `<path d="M600 430 q20 30 0 60 q-20 30 0 60" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" opacity=".7"/>` +
    `<path d="M770 420 q20 30 0 60 q-20 30 0 60" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" opacity=".7"/>` +
    // plug, coin and bolt
    `<rect x="150" y="440" width="54" height="48" rx="10" fill="${AMBER}" ${S}/><path d="M150 452 L124 452 M150 476 L124 476" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M204 464 Q260 470 280 520" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="180" cy="270" r="66" fill="${AMBER}" ${S}/><circle cx="180" cy="270" r="42" fill="none" stroke="${INK}" stroke-width="5" opacity=".35"/>` +
    `<path d="M1040 170 L1000 260 L1035 260 L1015 350 L1090 230 L1052 230 L1075 170 Z" fill="${AMBER}" ${S}/>`);
}

function washingMachine() {
  const bubbles = [[540, 330, 16], [575, 300, 10], [650, 320, 13], [620, 285, 7], [690, 350, 9], [515, 380, 8]]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3" opacity=".9"/>`).join('');
  return wrap('#d9ecff',
    `<ellipse cx="600" cy="565" rx="300" ry="22" fill="${INK}" opacity=".08"/>` +
    // body and control panel
    `<rect x="390" y="100" width="420" height="450" rx="36" fill="#fff" ${S}/><line x1="390" y1="190" x2="810" y2="190" ${S}/>` +
    `<rect x="420" y="128" width="120" height="36" rx="10" fill="${CREAM}" ${S}/><circle cx="740" cy="146" r="24" fill="#fff" ${S}/><path d="M740 146 L752 130" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
    `<circle cx="580" cy="146" r="8" fill="${BLUE}"/><circle cx="610" cy="146" r="8" fill="${AMBER}"/><circle cx="640" cy="146" r="8" fill="${INK}" opacity=".25"/>` +
    // door and drum with water
    `<circle cx="600" cy="365" r="140" fill="#e9eef6" stroke="${INK}" stroke-width="8"/>` +
    `<clipPath id="wmdrum"><circle cx="600" cy="365" r="108"/></clipPath><circle cx="600" cy="365" r="108" fill="#f4f7fb" stroke="${INK}" stroke-width="5"/>` +
    `<g clip-path="url(#wmdrum)"><path d="M480 365 Q520 340 560 365 T640 365 T720 365 L720 480 L480 480 Z" fill="${BLUE}" opacity=".75"/>` +
    `<path d="M520 420 Q560 380 610 405 Q650 425 690 400 L700 480 L510 480 Z" fill="#ffb3c7" stroke="${INK}" stroke-width="4"/></g>` +
    bubbles + `<path d="M520 300 Q560 265 600 262" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/>` +
    // thermometer (cold wash)
    `<rect x="935" y="200" width="44" height="220" rx="22" fill="#fff" ${S}/><circle cx="957" cy="440" r="38" fill="${BLUE}" ${S}/><rect x="947" y="330" width="20" height="100" fill="${BLUE}"/>` +
    [250, 290, 330, 370].map((y) => `<path d="M979 ${y} L1000 ${y}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`).join('') +
    // detergent bottle, coin and bolt
    `<path d="M200 330 L200 300 Q200 280 222 280 L262 280 L262 250 L292 250 L292 280 Q320 280 320 310 L320 520 Q320 540 300 540 L220 540 Q200 540 200 520 Z" fill="${AMBER}" ${S}/><rect x="222" y="380" width="76" height="90" rx="12" fill="#fff" ${S}/>` +
    `<circle cx="257" cy="425" r="20" fill="${BLUE}" opacity=".6"/>` +
    `<circle cx="180" cy="170" r="58" fill="${AMBER}" ${S}/><circle cx="180" cy="170" r="36" fill="none" stroke="${INK}" stroke-width="5" opacity=".35"/>` +
    `<path d="M1030 520 L1000 590 L1028 590 L1012 640 L1070 560 L1040 560 L1058 520 Z" fill="${AMBER}" ${S} transform="translate(0 -80)"/>`);
}

function freezer() {
  const flake = (x: number, y: number, r: number) => [0, 60, 120].map((a) => { const t = (a * Math.PI) / 180, dx = Math.cos(t) * r, dy = Math.sin(t) * r; return `<path d="M${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)} L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`; }).join('');
  const packs = [[470, 330, 90, 50, '#9ad4c2'], [575, 320, 70, 60, AMBER], [660, 335, 100, 45, '#ff8a65'], [760, 325, 60, 55, '#fff']]
    .map(([x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" stroke="${INK}" stroke-width="4"/>`).join('');
  return wrap('#e3eefc',
    `<ellipse cx="620" cy="560" rx="330" ry="22" fill="${INK}" opacity=".08"/>` +
    // open lid, tilted back
    `<path d="M430 300 L470 110 L830 110 L850 300 Z" fill="#fff" ${S}/><path d="M480 135 L820 135 L835 280 L455 280 Z" fill="#e8efff" stroke="${INK}" stroke-width="4"/>` +
    // body
    `<rect x="410" y="300" width="460" height="250" rx="26" fill="#fff" ${S}/>` +
    `<clipPath id="fzbox"><rect x="440" y="300" width="400" height="90"/></clipPath><rect x="440" y="300" width="400" height="90" fill="#cfe0f7" stroke="${INK}" stroke-width="4"/>` +
    `<g clip-path="url(#fzbox)">${packs}</g>` +
    `<path d="M440 390 L840 390" ${S}/>` +
    `<rect x="470" y="430" width="70" height="26" rx="8" fill="${CREAM}" stroke="${INK}" stroke-width="4"/><circle cx="800" cy="443" r="9" fill="${BLUE}"/>` +
    `<rect x="440" y="545" width="34" height="14" rx="4" fill="${INK}"/><rect x="806" y="545" width="34" height="14" rx="4" fill="${INK}"/>` +
    // cold mist above
    `<path d="M520 270 Q540 240 520 210 M640 260 Q660 225 640 190 M760 270 Q780 240 760 210" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round" opacity=".55"/>` +
    // thermometer (cold)
    `<rect x="975" y="190" width="44" height="210" rx="22" fill="#fff" ${S}/><circle cx="997" cy="420" r="38" fill="${BLUE}" ${S}/><rect x="987" y="350" width="20" height="60" fill="${BLUE}"/>` +
    [230, 270, 310, 350].map((y) => `<path d="M1019 ${y} L1040 ${y}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`).join('') +
    // plug and cord
    `<path d="M410 500 Q330 520 300 470 Q270 420 230 430" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
    `<rect x="190" y="410" width="44" height="40" rx="8" fill="${AMBER}" ${S}/><path d="M190 420 L170 420 M190 440 L170 440" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
    // coin and bolt
    `<circle cx="270" cy="250" r="70" fill="${AMBER}" ${S}/><circle cx="270" cy="250" r="46" fill="none" stroke="${INK}" stroke-width="5" opacity=".35"/>` +
    `<path d="M1070 470 L1040 540 L1068 540 L1052 590 L1110 510 L1080 510 L1098 470 Z" fill="${AMBER}" ${S} transform="translate(-20 -20)"/>` +
    flake(930, 120, 24) + flake(350, 110, 16) + flake(930, 520, 18));
}

function bmr() {
  return wrap('#ffe6d6',
    `<ellipse cx="560" cy="565" rx="420" ry="22" fill="${INK}" opacity=".08"/>` +
    // bed frame and mattress
    `<rect x="200" y="250" width="40" height="300" rx="14" fill="#b47b52" ${S}/><rect x="860" y="360" width="36" height="190" rx="14" fill="#b47b52" ${S}/>` +
    `<rect x="230" y="420" width="640" height="70" rx="20" fill="#fff" ${S}/>` +
    `<rect x="240" y="490" width="620" height="26" rx="8" fill="#b47b52" ${S}/>` +
    // pillow and sleeping head
    `<rect x="255" y="350" width="150" height="70" rx="34" fill="${CREAM}" ${S}/>` +
    `<circle cx="345" cy="350" r="52" fill="#f2c9a5" ${S}/>` +
    `<path d="M318 352 q12 10 24 0 M358 352 q12 10 24 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M300 318 q40 -46 92 -6" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>` +
    // blanket
    `<path d="M395 330 Q560 300 850 360 L860 430 L390 430 Z" fill="${BLUE}" ${S}/>` +
    `<path d="M470 340 L470 430 M600 330 L600 430 M730 345 L730 430" stroke="#fff" stroke-width="5" opacity=".5"/>` +
    // breath curves
    `<path d="M410 290 q20 -14 40 0 M430 255 q24 -16 48 0 M450 220 q28 -18 56 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".35"/>` +
    // heart monitor
    `<rect x="640" y="90" width="300" height="170" rx="22" fill="#fff" ${S}/>` +
    `<rect x="664" y="114" width="252" height="122" rx="10" fill="${INK}"/>` +
    `<path d="M676 180 L730 180 L746 150 L764 214 L782 128 L800 196 L812 180 L904 180" fill="none" stroke="#6ee7a8" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<path d="M790 260 L790 300" stroke="${INK}" stroke-width="10"/>` +
    // heart
    `<path d="M1010 330 C1010 290 1060 285 1070 318 C1080 285 1130 290 1130 330 C1130 370 1070 400 1070 420 C1070 400 1010 370 1010 330 Z" fill="#ff6b6b" ${S}/>` +
    // flame (energy burned) in coin
    `<circle cx="1000" cy="500" r="62" fill="${AMBER}" ${S}/>` +
    `<path d="M1000 452 C1030 485 1036 505 1026 526 C1018 542 982 542 974 526 C966 508 980 490 990 478 C992 494 1002 498 1006 490 C1010 478 1004 466 1000 452 Z" fill="#ff8a3d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    // slippers
    `<ellipse cx="560" cy="545" rx="44" ry="16" fill="${AMBER}" ${S}/><ellipse cx="650" cy="545" rx="44" ry="16" fill="${AMBER}" ${S}/>`);
}

function macros() {
  // a plate split into three portions (protein, carbs, fat) beside a kitchen scale and a fork
  const grains = Array.from({ length: 22 }, (_, i) => {
    const a = (i * 137.5) % 360, d = 8 + ((i * 29) % 52);
    const x = 560 + Math.cos((a * Math.PI) / 180) * d * 0.9 - 70, y = 360 + Math.sin((a * Math.PI) / 180) * d * 0.6 + 50;
    return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="9" ry="4" fill="#fff" stroke="${INK}" stroke-width="2" transform="rotate(${a.toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
  }).join('');
  return wrap('#e8e1ff',
    `<ellipse cx="600" cy="560" rx="460" ry="22" fill="${INK}" opacity=".08"/>` +
    // plate
    `<ellipse cx="560" cy="380" rx="250" ry="170" fill="#fff" ${S}/><ellipse cx="560" cy="380" rx="200" ry="132" fill="${CREAM}" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M560 248 L560 380 L380 430 M560 380 L735 435" fill="none" stroke="${INK}" stroke-width="4" opacity=".35"/>` +
    // carbs: rice mound (bottom left)
    `<path d="M410 430 Q440 360 520 372 Q570 380 560 450 Q500 482 430 466 Z" fill="#f3ead6" stroke="${INK}" stroke-width="5"/>` + grains +
    // protein: grilled fillet (top)
    `<path d="M440 320 Q470 270 560 276 Q650 270 690 318 Q640 352 560 344 Q480 352 440 320 Z" fill="#d9894f" ${S}/>` +
    `<path d="M480 300 L520 330 M530 292 L570 326 M585 292 L625 326 M635 298 L665 322" stroke="${INK}" stroke-width="5" opacity=".45" stroke-linecap="round"/>` +
    // fat: avocado half (bottom right)
    `<g transform="translate(650 420) rotate(-20)"><path d="M0 -60 C40 -60 56 -10 50 26 C44 60 -44 60 -50 26 C-56 -10 -40 -60 0 -60 Z" fill="#6ab04c" ${S}/><path d="M0 -44 C28 -44 40 -8 36 20 C32 46 -32 46 -36 20 C-40 -8 -28 -44 0 -44 Z" fill="#d8f0a0"/><circle cx="0" cy="12" r="20" fill="#8a5a3b" stroke="${INK}" stroke-width="4"/></g>` +
    // fork
    `<g transform="translate(250 230)"><rect x="-8" y="70" width="16" height="230" rx="8" fill="#c7ced8" ${S}/><path d="M-26 0 L-26 60 Q-26 86 0 86 Q26 86 26 60 L26 0" fill="none" ${S}/><path d="M-9 0 L-9 60 M9 0 L9 60" ${S}/></g>` +
    // kitchen scale
    `<g transform="translate(870 300)"><rect x="0" y="150" width="210" height="100" rx="24" fill="#fff" ${S}/><rect x="40" y="176" width="130" height="44" rx="10" fill="${INK}"/><rect x="56" y="190" width="70" height="16" rx="5" fill="#6ee7a8"/><circle cx="148" cy="198" r="8" fill="${AMBER}"/>` +
    `<path d="M20 150 L190 150 L170 120 L40 120 Z" fill="#c7ced8" ${S}/><path d="M105 42 C80 22 46 34 48 72 C50 104 80 124 105 112 C130 124 160 104 162 72 C164 34 130 22 105 42 Z" fill="#ff6b6b" ${S}/><path d="M105 42 q4 -22 18 -30" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M110 30 q24 -20 40 0 q-22 12 -40 0z" fill="#6ab04c" stroke="${INK}" stroke-width="4"/></g>`);
}

function oneRepMax() {
  // a loaded barbell on a lifting platform, with a chalk bowl, a pair of dumbbells, a rep tally card and a rising strength arrow
  const plate = (x: number, h: number, fill: string) =>
    `<rect x="${x}" y="${300 - h / 2}" width="30" height="${h}" rx="10" fill="${fill}" ${S}/>`;
  const side = (dir: 1 | -1, base: number) =>
    plate(base, 230, '#ff6b6b') + plate(base + dir * 34, 190, BLUE) + plate(base + dir * 68, 140, AMBER);
  const db = (x: number, y: number) =>
    `<g transform="translate(${x} ${y})"><rect x="0" y="12" width="90" height="12" rx="6" fill="#c7ced8" ${S}/><rect x="-14" y="-4" width="24" height="44" rx="8" fill="${INK}"/><rect x="80" y="-4" width="24" height="44" rx="8" fill="${INK}"/></g>`;
  return wrap('#ffe7cf',
    `<ellipse cx="600" cy="540" rx="480" ry="26" fill="${INK}" opacity=".08"/>` +
    // wooden platform
    `<path d="M170 470 L1030 470 L1080 530 L120 530 Z" fill="#d9a06b" ${S}/><path d="M440 470 L410 530 M760 470 L790 530" stroke="${INK}" stroke-width="5" opacity=".35"/>` +
    `<path d="M440 470 L760 470 L790 530 L410 530 Z" fill="#c78a55" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    // barbell (sleeve + shaft)
    `<rect x="160" y="290" width="880" height="20" rx="10" fill="#c7ced8" ${S}/>` +
    `<path d="M520 290 L520 310 M540 290 L540 310 M660 290 L660 310 M680 290 L680 310" stroke="${INK}" stroke-width="3" opacity=".35"/>` +
    `<rect x="300" y="276" width="18" height="48" rx="6" fill="${INK}"/><rect x="882" y="276" width="18" height="48" rx="6" fill="${INK}"/>` +
    side(-1, 258) + side(1, 912) +
    // stands under the plates (bar resting on the floor blocks)
    `<rect x="230" y="415" width="120" height="55" rx="8" fill="#fff" ${S}/><rect x="850" y="415" width="120" height="55" rx="8" fill="#fff" ${S}/>` +
    // chalk bowl
    `<path d="M480 420 L720 420 Q710 468 600 468 Q490 468 480 420 Z" fill="#fff" ${S}/><path d="M500 420 Q560 398 620 412 Q680 398 700 420" fill="#f2f4f7" stroke="${INK}" stroke-width="4"/>` +
    // dumbbells on the right
    db(930, 482) +
    // rep tally card (five marks)
    `<g transform="translate(400 70) rotate(-6)"><rect x="0" y="0" width="190" height="130" rx="16" fill="#fff" ${S}/>` +
    `<path d="M36 34 L36 98 M64 34 L64 98 M92 34 L92 98 M120 34 L120 98 M24 88 L136 42" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle cx="160" cy="66" r="12" fill="${AMBER}" stroke="${INK}" stroke-width="4"/></g>` +
    // rising arrow (strength)
    `<path d="M650 200 L720 150 L770 168 L840 96" fill="none" stroke="#6ab04c" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M802 88 L852 84 L846 134 Z" fill="#6ab04c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`);
}

function protein() {
  // a shaker bottle, a carton of eggs, a salmon fillet on a board and a bowl of lentils
  const r = rand(23);
  const lentils = Array.from({ length: 34 }, () => {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 1;
    const x = 840 + Math.cos(a) * d * 108, y = 392 + Math.sin(a) * d * 26;
    return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="8" ry="5" fill="${r() > 0.5 ? '#d9894f' : '#b8652f'}" stroke="${INK}" stroke-width="2"/>`;
  }).join('');
  const egg = (x: number, y: number) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="38" fill="#fff4e0" ${S}/><ellipse cx="${x - 9}" cy="${y - 12}" rx="7" ry="11" fill="#fff" opacity=".9"/>`;
  return wrap('#dff3ea',
    `<ellipse cx="600" cy="560" rx="470" ry="22" fill="${INK}" opacity=".08"/>` +
    // shaker bottle (left)
    `<g transform="translate(170 150)"><rect x="18" y="0" width="104" height="44" rx="12" fill="${BLUE}" ${S}/><rect x="56" y="-26" width="28" height="30" rx="8" fill="${BLUE}" ${S}/>` +
    `<path d="M0 50 L140 50 L128 400 Q126 412 112 412 L28 412 Q14 412 12 400 Z" fill="#fff" ${S}/><path d="M7 230 L133 230 L128 400 Q126 412 112 412 L28 412 Q14 412 12 400 Z" fill="#f3ead6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M24 110 L44 110 M24 160 L44 160 M24 210 L44 210" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".45"/></g>` +
    // egg carton (back middle)
    `<g transform="translate(400 160)"><path d="M0 120 L330 120 L310 200 L20 200 Z" fill="#c9b79c" ${S}/>` +
    egg(60, 100) + egg(130, 96) + egg(200, 100) + egg(270, 96) +
    `<path d="M-6 120 L336 120" ${S}/></g>` +
    // salmon fillet on a cutting board
    `<g transform="translate(420 380)"><rect x="0" y="40" width="330" height="110" rx="26" fill="#d9a066" ${S}/><circle cx="300" cy="95" r="10" fill="none" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M40 90 Q70 40 170 46 Q250 48 270 86 Q250 128 160 128 Q70 132 40 90 Z" fill="#ff8a65" ${S}/>` +
    `<path d="M90 62 Q110 90 92 120 M135 54 Q155 88 138 126 M180 52 Q200 88 184 126 M225 60 Q242 88 228 118" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/></g>` +
    // powder scoop
    `<g transform="translate(300 480)"><path d="M0 0 L90 0 Q90 60 45 60 Q0 60 0 0 Z" fill="#fff" ${S}/><path d="M-6 0 Q45 -26 96 0" fill="#f3ead6" stroke="${INK}" stroke-width="5"/><rect x="88" y="14" width="80" height="16" rx="8" fill="#fff" ${S}/></g>` +
    // bowl of lentils (right)
    `<g><ellipse cx="840" cy="392" rx="130" ry="36" fill="#8a5a3b" ${S}/>${lentils}` +
    `<path d="M710 392 Q720 500 840 506 Q960 500 970 392" fill="#fff" ${S}/><path d="M760 470 L920 470" stroke="${INK}" stroke-width="4" opacity=".2"/></g>` +
    // spoon
    `<g transform="translate(960 250) rotate(30)"><ellipse cx="0" cy="0" rx="26" ry="36" fill="#c7ced8" ${S}/><rect x="-8" y="34" width="16" height="140" rx="8" fill="#c7ced8" ${S}/></g>`);
}

function bmi() {
  // a bathroom scale in front of a wall height chart, with a tape measure, a heart and a balance of two weights
  const ticks = Array.from({ length: 15 }, (_, i) => {
    const y = 110 + i * 26;
    return `<path d="M246 ${y} L${i % 2 ? 266 : 284} ${y}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  }).join('');
  const dial = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI * (1.1 + i * 0.1), x1 = 600 + Math.cos(a) * 62, y1 = 418 + Math.sin(a) * 62, x2 = 600 + Math.cos(a) * 76, y2 = 418 + Math.sin(a) * 76;
    return `<path d="M${x1.toFixed(0)} ${y1.toFixed(0)} L${x2.toFixed(0)} ${y2.toFixed(0)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  }).join('');
  return wrap('#e4e9ff',
    `<ellipse cx="600" cy="548" rx="480" ry="24" fill="${INK}" opacity=".08"/>` +
    // wall height chart (left)
    `<rect x="210" y="90" width="110" height="420" rx="16" fill="#fff" ${S}/>` + ticks +
    `<rect x="210" y="226" width="110" height="130" fill="#bfe8c9" opacity=".8"/><rect x="210" y="90" width="110" height="420" rx="16" fill="none" ${S}/>` +
    // head-board slider
    `<rect x="190" y="200" width="190" height="24" rx="8" fill="${AMBER}" ${S}/>` +
    // bathroom scale (centre)
    `<rect x="430" y="380" width="340" height="140" rx="40" fill="#fff" ${S}/>` +
    `<path d="M524 418 A76 76 0 0 1 676 418 Z" fill="#f2f4f7" ${S}/>` + dial +
    `<path d="M548 418 A52 52 0 0 1 572 374" fill="none" stroke="#9cc8ff" stroke-width="12"/><path d="M572 374 A52 52 0 0 1 630 372" fill="none" stroke="#6ab04c" stroke-width="12"/><path d="M630 372 A52 52 0 0 1 652 418" fill="none" stroke="#ff6b6b" stroke-width="12"/>` +
    `<path d="M600 418 L622 372" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="600" cy="418" r="9" fill="${INK}"/>` +
    `<ellipse cx="520" cy="478" rx="44" ry="18" fill="#e4e9ff" stroke="${INK}" stroke-width="4"/><ellipse cx="680" cy="478" rx="44" ry="18" fill="#e4e9ff" stroke="${INK}" stroke-width="4"/>` +
    // tape measure (front left)
    `<g transform="translate(300 470)"><circle cx="0" cy="0" r="46" fill="${AMBER}" ${S}/><circle cx="0" cy="0" r="14" fill="#fff" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M40 22 L150 30 L148 52 L36 44 Z" fill="#ffe08a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M62 28 L61 38 M84 30 L83 40 M106 31 L105 41 M128 33 L127 43" stroke="${INK}" stroke-width="3"/></g>` +
    // heart (upper right)
    `<path d="M880 230 C880 190 830 180 815 212 C800 180 750 190 750 230 C750 270 815 300 815 318 C815 300 880 270 880 230 Z" fill="#ff6b6b" ${S}/>` +
    `<path d="M772 236 L798 236 L808 216 L822 256 L832 236 L858 236" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` +
    // balance with two kettlebell weights (right)
    `<g transform="translate(900 330)"><path d="M70 0 L70 170 M30 170 L110 170" ${S}/><path d="M0 30 L140 30" ${S}/>` +
    `<path d="M0 30 L-14 76 M0 30 L14 76 M140 30 L126 76 M140 30 L154 76" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M-24 76 L24 76 Q20 98 0 98 Q-20 98 -24 76 Z" fill="${BLUE}" ${S}/><path d="M116 76 L164 76 Q160 98 140 98 Q120 98 116 76 Z" fill="${BLUE}" ${S}/>` +
    `<circle cx="70" cy="30" r="10" fill="${AMBER}" stroke="${INK}" stroke-width="5"/></g>`);
}

function markupMargin() {
  // a price tag on a string, a two-part bar (cost + profit) beside a pie with a 40% slice, a coin stack and a calculator
  const coins = Array.from({ length: 5 }, (_, i) => `<ellipse cx="0" cy="${-i * 22}" rx="62" ry="20" fill="${AMBER}" ${S}/><path d="M-62 ${-i * 22} L-62 ${-i * 22 + 14} Q0 ${-i * 22 + 44} 62 ${-i * 22 + 14} L62 ${-i * 22}" fill="#f59e0b" ${S}/>`).join('');
  const keys = Array.from({ length: 12 }, (_, i) => `<rect x="${22 + (i % 3) * 46}" y="${98 + Math.floor(i / 3) * 40}" width="34" height="28" rx="7" fill="${i === 11 ? AMBER : '#f2f4f7'}" stroke="${INK}" stroke-width="4"/>`).join('');
  // pie: 40% slice starting at top
  const a = 2 * Math.PI * 0.4, r = 110, cx = 0, cy = 0;
  const x = cx + r * Math.sin(a), y = cy - r * Math.cos(a);
  return wrap('#ffe9c7',
    `<ellipse cx="600" cy="548" rx="490" ry="24" fill="${INK}" opacity=".08"/>` +
    // stacked bar: cost (blue) + profit (green)
    `<g transform="translate(250 120)"><rect x="0" y="150" width="130" height="270" rx="14" fill="${BLUE}" ${S}/><rect x="0" y="20" width="130" height="130" rx="14" fill="#6ab04c" ${S}/>` +
    `<path d="M160 20 L190 20 L190 150 L160 150" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M-30 20 L-50 20 L-50 420 L-30 420" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" opacity=".45"/></g>` +
    // pie with 40% slice pulled out
    `<g transform="translate(620 250)"><circle cx="0" cy="0" r="${r}" fill="#fff" ${S}/>` +
    `<path d="M0 0 L0 ${-r} A${r} ${r} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Z" fill="#6ab04c" ${S} transform="translate(14 -8)"/></g>` +
    // price tag on a string
    `<g transform="translate(850 110) rotate(14)"><path d="M0 0 L150 0 L150 210 L75 260 L0 210 Z" fill="#fff" ${S} transform="rotate(180 75 130)"/>` +
    `<circle cx="75" cy="40" r="14" fill="#ffe9c7" stroke="${INK}" stroke-width="5"/><rect x="30" y="110" width="90" height="16" rx="8" fill="${INK}" opacity=".2"/><rect x="30" y="148" width="60" height="16" rx="8" fill="${INK}" opacity=".2"/>` +
    `<circle cx="75" cy="200" r="22" fill="${AMBER}" stroke="${INK}" stroke-width="5"/></g>` +
    `<path d="M913 160 Q880 90 900 20" fill="none" stroke="${INK}" stroke-width="4"/>` +
    // coin stack
    `<g transform="translate(620 500)">${coins}</g>` +
    // calculator
    `<g transform="translate(860 360) rotate(-8)"><rect x="0" y="0" width="182" height="270" rx="22" fill="${INK}"/><rect x="18" y="20" width="146" height="58" rx="10" fill="#cdeee0"/>${keys}</g>`);
}

function breakEven() {
  // a chart board where a rising cost line (starting at fixed costs) meets a revenue line at an amber dot,
  // loss area shaded red before the crossing and profit area green after, beside a folded T-shirt, a parcel box and coins
  const coins = Array.from({ length: 4 }, (_, i) => `<ellipse cx="0" cy="${-i * 22}" rx="58" ry="19" fill="${AMBER}" ${S}/><path d="M-58 ${-i * 22} L-58 ${-i * 22 + 13} Q0 ${-i * 22 + 42} 58 ${-i * 22 + 13} L58 ${-i * 22}" fill="#f59e0b" ${S}/>`).join('');
  // chart coordinates inside the board: origin (60, 330), x to 560, y up to 40
  const X0 = 60, Y0 = 330, cost = (t: number) => Y0 - 100 - t * 110, rev = (t: number) => Y0 - t * 280;
  const tx = 100 / 170; // crossing where rev = cost: 280t = 100 + 110t
  const px = (t: number) => X0 + t * 500;
  const cx = px(tx), cy = rev(tx);
  return wrap('#e3efff',
    `<ellipse cx="600" cy="552" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    `<g transform="translate(130 110)"><rect x="0" y="0" width="620" height="400" rx="28" fill="#fff" ${S}/>` +
    `<path d="M${X0} ${cost(0)} L${cx.toFixed(1)} ${cy.toFixed(1)} L${X0} ${Y0} Z" fill="#ff6b6b" opacity=".28"/>` +
    `<path d="M${cx.toFixed(1)} ${cy.toFixed(1)} L${px(1)} ${rev(1)} L${px(1)} ${cost(1)} Z" fill="#6ab04c" opacity=".35"/>` +
    `<path d="M${X0} 40 L${X0} ${Y0} L${px(1) + 20} ${Y0}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M${X0} ${cost(0)} L${px(1)} ${cost(1)}" stroke="${BLUE}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M${X0} ${Y0} L${px(1)} ${rev(1)}" stroke="#2f9e44" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M${cx.toFixed(1)} ${cy.toFixed(1)} L${cx.toFixed(1)} ${Y0}" stroke="${INK}" stroke-width="4" stroke-dasharray="10 10" opacity=".5"/>` +
    `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="20" fill="${AMBER}" ${S}/></g>` +
    // folded T-shirt
    `<g transform="translate(830 120)"><path d="M40 0 L90 0 Q110 26 130 0 L180 0 L220 50 L190 82 L170 66 L170 200 L50 200 L50 66 L30 82 L0 50 Z" fill="${AMBER}" ${S}/>` +
    `<path d="M90 0 Q110 26 130 0" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="110" cy="120" r="26" fill="#fff" stroke="${INK}" stroke-width="5"/></g>` +
    // parcel box
    `<g transform="translate(820 360)"><path d="M0 40 L90 0 L180 40 L90 80 Z" fill="#e0b27a" ${S}/><path d="M0 40 L90 80 L90 180 L0 140 Z" fill="#c98d4f" ${S}/><path d="M180 40 L90 80 L90 180 L180 140 Z" fill="#b47b52" ${S}/>` +
    `<path d="M45 20 L135 60" stroke="#fff" stroke-width="10" opacity=".8"/></g>` +
    `<g transform="translate(1110 520)">${coins}</g>`);
}

function discount() {
  // a big price tag with a drawn percent sign, a pair of scissors cutting a dashed line across a second tag,
  // a shopping bag with tissue paper and a short receipt
  const pct = `<circle cx="-38" cy="-40" r="22" fill="none" stroke="${INK}" stroke-width="12"/><circle cx="38" cy="40" r="22" fill="none" stroke="${INK}" stroke-width="12"/><path d="M48 -62 L-48 62" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  const lines = Array.from({ length: 5 }, (_, i) => `<rect x="22" y="${40 + i * 34}" width="${i === 4 ? 70 : 116 - (i % 2) * 30}" height="12" rx="6" fill="${INK}" opacity="${i === 4 ? 0.55 : 0.2}"/>`).join('');
  return wrap('#ffe3e3',
    `<ellipse cx="600" cy="552" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    // shopping bag
    `<g transform="translate(150 200)"><path d="M70 90 Q70 0 140 0 Q210 0 210 90" fill="none" stroke="${INK}" stroke-width="10"/>` +
    `<path d="M60 120 L60 70 L110 110 L150 60 L190 105 L225 70 L225 120 Z" fill="#cdeee0" ${S}/>` +
    `<path d="M0 90 L280 90 L300 340 L-20 340 Z" fill="${BLUE}" ${S}/><path d="M30 130 L250 130" stroke="#fff" stroke-width="8" opacity=".5" stroke-linecap="round"/></g>` +
    // big price tag with percent sign
    `<g transform="translate(600 300) rotate(-12)"><path d="M-130 -150 L80 -150 L170 0 L80 150 L-130 150 Q-150 150 -150 130 L-150 -130 Q-150 -150 -130 -150 Z" fill="${AMBER}" ${S}/>` +
    `<circle cx="112" cy="0" r="18" fill="#ffe3e3" stroke="${INK}" stroke-width="6"/><g transform="translate(-30 0)">${pct}</g></g>` +
    `<path d="M710 280 Q790 210 830 130" fill="none" stroke="${INK}" stroke-width="5"/>` +
    // receipt
    `<g transform="translate(900 300) rotate(6)"><path d="M0 0 L160 0 L160 230 L140 245 L120 230 L100 245 L80 230 L60 245 L40 230 L20 245 L0 230 Z" fill="#fff" ${S}/>${lines}</g>` +
    // small tag cut by scissors
    `<g transform="translate(860 70) rotate(10)"><rect x="0" y="0" width="190" height="96" rx="16" fill="#fff" ${S}/><path d="M95 -14 L95 110" stroke="${INK}" stroke-width="5" stroke-dasharray="12 10"/><circle cx="26" cy="48" r="10" fill="#ffe3e3" stroke="${INK}" stroke-width="5"/></g>` +
    `<g transform="translate(965 175) rotate(-80)"><path d="M0 0 L90 -14" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M0 0 L90 14" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="-30" cy="-22" r="22" fill="#ff6b6b" ${S}/><circle cx="-30" cy="22" r="22" fill="#ff6b6b" ${S}/><circle cx="0" cy="0" r="6" fill="#fff"/></g>`);
}

function paypalFees() {
  // a laptop showing a generic checkout screen, a globe with a curved transfer arrow, an invoice sheet,
  // a stack of coins and a small coin with a percent sign (no logos, no text)
  const pct = `<circle cx="-12" cy="-12" r="8" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="12" cy="12" r="8" fill="none" stroke="${INK}" stroke-width="5"/><path d="M16 -20 L-16 20" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  const lines = Array.from({ length: 4 }, (_, i) => `<rect x="24" y="${70 + i * 30}" width="${i === 3 ? 60 : 120 - (i % 2) * 34}" height="11" rx="5.5" fill="${INK}" opacity="${i === 3 ? 0.55 : 0.2}"/>`).join('');
  const coins = Array.from({ length: 5 }, (_, i) => `<ellipse cx="0" cy="${-i * 22}" rx="62" ry="20" fill="${i % 2 ? '#ffd48a' : AMBER}" ${S}/>`).join('');
  return wrap('#dcebff',
    `<ellipse cx="600" cy="552" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    // invoice sheet behind the laptop
    `<g transform="translate(130 150) rotate(-8)"><path d="M0 0 L170 0 L200 30 L200 260 L0 260 Z" fill="#fff" ${S}/><path d="M170 0 L170 30 L200 30" fill="none" ${S}/><rect x="24" y="28" width="70" height="22" rx="8" fill="${BLUE}"/>${lines}<rect x="110" y="200" width="66" height="30" rx="10" fill="#6ab04c" ${S}/></g>` +
    // laptop
    `<g transform="translate(360 170)"><rect x="0" y="0" width="420" height="270" rx="22" fill="${INK}"/><rect x="18" y="18" width="384" height="234" rx="10" fill="#fff"/>` +
    `<rect x="44" y="44" width="160" height="100" rx="14" fill="${BLUE}" ${S}/><rect x="62" y="66" width="34" height="24" rx="5" fill="${AMBER}"/><rect x="62" y="110" width="110" height="9" rx="4.5" fill="#fff" opacity=".8"/>` +
    `<rect x="230" y="50" width="146" height="12" rx="6" fill="${INK}" opacity=".2"/><rect x="230" y="78" width="110" height="12" rx="6" fill="${INK}" opacity=".2"/><rect x="230" y="106" width="130" height="12" rx="6" fill="${INK}" opacity=".2"/>` +
    `<rect x="44" y="172" width="332" height="50" rx="25" fill="${AMBER}" ${S}/><path d="M196 197 l14 12 l24 -26" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M-40 270 L460 270 L490 310 Q490 320 478 320 L-58 320 Q-70 320 -70 310 Z" fill="#c3c9cf" ${S}/><rect x="180" y="282" width="60" height="10" rx="5" fill="${INK}" opacity=".3"/></g>` +
    // globe with transfer arrow
    `<g transform="translate(960 190)"><circle cx="0" cy="0" r="92" fill="#cdeee0" ${S}/>` +
    `<path d="M-58 -52 Q-30 -74 -6 -58 Q8 -40 -14 -24 Q-30 -8 -18 14 Q-10 36 -34 52 Q-58 40 -66 14 Q-80 -20 -58 -52 Z" fill="#6ab04c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M24 -40 Q52 -54 70 -30 Q80 -6 62 16 Q44 30 34 10 Q26 -6 14 -14 Q8 -32 24 -40 Z" fill="#6ab04c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    `<ellipse cx="0" cy="0" rx="92" ry="34" fill="none" stroke="${INK}" stroke-width="4" opacity=".35"/><path d="M0 -92 L0 92" stroke="${INK}" stroke-width="4" opacity=".35"/></g>` +
    `<path d="M890 300 Q860 352 808 362" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 18"/><path d="M828 342 L804 362 L830 380" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` +
    // coin stack and percent coin
    `<g transform="translate(960 500)">${coins}</g>` +
    `<g transform="translate(1080 400)"><circle cx="0" cy="0" r="44" fill="#ff6b6b" ${S}/>${pct}</g>`);
}

function stripeFees() {
  // a card terminal with a contactless card hovering above it, a small bank building (ACH), a coin with a
  // percent sign, a stack of coins and a payout arrow (generic shapes, no logos, no text)
  const pct = `<circle cx="-12" cy="-12" r="8" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="12" cy="12" r="8" fill="none" stroke="${INK}" stroke-width="5"/><path d="M16 -20 L-16 20" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  const keys = Array.from({ length: 9 }, (_, i) => `<rect x="${34 + (i % 3) * 52}" y="${190 + Math.floor(i / 3) * 40}" width="40" height="28" rx="8" fill="${i === 8 ? '#6ab04c' : '#fff'}" stroke="${INK}" stroke-width="4"/>`).join('');
  const coins = Array.from({ length: 4 }, (_, i) => `<ellipse cx="0" cy="${-i * 22}" rx="58" ry="19" fill="${i % 2 ? '#ffd48a' : AMBER}" ${S}/>`).join('');
  const cols = Array.from({ length: 4 }, (_, i) => `<rect x="${22 + i * 42}" y="70" width="20" height="96" fill="#fff" stroke="${INK}" stroke-width="5"/>`).join('');
  return wrap('#e7e0ff',
    `<ellipse cx="600" cy="552" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    // bank building
    `<g transform="translate(120 300)"><path d="M0 60 L105 0 L210 60 Z" fill="${AMBER}" ${S}/><rect x="6" y="60" width="198" height="14" fill="#fff" ${S}/>${cols}<rect x="-8" y="166" width="226" height="26" rx="6" fill="#c3c9cf" ${S}/></g>` +
    // card terminal
    `<g transform="translate(470 210)"><rect x="0" y="0" width="226" height="330" rx="34" fill="${INK}"/><rect x="24" y="26" width="178" height="130" rx="14" fill="#cdeee0" stroke="#fff" stroke-width="4"/>` +
    `<path d="M80 96 l24 22 l44 -48" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>${keys}</g>` +
    // contactless card above terminal with waves
    `<g transform="translate(560 70) rotate(-12)"><rect x="0" y="0" width="250" height="156" rx="20" fill="${BLUE}" ${S}/><rect x="28" y="40" width="46" height="34" rx="7" fill="${AMBER}" stroke="${INK}" stroke-width="4"/>` +
    `<rect x="28" y="110" width="150" height="12" rx="6" fill="#fff" opacity=".85"/><rect x="190" y="110" width="34" height="12" rx="6" fill="#fff" opacity=".6"/></g>` +
    `<path d="M520 180 q-22 -26 0 -52 M494 198 q-40 -44 0 -88" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" opacity=".6"/>` +
    // payout arrow towards coins
    `<path d="M740 430 Q820 470 880 452" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 18"/><path d="M858 432 L884 452 L860 474" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<g transform="translate(980 510)">${coins}</g>` +
    `<g transform="translate(1000 250)"><circle cx="0" cy="0" r="52" fill="#ff6b6b" ${S}/>${pct}</g>`);
}

function cmToInches() {
  // a sheet of paper with a folded corner and a ruler laid along its edge, a round tape measure with its tape
  // running out across the scene, and a folded t-shirt (generic shapes, no text or numbers)
  const ruler = Array.from({ length: 23 }, (_, i) => `<path d="M${14 + i * 18} 0 L${14 + i * 18} ${i % 5 === 0 ? 30 : i % 5 === 2 || i % 5 === 3 ? 14 : 20}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('');
  const tapeTicks = Array.from({ length: 24 }, (_, i) => `<path d="M${i * 22} 0 L${i * 22} ${i % 4 === 0 ? 22 : 12}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`).join('');
  const lines = Array.from({ length: 6 }, (_, i) => `<rect x="34" y="${60 + i * 36}" width="${i === 5 ? 90 : 190 - (i % 3) * 36}" height="12" rx="6" fill="${INK}" opacity="${i === 0 ? 0.5 : 0.18}"/>`).join('');
  return wrap('#fff1c9',
    `<ellipse cx="600" cy="556" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    // paper sheet
    `<g transform="translate(150 110) rotate(-6)"><path d="M0 0 L230 0 L280 50 L280 360 L0 360 Z" fill="#fff" ${S}/><path d="M230 0 L230 50 L280 50" fill="none" ${S}/>${lines}<rect x="34" y="290" width="110" height="34" rx="10" fill="${BLUE}" ${S}/></g>` +
    // ruler laid diagonally over the paper edge
    `<g transform="translate(130 470) rotate(-20)"><rect x="0" y="0" width="430" height="64" rx="10" fill="${AMBER}" ${S}/><g transform="translate(0 4)">${ruler}</g></g>` +
    // tape running out from the tape measure
    `<g transform="translate(560 470)"><rect x="0" y="0" width="560" height="44" rx="4" fill="#ffd84d" ${S}/><g transform="translate(14 4)">${tapeTicks}</g><rect x="540" y="-10" width="22" height="64" rx="4" fill="#9aa3ad" ${S}/></g>` +
    // round tape measure case
    `<g transform="translate(560 400)"><circle cx="0" cy="0" r="120" fill="#ff6b6b" ${S}/><circle cx="0" cy="0" r="74" fill="#fff" ${S}/><circle cx="0" cy="0" r="26" fill="${INK}"/>` +
    `<path d="M40 100 L120 100 L120 140 L40 140 Z" fill="#ff6b6b" ${S}/><rect x="-36" y="-150" width="72" height="34" rx="12" fill="${INK}"/></g>` +
    // folded t-shirt
    `<g transform="translate(830 120)"><path d="M70 0 L120 0 Q150 34 180 0 L230 0 L300 60 L260 120 L230 100 L230 260 L70 260 L70 100 L40 120 L0 60 Z" fill="${BLUE}" ${S}/>` +
    `<path d="M120 0 Q150 40 180 0" fill="none" ${S}/><path d="M70 150 L230 150" stroke="#fff" stroke-width="8" opacity=".45" stroke-linecap="round"/><path d="M70 190 L230 190" stroke="#fff" stroke-width="8" opacity=".3" stroke-linecap="round"/></g>`);
}

function fahrenheitCelsius() {
  // a tall glass thermometer with a red bulb and two scales of tick marks, a sun with rays, a cloud,
  // a snowflake and a baking tray of cookies coming out of an oven (generic shapes, no text or numbers)
  const ticksL = Array.from({ length: 13 }, (_, i) => `<path d="M-46 ${i * 26} L${i % 4 === 0 ? -14 : -26} ${i * 26}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('');
  const ticksR = Array.from({ length: 10 }, (_, i) => `<path d="M46 ${i * 34} L${i % 3 === 0 ? 14 : 26} ${i * 34}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('');
  const rays = Array.from({ length: 10 }, (_, i) => { const a = (i * 36 * Math.PI) / 180; return `<path d="M${(Math.cos(a) * 82).toFixed(0)} ${(Math.sin(a) * 82).toFixed(0)} L${(Math.cos(a) * 116).toFixed(0)} ${(Math.sin(a) * 116).toFixed(0)}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`; }).join('');
  const flake = Array.from({ length: 3 }, (_, i) => `<g transform="rotate(${i * 60})"><path d="M0 -62 L0 62" ${S}/><path d="M-16 -46 L0 -30 L16 -46 M-16 46 L0 30 L16 46" fill="none" ${S}/></g>`).join('');
  const cookies = [[40, 34], [120, 30], [200, 36], [80, 78], [160, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="#d9a066" stroke="${INK}" stroke-width="5"/><circle cx="${x - 8}" cy="${y - 6}" r="4" fill="${INK}"/><circle cx="${x + 9}" cy="${y + 4}" r="4" fill="${INK}"/>`).join('');
  return wrap('#ffe3d3',
    `<ellipse cx="600" cy="556" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    // sun and cloud, top left
    `<g transform="translate(260 200)"><circle cx="0" cy="0" r="66" fill="${AMBER}" ${S}/>${rays}</g>` +
    `<path d="M300 300 Q300 250 350 250 Q370 205 425 220 Q470 200 490 250 Q540 252 536 300 Z" fill="#fff" ${S}/>` +
    // snowflake, top right
    `<g transform="translate(930 190)"><circle cx="0" cy="0" r="92" fill="#cfe4ff" ${S}/>${flake}</g>` +
    // thermometer in the middle
    `<g transform="translate(600 70)"><rect x="-46" y="0" width="92" height="380" rx="46" fill="#fff" ${S}/>` +
    `<rect x="-16" y="120" width="32" height="300" rx="16" fill="#ff6b6b"/><circle cx="0" cy="430" r="74" fill="#ff6b6b" ${S}/>` +
    `<circle cx="-22" cy="410" r="14" fill="#fff" opacity=".55"/><g transform="translate(0 40)">${ticksL}${ticksR}</g></g>` +
    // oven door and tray of cookies, bottom right
    `<g transform="translate(820 360)"><rect x="0" y="0" width="300" height="170" rx="18" fill="#9aa3ad" ${S}/><rect x="26" y="24" width="248" height="96" rx="12" fill="${INK}" opacity=".8"/>` +
    `<rect x="40" y="138" width="220" height="14" rx="7" fill="#fff" ${S}/></g>` +
    `<g transform="translate(150 410)"><rect x="-10" y="0" width="260" height="110" rx="14" fill="${BLUE}" ${S}/>${cookies}</g>`);
}

function kgToLbs() {
  // a rolling suitcase with a luggage tag and a hand-held luggage scale hooked to its handle, a bathroom scale
  // with a round dial, and a barbell plate with a dumbbell (generic shapes, no text or numbers)
  const dialTicks = Array.from({ length: 11 }, (_, i) => { const a = ((200 + i * 14) * Math.PI) / 180; return `<path d="M${(Math.cos(a) * 52).toFixed(0)} ${(Math.sin(a) * 52).toFixed(0)} L${(Math.cos(a) * (i % 5 === 0 ? 34 : 42)).toFixed(0)} ${(Math.sin(a) * (i % 5 === 0 ? 34 : 42)).toFixed(0)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; }).join('');
  const holes = [0, 72, 144, 216, 288].map((d) => { const a = (d * Math.PI) / 180; return `<circle cx="${(Math.cos(a) * 60).toFixed(0)}" cy="${(Math.sin(a) * 60).toFixed(0)}" r="13" fill="#4a5568" stroke="#fff" stroke-width="3" opacity=".9"/>`; }).join('');
  return wrap('#e3f0da',
    `<ellipse cx="600" cy="556" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    // suitcase on wheels, centre left
    `<g transform="translate(250 170)"><path d="M90 -70 L90 0 M190 -70 L190 0" ${S}/><rect x="74" y="-92" width="132" height="30" rx="12" fill="${INK}"/>` +
    `<rect x="0" y="0" width="280" height="340" rx="34" fill="${BLUE}" ${S}/><path d="M70 30 L70 310 M140 30 L140 310 M210 30 L210 310" stroke="#fff" stroke-width="8" opacity=".35" stroke-linecap="round"/>` +
    `<circle cx="50" cy="362" r="22" fill="${INK}"/><circle cx="230" cy="362" r="22" fill="${INK}"/>` +
    // luggage tag hanging from the side
    `<path d="M280 70 Q320 80 330 120" fill="none" stroke="${INK}" stroke-width="5"/><g transform="translate(300 120) rotate(12)"><path d="M0 14 L14 0 L70 0 L70 100 L0 100 Z" fill="${AMBER}" ${S}/><circle cx="22" cy="20" r="7" fill="#fff" ${S}/><rect x="14" y="48" width="42" height="10" rx="5" fill="${INK}" opacity=".3"/><rect x="14" y="68" width="30" height="10" rx="5" fill="${INK}" opacity=".3"/></g></g>` +
    // hand-held luggage scale hanging above the handle by its hook
    `<g transform="translate(330 4)"><path d="M60 58 L60 74 Q60 86 72 86" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><rect x="0" y="0" width="120" height="58" rx="22" fill="#fff" ${S}/><rect x="24" y="14" width="72" height="30" rx="8" fill="#9be4c4" ${S}/></g>` +
    // bathroom scale, bottom right
    `<g transform="translate(700 330)"><rect x="0" y="0" width="300" height="210" rx="40" fill="#fff" ${S}/><circle cx="150" cy="80" r="62" fill="${CREAM}" ${S}/><g transform="translate(150 80)">${dialTicks}<path d="M0 0 L22 -40" stroke="#ff6b6b" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="0" r="9" fill="${INK}"/></g>` +
    `<path d="M40 150 Q75 130 110 150 Q75 196 40 150 Z M190 150 Q225 130 260 150 Q225 196 190 150 Z" fill="${INK}" opacity=".18"/></g>` +
    // barbell plate and dumbbell, top right
    `<g transform="translate(960 170)"><circle cx="0" cy="0" r="104" fill="${INK}" ${S}/><circle cx="0" cy="0" r="84" fill="none" stroke="#fff" stroke-width="5" opacity=".25"/>${holes}<circle cx="0" cy="0" r="26" fill="#9aa3ad" ${S}/></g>` +
    `<g transform="translate(620 230) rotate(-18)"><rect x="0" y="22" width="150" height="20" rx="10" fill="#9aa3ad" ${S}/><rect x="-18" y="0" width="34" height="64" rx="10" fill="#ff6b6b" ${S}/><rect x="134" y="0" width="34" height="64" rx="10" fill="#ff6b6b" ${S}/></g>`);
}

function percentOfNumber() {
  // a hundred-square grid with part of it filled, a pie with one slice pulled out, a pocket calculator and a
  // stack of coins (generic shapes, no text or numbers)
  const grid = Array.from({ length: 100 }, (_, i) => { const c = i % 10, r = Math.floor(i / 10); return `<rect x="${c * 30}" y="${r * 30}" width="24" height="24" rx="5" fill="${i < 15 ? AMBER : '#fff'}" stroke="${INK}" stroke-width="3"/>`; }).join('');
  const keys = Array.from({ length: 12 }, (_, i) => `<rect x="${22 + (i % 3) * 52}" y="${118 + Math.floor(i / 3) * 44}" width="40" height="32" rx="8" fill="${i === 11 ? AMBER : CREAM}" stroke="${INK}" stroke-width="4"/>`).join('');
  const coins = [0, 1, 2, 3].map((i) => `<ellipse cx="0" cy="${-i * 22}" rx="58" ry="20" fill="${AMBER}" ${S}/>`).join('');
  return wrap('#dbe7ff',
    `<ellipse cx="600" cy="560" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    `<g transform="translate(150 150)"><rect x="-22" y="-22" width="338" height="338" rx="26" fill="#fff" ${S}/>${grid}</g>` +
    `<g transform="translate(640 250)"><path d="M0 0 L0 -130 A130 130 0 1 0 112.6 -65 Z" fill="${BLUE}" ${S}/><path d="M26 -16 L26 -146 A130 130 0 0 1 138.6 -81 Z" fill="${AMBER}" ${S}/></g>` +
    `<g transform="translate(830 240)"><rect x="0" y="0" width="200" height="300" rx="28" fill="${INK}" ${S}/><rect x="22" y="24" width="156" height="70" rx="12" fill="#cdeee0" stroke="#fff" stroke-width="4"/>${keys}</g>` +
    `<g transform="translate(620 500)">${coins}</g>`);
}

function unixTimestamp() {
  // a terminal window with code lines, a round wall clock, a tear-off calendar page and a row of rolling
  // counter wheels (generic shapes, no text or numbers)
  const ticks = Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180; return `<path d="M${(Math.cos(a) * 92).toFixed(0)} ${(Math.sin(a) * 92).toFixed(0)} L${(Math.cos(a) * (i % 3 === 0 ? 70 : 80)).toFixed(0)} ${(Math.sin(a) * (i % 3 === 0 ? 70 : 80)).toFixed(0)}" stroke="${INK}" stroke-width="${i % 3 === 0 ? 7 : 4}" stroke-linecap="round"/>`; }).join('');
  const lines = [[0, 150, AMBER], [24, 210, '#9be4c4'], [0, 120, '#9cc8ff'], [24, 240, '#fff'], [24, 170, '#9be4c4'], [0, 90, AMBER]]
    .map(([x, w, c], i) => `<rect x="${40 + (x as number)}" y="${92 + i * 38}" width="${w}" height="14" rx="7" fill="${c}" opacity="${c === '#fff' ? 0.5 : 0.9}"/>`).join('');
  const wheels = Array.from({ length: 6 }, (_, i) => `<g transform="translate(${i * 62} 0)"><rect x="0" y="0" width="52" height="84" rx="12" fill="${i === 5 ? AMBER : '#fff'}" ${S}/><path d="M8 42 L44 42" stroke="${INK}" stroke-width="4" opacity=".25"/><rect x="16" y="18" width="20" height="14" rx="5" fill="${INK}" opacity=".18"/><rect x="16" y="52" width="20" height="14" rx="5" fill="${INK}" opacity=".18"/></g>`).join('');
  const days = Array.from({ length: 15 }, (_, i) => `<rect x="${24 + (i % 5) * 34}" y="${96 + Math.floor(i / 5) * 34}" width="24" height="24" rx="6" fill="${i === 7 ? AMBER : CREAM}" stroke="${INK}" stroke-width="3"/>`).join('');
  return wrap('#e4e0ff',
    `<ellipse cx="600" cy="560" rx="500" ry="24" fill="${INK}" opacity=".08"/>` +
    // terminal window, left
    `<g transform="translate(120 140)"><rect x="0" y="0" width="420" height="330" rx="26" fill="${INK}" ${S}/><path d="M0 60 L420 60" stroke="#fff" stroke-width="3" opacity=".15"/>` +
    `<circle cx="34" cy="31" r="10" fill="#ff6b6b"/><circle cx="64" cy="31" r="10" fill="${AMBER}"/><circle cx="94" cy="31" r="10" fill="#6ab04c"/>${lines}` +
    `<rect x="${40 + 110}" y="${92 + 5 * 38}" width="18" height="16" fill="#fff" opacity=".85"/></g>` +
    // wall clock, top right
    `<g transform="translate(800 200)"><circle cx="0" cy="0" r="112" fill="#fff" ${S}/><circle cx="0" cy="0" r="100" fill="none" stroke="${BLUE}" stroke-width="8" opacity=".5"/>${ticks}` +
    `<path d="M0 0 L0 -62" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M0 0 L50 22" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M0 12 L-30 -78" stroke="#ff6b6b" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="0" r="10" fill="${AMBER}" ${S}/></g>` +
    // calendar page, far right
    `<g transform="translate(940 300) rotate(6)"><rect x="0" y="0" width="210" height="210" rx="22" fill="#fff" ${S}/><path d="M0 70 L0 22 Q0 0 22 0 L188 0 Q210 0 210 22 L210 70 Z" fill="#ff6b6b" ${S}/><rect x="50" y="-22" width="14" height="40" rx="7" fill="${INK}"/><rect x="146" y="-22" width="14" height="40" rx="7" fill="${INK}"/>${days}</g>` +
    // rolling counter, bottom centre
    `<g transform="translate(560 420)"><rect x="-20" y="-16" width="392" height="116" rx="24" fill="${BLUE}" ${S}/>${wheels}</g>`);
}

function compressImages() {
  // a browser window showing a landscape photo, a large photo card squeezed by a clamp into a smaller one with
  // arrows, and a row of file cards shrinking in size (generic shapes, no text or numbers)
  const photo = (w: number, h: number) =>
    `<rect x="0" y="0" width="${w}" height="${h}" rx="${Math.round(w / 14)}" fill="#9cc8ff" ${S}/>` +
    `<circle cx="${w * 0.74}" cy="${h * 0.3}" r="${h * 0.12}" fill="${AMBER}" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M${w * 0.04} ${h * 0.92} L${w * 0.34} ${h * 0.42} L${w * 0.52} ${h * 0.7} L${w * 0.66} ${h * 0.52} L${w * 0.96} ${h * 0.92} Z" fill="#6ab04c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  const file = (x: number, sz: number, c: string) =>
    `<g transform="translate(${x} ${560 - sz * 1.25})"><path d="M0 0 L${sz * 0.7} 0 L${sz} ${sz * 0.3} L${sz} ${sz * 1.25} L0 ${sz * 1.25} Z" fill="#fff" ${S}/><path d="M${sz * 0.7} 0 L${sz * 0.7} ${sz * 0.3} L${sz} ${sz * 0.3}" fill="${c}" ${S}/><rect x="${sz * 0.15}" y="${sz * 0.55}" width="${sz * 0.7}" height="${sz * 0.45}" rx="6" fill="${c}" opacity=".85"/></g>`;
  return wrap('#ffe3cc',
    `<ellipse cx="600" cy="565" rx="520" ry="24" fill="${INK}" opacity=".08"/>` +
    // browser window, left
    `<g transform="translate(90 90)"><rect x="0" y="0" width="420" height="320" rx="26" fill="#fff" ${S}/><path d="M0 58 L420 58" stroke="${INK}" stroke-width="5"/>` +
    `<circle cx="32" cy="29" r="10" fill="#ff6b6b"/><circle cx="62" cy="29" r="10" fill="${AMBER}"/><circle cx="92" cy="29" r="10" fill="#6ab04c"/><rect x="120" y="18" width="270" height="22" rx="11" fill="${INK}" opacity=".1"/>` +
    `<g transform="translate(30 82)">${photo(240, 160)}</g><rect x="290" y="88" width="104" height="14" rx="7" fill="${INK}" opacity=".18"/><rect x="290" y="116" width="84" height="14" rx="7" fill="${INK}" opacity=".18"/><rect x="290" y="144" width="100" height="14" rx="7" fill="${INK}" opacity=".18"/><rect x="30" y="262" width="360" height="14" rx="7" fill="${INK}" opacity=".12"/></g>` +
    // clamp squeezing a big photo, centre-right
    `<g transform="translate(600 110)"><rect x="0" y="0" width="30" height="250" rx="12" fill="${BLUE}" ${S}/><rect x="330" y="0" width="30" height="250" rx="12" fill="${BLUE}" ${S}/><rect x="-10" y="-34" width="380" height="34" rx="14" fill="${INK}"/>` +
    `<g transform="translate(60 45)">${photo(240, 160)}</g>` +
    `<path d="M-60 125 L-12 125 M-30 105 L-10 125 L-30 145" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M420 125 L372 125 M390 105 L370 125 L390 145" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>` +
    // small result photo with a tick
    `<g transform="translate(1000 420)">${photo(120, 80)}<circle cx="118" cy="2" r="24" fill="#6ab04c" ${S}/><path d="M106 2 L115 12 L131 -8" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>` +
    // shrinking file cards along the bottom
    file(560, 96, '#ff6b6b') + file(690, 76, AMBER) + file(800, 58, '#6ab04c') + file(890, 44, BLUE));
}

function metaDescription() {
  // a browser window with a search bar and three search-result cards (blue title bars, grey snippet lines),
  // a ruler measuring the width of the top snippet, a pair of scissors at its cut-off point and a magnifying glass
  // (generic shapes, no text or numbers)
  const result = (y: number, tw: number, l1: number, l2: number, hi = false) =>
    `<g transform="translate(40 ${y})">` +
    (hi ? `<rect x="-16" y="-14" width="520" height="104" rx="16" fill="${AMBER}" opacity=".22"/>` : '') +
    `<circle cx="10" cy="8" r="9" fill="${INK}" opacity=".15"/><rect x="28" y="2" width="120" height="12" rx="6" fill="${INK}" opacity=".15"/>` +
    `<rect x="0" y="26" width="${tw}" height="18" rx="9" fill="${BLUE}"/>` +
    `<rect x="0" y="54" width="${l1}" height="11" rx="5.5" fill="${INK}" opacity=".28"/>` +
    `<rect x="0" y="72" width="${l2}" height="11" rx="5.5" fill="${INK}" opacity=".28"/></g>`;
  let ticks = '';
  for (let i = 0; i <= 24; i++) {
    const x = 20 + i * 20, h = i % 4 === 0 ? 26 : 14;
    ticks += `<path d="M${x} 0 L${x} ${h}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  }
  return wrap('#dff1e6',
    `<ellipse cx="600" cy="572" rx="520" ry="24" fill="${INK}" opacity=".08"/>` +
    // browser window
    `<g transform="translate(150 70)"><rect x="0" y="0" width="600" height="470" rx="28" fill="#fff" ${S}/><path d="M0 60 L600 60" stroke="${INK}" stroke-width="5"/>` +
    `<circle cx="34" cy="30" r="10" fill="#ff6b6b"/><circle cx="64" cy="30" r="10" fill="${AMBER}"/><circle cx="94" cy="30" r="10" fill="#6ab04c"/>` +
    // search bar
    `<rect x="40" y="86" width="440" height="46" rx="23" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="446" cy="109" r="11" fill="none" stroke="${BLUE}" stroke-width="5"/><path d="M454 117 L462 125" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/>` +
    result(166, 330, 470, 300, true) + result(276, 280, 450, 380) + result(372, 300, 430, 210) + `</g>` +
    // ruler measuring the highlighted snippet
    `<g transform="translate(170 22)"><rect x="0" y="-6" width="520" height="40" rx="8" fill="${AMBER}" ${S}/><g transform="translate(0 -6)">${ticks}</g></g>` +
    // dashed cut line and scissors at the end of the snippet
    `<path d="M690 222 L690 294" stroke="#ff6b6b" stroke-width="6" stroke-dasharray="10 9" stroke-linecap="round"/>` +
    `<g transform="translate(800 262) rotate(-8)"><path d="M34 -20 L-118 18 L-114 28 L40 -8 Z" fill="#cfd8e3" ${S}/><path d="M34 20 L-118 -18 L-114 -28 L40 8 Z" fill="#e8eef5" ${S}/>` +
    `<circle cx="58" cy="-30" r="22" fill="#fff" stroke="#ff6b6b" stroke-width="10"/><circle cx="58" cy="30" r="22" fill="#fff" stroke="#ff6b6b" stroke-width="10"/><circle cx="0" cy="0" r="7" fill="${INK}"/></g>` +
    // magnifying glass
    `<g transform="translate(1000 370)"><circle cx="0" cy="0" r="86" fill="#eaf3ff" opacity=".9" stroke="${INK}" stroke-width="12"/>` +
    `<rect x="-50" y="-30" width="100" height="16" rx="8" fill="${BLUE}"/><rect x="-50" y="2" width="84" height="11" rx="5.5" fill="${INK}" opacity=".28"/><rect x="-50" y="24" width="64" height="11" rx="5.5" fill="${INK}" opacity=".28"/>` +
    `<path d="M62 62 L140 140" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M66 66 L136 136" stroke="${AMBER}" stroke-width="16" stroke-linecap="round"/></g>`);
}

function pngToJpg() {
  // a transparent image card (checkerboard behind a landscape) turning into a solid-background card via a
  // quality slider and arrow, with a green tick and a magnifying glass over a few soft pixel squares
  // (generic shapes, no text or numbers)
  const checker = (w: number, h: number, c: number) => {
    let sq = '';
    for (let y = 0; y < h; y += c) for (let x = 0; x < w; x += c) if (((x + y) / c) % 2 === 0) sq += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="#cfd8e3"/>`;
    return sq;
  };
  const scene = (w: number, h: number) =>
    `<circle cx="${w * 0.72}" cy="${h * 0.3}" r="${h * 0.13}" fill="${AMBER}" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M${w * 0.06} ${h * 0.9} L${w * 0.36} ${h * 0.38} L${w * 0.54} ${h * 0.66} L${w * 0.68} ${h * 0.5} L${w * 0.94} ${h * 0.9} Z" fill="#6ab04c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const W = 300, H = 240;
  const left = `<g transform="translate(110 150)"><clipPath id="pc"><rect x="0" y="0" width="${W}" height="${H}" rx="24"/></clipPath>` +
    `<g clip-path="url(#pc)"><rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>${checker(W, H, 30)}</g>${scene(W, H)}<rect x="0" y="0" width="${W}" height="${H}" rx="24" fill="none" ${S}/></g>`;
  const right = `<g transform="translate(790 150)"><rect x="0" y="0" width="${W}" height="${H}" rx="24" fill="#fff" ${S}/>${scene(W, H)}` +
    `<circle cx="${W}" cy="0" r="32" fill="#6ab04c" ${S}/><path d="M${W - 15} 0 L${W - 4} 12 L${W + 16} -12" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const middle = `<g transform="translate(450 230)"><path d="M0 40 L270 40" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M240 10 L280 40 L240 70" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<rect x="10" y="-70" width="250" height="18" rx="9" fill="#fff" ${S}/><rect x="10" y="-70" width="200" height="18" rx="9" fill="${BLUE}" stroke="${INK}" stroke-width="6"/><circle cx="210" cy="-61" r="20" fill="${AMBER}" ${S}/></g>`;
  let px = '';
  const tones = ['#9cc8ff', '#b5d6ff', '#c9e0ff', '#ffd894', '#8fbf6a', '#ffc76b', '#9cc8ff', '#7fb0f0', '#a8d08a', '#8fbf6a', '#ffd894', '#b5d6ff', '#6ab04c', '#9ccc7a', '#a8d08a', '#8fbf6a'];
  for (let i = 0; i < 16; i++) px += `<rect x="${-60 + (i % 4) * 30}" y="${-60 + Math.floor(i / 4) * 30}" width="30" height="30" fill="${tones[i]}"/>`;
  const glass = `<g transform="translate(600 480)"><circle cx="0" cy="0" r="70" fill="#fff" stroke="${INK}" stroke-width="12"/><clipPath id="gc"><circle cx="0" cy="0" r="58"/></clipPath><g clip-path="url(#gc)">${px}</g>` +
    `<path d="M50 50 L115 115" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><path d="M54 54 L111 111" stroke="${AMBER}" stroke-width="14" stroke-linecap="round"/></g>`;
  return wrap('#fde8f0', `<ellipse cx="600" cy="420" rx="520" ry="22" fill="${INK}" opacity=".07"/>` + left + middle + right + glass);
}

export const covers: Record<string, { svg: () => string; alt: string }> = {
  'how-to-convert-png-to-jpg-without-losing-quality': { svg: pngToJpg, alt: 'Illustration of a landscape picture on a grey-and-white checkerboard transparent background turning, via a blue quality slider and an arrow, into the same picture on a solid white background with a green tick, and a magnifying glass over a few soft coloured pixels' },
  'how-to-write-a-meta-description': { svg: metaDescription, alt: 'Illustration of a browser window showing a search bar and three search results with blue title bars and grey snippet lines, an amber ruler measuring the width of the top result, red scissors at a dashed cut-off line and a magnifying glass' },
  'how-to-compress-images-for-a-website': { svg: compressImages, alt: 'Illustration of a browser window showing a landscape photo, a blue clamp squeezing a large landscape photo from both sides, a smaller finished photo with a green tick and a row of file icons getting smaller' },
  'what-is-a-unix-timestamp': { svg: unixTimestamp, alt: 'Illustration of a dark terminal window with coloured lines of code, a round wall clock, a red-topped calendar page with one day highlighted and a row of rolling counter wheels' },
  'how-to-calculate-percentage-of-a-number': { svg: percentOfNumber, alt: 'Illustration of a grid of one hundred squares with fifteen filled in amber, a blue pie chart with an amber slice pulled out, a dark pocket calculator and a stack of gold coins' },
  'kg-to-lbs-chart': { svg: kgToLbs, alt: 'Illustration of a blue rolling suitcase with an amber luggage tag and a hand-held luggage scale on its handle, a white bathroom scale with a round dial, a red dumbbell and a black barbell plate' },
  'fahrenheit-to-celsius-formula': { svg: fahrenheitCelsius, alt: 'Illustration of a tall glass thermometer with a red bulb and tick marks on both sides, a sun beside a white cloud, a snowflake in a pale blue circle, an oven door and a blue baking tray of cookies' },
  'cm-to-inches-chart': { svg: cmToInches, alt: 'Illustration of a sheet of paper with a folded corner and an amber ruler laid across it, a red round tape measure with yellow tape running out, and a folded blue t-shirt' },
  'stripe-fees-explained': { svg: stripeFees, alt: 'Illustration of a card payment terminal showing a green tick, a blue contactless bank card above it, a small bank building with columns, a red coin with a percent sign and a dotted arrow leading to a stack of gold coins' },
  'paypal-fees-explained': { svg: paypalFees, alt: 'Illustration of a laptop showing a card checkout screen with a payment button, an invoice sheet, a globe with a dotted arrow for an international transfer, a stack of gold coins and a red coin with a percent sign' },
  'how-to-calculate-a-discount': { svg: discount, alt: 'Illustration of a large amber price tag with a percent sign, a blue shopping bag with tissue paper, a receipt and a pair of red-handled scissors cutting a dashed line across a small tag' },
  'how-to-calculate-break-even-point': { svg: breakEven, alt: 'Illustration of a break-even chart where a blue cost line and a green revenue line cross at an amber dot, with the loss area shaded red and the profit area green, beside a folded T-shirt, a parcel box and a stack of coins' },
  'markup-vs-margin': { svg: markupMargin, alt: 'Illustration of a bar split into a blue cost block and a green profit block, a pie chart with a 40% green slice pulled out, a price tag, a stack of gold coins and a calculator' },
  'what-is-a-healthy-bmi': { svg: bmi, alt: 'Illustration of a bathroom scale with a dial pointing into the green zone, a wall height chart with a sliding head bar, a tape measure, a heart with a pulse line and a balance scale' },
  'how-much-protein-do-i-need-per-day': { svg: protein, alt: 'Illustration of high-protein foods: a shaker bottle with a scoop of powder, a carton of eggs, a salmon fillet on a cutting board and a bowl of lentils with a spoon' },
  'how-to-calculate-one-rep-max': { svg: oneRepMax, alt: 'Illustration of a loaded barbell with red, blue and amber plates on a wooden lifting platform, with a chalk bowl, a dumbbell, a card tallying five reps and a rising green arrow' },
  'how-many-bags-of-mulch-in-a-yard': { svg: mulch, alt: 'Illustration of a mulch pile next to 2 and 3 cubic foot mulch bags and a one-cubic-yard cube' },
  'how-many-tons-of-gravel-in-a-yard': { svg: gravel, alt: 'Illustration of a dump truck carrying gravel beside a small gravel pile' },
  'how-much-does-it-cost-to-run-an-air-conditioner': { svg: ac, alt: 'Illustration of a wall air conditioner blowing cool air with a snowflake and a coin' },
  'electric-water-heater-cost-per-month': { svg: waterHeater, alt: 'Illustration of a hot water tank between an electricity bolt and a propane flame' },
  'how-much-does-it-cost-to-run-a-dryer': { svg: dryer, alt: 'Illustration of a clothes dryer with laundry tumbling, heat waves and a timer' },
  'how-to-calculate-percentage-increase': { svg: percent, alt: 'Illustration of rising bars with an upward arrow and a percent sign' },
  'how-much-electricity-does-a-gaming-pc-use': { svg: gamingPc, alt: 'Illustration of a gaming PC tower with RGB fans, a monitor, keyboard and a power bolt' },
  'navy-tape-test-body-fat': { svg: navy, alt: 'Illustration of a figure with a tape measure around the neck and waist for the Navy body fat method' },
  'how-much-does-it-cost-to-run-a-dehumidifier': { svg: dehumidifier, alt: 'Illustration of a dehumidifier with a water tank, a humidity gauge and water droplets' },
  'how-much-gravel-for-a-driveway': { svg: driveway, alt: 'Illustration of a gravel driveway leading up to a house between two trees' },
  'how-much-does-it-cost-to-run-a-space-heater': { svg: spaceHeater, alt: 'Illustration of an oil-filled space heater giving off heat beside a thermometer and a coin' },
  'how-much-topsoil-do-i-need': { svg: topsoil, alt: 'Illustration of a wheelbarrow full of topsoil next to a raised bed with seedlings' },
  'how-to-calculate-macros': { svg: macros, alt: 'Illustration of a plate split into a grilled fillet, a mound of rice and half an avocado, with a fork and a kitchen scale weighing an apple' },
  'how-to-calculate-bmr': { svg: bmr, alt: 'Illustration of a person asleep in bed under a blue blanket, with a heart-rate monitor, a heart and a flame inside a coin for energy burned at rest' },
  'how-to-calculate-tdee': { svg: tdee, alt: 'Illustration of a calorie gauge with a flame, an apple and a dumbbell' },
  'how-to-calculate-days-between-two-dates': { svg: dateDiff, alt: 'Illustration of a calendar page with a start and end date circled and the days between them highlighted, next to a clock and an hourglass' },
  'how-much-flooring-do-i-need': { svg: flooring, alt: 'Illustration of a floor of staggered wooden planks with an open box of boards and a tape measure' },
  'how-many-tiles-do-i-need': { svg: tiles, alt: 'Illustration of a tiled floor with grout lines, a stack of spare tiles, a notched trowel and tile spacers' },
  'how-much-paint-do-i-need': { svg: paint, alt: 'Illustration of a wall half painted in a fresh teal colour with an open paint can, a roller and a paint tray' },
  'how-much-concrete-do-i-need': { svg: concrete, alt: 'Illustration of a freshly poured concrete slab in wooden forms with a bull float, a stack of premix bags and a wheelbarrow' },
  'how-much-does-it-cost-to-run-a-refrigerator': { svg: refrigerator, alt: 'Illustration of a fridge-freezer with its door open to shelves of food, a plug, a coin, snowflakes and an electricity bolt' },
  'how-much-does-it-cost-to-run-a-ceiling-fan': { svg: ceilingFan, alt: 'Illustration of a ceiling fan with wooden blades and a glowing light kit hanging from the ceiling, with air flowing down, a plug, a coin and an electricity bolt' },
  'how-much-does-it-cost-to-run-a-tv': { svg: tv, alt: 'Illustration of a flat-screen TV showing a sunny landscape on a media stand, with a remote, a plug, a coin and an electricity bolt' },
  'how-much-does-it-cost-to-run-a-freezer': { svg: freezer, alt: 'Illustration of an open chest freezer full of frozen food packs with cold mist rising, beside a cold thermometer, a plug, a coin, snowflakes and an electricity bolt' },
  'how-much-does-it-cost-to-run-a-washing-machine': { svg: washingMachine, alt: 'Illustration of a front-loading washing machine with water, bubbles and laundry in the drum, beside a detergent bottle, a cold-wash thermometer, a coin and an electricity bolt' },
  'how-much-electricity-does-a-dishwasher-use': { svg: dishwasher, alt: 'Illustration of an open dishwasher with plates in the rack, bubbles and an electricity bolt' },
};

/* ---------- inline figures ---------- */

type Bar = { label: string; value: number; text: string };
export function barChart(bars: Bar[], unit = '') {
  const max = Math.max(...bars.map((b) => b.value));
  const rowH = 58, W = 640, labelW = 210, barW = W - labelW - 90;
  const rows = bars.map((b, i) => {
    const y = 20 + i * rowH, w = Math.max(6, (b.value / max) * barW);
    return `<text x="0" y="${y + 26}" font-size="15" font-weight="700" fill="currentColor">${b.label}</text>` +
      `<rect x="${labelW}" y="${y + 6}" width="${barW}" height="30" rx="15" fill="currentColor" opacity=".07"/>` +
      `<rect x="${labelW}" y="${y + 6}" width="${w.toFixed(1)}" height="30" rx="15" fill="${i === bars.length - 1 ? AMBER : '#f59e0b'}" opacity="${i === bars.length - 1 ? 1 : 0.55}"/>` +
      `<text x="${labelW + w + 10}" y="${y + 27}" font-size="15" font-weight="800" fill="currentColor">${b.text}${unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${20 + bars.length * rowH}" role="img" xmlns="http://www.w3.org/2000/svg">${rows}</svg>`;
}

const cubeFig = `<svg viewBox="0 0 640 270" role="img" xmlns="http://www.w3.org/2000/svg" font-weight="700" fill="currentColor">
<g transform="translate(40 30)" stroke="currentColor" stroke-width="3" stroke-linejoin="round">
<path d="M0 50 L100 0 L200 50 L100 100 Z" fill="${AMBER}"/><path d="M0 50 L100 100 L100 200 L0 150 Z" fill="#ffd48a"/><path d="M200 50 L100 100 L100 200 L200 150 Z" fill="#f59e0b"/></g>
<text x="22" y="70" font-size="14" transform="rotate(-27 22 70)">3 ft</text><text x="190" y="242" font-size="14">3 ft</text><text x="250" y="140" font-size="14">3 ft</text>
<text x="300" y="70" font-size="22" font-weight="800">1 yd³ = 27 cu ft</text>
<g transform="translate(300 95)">${Array.from({ length: 14 }, (_, i) => `<rect x="${(i % 7) * 40}" y="${Math.floor(i / 7) * 34}" width="${i === 13 ? 16 : 32}" height="26" rx="6" fill="${AMBER}" stroke="currentColor" stroke-width="2"/>`).join('')}</g>
<text x="300" y="185" font-size="15">13.5 bags of 2 cu ft</text>
<g transform="translate(300 198)">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 34}" y="0" width="28" height="30" rx="6" fill="#cdeee0" stroke="currentColor" stroke-width="2"/>`).join('')}</g>
<text x="300" y="258" font-size="15">9 bags of 3 cu ft</text></svg>`;

const pctFig = `<svg viewBox="0 0 640 220" role="img" xmlns="http://www.w3.org/2000/svg" fill="currentColor" font-weight="700">
<rect x="40" y="110" width="90" height="80" rx="10" fill="currentColor" opacity=".15"/><rect x="200" y="90" width="90" height="100" rx="10" fill="${AMBER}"/>
<text x="85" y="100" font-size="18" text-anchor="middle">80</text><text x="245" y="80" font-size="18" text-anchor="middle">100</text>
<path d="M95 60 Q165 10 235 50" fill="none" stroke="currentColor" stroke-width="3"/><path d="M225 40 L237 52 L221 56" fill="none" stroke="currentColor" stroke-width="3"/>
<text x="165" y="22" font-size="20" font-weight="800" text-anchor="middle">+25%</text><text x="165" y="212" font-size="13" text-anchor="middle" opacity=".7">20 ÷ 80 × 100</text>
<rect x="360" y="90" width="90" height="100" rx="10" fill="${AMBER}"/><rect x="520" y="110" width="90" height="80" rx="10" fill="currentColor" opacity=".15"/>
<text x="405" y="80" font-size="18" text-anchor="middle">100</text><text x="565" y="100" font-size="18" text-anchor="middle">80</text>
<path d="M415 50 Q485 10 555 60" fill="none" stroke="currentColor" stroke-width="3"/><path d="M541 58 L556 62 L553 47" fill="none" stroke="currentColor" stroke-width="3"/>
<text x="485" y="22" font-size="20" font-weight="800" text-anchor="middle">−20%</text><text x="485" y="212" font-size="13" text-anchor="middle" opacity=".7">20 ÷ 100 × 100</text></svg>`;

const navyFig = `<svg viewBox="0 0 640 360" role="img" xmlns="http://www.w3.org/2000/svg" fill="currentColor" font-weight="700" font-size="15">
<g stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round">
<circle cx="200" cy="50" r="34"/><path d="M182 82 L182 108 M218 82 L218 108"/>
<path d="M120 120 Q200 102 280 120 L286 160 L262 160 L258 250 Q200 266 142 250 L138 160 L114 160 Z"/><path d="M144 250 L152 340 M256 250 L248 340 M200 268 L200 340"/></g>
<ellipse cx="200" cy="100" rx="26" ry="7" fill="none" stroke="${AMBER}" stroke-width="6"/>
<ellipse cx="200" cy="200" rx="62" ry="11" fill="none" stroke="${AMBER}" stroke-width="7"/>
<ellipse cx="200" cy="252" rx="64" ry="11" fill="none" stroke="${AMBER}" stroke-width="5" stroke-dasharray="10 6"/>
<path d="M230 100 L360 70 M266 200 L360 160 M268 252 L360 260" stroke="currentColor" stroke-width="1.5" opacity=".5"/>
<text x="370" y="66">Neck</text><text x="370" y="86" font-size="13" font-weight="500" opacity=".75">just below the larynx</text>
<text x="370" y="156">Waist</text><text x="370" y="176" font-size="13" font-weight="500" opacity=".75">men: at the navel</text><text x="370" y="194" font-size="13" font-weight="500" opacity=".75">women: narrowest point</text>
<text x="370" y="258">Hips (women only)</text><text x="370" y="278" font-size="13" font-weight="500" opacity=".75">widest part of the buttocks</text></svg>`;

export const figures: Record<string, Record<string, { svg: string; caption: string; alt: string }>> = {
  'how-to-convert-png-to-jpg-without-losing-quality': {
    'What we measured: file size vs quality': { svg: barChart([{ label: 'PNG original', value: 456, text: '456' }, { label: 'JPG 100%', value: 338, text: '338' }, { label: 'JPG 92%', value: 77, text: '77' }, { label: 'JPG 85%', value: 55, text: '55' }, { label: 'JPG 75%', value: 40, text: '40' }, { label: 'JPG 60%', value: 30, text: '30' }], ' KB'), caption: 'File size of a 600 × 400 photo saved as PNG and as JPG at different quality settings, measured in Chrome. Most of the saving comes between 100% and 92%.', alt: 'Bar chart of file size: PNG original 456 KB, JPG at 100% quality 338 KB, 92% 77 KB, 85% 55 KB, 75% 40 KB and 60% 30 KB' },
  },
  'how-to-write-a-meta-description': {
    'Why Google counts pixels, not characters': { svg: barChart([{ label: 'only i or l', value: 295, text: '295' }, { label: 'only spaces', value: 236, text: '236' }, { label: 'typical English', value: 148, text: '≈148' }, { label: 'only e, a or o', value: 118, text: '118' }, { label: 'only m', value: 78, text: '78' }, { label: 'only W', value: 69, text: '69' }], ' chars'), caption: 'How many characters fit in a 920 px snippet at 14 px Arial. Ordinary sentences average about 6.2 px a character, so roughly 148 fit.', alt: 'Bar chart of characters that fit in 920 pixels: 295 of i or l, 236 spaces, about 148 of typical English text, 118 of e, a or o, 78 of m and 69 of W' },
  },
  'how-to-compress-images-for-a-website': {
    'Step 1: resize to the size you actually display': { svg: barChart([{ label: '4,000 × 3,000', value: 12, text: '12.0' }, { label: '2,560 × 1,920', value: 4.9152, text: '4.92' }, { label: '1,920 × 1,440', value: 2.7648, text: '2.76' }, { label: '1,600 × 1,200', value: 1.92, text: '1.92' }, { label: '1,200 × 900', value: 1.08, text: '1.08' }, { label: '800 × 600', value: 0.48, text: '0.48' }], ' MP'), caption: 'Megapixels left when a 12 MP phone photo is resized to common web widths. Halving the width removes three quarters of the pixels.', alt: 'Bar chart of megapixels by image size: 12.0 at 4,000 × 3,000, 4.92 at 2,560 × 1,920, 2.76 at 1,920 × 1,440, 1.92 at 1,600 × 1,200, 1.08 at 1,200 × 900 and 0.48 at 800 × 600' },
  },
  'what-is-a-unix-timestamp': {
    'Famous timestamps and the year 2038 problem': { svg: barChart([{ label: '9 Sep 2001', value: 1, text: '1.00' }, { label: '14 Nov 2023', value: 1.7, text: '1.70' }, { label: '15 Jan 2027', value: 1.8, text: '1.80' }, { label: '18 May 2033', value: 2, text: '2.00' }, { label: '19 Jan 2038', value: 2.147483647, text: '2.15' }], ' bn s'), caption: 'Unix timestamps in billions of seconds since 1970. The last bar is 2,147,483,647, the largest value a signed 32-bit integer can hold.', alt: 'Bar chart of Unix timestamp milestones: 1.00 billion seconds on 9 September 2001, 1.70 on 14 November 2023, 1.80 on 15 January 2027, 2.00 on 18 May 2033 and 2.15 billion on 19 January 2038' },
  },
  'how-to-calculate-percentage-of-a-number': {
    'Method 2: the 10% and 1% trick': { svg: barChart([{ label: '10% tip', value: 4.65, text: '$4.65' }, { label: '15% tip', value: 6.98, text: '$6.98' }, { label: '18% tip', value: 8.37, text: '$8.37' }, { label: '20% tip', value: 9.3, text: '$9.30' }, { label: '25% tip', value: 11.63, text: '$11.63' }]), caption: 'Tip on a $46.50 bill at common rates, rounded to the cent.', alt: 'Bar chart of tips on a $46.50 bill: $4.65 at 10%, $6.98 at 15%, $8.37 at 18%, $9.30 at 20% and $11.63 at 25%' },
  },
  'kg-to-lbs-chart': {
    'Luggage allowances in pounds': { svg: barChart([{ label: '7 kg cabin', value: 15.4, text: '15.4' }, { label: '10 kg cabin', value: 22.0, text: '22.0' }, { label: '20 kg checked', value: 44.1, text: '44.1' }, { label: '23 kg checked', value: 50.7, text: '50.7' }, { label: '32 kg heavy', value: 70.5, text: '70.5' }], ' lb'), caption: 'Common airline baggage limits converted exactly to pounds. Airlines usually round these down, so 23 kg appears as 50 lb.', alt: 'Bar chart of luggage limits in pounds: 7 kg is 15.4 lb, 10 kg is 22.0 lb, 20 kg is 44.1 lb, 23 kg is 50.7 lb and 32 kg is 70.5 lb' },
  },
  'fahrenheit-to-celsius-formula': {
    'A mental trick for weather temperatures': { svg: barChart([{ label: '50 °F', value: 0, text: '0' }, { label: '70 °F', value: 1.1, text: '1.1' }, { label: '100 °F', value: 2.8, text: '2.8' }, { label: '212 °F', value: 9, text: '9.0' }, { label: '350 °F', value: 16.7, text: '16.7' }, { label: '450 °F', value: 22.2, text: '22.2' }], ' °C'), caption: 'How far the “subtract 30 and halve” shortcut falls below the exact Celsius value. It is spot on at 50 °F and drifts badly at oven temperatures.', alt: 'Bar chart of the error of the subtract-30-and-halve shortcut: 0 °C at 50 °F, 1.1 °C at 70 °F, 2.8 °C at 100 °F, 9.0 °C at 212 °F, 16.7 °C at 350 °F and 22.2 °C at 450 °F' },
  },
  'cm-to-inches-chart': {
    'Paper sizes: A4 vs US Letter in inches': { svg: barChart([{ label: 'A5', value: 8.27, text: '8.27' }, { label: 'US Letter', value: 11, text: '11' }, { label: 'A4', value: 11.69, text: '11.69' }, { label: 'US Legal', value: 14, text: '14' }, { label: 'A3', value: 16.54, text: '16.54' }, { label: 'Tabloid', value: 17, text: '17' }], ' in'), caption: 'Long side of common paper sizes in inches. A4 (29.7 cm) is 0.69 in longer than US Letter.', alt: 'Bar chart of paper length in inches: A5 8.27, US Letter 11, A4 11.69, US Legal 14, A3 16.54 and Tabloid 17' },
  },
  'stripe-fees-explained': {
    'Stripe fees by payment type': { svg: barChart([{ label: 'ACH Direct Debit', value: 0.8, text: '$0.80' }, { label: 'In person, US card', value: 2.75, text: '$2.75' }, { label: 'Online, US card', value: 3.2, text: '$3.20' }, { label: 'Card typed in manually', value: 3.7, text: '$3.70' }, { label: 'International card', value: 4.7, text: '$4.70' }, { label: 'International + conversion', value: 5.7, text: '$5.70' }]), caption: 'Stripe fee on a $100 payment by payment type, on standard US pricing (December 2026).', alt: 'Bar chart of the Stripe fee on $100: $0.80 by ACH Direct Debit, $2.75 in person with a US card, $3.20 online with a US card, $3.70 for a manually entered card, $4.70 for an international card and $5.70 for an international card with currency conversion' },
  },
  'paypal-fees-explained': {
    'US PayPal fees by payment type': { svg: barChart([{ label: 'Invoice paid by bank', value: 1, text: '$1.00' }, { label: 'Goods & services', value: 2.99, text: '$2.99' }, { label: 'Card payment', value: 3.48, text: '$3.48' }, { label: 'PayPal Checkout', value: 3.98, text: '$3.98' }, { label: 'International checkout', value: 5.48, text: '$5.48' }]), caption: 'PayPal fee on a $100 payment received in US dollars, by payment type (US schedule, November 2026).', alt: 'Bar chart of the PayPal fee on $100: $1.00 for an invoice paid by bank, $2.99 for goods and services, $3.48 for a card payment, $3.98 for PayPal Checkout and $5.48 for an international checkout payment' },
  },
  'how-to-calculate-a-discount': {
    'Stacked discounts: why 30% + 20% is not 50%': { svg: barChart([{ label: '20% + extra 10%', value: 28, text: '28%' }, { label: '25% + extra 10%', value: 32.5, text: '32.5%' }, { label: '30% + extra 20%', value: 44, text: '44%' }, { label: '40% + extra 20%', value: 52, text: '52%' }, { label: '50% + extra 20%', value: 60, text: '60%' }, { label: '50% + extra 50%', value: 75, text: '75%' }], ' off'), caption: 'The real discount when a second percentage comes off the already reduced price. Each is less than the two numbers added together.', alt: 'Bar chart of real combined discounts: 28% for 20% plus 10%, 32.5% for 25% plus 10%, 44% for 30% plus 20%, 52% for 40% plus 20%, 60% for 50% plus 20% and 75% for 50% plus 50%' },
  },
  'how-to-calculate-break-even-point': {
    'How price changes the break-even point': { svg: barChart([{ label: '$24 a shirt', value: 271, text: '271' }, { label: '$26 a shirt', value: 237, text: '237' }, { label: '$28 a shirt', value: 210, text: '210' }, { label: '$30 a shirt', value: 189, text: '189' }, { label: '$32 a shirt', value: 171, text: '171' }, { label: '$35 a shirt', value: 151, text: '151' }], ' shirts'), caption: 'Shirts needed each month to cover $3,600 of fixed costs at each selling price.', alt: 'Bar chart of monthly break-even sales for a T-shirt shop with $3,600 fixed costs: 271 shirts at $24, 237 at $26, 210 at $28, 189 at $30, 171 at $32 and 151 at $35' },
  },
  'markup-vs-margin': {
    'Markup to margin conversion chart': { svg: barChart([{ label: '20% margin', value: 25, text: '25%' }, { label: '30% margin', value: 42.9, text: '42.9%' }, { label: '40% margin', value: 66.7, text: '66.7%' }, { label: '50% margin', value: 100, text: '100%' }, { label: '60% margin', value: 150, text: '150%' }], ' markup'), caption: 'Markup needed to reach each gross margin. The gap widens fast: a 60% margin needs a 150% markup.', alt: 'Bar chart of the markup needed for each margin: 25% markup for a 20% margin, 42.9% for 30%, 66.7% for 40%, 100% for 50% and 150% for 60%' },
  },
  'what-is-a-healthy-bmi': {
    'Healthy weight for your height': { svg: barChart([{ label: '5 ft 0 in · 152 cm', value: 57.8, text: '43–58' }, { label: '5 ft 3 in · 160 cm', value: 63.8, text: '47–64' }, { label: '5 ft 6 in · 168 cm', value: 70.0, text: '52–70' }, { label: '5 ft 9 in · 175 cm', value: 76.5, text: '57–77' }, { label: '6 ft 0 in · 183 cm', value: 83.3, text: '62–83' }, { label: '6 ft 3 in · 190 cm', value: 90.4, text: '67–90' }], ' kg'), caption: 'Weight range that gives a BMI of 18.5–24.9 at each height. Bars show the top of the range.', alt: 'Bar chart of healthy adult weight by height: 43–58 kg at 5 ft 0 in, 47–64 kg at 5 ft 3 in, 52–70 kg at 5 ft 6 in, 57–77 kg at 5 ft 9 in, 62–83 kg at 6 ft 0 in and 67–90 kg at 6 ft 3 in' },
  },
  'how-much-protein-do-i-need-per-day': {
    'Protein needs by goal': { svg: barChart([{ label: 'Inactive (RDA)', value: 56, text: '56' }, { label: 'Regular exercise', value: 98, text: '77–98' }, { label: 'Endurance training', value: 112, text: '84–112' }, { label: 'Building muscle', value: 154, text: '112–154' }, { label: 'Losing fat, training', value: 168, text: '126–168' }], ' g'), caption: 'Daily protein for a 70 kg (154 lb) adult by goal. Bars show the top of each range.', alt: 'Bar chart of daily protein for a 70 kg adult: 56 g inactive, 77–98 g with regular exercise, 84–112 g for endurance, 112–154 g to build muscle and 126–168 g while losing fat' },
  },
  'how-many-bags-of-mulch-in-a-yard': {
    'The short answer': { svg: cubeFig, caption: 'One cubic yard holds 27 cubic feet — 13.5 two-cubic-foot bags or 9 three-cubic-foot bags.', alt: 'Diagram of a 3 by 3 by 3 foot cube equal to 13.5 bags of 2 cubic feet or 9 bags of 3 cubic feet' },
    'Coverage per yard and per bag': { svg: barChart([{ label: '1 inch deep', value: 324, text: '324' }, { label: '2 inches deep', value: 162, text: '162' }, { label: '3 inches deep', value: 108, text: '108' }, { label: '4 inches deep', value: 81, text: '81' }], ' sq ft'), caption: 'Area one cubic yard of mulch covers at each depth.', alt: 'Bar chart: one cubic yard of mulch covers 324 sq ft at 1 inch, 162 at 2 inches, 108 at 3 inches and 81 at 4 inches' },
  },
  'how-many-tons-of-gravel-in-a-yard': {
    'Weight per cubic yard by material': { svg: barChart([{ label: 'River rock', value: 1.2, text: '1.2' }, { label: 'Sand', value: 1.35, text: '1.35' }, { label: 'Pea / crushed gravel', value: 1.4, text: '1.4' }, { label: 'Crushed stone #57', value: 1.5, text: '1.5' }], ' t/yd³'), caption: 'Typical dry weight of one cubic yard, in US tons.', alt: 'Bar chart of tons per cubic yard: river rock 1.2, sand 1.35, pea gravel 1.4, crushed stone 1.5' },
  },
  'how-much-does-it-cost-to-run-an-air-conditioner': {
    'Real examples': { svg: barChart([{ label: '700 W window unit', value: 20, text: '$20' }, { label: '1,200 W split unit', value: 34, text: '$34' }, { label: '3,500 W central air', value: 100, text: '$100' }], ' /mo'), caption: 'Monthly cost at 8 hours a day, 70% duty cycle and $0.17/kWh.', alt: 'Bar chart of monthly AC cost: window unit $20, split unit $34, central air $100' },
  },
  'electric-water-heater-cost-per-month': {
    'Electric vs propane vs heat pump': { svg: barChart([{ label: 'Heat pump electric', value: 16, text: '$16' }, { label: 'Propane tank', value: 49, text: '$49' }, { label: 'Standard electric', value: 61, text: '$61' }], ' /mo'), caption: 'Monthly cost for the same hot water use, at the example prices in the table.', alt: 'Bar chart of monthly water heating cost: heat pump $16, propane $49, standard electric $61' },
  },
  'how-much-does-it-cost-to-run-a-dryer': {
    'Worked examples': { svg: barChart([{ label: '3,000 W, 60 min', value: 0.38, text: '$0.38' }, { label: '5,000 W, 45 min', value: 0.51, text: '$0.51' }, { label: '5 kW, 90 min @ 18¢', value: 1.35, text: '$1.35' }], ' /load'), caption: 'Cost per load for the three worked examples.', alt: 'Bar chart of dryer cost per load: 38 cents, 51 cents and $1.35' },
  },
  'how-to-calculate-percentage-increase': {
    'Examples': { svg: pctFig, caption: 'The base is always the starting value, so +25% and −20% connect the same two numbers.', alt: 'Diagram: 80 to 100 is a 25% increase, 100 to 80 is a 20% decrease' },
  },
  'how-much-electricity-does-a-gaming-pc-use': {
    'What it costs: worked examples': { svg: barChart([{ label: 'Entry-level, 150 W', value: 2.45, text: '$2.45' }, { label: 'Mid-range, 400 W', value: 6.5, text: '$6.50' }, { label: 'High-end, 700 W', value: 11.4, text: '$11.40' }], ' /mo'), caption: 'Monthly cost at 4 hours of gaming a day, 80% average load and $0.17/kWh.', alt: 'Bar chart of gaming PC monthly electricity cost: $2.45, $6.50 and $11.40' },
  },
  'navy-tape-test-body-fat': {
    'How to take the measurements': { svg: navyFig, caption: 'Where to place the tape for the Navy method.', alt: 'Diagram of a figure showing tape positions at the neck, waist and hips' },
  },
  'how-much-does-it-cost-to-run-a-dehumidifier': {
    'Cost formula and examples': { svg: barChart([{ label: '300 W, 8 h/day', value: 8.6, text: '$8.60' }, { label: '500 W, 8 h/day', value: 14.3, text: '$14.30' }, { label: '500 W, 24 h/day', value: 30.6, text: '$30.60' }], ' /mo'), caption: 'Monthly cost for each scenario at $0.17/kWh.', alt: 'Bar chart of dehumidifier monthly cost: $8.60, $14.30 and $30.60' },
  },
  'how-much-gravel-for-a-driveway': {
    'Gravel for common driveway sizes': { svg: barChart([[10, 40], [12, 50], [12, 60], [12, 100], [20, 50]].map(([w, l]) => { const t = (l * w * 4) / 12 / 27 * 1.4; return { label: `${w} × ${l} ft`, value: t, text: t.toFixed(1) }; }), ' tons'), caption: 'Tons of typical gravel at 4 inches deep (1.4 t/yd³), before adding 10% extra.', alt: 'Bar chart of gravel tons for driveway sizes at 4 inches deep' },
  },
  'how-much-does-it-cost-to-run-a-space-heater': {
    'What a space heater costs': { svg: barChart([{ label: '2 hours a day', value: 12.24, text: '$12' }, { label: '5 hours a day', value: 30.6, text: '$31' }, { label: '8 hours a day', value: 48.96, text: '$49' }], ' /mo'), caption: 'Monthly cost of a 1,500 W heater cycling 80% of the time, at $0.17/kWh.', alt: 'Bar chart of space heater monthly cost: $12, $31 and $49' },
  },
  'how-much-topsoil-do-i-need': {
    'How deep should topsoil be?': { svg: barChart([{ label: '1 inch', value: 324, text: '324' }, { label: '2 inches', value: 162, text: '162' }, { label: '4 inches', value: 81, text: '81' }, { label: '6 inches', value: 54, text: '54' }, { label: '12 inches', value: 27, text: '27' }], ' sq ft'), caption: 'Area one cubic yard of topsoil covers at each depth.', alt: 'Bar chart of square feet covered by one cubic yard of topsoil at different depths' },
  },
  'how-to-calculate-one-rep-max': {
    'Turning your 1RM into training weights': { svg: barChart([{ label: '60% · warm-up', value: 68.8, text: '69' }, { label: '70% · 10–12 reps', value: 80.2, text: '80' }, { label: '80% · 6–8 reps', value: 91.7, text: '92' }, { label: '85% · 4–6 reps', value: 97.4, text: '97' }, { label: '90% · 2–4 reps', value: 103.1, text: '103' }], ' kg'), caption: 'Training weights for the worked example: an estimated one-rep max of 114.6 kg from 100 kg × 5 reps.', alt: 'Bar chart of training weights from a 114.6 kg one-rep max: 69 kg at 60%, 80 kg at 70%, 92 kg at 80%, 97 kg at 85% and 103 kg at 90%' },
  },
  'how-to-calculate-macros': {
    'Worked example: a 2,250 kcal plan': { svg: barChart([{ label: 'Protein 144 g', value: 576, text: '576' }, { label: 'Fat 63 g', value: 563, text: '563' }, { label: 'Carbs 278 g', value: 1112, text: '1,112' }], ' kcal'), caption: 'Where the 2,250 kcal go in the worked example: protein and fat are set first, carbs fill the rest.', alt: 'Bar chart of calories by macro for a 2,250 kcal plan: protein 144 g is 576 kcal, fat 63 g is 563 kcal and carbs 278 g is 1,112 kcal' },
  },
  'how-to-calculate-bmr': {
    'Mifflin-St Jeor vs Harris-Benedict': { svg: barChart([{ label: 'Mifflin-St Jeor', value: 1780, text: '1,780' }, { label: 'Katch-McArdle (18% fat)', value: 1787, text: '1,787' }, { label: 'Revised Harris-Benedict', value: 1854, text: '1,854' }, { label: 'Original Harris-Benedict', value: 1865, text: '1,865' }], ' kcal'), caption: 'BMR for the same 30-year-old man (80 kg, 180 cm) with each equation.', alt: 'Bar chart of BMR for one man by equation: Mifflin-St Jeor 1,780 kcal, Katch-McArdle 1,787, revised Harris-Benedict 1,854 and original Harris-Benedict 1,865' },
  },
  'how-to-calculate-tdee': {
    'Step 2: multiply by your activity level': { svg: barChart([{ label: 'Sedentary ×1.2', value: 2091, text: '2,091' }, { label: 'Light ×1.375', value: 2396, text: '2,396' }, { label: 'Moderate ×1.55', value: 2701, text: '2,701' }, { label: 'Very active ×1.725', value: 3006, text: '3,006' }], ' kcal'), caption: 'TDEE for the example man (BMR 1,743 kcal) at each activity level.', alt: 'Bar chart of TDEE by activity level from 2,091 to 3,006 kcal' },
  },
  'how-to-calculate-days-between-two-dates': {
    'Days between dates in Excel and Google Sheets': { svg: barChart([{ label: 'Days, end excluded', value: 80, text: '80' }, { label: 'Days, both included', value: 81, text: '81' }, { label: 'Weekdays (Mon–Fri)', value: 57, text: '57' }], ' days'), caption: '14 March to 2 June 2026 counted three ways. The weekday count includes both dates, like NETWORKDAYS.', alt: 'Bar chart: 80 days with the end date excluded, 81 with both dates included, 57 weekdays' },
  },
  'how-much-electricity-does-a-dishwasher-use': {
    'What each load costs': { svg: barChart([{ label: '3 loads a week', value: 2.39, text: '$2.39' }, { label: '5 loads a week', value: 3.98, text: '$3.98' }, { label: '7 loads a week', value: 5.57, text: '$5.57' }], ' /mo'), caption: 'Monthly cost at 1.08 kWh per cycle and $0.17/kWh.', alt: 'Bar chart of dishwasher monthly cost: $2.39, $3.98 and $5.57' },
  },
  'how-many-tiles-do-i-need': {
    'Tiles per square foot for common sizes': { svg: barChart([{ label: '24 × 24 in', value: 25, text: '25' }, { label: '12 × 24 in', value: 49, text: '49' }, { label: '12 × 12 in', value: 98, text: '98' }, { label: '6 × 6 in', value: 384, text: '384' }, { label: '4 × 4 in', value: 846, text: '846' }], ' tiles'), caption: 'Tiles needed for 100 sq ft with a 1/8 in grout joint, before adding waste.', alt: 'Bar chart of tiles per 100 sq ft: 25 for 24 × 24 in, 49 for 12 × 24 in, 98 for 12 × 12 in, 384 for 6 × 6 in and 846 for 4 × 4 in' },
  },
  'how-much-flooring-do-i-need': {
    'How much extra flooring to buy': { svg: barChart([{ label: 'Room area only', value: 210, text: '210' }, { label: '+5% simple room', value: 220.5, text: '221' }, { label: '+10% most rooms', value: 231, text: '231' }, { label: '+15% diagonal', value: 241.5, text: '242' }, { label: '+20% herringbone', value: 252, text: '252' }], ' sq ft'), caption: 'Flooring to buy for a 210 sq ft room at each waste allowance, before rounding up to whole boxes.', alt: 'Bar chart: 210 sq ft room needs 221 sq ft at 5% waste, 231 at 10%, 242 at 15% and 252 at 20%' },
  },
  'how-much-paint-do-i-need': {
    'Paint for common room sizes': { svg: barChart([{ label: '10 × 10 ft', value: 1.62, text: '1.62' }, { label: '12 × 12 ft', value: 1.99, text: '1.99' }, { label: '14 × 12 ft', value: 2.09, text: '2.09' }, { label: '16 × 12 ft', value: 2.27, text: '2.27' }, { label: '20 × 15 ft', value: 2.7, text: '2.70' }], ' gal'), caption: 'Wall paint for two coats at 350 sq ft per gallon, 8 ft walls, doors and windows subtracted.', alt: 'Bar chart of gallons of wall paint for two coats: 1.62 for a 10 × 10 ft room, 1.99 for 12 × 12, 2.09 for 14 × 12, 2.27 for 16 × 12 and 2.70 for 20 × 15' },
  },
  'how-much-concrete-do-i-need': {
    'How thickness changes the amount': { svg: barChart([{ label: '3.5 inches', value: 54, text: '54' }, { label: '4 inches', value: 62, text: '62' }, { label: '5 inches', value: 77, text: '77' }, { label: '6 inches', value: 92, text: '92' }, { label: '8 inches', value: 123, text: '123' }], ' bags'), caption: '80 lb bags for a 10 × 10 ft slab at each thickness, including 10% extra.', alt: 'Bar chart of 80 lb concrete bags for a 10 by 10 ft slab: 54 at 3.5 inches, 62 at 4, 77 at 5, 92 at 6 and 123 at 8 inches' },
  },
  'how-much-does-it-cost-to-run-a-refrigerator': {
    'What different fridges cost to run': { svg: barChart([{ label: 'Mini fridge', value: 42.5, text: '$43' }, { label: 'Top-freezer 18 cu ft', value: 68, text: '$68' }, { label: 'Bottom-freezer', value: 93.5, text: '$94' }, { label: 'Side-by-side', value: 110.5, text: '$111' }, { label: '20-year-old fridge', value: 187, text: '$187' }], ' /yr'), caption: 'Yearly running cost at $0.17/kWh, using typical label kWh for each fridge type.', alt: 'Bar chart of yearly fridge running cost: $43 mini fridge, $68 top-freezer, $94 bottom-freezer, $111 side-by-side and $187 for a 20-year-old fridge' },
  },
  'how-much-does-it-cost-to-run-a-tv': {
    'How many watts does a TV use by screen size?': { svg: barChart([{ label: '32 inch', value: 9.31, text: '$9' }, { label: '43 inch', value: 17.06, text: '$17' }, { label: '55 inch', value: 27.92, text: '$28' }, { label: '65 inch', value: 37.23, text: '$37' }, { label: '75 inch', value: 49.64, text: '$50' }, { label: '85 inch', value: 65.15, text: '$65' }], ' /yr'), caption: 'Yearly cost of typical LED TVs at 5 hours a day and $0.17/kWh.', alt: 'Bar chart of yearly TV running cost: $9 for 32 inch, $17 for 43, $28 for 55, $37 for 65, $50 for 75 and $65 for 85 inch' },
  },
  'how-much-does-it-cost-to-run-a-ceiling-fan': {
    'How many watts does a ceiling fan use?': { svg: barChart([{ label: 'Table fan 25 W', value: 15.51, text: '$16' }, { label: 'BLDC fan 30 W', value: 18.62, text: '$19' }, { label: 'Pedestal 45 W', value: 27.92, text: '$28' }, { label: 'Standard 60 W', value: 37.23, text: '$37' }, { label: 'Older fan 75 W', value: 46.54, text: '$47' }], ' /yr'), caption: 'Yearly cost at 10 hours a day, every day, and $0.17/kWh.', alt: 'Bar chart of yearly fan running cost: $16 table fan, $19 BLDC fan, $28 pedestal fan, $37 standard ceiling fan and $47 for an older 75 W fan' },
  },
  'how-much-does-it-cost-to-run-a-freezer': {
    'What different freezers cost to run': { svg: barChart([{ label: 'Small chest 5 cu ft', value: 34, text: '$34' }, { label: 'Chest 15 cu ft', value: 56.1, text: '$56' }, { label: 'Upright manual', value: 68, text: '$68' }, { label: 'Upright frost-free', value: 102, text: '$102' }, { label: '20-year-old chest', value: 119, text: '$119' }], ' /yr'), caption: 'Yearly running cost at $0.17/kWh, using typical label kWh for each freezer type.', alt: 'Bar chart of yearly freezer running cost: $34 small chest, $56 15 cu ft chest, $68 manual-defrost upright, $102 frost-free upright and $119 for a 20-year-old chest freezer' },
  },
  'how-much-does-it-cost-to-run-a-washing-machine': {
    'How many kWh does a wash use?': { svg: barChart([{ label: 'Cold / 20 °C', value: 13.26, text: '$13' }, { label: '30 °C', value: 19.89, text: '$20' }, { label: '40 °C', value: 28.73, text: '$29' }, { label: '60 °C', value: 53.04, text: '$53' }, { label: '90 °C', value: 97.24, text: '$97' }], ' /yr'), caption: 'Yearly cost of five loads a week at each wash temperature, at $0.17/kWh, for a machine that heats its own water.', alt: 'Bar chart of yearly washing machine running cost: $13 cold, $20 at 30 °C, $29 at 40 °C, $53 at 60 °C and $97 at 90 °C' },
  },
};
