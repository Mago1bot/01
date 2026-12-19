/* LOIRA DO BONFIM — EP01 "A mulher de Santa Tereza"
 * Biblioteca de desenho: personagens, ambientes e cenas.
 * Tudo sai destas funções — as imagens do storyboard e a animação usam
 * exatamente o mesmo desenho, para garantir consistência de personagem e ambiente.
 * Estilo: ilustração chapada (flat), contorno escuro, paleta noturna limitada. NÃO realista.
 */
const LB = (() => {
  const W = 1920, H = 1080;

  // ---------- PALETA (bíblia visual) ----------
  const P = {
    ceu0: '#060a16', ceu1: '#141d38', ceu2: '#2d2846',
    serra: '#111a32', predio: '#0e1630', janela: '#f2b25c',
    sodio: '#f2a541', sodioClaro: '#ffd59a',
    calcada: '#252b3d', rua: '#141927', pedra: '#1c2335',
    fach: ['#2c4a52', '#5e4430', '#5a3442', '#4e4a40', '#33405e', '#3f5a48'],
    pele1: '#a8714f', pele1s: '#7d523a', cabelo1: '#17120f',
    jaqueta: '#46566a', jaquetaS: '#323f50', camisa: '#1c2232', jeans: '#2a3a56',
    pele2: '#ead7c6', pele2s: '#c9b3a3', loiro: '#efe1ac', loiroS: '#c4b277',
    vestido: '#efe7d4', vestidoS: '#bfb497', vinho: '#6e1f2e', boca: '#9b3444',
    carro: '#c4c8c6', carroS: '#8f9593', vidro: '#1a2438',
    muro: '#6f6b62', muroS: '#4b4843', ferro: '#0b0e16',
    tela: '#7fe0d2', ui: '#0e1a24', interior: '#0b0f1a',
    L: '#05070d'
  };
  const TAGS = {
    'DOCUMENTADO': '#4fb3a9',
    'RELATO ORAL': '#e0a44a',
    'HIPÓTESE': '#b48ad6',
    'RECONSTRUÇÃO': '#8fa3c4',
    'FALA': '#f3dfa2'
  };

  // ---------- utilidades ----------
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const easeOut = k => 1 - Math.pow(1 - clamp(k), 3);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const rng = seed => { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647, (s - 1) / 2147483646); };
  const f = n => Math.round(n * 10) / 10;
  const membro = (d, cor, w) =>
    `<path d="${d}" stroke="${P.L}" stroke-width="${w + 6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" stroke="${cor}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const C = `stroke="${P.L}" stroke-width="3" stroke-linejoin="round"`;
  const txt = (x, y, s, cor, conteudo, extra = '') =>
    `<text x="${x}" y="${y}" font-size="${s}" fill="${cor}" font-family="Georgia, 'Times New Roman', serif" ${extra}>${conteudo}</text>`;
  const sans = (x, y, s, cor, conteudo, extra = '') =>
    `<text x="${x}" y="${y}" font-size="${s}" fill="${cor}" font-family="'Segoe UI', Arial, Helvetica, sans-serif" ${extra}>${conteudo}</text>`;

  const DEFS = `<defs>
    <linearGradient id="ceuG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.ceu0}"/><stop offset=".62" stop-color="${P.ceu1}"/><stop offset="1" stop-color="${P.ceu2}"/></linearGradient>
    <linearGradient id="coneG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sodioClaro}" stop-opacity=".42"/><stop offset="1" stop-color="${P.sodio}" stop-opacity="0"/></linearGradient>
    <radialGradient id="pocaG"><stop offset="0" stop-color="${P.sodio}" stop-opacity=".45"/><stop offset="1" stop-color="${P.sodio}" stop-opacity="0"/></radialGradient>
    <radialGradient id="brilhoG"><stop offset="0" stop-color="${P.sodioClaro}" stop-opacity=".9"/><stop offset=".35" stop-color="${P.sodio}" stop-opacity=".35"/><stop offset="1" stop-color="${P.sodio}" stop-opacity="0"/></radialGradient>
    <radialGradient id="portaG"><stop offset="0" stop-color="#ffd38a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>
    <linearGradient id="farolG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff4d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></linearGradient>
    <radialGradient id="escuroG"><stop offset="0" stop-color="#000" stop-opacity="1"/><stop offset=".7" stop-color="#03050a" stop-opacity=".95"/><stop offset="1" stop-color="#0a0f1c" stop-opacity=".9"/></radialGradient>
    <radialGradient id="telaGlow"><stop offset="0" stop-color="${P.tela}" stop-opacity=".45"/><stop offset="1" stop-color="${P.tela}" stop-opacity="0"/></radialGradient>
    <linearGradient id="vidroG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1022"/><stop offset="1" stop-color="#1d2440"/></linearGradient>
    <pattern id="pedraP" width="64" height="28" patternUnits="userSpaceOnUse"><rect width="64" height="28" fill="${P.rua}"/><rect x="2" y="2" width="28" height="11" rx="3" fill="${P.pedra}"/><rect x="34" y="2" width="28" height="11" rx="3" fill="${P.pedra}"/><rect x="-14" y="15" width="28" height="11" rx="3" fill="${P.pedra}"/><rect x="18" y="15" width="28" height="11" rx="3" fill="${P.pedra}"/><rect x="50" y="15" width="28" height="11" rx="3" fill="${P.pedra}"/></pattern>
    <filter id="borrao" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="borraoLeve" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
    <clipPath id="clipPara"><path d="M690,40 L1920,40 L1920,610 L760,640 Z"/></clipPath>
    <clipPath id="clipLateral"><path d="M0,120 L560,90 L600,520 L0,560 Z"/></clipPath>
    <clipPath id="clipEspelho"><rect x="1250" y="62" width="330" height="118" rx="26"/></clipPath>
  </defs>`;
  const svg = (inner, w = W, h = H) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${DEFS}${inner}</svg>`;

  const cam = (z, cx, cy, inner) => `<g transform="translate(${f(W / 2 - cx * z)},${f(H / 2 - cy * z)}) scale(${z})">${inner}</g>`;
  // ---------- CÉU / CIDADE ----------
  function ceu(t = 0) {
    const r = rng(7); let s = `<rect width="${W}" height="${H}" fill="url(#ceuG)"/>`;
    for (let i = 0; i < 70; i++) {
      const x = r() * W, y = r() * 430, a = .25 + .5 * Math.abs(Math.sin(t * 1.3 + i));
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r() * 1.6 + .5)}" fill="#dfe6ff" opacity="${f(a * 10) / 10}"/>`;
    }
    return s;
  }
  // Serra do Curral estilizada + prédios distantes (marca visual de BH)
  function cidadeLonge(t = 0, dx = 0, base = 640) {
    let s = `<g transform="translate(${f(dx)},0)">`;
    s += `<path d="M-200,${base} C0,${base - 110} 180,${base - 150} 380,${base - 120} C560,${base - 95} 700,${base - 175} 900,${base - 160} C1100,${base - 145} 1250,${base - 95} 1450,${base - 130} C1650,${base - 160} 1900,${base - 120} 2300,${base - 90} L2300,${base + 60} L-200,${base + 60} Z" fill="${P.serra}"/>`;
    [[560, base - 210], [1180, base - 200]].forEach(([x, y], i) => {
      s += `<line x1="${x}" y1="${y + 60}" x2="${x}" y2="${y}" stroke="#1d2747" stroke-width="4"/>`;
      s += `<circle cx="${x}" cy="${y}" r="5" fill="#ff3b3b" opacity="${Math.sin(t * 3 + i) > 0 ? .95 : .25}"/>`;
    });
    const r = rng(42);
    for (let x = -200; x < 2300;) {
      const w = 40 + r() * 70, h = 40 + r() * 140;
      s += `<rect x="${f(x)}" y="${f(base + 20 - h)}" width="${f(w)}" height="${f(h + 40)}" fill="${P.predio}"/>`;
      for (let wy = base + 30 - h; wy < base + 10; wy += 16)
        for (let wx = x + 7; wx < x + w - 8; wx += 13)
          if (r() > .78) s += `<rect x="${f(wx)}" y="${f(wy)}" width="5" height="7" fill="${P.janela}" opacity=".7"/>`;
      x += w + 4 + r() * 10;
    }
    return s + `</g>`;
  }

  // ---------- POSTE (luz de sódio) ----------
  function poste(x, chao = 820, alt = 470) {
    const top = chao - alt;
    return `<polygon points="${x + 58},${top + 22} ${x - 150},${chao + 40} ${x + 280},${chao + 40}" fill="url(#coneG)"/>
      <ellipse cx="${x + 60}" cy="${chao + 30}" rx="240" ry="55" fill="url(#pocaG)"/>
      <rect x="${x - 6}" y="${top}" width="12" height="${alt}" fill="#10141f" ${C}/>
      <path d="M${x},${top + 6} Q${x + 30},${top - 16} ${x + 62},${top + 8}" stroke="#10141f" stroke-width="9" fill="none"/>
      <path d="M${x + 44},${top + 8} L${x + 80},${top + 8} L${x + 72},${top + 20} L${x + 52},${top + 20} Z" fill="#202634" ${C}/>
      <circle cx="${x + 62}" cy="${top + 22}" r="70" fill="url(#brilhoG)"/>`;
  }

  // ---------- RUA DE SANTA TEREZA (cenário) ----------
  // mundo de 2600px; a câmera desloca com dx
  const FACHADAS = [
    { x: -60, w: 300, h: 330, c: 0, tipo: 'casa' },
    { x: 250, w: 340, h: 300, c: 1, tipo: 'bar', placa: 'BAR' },
    { x: 600, w: 280, h: 360, c: 2, tipo: 'casa' },
    { x: 890, w: 360, h: 310, c: 3, tipo: 'bar', placa: 'BOTECO' },
    { x: 1260, w: 300, h: 340, c: 4, tipo: 'casa' },
    { x: 1570, w: 250, h: 300, c: 5, tipo: 'bar', placa: 'ESPETINHO' },
    // esquina (rua transversal entre 1820 e 2060)
    { x: 2060, w: 320, h: 330, c: 2, tipo: 'casa' },
    { x: 2390, w: 300, h: 300, c: 0, tipo: 'casa' }
  ];
  function fachada(F, t) {
    const base = 780, y = base - F.h, cor = P.fach[F.c];
    let s = `<rect x="${F.x}" y="${y}" width="${F.w}" height="${F.h}" fill="${cor}" ${C}/>`;
    s += `<rect x="${F.x - 8}" y="${y - 14}" width="${F.w + 16}" height="18" fill="#141a2a" ${C}/>`;
    s += `<rect x="${F.x}" y="${y}" width="${F.w}" height="${F.h}" fill="#000" opacity=".28"/>`;
    const r = rng(F.x + 999);
    if (F.tipo === 'bar') {
      const dx = F.x + F.w * .5 - 55;
      s += `<ellipse cx="${dx + 55}" cy="${base - 60}" rx="190" ry="130" fill="url(#portaG)"/>`;
      s += `<rect x="${dx}" y="${base - 190}" width="110" height="190" fill="#ffcf80" ${C}/>`;
      s += `<rect x="${dx + 8}" y="${base - 182}" width="94" height="182" fill="#f0a850" opacity=".55"/>`;
      // silhuetas dentro do bar
      s += `<path d="M${dx + 30},${base} l0,-70 q12,-22 24,0 l0,70 Z" fill="#3a2418" opacity=".8"/><circle cx="${dx + 42}" cy="${base - 92}" r="13" fill="#3a2418" opacity=".8"/>`;
      s += `<rect x="${dx - 20}" y="${base - 250}" width="150" height="40" rx="4" fill="#141a2a" ${C}/>`;
      s += sans(dx + 55, base - 222, 22, '#ffd59a', F.placa, `text-anchor="middle" font-weight="700" letter-spacing="3"`);
      s += `<rect x="${F.x + 22}" y="${y + 40}" width="70" height="80" fill="#e9a95a" opacity=".75" ${C}/>`;
      s += `<rect x="${F.x + F.w - 92}" y="${y + 40}" width="70" height="80" fill="#2a3350" ${C}/>`;
    } else {
      for (let i = 0; i < 2; i++) {
        const wx = F.x + 40 + i * (F.w - 150), aceso = r() > .5;
        s += `<rect x="${wx}" y="${y + 60}" width="70" height="95" fill="${aceso ? '#d89a52' : '#232b45'}" opacity="${aceso ? .8 : 1}" ${C}/>`;
        s += `<line x1="${wx + 35}" y1="${y + 60}" x2="${wx + 35}" y2="${y + 155}" stroke="${P.L}" stroke-width="3"/>`;
      }
      s += `<rect x="${F.x + F.w / 2 - 40}" y="${base - 160}" width="80" height="160" fill="#1a1f30" ${C}/>`;
    }
    return s;
  }
  function varal(x1, x2, y, t) {
    const sag = 60, mx = (x1 + x2) / 2;
    let s = `<path d="M${x1},${y} Q${mx},${y + sag * 2} ${x2},${y}" stroke="#0a0d16" stroke-width="2" fill="none"/>`;
    for (let i = 1; i < 12; i++) {
      const k = i / 12, bx = (1 - k) * (1 - k) * x1 + 2 * (1 - k) * k * mx + k * k * x2,
        by = (1 - k) * (1 - k) * y + 2 * (1 - k) * k * (y + sag * 2) + k * k * y;
      const a = .65 + .35 * Math.sin(t * 2 + i * 1.7);
      s += `<circle cx="${f(bx)}" cy="${f(by + 6)}" r="14" fill="${P.sodio}" opacity="${f(a * .25 * 10) / 10}"/><circle cx="${f(bx)}" cy="${f(by + 6)}" r="5" fill="${P.sodioClaro}" opacity="${f(a * 10) / 10}"/>`;
    }
    return s;
  }
  function mesa(x, t, n = 2) {
    let s = '';
    const r = rng(x + 5);
    for (let i = 0; i < n; i++) {
      const px = x + (i ? 70 : -70), mov = Math.sin(t * 1.5 + x + i) * 3;
      s += `<path d="M${px - 22},800 L${px - 26},735 Q${px},${712 + mov} ${px + 26},735 L${px + 22},800 Z" fill="#0a0e19"/>`;
      s += `<circle cx="${px + (i ? -4 : 4)}" cy="${f(706 + mov)}" r="17" fill="#0a0e19"/>`;
      if (r() > .4) s += `<rect x="${px + (i ? -38 : 24)}" y="${728}" width="9" height="20" fill="#e9b15a" opacity=".8"/>`;
    }
    s += `<rect x="${x - 40}" y="752" width="80" height="8" fill="#141a2a" ${C}/><rect x="${x - 4}" y="760" width="8" height="40" fill="#141a2a"/>`;
    s += `<rect x="${x - 14}" y="734" width="10" height="18" fill="#f2c26a"/><rect x="${x + 4}" y="738" width="9" height="14" fill="#f2c26a"/>`;
    return s;
  }
  function ruaSantaTereza(t, dx = 0, extra = '') {
    let s = ceu(t) + cidadeLonge(t, dx * .2, 470);
    s += `<g transform="translate(${f(dx)},0)">`;
    FACHADAS.forEach(F => s += fachada(F, t));
    // rua transversal (esquina)
    s += `<rect x="1820" y="560" width="240" height="225" fill="#0d1222"/><polygon points="1820,780 2060,780 2000,600 1880,600" fill="#151b2c"/>`;
    s += varal(250, 890, 520, t) + varal(890, 1570, 515, t + 1) + varal(1570, 1820, 525, t + 2);
    s += `<rect x="-200" y="780" width="3000" height="62" fill="${P.calcada}" ${C}/>`;
    s += `<rect x="-200" y="836" width="3000" height="10" fill="#2f3650"/>`;
    s += `<rect x="-200" y="846" width="3000" height="240" fill="url(#pedraP)"/>`;
    s += mesa(420, t) + mesa(1060, t, 2) + mesa(1690, t, 1);
    s += poste(130, 820) + poste(1950, 820);
    s += extra;
    s += `</g>`;
    return s;
  }

  // ---------- MOTORISTA ----------
  // Homem, ~40 anos, pele morena, cabelo crespo curto, barba por fazer, jaqueta cinza-azulada.
  // Ele NÃO fala. Só expressão e gesto.
  function cabecaMotorista(o = {}) {
    const ox = o.olhoX || 0, oy = o.olhoY || 0;
    const r = rng(11); let cab = '';
    for (let i = 0; i < 22; i++) {
      const k = i / 21, ang = Math.PI * (1.05 + 0.85 * k);
      const cx = -5 + Math.cos(ang) * 78 + (r() - .5) * 8, cy = -22 + Math.sin(ang) * 80 + (r() - .5) * 8;
      cab += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(20 + r() * 7)}" fill="${P.cabelo1}"/>`;
    }
    return `<g>
      <path d="M-30,40 L30,40 L35,100 L-25,100 Z" fill="${P.pele1s}" ${C}/>
      ${cab}
      <path d="M-70,-10 C-75,-80 -20,-104 30,-98 C75,-92 92,-55 90,-20 L106,8 C108,14 103,17 96,17 L92,17 C95,30 92,48 74,60 C50,74 0,72 -30,56 C-60,40 -68,20 -70,-10 Z" fill="${P.pele1}" ${C}/>
      <path d="M-20,30 C10,52 50,56 86,24 C93,40 88,52 74,60 C50,74 0,72 -30,56 Z" fill="${P.pele1s}" opacity=".55"/>
      <ellipse cx="-22" cy="2" rx="12" ry="19" fill="${P.pele1s}" ${C}/>
      <path d="M-50,-60 C-30,-100 40,-110 70,-70 C40,-82 0,-80 -50,-60 Z" fill="${P.cabelo1}"/>
      <path d="M44,-40 Q60,-48 78,-40" stroke="${P.cabelo1}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="${62 + ox}" cy="${-20 + oy}" rx="5.5" ry="${o.piscar ? 1 : 6.5}" fill="#0c0c10"/>
      <path d="M78,40 Q84,42 88,38" stroke="${P.pele1s}" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>`;
  }
  function motoristaPerfil(x, y, s = 1, o = {}) {
    // busto de perfil virado para a direita (dentro do carro)
    return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">
      <path d="M-170,150 C-150,90 -70,78 -10,86 C60,92 130,120 150,180 L180,520 L-210,520 Z" fill="${P.jaqueta}" ${C}/>
      <path d="M-10,86 C30,90 70,100 95,118 L60,180 Z" fill="${P.jaquetaS}"/>
      <path d="M-30,82 L36,88 L26,150 L-14,138 Z" fill="${P.camisa}" ${C}/>
      ${cabecaMotorista(o)}
    </g>`;
  }
  function motoristaCorpo(x, y, s = 1, o = {}) {
    // corpo inteiro, 3/4 virado para a direita; (x,y) = pés
    const ph = o.passo || 0, a = Math.sin(ph) * 22;
    const cel = o.celular ? `<rect x="50" y="-395" width="22" height="38" rx="4" fill="#0d1220" ${C}/><rect x="53" y="-391" width="16" height="30" fill="${P.tela}"/><circle cx="62" cy="-376" r="70" fill="url(#telaGlow)"/>` : '';
    return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">
      <ellipse cx="0" cy="0" rx="70" ry="10" fill="#000" opacity=".35"/>
      ${membro(`M-14,-270 L${f(-16 - a)},-12`, P.jeans, 30)}
      ${membro(`M14,-270 L${f(16 + a)},-12`, P.jeans, 30)}
      <ellipse cx="${f(-12 - a)}" cy="-8" rx="24" ry="10" fill="#111" ${C}/>
      <ellipse cx="${f(22 + a)}" cy="-8" rx="24" ry="10" fill="#111" ${C}/>
      <path d="M-58,-470 C-62,-400 -54,-320 -50,-262 L52,-262 C58,-330 62,-410 54,-470 Q0,-492 -58,-470 Z" fill="${P.jaqueta}" ${C}/>
      <path d="M-14,-480 L22,-480 L18,-420 L-8,-430 Z" fill="${P.camisa}"/>
      ${membro(`M-50,-455 Q-70,-380 ${f(-58 - a * .3)},-300`, P.jaqueta, 26)}
      <circle cx="${f(-58 - a * .3)}" cy="-292" r="13" fill="${P.pele1}" ${C}/>
      ${membro(`M50,-455 Q70,-410 ${o.celular ? '58,-372' : f(60 + a * .3) + ',-300'}`, P.jaqueta, 26)}
      <circle cx="${o.celular ? 58 : f(60 + a * .3)}" cy="${o.celular ? -364 : -292}" r="13" fill="${P.pele1}" ${C}/>
      ${cel}
      <g transform="translate(6,-560) scale(.46)">${cabecaMotorista(o)}</g>
    </g>`;
  }

  // ---------- A MULHER ----------
  // Cabelo loiro-claro ondulado na altura do ombro, vestido marfim de corte clássico,
  // cinto e bolsa vinho. Rosto sereno, pouco iluminado. Sem nome, sem identidade.
  function cabelosMulherTras() {
    return `<path d="M-42,-468 C-50,-525 50,-525 42,-468 C50,-440 54,-418 40,-404 L-40,-404 C-54,-418 -50,-440 -42,-468 Z" fill="${P.loiroS}" ${C}/>`;
  }
  function rostoMulher(o = {}) {
    const olho = o.olhosFechados ? `<path d="M-15,-462 q5,3 10,0 M5,-462 q5,3 10,0" stroke="#1a1420" stroke-width="2.5" fill="none"/>`
      : `<ellipse cx="-10" cy="-462" rx="5" ry="2.6" fill="#1a1420"/><ellipse cx="10" cy="-462" rx="5" ry="2.6" fill="#1a1420"/>`;
    return `<ellipse cx="0" cy="-460" rx="28" ry="34" fill="${P.pele2}" ${C}/>
      <path d="M4,-494 C24,-490 30,-470 28,-452 C26,-432 14,-428 4,-427 Z" fill="${P.pele2s}" opacity=".45"/>
      ${olho}
      <path d="M-16,-470 q6,-3 11,-1 M5,-471 q6,-2 11,1" stroke="#7a6a50" stroke-width="2" fill="none"/>
      <ellipse cx="0" cy="-441" rx="6.5" ry="2.6" fill="${P.boca}"/>
      <path d="M-32,-474 C-24,-506 26,-508 34,-474 C24,-490 2,-494 -6,-486 C-14,-480 -24,-478 -32,-474 Z" fill="${P.loiro}" ${C}/>
      <path d="M-33,-476 C-44,-452 -36,-430 -44,-410 C-30,-414 -26,-440 -28,-466 Z" fill="${P.loiro}" ${C}/>
      <path d="M33,-476 C44,-452 36,-430 44,-410 C30,-414 26,-440 28,-466 Z" fill="${P.loiro}" ${C}/>`;
  }
  function mulherCorpo(x, y, s = 1, o = {}) {
    const pose = o.pose || 'parada';
    if (pose === 'corre') return mulherCorrendo(x, y, s, o);
    const a = o.aceno || 0;
    const bracoDir = pose === 'acena'
      ? membro(`M42,-408 Q78,-430 ${f(84 + a * 14)},-505`, P.vestido, 20) + `<circle cx="${f(86 + a * 16)}" cy="-520" r="10" fill="${P.pele2}" ${C}/>`
      : membro(`M44,-408 Q60,-350 56,-292`, P.vestido, 20) + `<circle cx="56" cy="-282" r="10" fill="${P.pele2}" ${C}/>`;
    return `<g transform="translate(${f(x)},${f(y)}) scale(${s})" opacity="${o.opacidade ?? 1}">
      <ellipse cx="0" cy="0" rx="62" ry="9" fill="#000" opacity=".35"/>
      ${cabelosMulherTras()}
      ${membro('M-14,-152 L-16,-14', P.pele2s, 12)}${membro('M14,-152 L16,-14', P.pele2s, 12)}
      <ellipse cx="-18" cy="-8" rx="14" ry="7" fill="${P.vinho}" ${C}/><ellipse cx="18" cy="-8" rx="14" ry="7" fill="${P.vinho}" ${C}/>
      <path d="M-30,-322 C-56,-262 -80,-200 -88,-148 Q0,-132 88,-148 C80,-200 56,-262 30,-322 Z" fill="${P.vestido}" ${C}/>
      <path d="M-14,-310 Q-28,-230 -38,-150 M16,-310 Q30,-230 40,-152 M0,-312 L2,-142" stroke="${P.vestidoS}" stroke-width="3" fill="none"/>
      <path d="M30,-322 C56,-262 80,-200 88,-148 Q60,-142 40,-142 C46,-200 40,-270 20,-322 Z" fill="${P.vestidoS}" opacity=".5"/>
      <path d="M-46,-414 C-50,-380 -36,-340 -30,-318 L30,-318 C36,-340 50,-380 46,-414 Q0,-428 -46,-414 Z" fill="${P.vestido}" ${C}/>
      <rect x="-31" y="-328" width="62" height="12" fill="${P.vinho}" ${C}/>
      <rect x="-9" y="-440" width="18" height="26" fill="${P.pele2s}" ${C}/>
      <path d="M-16,-418 L0,-398 L16,-418" stroke="${P.vestidoS}" stroke-width="3" fill="none"/>
      ${membro('M-44,-408 Q-62,-350 -56,-292', P.vestido, 20)}
      <circle cx="-56" cy="-282" r="10" fill="${P.pele2}" ${C}/>
      <path d="M-56,-290 L-56,-276" stroke="${P.vinho}" stroke-width="3"/>
      <rect x="-74" y="-276" width="34" height="24" rx="5" fill="${P.vinho}" ${C}/>
      ${bracoDir}
      ${rostoMulher(o)}
    </g>`;
  }
  function mulherCorrendo(x, y, s = 1, o = {}) {
    const ph = o.fase || 0, sw = Math.sin(ph) * 34, sw2 = Math.cos(ph) * 18;
    return `<g transform="translate(${f(x)},${f(y)}) scale(${s})" opacity="${o.opacidade ?? 1}">
      <ellipse cx="0" cy="0" rx="58" ry="8" fill="#000" opacity=".35"/>
      ${membro(`M2,-150 L${f(sw)},-14`, P.pele2s, 12)}${membro(`M-2,-150 L${f(-sw)},-14`, P.pele2s, 12)}
      <ellipse cx="${f(sw + 6)}" cy="-8" rx="14" ry="6" fill="${P.vinho}" ${C}/><ellipse cx="${f(-sw + 6)}" cy="-8" rx="14" ry="6" fill="${P.vinho}" ${C}/>
      <path d="M-14,-322 C-40,-270 ${f(-96 - sw2)},-210 ${f(-104 - sw2)},-150 Q-30,-136 54,-152 C46,-210 30,-268 20,-322 Z" fill="${P.vestido}" ${C}/>
      <path d="M0,-312 Q-30,-230 ${f(-60 - sw2)},-150" stroke="${P.vestidoS}" stroke-width="3" fill="none"/>
      <path d="M-24,-414 C-30,-376 -20,-340 -16,-318 L24,-318 C32,-344 40,-380 30,-414 Q0,-426 -24,-414 Z" fill="${P.vestido}" ${C}/>
      <rect x="-17" y="-328" width="42" height="12" fill="${P.vinho}" ${C}/>
      ${membro(`M8,-404 Q${f(-20 - sw)},-360 ${f(-30 - sw)},-318`, P.vestido, 18)}
      ${membro(`M8,-404 Q${f(30 + sw)},-370 ${f(46 + sw)},-330`, P.vestido, 18)}
      <rect x="4" y="-440" width="16" height="26" fill="${P.pele2s}" ${C}/>
      <path d="M-18,-470 C-30,-520 50,-520 44,-470 C40,-446 20,-436 -12,-434 C-40,-430 ${f(-70 - sw2)},-420 ${f(-78 - sw2)},-404 C-58,-430 -30,-436 -18,-470 Z" fill="${P.loiro}" ${C}/>
      <path d="M24,-490 C44,-486 48,-462 44,-448 C40,-436 30,-432 22,-432 C8,-440 10,-480 24,-490 Z" fill="${P.pele2}" ${C}/>
    </g>`;
  }
  function rostoMulherBusto(x, y, s = 1, o = {}) {
    // busto frontal (retrovisor)
    return `<g transform="translate(${f(x)},${f(y)}) scale(${s})" opacity="${o.opacidade ?? 1}">
      ${cabelosMulherTras()}
      <path d="M-46,-412 C-60,-380 -66,-340 -70,-300 L70,-300 C66,-340 60,-380 46,-412 Q0,-426 -46,-412 Z" fill="${P.vestido}" ${C}/>
      <rect x="-9" y="-440" width="18" height="26" fill="${P.pele2s}" ${C}/>
      ${rostoMulher(o)}
    </g>`;
  }
  function vultoCabelo(x, y, s = 1, op = .5) {
    return `<g transform="translate(${f(x)},${f(y)}) scale(${s})" opacity="${op}">
      <path d="M-42,-468 C-50,-525 50,-525 42,-468 C50,-440 54,-418 40,-404 C20,-396 -20,-396 -40,-404 C-54,-418 -50,-440 -42,-468 Z" fill="${P.loiro}"/></g>`;
  }

  // ---------- CARRO (sedã prata, vista lateral, virado para a direita) ----------
  function carroLateral(x, y, s = 1, o = {}) {
    const k = o.portaAberta || 0, fx = -5 - 145 * (1 - k * .5);
    const roda = (cx) => `<circle cx="${cx}" cy="-38" r="40" fill="#0c0f16" ${C}/><circle cx="${cx}" cy="-38" r="18" fill="#59606b" ${C}/>` +
      `<line x1="${cx}" y1="-38" x2="${f(cx + 16 * Math.cos(o.giro || 0))}" y2="${f(-38 + 16 * Math.sin(o.giro || 0))}" stroke="#20242c" stroke-width="4"/>`;
    return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">
      ${o.farol ? `<polygon points="290,-112 1000,-185 1000,-5" fill="url(#farolG)"/>` : ''}
      <ellipse cx="0" cy="-2" rx="300" ry="14" fill="#000" opacity=".45"/>
      <path d="M-280,-50 L-280,-110 Q-275,-130 -240,-135 L-150,-140 L-90,-205 Q-80,-215 -60,-215 L90,-215 Q110,-215 125,-200 L190,-140 L262,-130 Q292,-125 294,-100 L294,-52 Q292,-40 272,-40 L-262,-40 Q-280,-40 -280,-50 Z" fill="${P.carro}" ${C}/>
      <path d="M-280,-82 L294,-82 L294,-52 Q292,-40 272,-40 L-262,-40 Q-280,-40 -280,-50 Z" fill="${P.carroS}"/>
      <path d="M-140,-142 L-86,-198 L-8,-198 L-8,-142 Z" fill="url(#vidroG)" ${C}/>
      <path d="M4,-142 L4,-198 L86,-198 L172,-142 Z" fill="url(#vidroG)" ${C}/>
      <path d="M-180,-140 L-280,-128" stroke="${P.L}" stroke-width="3"/>
      <line x1="-2" y1="-142" x2="-2" y2="-46" stroke="${P.L}" stroke-width="3"/>
      <line x1="-150" y1="-140" x2="-150" y2="-46" stroke="${P.L}" stroke-width="3"/>
      <line x1="150" y1="-140" x2="150" y2="-46" stroke="${P.L}" stroke-width="2"/>
      <rect x="-60" y="-118" width="26" height="6" rx="3" fill="#6a7178"/><rect x="88" y="-118" width="26" height="6" rx="3" fill="#6a7178"/>
      ${o.motorista ? `<path d="M30,-142 C26,-170 40,-190 60,-188 C80,-186 84,-166 80,-142 Z" fill="#090c14"/>` : ''}
      ${o.vulto ? `<path d="M-100,-142 C-104,-176 -60,-186 -50,-160 C-46,-150 -48,-146 -50,-142 Z" fill="${P.loiro}" opacity="${o.vulto}"/>` : ''}
      ${k > 0 ? `<path d="M-150,-142 L-2,-142 L-2,-46 L-150,-46 Z" fill="#0b0e18"/>
        <path d="M-4,-144 L-4,-44 L${f(fx)},${f(-36 + 16 * k)} L${f(fx)},${f(-150 - 14 * k)} Z" fill="${P.carro}" ${C}/>
        <path d="M-4,-144 L${f(fx)},${f(-150 - 14 * k)} L${f(fx + 10)},${f(-200 - 10 * k)} L-10,-196 Z" fill="url(#vidroG)" ${C}/>` : ''}
      <path d="M-235,-40 A55,55 0 0 1 -105,-40 Z" fill="#0b0d13"/><path d="M115,-40 A55,55 0 0 1 245,-40 Z" fill="#0b0d13"/>
      ${roda(-170)}${roda(180)}
      <rect x="276" y="-118" width="18" height="14" rx="3" fill="#fff1c9" ${C}/>
      <rect x="-282" y="-122" width="14" height="18" rx="3" fill="#c22b2b" ${C}/>
      ${o.freio ? `<circle cx="-282" cy="-113" r="40" fill="#ff3030" opacity=".25"/>` : ''}
    </g>`;
  }

  // ---------- CELULAR (tela do aplicativo genérico, sem marca real) ----------
  function telaCelular(estado, t = 0, w = 150, h = 270) {
    let s = `<rect x="0" y="0" width="${w}" height="${h}" rx="${w * .1}" fill="#05070c" ${C}/>`;
    s += `<rect x="${w * .05}" y="${h * .04}" width="${w * .9}" height="${h * .92}" rx="${w * .06}" fill="${P.ui}"/>`;
    const u = w / 150; // unidade
    const tx = (y, sz, cor, c, extra = '') => sans(w / 2, y * u, sz * u, cor, c, `text-anchor="middle" ${extra}`);
    // mapa de fundo genérico
    let mapa = '';
    for (let i = 1; i < 6; i++) mapa += `<line x1="${w * .05}" y1="${i * 45 * u}" x2="${w * .95}" y2="${i * 45 * u - 20 * u}" stroke="#1d3140" stroke-width="${3 * u}"/>`;
    for (let i = 1; i < 4; i++) mapa += `<line x1="${i * 40 * u}" y1="${h * .04}" x2="${i * 40 * u + 10 * u}" y2="${h * .96}" stroke="#1d3140" stroke-width="${3 * u}"/>`;
    if (estado === 'mapa') {
      s += mapa + `<circle cx="${w / 2}" cy="${h / 2}" r="${7 * u}" fill="${P.tela}"/><circle cx="${w / 2}" cy="${h / 2}" r="${(14 + 6 * Math.sin(t * 3)) * u}" fill="none" stroke="${P.tela}" stroke-width="${2 * u}" opacity=".6"/>`;
      s += tx(36, 12, '#9fb6c4', 'Procurando corridas…');
    } else if (estado === 'nova' || estado === 'novaCentro') {
      const aceito = t >= 1000; if (aceito) t -= 1000; const k = clamp(t), centro = estado === 'novaCentro';
      s += mapa + `<rect x="${w * .05}" y="${110 * u}" width="${w * .9}" height="${150 * u}" fill="#0b1520"/>`;
      s += tx(132, 13, P.tela, 'NOVA CORRIDA', 'font-weight="700" letter-spacing="1"');
      s += tx(156, 12, '#e8eef2', centro ? 'Embarque: Centro' : 'Embarque: 1,2 km');
      s += tx(174, 11, '#9fb6c4', centro ? '4 min · 3,8 km' : '3 min · Sta. Tereza');
      s += `<circle cx="${w / 2}" cy="${60 * u}" r="${26 * u}" fill="none" stroke="#1d3140" stroke-width="${5 * u}"/>`;
      s += `<circle cx="${w / 2}" cy="${60 * u}" r="${26 * u}" fill="none" stroke="${P.tela}" stroke-width="${5 * u}" stroke-dasharray="${f(163 * u * (1 - k))} 999" transform="rotate(-90 ${w / 2} ${60 * u})"/>`;
      s += tx(66, 16, '#e8eef2', String(Math.max(0, Math.ceil(10 * (1 - k)))), 'font-weight="700"');
      const apertado = aceito;
      s += `<rect x="${w * .14}" y="${200 * u}" width="${w * .72}" height="${36 * u}" rx="${18 * u}" fill="${apertado ? '#3fae8f' : P.tela}"/>`;
      s += tx(223, 13, '#06222a', apertado ? 'ACEITA ✓' : 'ACEITAR', 'font-weight="700"');
    } else if (estado === 'perdida') {
      s += mapa + `<rect x="${w * .05}" y="${100 * u}" width="${w * .9}" height="${80 * u}" fill="#2a1418"/>`;
      s += tx(132, 13, '#ff8a8a', 'CORRIDA EXPIROU', 'font-weight="700"');
      s += tx(154, 11, '#d7c2c2', 'Tempo para aceitar');
      s += tx(170, 11, '#d7c2c2', 'esgotado');
    } else if (estado === 'rota') {
      s += mapa + `<path d="M${w * .5},${h * .85} L${w * .5},${h * .55} L${w * .75},${h * .35} L${w * .75},${h * .15}" stroke="${P.tela}" stroke-width="${6 * u}" fill="none" stroke-linecap="round"/>`;
      s += `<polygon points="${w * .5 - 9 * u},${h * .86} ${w * .5 + 9 * u},${h * .86} ${w * .5},${h * .8}" fill="#fff"/>`;
      s += `<rect x="${w * .05}" y="${h * .04}" width="${w * .9}" height="${40 * u}" fill="#0b1520"/>`;
      s += tx(30, 13, '#e8eef2', 'A caminho · Centro', 'font-weight="700"');
    }
    return s;
  }

  // ---------- INTERIOR DO CARRO ----------
  function luzesPassando(t, vel, clipId = 'clipPara', y0 = 300) {
    const r = rng(77); let s = '';
    for (let i = 0; i < 26; i++) {
      const base = r() * 2600, y = y0 + r() * 260, rad = 8 + r() * 26, cor = r() > .8 ? '#ff6b5b' : (r() > .5 ? P.sodio : '#ffe3b0');
      const x = ((base - t * vel) % 2600 + 2600) % 2600 - 300;
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad * 2.2)}" fill="${cor}" opacity=".12"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rad * .5)}" fill="${cor}" opacity=".7"/>`;
    }
    return s;
  }
  function interiorCarro(t, o = {}) {
    const vel = o.vel ?? 0;
    let s = `<rect width="${W}" height="${H}" fill="${P.interior}"/>`;
    // para-brisa com o lado de fora
    s += `<g clip-path="url(#clipPara)"><rect width="${W}" height="${H}" fill="url(#ceuG)"/>`;
    s += o.fora === 'cemiterio'
      ? `<g transform="translate(-500,-120) scale(1.2)">${cemiterioFundo(t, { semCeu: true, portao: .55 })}</g>`
      : cidadeLonge(t, -t * vel * .05, 470);
    s += `<polygon points="1200,470 1440,470 1920,640 700,640" fill="#121726"/>`;
    for (let i = 0; i < 6; i++) {
      const k = ((i / 6 + t * vel / 3000) % 1), y = 470 + k * k * 180, w = 4 + k * 26;
      s += `<rect x="${f(1320 - w / 2)}" y="${f(y)}" width="${f(w)}" height="${f(6 + k * 18)}" fill="#d9cfa0" opacity="${f(.3 + k * .5)}"/>`;
    }
    if (vel > 0) s += luzesPassando(t, vel);
    s += `</g>`;
    // colunas, teto, painel
    s += `<path d="M690,40 L760,640 L720,640 L640,40 Z" fill="#0e1322" ${C}/>`;
    s += `<rect x="0" y="0" width="${W}" height="48" fill="#0d1120"/>`;
    s += `<path d="M560,600 C900,560 1500,580 1920,600 L1920,1080 L560,1080 Z" fill="#0a0d18" ${C}/>`;
    s += `<path d="M700,630 C1000,600 1500,612 1920,628" stroke="#1d2438" stroke-width="6" fill="none"/>`;
    s += `<rect x="1300" y="700" width="260" height="70" rx="10" fill="#0f1424" ${C}/>`;
    s += `<rect x="1320" y="712" width="80" height="12" rx="4" fill="#3fd0c0" opacity=".6"/>`;
    // vidro lateral atrás do motorista
    s += `<path d="M0,120 L560,90 L600,520 L0,560 Z" fill="#0c1222"/>`;
    s += `<g clip-path="url(#clipLateral)" opacity=".45">${vel > 0 ? luzesPassando(t * 1.3, vel, '', 160) : ''}</g>`;
    s += `<path d="M0,120 L560,90 L600,520 L0,560 Z" fill="none" ${C}/>`;
    // motorista
    s += motoristaPerfil(470, 470, 1.15, o.motorista || {});
    // volante (de lado) e braço
    const hx = o.maoX ?? 790, hy = o.maoY ?? 650;
    s += `<ellipse cx="830" cy="700" rx="42" ry="200" fill="none" stroke="#06080f" stroke-width="34"/>`;
    s += `<ellipse cx="830" cy="700" rx="42" ry="200" fill="none" stroke="#1a2032" stroke-width="18"/>`;
    s += membro(`M590,640 Q690,690 ${f(hx)},${f(hy)}`, P.jaqueta, 64);
    s += `<circle cx="${f(hx + 12)}" cy="${f(hy - 4)}" r="24" fill="${P.pele1}" ${C}/>`;
    // celular no suporte
    const ph = o.tela || 'mapa';
    s += `<rect x="1004" y="592" width="12" height="40" fill="#0a0d16"/>`;
    s += `<circle cx="1085" cy="470" r="200" fill="url(#telaGlow)"/>`;
    s += `<g transform="translate(990,300) scale(1.25)">${telaCelular(ph, o.telaT ?? t, 150, 270)}</g>`;
    // retrovisor
    s += `<rect x="1408" y="40" width="14" height="30" fill="#0a0d16"/>`;
    s += `<g clip-path="url(#clipEspelho)"><rect x="1250" y="62" width="330" height="118" fill="#101626"/>`;
    s += `<path d="M1250,62 L1580,62 L1580,104 L1250,104 Z" fill="#141c34"/>`;
    s += luzesPassando(t, vel * .6, '', 70).replace(/r="(\d+\.?\d*)"/g, (m, r) => `r="${f(r * .35)}"`);
    s += `<rect x="1250" y="120" width="330" height="70" fill="#0c1020"/>`;
    if (o.espelho === 'mulher') s += rostoMulherBusto(1470, 590, 1.05, { olhosFechados: false });
    if (o.espelho === 'vulto') s += vultoCabelo(1470, 590, 1.05, o.vultoOp ?? .5);
    s += `</g><rect x="1250" y="62" width="330" height="118" rx="26" fill="none" stroke="#06080f" stroke-width="10"/>`;
    return s;
  }

  // ---------- CEMITÉRIO DO BONFIM (exterior estilizado, não é planta fiel) ----------
  const GX = 1150; // centro do portão
  function cemiterioFundo(t, o = {}) {
    let s = o.semCeu ? '' : ceu(t);
    if (!o.semCeu) s += cidadeLonge(t, 0, 470);
    // silhuetas atrás do muro: túmulos, cruzes, ciprestes, capela
    s += `<path d="M1480,430 L1480,300 Q1540,230 1600,300 L1600,430 Z" fill="#0d1324"/><rect x="1534" y="215" width="12" height="40" fill="#0d1324"/><rect x="1524" y="226" width="32" height="10" fill="#0d1324"/>`;
    const r = rng(303);
    for (let i = 0; i < 16; i++) {
      const x = 40 + i * 120 + r() * 60, h = 30 + r() * 60;
      if (r() > .5) s += `<rect x="${f(x)}" y="${f(430 - h)}" width="40" height="${f(h)}" fill="#0f1528"/><rect x="${f(x + 16)}" y="${f(430 - h - 34)}" width="8" height="34" fill="#0f1528"/><rect x="${f(x + 6)}" y="${f(430 - h - 24)}" width="28" height="8" fill="#0f1528"/>`;
      else s += `<path d="M${f(x)},430 L${f(x)},${f(430 - h)} Q${f(x + 22)},${f(430 - h - 26)} ${f(x + 44)},${f(430 - h)} L${f(x + 44)},430 Z" fill="#0f1528"/>`;
    }
    [150, 420, 760, 1380, 1720, 1860].forEach((x, i) => s += `<ellipse cx="${x}" cy="${330 - (i % 2) * 40}" rx="32" ry="${150 + (i % 2) * 40}" fill="#0a1020"/>`);
    // muro
    const muro = (x1, x2) => `<rect x="${x1}" y="430" width="${x2 - x1}" height="372" fill="${P.muro}" ${C}/>
      <rect x="${x1 - 6}" y="418" width="${x2 - x1 + 12}" height="22" fill="${P.muroS}" ${C}/>
      <rect x="${x1}" y="430" width="${x2 - x1}" height="372" fill="#000" opacity=".42"/>`;
    s += muro(-20, GX - 140) + muro(GX + 140, 1940);
    for (let i = 0; i < 9; i++) s += `<rect x="${f(40 + i * 230 + r() * 40)}" y="${f(560 + r() * 140)}" width="${f(60 + r() * 90)}" height="${f(20 + r() * 60)}" fill="#2a2823" opacity=".35"/>`;
    // pilares e arco
    const pil = x => `<rect x="${x - 34}" y="350" width="68" height="452" fill="${P.muro}" ${C}/><rect x="${x - 34}" y="350" width="68" height="452" fill="#000" opacity=".35"/><rect x="${x - 42}" y="334" width="84" height="24" fill="${P.muroS}" ${C}/><circle cx="${x}" cy="318" r="16" fill="${P.muroS}" ${C}/>`;
    // interior escuro do portão
    s += `<rect x="${GX - 106}" y="420" width="212" height="382" fill="url(#escuroG)"/>`;
    s += `<path d="M${GX - 106},800 L${GX - 30},560 L${GX + 30},560 L${GX + 106},800 Z" fill="#141826" opacity=".7"/>`;
    s += `<path d="M${GX - 106},430 Q${GX},330 ${GX + 106},430" stroke="${P.ferro}" stroke-width="10" fill="none"/>`;
    for (let i = -4; i <= 4; i++) s += `<line x1="${GX + i * 22}" y1="${f(430 - (1 - Math.pow(i / 4.8, 2)) * 85)}" x2="${GX + i * 22}" y2="432" stroke="${P.ferro}" stroke-width="5"/>`;
    // folha esquerda fechada
    s += `<rect x="${GX - 106}" y="432" width="104" height="368" fill="none" stroke="${P.ferro}" stroke-width="8"/>`;
    for (let i = 1; i < 7; i++) s += `<line x1="${GX - 106 + i * 15}" y1="432" x2="${GX - 106 + i * 15}" y2="800" stroke="${P.ferro}" stroke-width="5"/>`;
    s += `<line x1="${GX - 106}" y1="560" x2="${GX - 2}" y2="560" stroke="${P.ferro}" stroke-width="6"/>`;
    // folha direita entreaberta (ângulo = o.portao, 0 fechado, 1 aberto)
    const ab = o.portao ?? .55, lw = 104 * Math.cos(ab * 1.3), xh = GX + 106;
    s += `<g><polygon points="${xh},432 ${f(xh - lw)},${f(432 + 24 * ab)} ${f(xh - lw)},${f(800 + 10 * ab)} ${xh},800" fill="none" stroke="${P.ferro}" stroke-width="8"/>`;
    for (let i = 1; i < 7; i++) { const xx = xh - lw * i / 7; s += `<line x1="${f(xx)}" y1="${f(432 + 24 * ab * i / 7)}" x2="${f(xx)}" y2="${f(800 + 10 * ab * i / 7)}" stroke="${P.ferro}" stroke-width="5"/>`; }
    s += `</g>`;
    s += pil(GX - 140) + pil(GX + 140);
    s += sans(GX, 312, 20, '#b8b2a2', '', '');
    // calçada e rua
    s += `<rect x="-20" y="800" width="1960" height="52" fill="${P.calcada}" ${C}/>`;
    s += `<rect x="-20" y="852" width="1960" height="240" fill="${P.rua}"/>`;
    for (let i = 0; i < 9; i++) s += `<rect x="${i * 240 + 40}" y="960" width="120" height="8" fill="#3a4050"/>`;
    s += poste(330, 820, 500);
    return s;
  }

  // ---------- MAPA (esquemático, fora de escala) ----------
  const ROTA = [[1560, 690, 'SANTA TEREZA'], [1380, 640], [1200, 610, 'FLORESTA'], [1040, 650], [900, 640, 'CENTRO'], [790, 560], [660, 470, 'LAGOINHA'], [560, 400], [430, 330, 'BONFIM']];
  function mapa(t, d) {
    const p = ease(seg(t, 1, d - 4));
    let s = `<rect width="${W}" height="${H}" fill="#0a1020"/>`;
    const r = rng(9);
    for (let i = 0; i < 60; i++) {
      const x = r() * W, y = r() * H, a = r() * Math.PI;
      s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + Math.cos(a) * 400)}" y2="${f(y + Math.sin(a) * 400)}" stroke="#16203a" stroke-width="${f(2 + r() * 5)}"/>`;
    }
    s += `<path d="M300,900 C700,780 1100,820 1500,760 C1700,730 1850,760 1980,740" stroke="#1d2a4a" stroke-width="14" fill="none"/>`;
    // comprimento total
    const segs = []; let tot = 0;
    for (let i = 1; i < ROTA.length; i++) { const l = Math.hypot(ROTA[i][0] - ROTA[i - 1][0], ROTA[i][1] - ROTA[i - 1][1]); segs.push(l); tot += l; }
    const alvo = tot * p; let acc = 0, pts = [`${ROTA[0][0]},${ROTA[0][1]}`], cx = ROTA[0][0], cy = ROTA[0][1];
    for (let i = 1; i < ROTA.length; i++) {
      if (acc + segs[i - 1] <= alvo) { acc += segs[i - 1]; cx = ROTA[i][0]; cy = ROTA[i][1]; pts.push(`${cx},${cy}`); }
      else { const k = (alvo - acc) / segs[i - 1]; cx = lerp(ROTA[i - 1][0], ROTA[i][0], k); cy = lerp(ROTA[i - 1][1], ROTA[i][1], k); pts.push(`${f(cx)},${f(cy)}`); break; }
    }
    s += `<polyline points="${ROTA.map(q => q[0] + ',' + q[1]).join(' ')}" stroke="#25345a" stroke-width="10" fill="none" stroke-dasharray="4 14" stroke-linecap="round"/>`;
    s += `<polyline points="${pts.join(' ')}" stroke="${P.sodio}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    acc = 0;
    ROTA.forEach((q, i) => {
      if (i) acc += segs[i - 1];
      if (!q[2]) return;
      const vis = acc <= alvo + 1;
      s += `<circle cx="${q[0]}" cy="${q[1]}" r="10" fill="${vis ? P.sodioClaro : '#2b3a60'}"/>`;
      s += sans(q[0] + (i === ROTA.length - 1 ? -20 : 20), q[1] + (i === 0 ? 48 : -22), 30, vis ? '#e8e2cf' : '#3a4a70', q[2], `font-weight="700" letter-spacing="4" ${i === ROTA.length - 1 ? 'text-anchor="end"' : ''}`);
    });
    s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(26 + 6 * Math.sin(t * 6))}" fill="${P.sodio}" opacity=".25"/><circle cx="${f(cx)}" cy="${f(cy)}" r="13" fill="#fff4d6" ${C}/>`;
    // marcador do cemitério
    const kc = seg(t, d - 9.5, d - 8);
    if (kc > 0) {
      const [bx, by] = ROTA[ROTA.length - 1];
      s += `<g opacity="${f(kc * 10) / 10}"><rect x="${bx - 40}" y="${by - 150}" width="80" height="80" rx="8" fill="#1a2440" ${C}/>
        <path d="M${bx - 22},${by - 80} L${bx - 22},${by - 118} Q${bx},${by - 140} ${bx + 22},${by - 118} L${bx + 22},${by - 80}" stroke="${P.vestido}" stroke-width="4" fill="none"/>
        <line x1="${bx}" y1="${by - 130}" x2="${bx}" y2="${by - 84}" stroke="${P.vestido}" stroke-width="3"/>
        <line x1="${bx - 30}" y1="${by - 108}" x2="${bx + 30}" y2="${by - 108}" stroke="${P.vestido}" stroke-width="0"/>
        ${sans(bx + 60, by - 120, 30, '#f2ead6', 'Cemitério do Bonfim', 'font-weight="700"')}
        ${sans(bx + 60, by - 84, 24, TAGS['DOCUMENTADO'], 'inaugurado em 1897 · o primeiro de BH')}</g>`;
    }
    s += sans(W - 60, H - 50, 20, '#4a5a80', 'mapa esquemático · fora de escala · trajeto reconstruído', 'text-anchor="end"');
    return s;
  }

  // =========================================================
  //                        CENAS
  // =========================================================
  const titulo = (op) => `<g opacity="${f(op * 100) / 100}">
      <rect x="0" y="330" width="${W}" height="300" fill="#04060c" opacity=".55"/>
      ${txt(W / 2, 470, 110, '#f2ead6', 'LOIRA DO BONFIM', 'text-anchor="middle" letter-spacing="14"')}
      <line x1="${W / 2 - 300}" y1="505" x2="${W / 2 + 300}" y2="505" stroke="${P.sodio}" stroke-width="3"/>
      ${txt(W / 2, 565, 46, P.sodioClaro, 'EP01 · A mulher de Santa Tereza', 'text-anchor="middle" font-style="italic"')}
      ${sans(W / 2, 610, 22, '#9aa6c0', 'lenda urbana de Belo Horizonte · reconstrução ficcional', 'text-anchor="middle" letter-spacing="3"')}
    </g>`;

  const CENAS = [
    { id: 'S01', nome: 'Santa Tereza, 1h da manhã', d: 11, chave: 5.5,
      desc: 'Plano geral em travelling lateral pela rua boêmia: bares abertos, mesas na calçada, varal de lâmpadas. Título do episódio.',
      draw: (t, d) => ruaSantaTereza(t, -380 * ease(t / d)) + titulo(seg(t, 1.5, 3) * (1 - seg(t, 8.5, 10))) },
    { id: 'S02', nome: 'A corrida que expira', d: 11, chave: 7.5,
      desc: 'Interior do carro. O celular toca uma corrida; ele demora a reagir, a corrida expira. Causa: noite fraca, ele fica disponível para a passageira de rua.',
      draw: (t) => {
        const st = t < 2 ? 'mapa' : (t < 6.2 ? 'nova' : 'perdida');
        const reach = seg(t, 5.2, 6.4), recua = seg(t, 7.5, 8.5);
        const k = reach * (1 - recua);
        return interiorCarro(t, { vel: 0, tela: st, telaT: st === 'nova' ? (t - 2) / 4.2 : t,
          motorista: { olhoX: t > 5 && t < 9 ? 2 : -8, olhoY: t > 5 && t < 9 ? 6 : 0, piscar: Math.abs(t - 9.4) < .12 },
          maoX: lerp(790, 1000, k), maoY: lerp(650, 560, k) });
      } },
    { id: 'S03', nome: 'O aceno na esquina', d: 10, chave: 6.5,
      desc: 'A mesma rua do S01 (mesma posição de câmera do fim do travelling). Mulher sob o poste da esquina acena; o carro entra pela esquerda e para.',
      draw: (t, d) => {
        const cx = lerp(-320, 1160, easeOut(seg(t, .5, 5.5)));
        return ruaSantaTereza(t, -380, '') +
          `<g transform="translate(-380,0)">${mulherCorpo(1900, 830, .56, { pose: t < 6.6 ? 'acena' : 'parada', aceno: Math.sin(t * 5) })}</g>` +
          carroLateral(cx, 925, .72, { farol: true, motorista: true, giro: cx / 30, freio: t > 4.4 });
      } },
    { id: 'S04', nome: '"Bonfim, por favor."', d: 12, chave: 4.2,
      desc: 'Interior. Ela já está no banco de trás; aparece só no retrovisor. Única fala: "Bonfim, por favor." O carro sai.',
      draw: (t) => interiorCarro(t, { vel: lerp(0, 420, ease(seg(t, 6, 9))), tela: 'mapa', espelho: 'mulher',
        motorista: { olhoX: t > 1.5 && t < 5.5 ? 4 : 0, olhoY: t > 1.5 && t < 5.5 ? -9 : 0, piscar: Math.abs(t - 6) < .12 } }) },
    { id: 'S05', nome: 'O caminho até o Bonfim', d: 18, chave: 14,
      desc: 'Mapa esquemático: Santa Tereza → Floresta → Centro → Lagoinha → Bonfim. Dado documentado: Cemitério do Bonfim, 1897. Relato oral: a lenda.',
      draw: (t, d) => mapa(t, d) },
    { id: 'S06', nome: 'O portão meio aberto', d: 12, chave: 7.4,
      desc: 'Muro do cemitério, portão entreaberto. O carro para. "Aqui." Ela desce e corre pelo portão sem pagar, sem olhar para trás.',
      draw: (t) => {
        // rua de mão única: ela desce pelo lado do muro (lado oposto à câmera) e surge atrás do carro
        const cx = lerp(-500, 400, easeOut(seg(t, 0, 3.4)));
        const surge = seg(t, 4.4, 5.0), rk = seg(t, 5.0, 9.2);
        const mx = lerp(520, GX + 6, ease(rk)), my = lerp(840, 806, ease(rk));
        const mop = surge * (1 - seg(t, 8.5, 9.4));
        const sw = 1 + (t > 9.2 ? Math.sin((t - 9.2) * 5) * .25 * Math.exp(-(t - 9.2)) : 0);
        let s = cemiterioFundo(t, { portao: .55 * sw });
        if (mop > 0) s += mulherCorpo(mx, my, lerp(.52, .44, rk), rk > 0 ? { pose: 'corre', fase: t * 13, opacidade: mop } : { pose: 'parada', opacidade: mop });
        s += carroLateral(cx, 960, 1.15, { farol: true, motorista: true, giro: cx / 40, freio: t > 2.4 });
        return s;
      } },
    { id: 'S07', nome: 'Ele desce', d: 13, chave: 9,
      desc: 'Ele sai do carro, celular na mão. Corrida por fora do aplicativo: sem registro, sem nome, sem pagamento. Dá dois passos na direção do portão.',
      draw: (t) => {
        // ele sai pelo lado do muro e contorna a frente do carro
        const sai = seg(t, .4, 1.6), andar = seg(t, 7, 10.5);
        const x = lerp(780, 960, ease(andar)), y = lerp(860, 830, ease(andar)) + (1 - ease(sai)) * 60;
        const inner = cemiterioFundo(t, { portao: .55 }) +
          motoristaCorpo(x, y, .5, { celular: true, passo: andar > 0 && andar < 1 ? t * 7 : 0, olhoX: 4 }) +
          carroLateral(400, 960, 1.15, { farol: true, giro: 0 });
        return cam(1.45, 820, 690, inner);
      } },
    { id: 'S08', nome: 'Corrida no Centro', d: 11, chave: 5.5,
      desc: 'Close no celular: nova corrida no Centro, 4 minutos. Dessa vez ele aceita na hora — efeito direto da corrida perdida no S02.',
      draw: (t) => {
        const tremor = t < 1.6 ? Math.sin(t * 90) * 6 : 0;
        const st = t < 8 ? 'novaCentro' : 'rota';
        let s = `<rect width="${W}" height="${H}" fill="#070a14"/>`;
        s += `<g filter="url(#borrao)" opacity=".85"><rect x="1100" y="300" width="300" height="560" fill="#05070c"/><rect x="0" y="260" width="1920" height="380" fill="${P.muro}" opacity=".35"/><circle cx="330" cy="180" r="160" fill="${P.sodio}" opacity=".55"/><rect x="0" y="760" width="1920" height="320" fill="#151b2b"/></g>`;
        s += `<circle cx="960" cy="560" r="520" fill="url(#telaGlow)"/>`;
        s += `<g transform="translate(${f(740 + tremor)},90) rotate(-4)">`;
        s += `<path d="M-60,980 C-40,820 -20,700 20,620 L460,620 C500,700 520,820 540,980 Z" fill="${P.pele1}" ${C}/>`;
        s += `<g transform="scale(2.95)">${telaCelular(st, st === 'novaCentro' ? (Math.min(t, 4.2) - .5) / 9 + (t > 4.2 ? 1000 : 0) : t, 150, 300)}</g>`;
        const press = seg(t, 3.6, 4.2) * (1 - seg(t, 4.6, 5.2));
        s += `<path d="M300,${f(1060 - press * 220)} C330,${f(900 - press * 220)} 360,${f(800 - press * 200)} 330,${f(760 - press * 200)} C300,${f(720 - press * 200)} 260,${f(740 - press * 200)} 250,${f(800 - press * 200)} L230,${f(1060 - press * 220)} Z" fill="${P.pele1}" ${C}/>`;
        s += `<path d="M-60,980 C-60,760 -30,700 -10,640 L40,700 C20,780 10,860 20,980 Z" fill="${P.pele1s}" ${C}/>`;
        s += `<path d="M-80,1100 L-60,940 L560,940 L580,1100 Z" fill="${P.jaqueta}" ${C}/>`;
        s += `</g>`;
        return s;
      } },
    { id: 'S09', nome: 'O banco de trás', d: 13, chave: 8.9,
      desc: 'O carro arranca; o portão fica entreaberto. Interior: no retrovisor, por um instante, um vulto de cabelo claro no banco de trás. Ele não olha. Gancho para o EP02.',
      draw: (t) => {
        if (t < 4.6) {
          const cx = lerp(400, 2400, Math.pow(seg(t, .8, 4.6), 2));
          return cemiterioFundo(t, { portao: .55 }) + carroLateral(cx, 960, 1.15, { farol: true, motorista: true, giro: cx / 40 });
        }
        if (t < 11) {
          const vis = t > 8.2 && t < 9.7 ? (Math.sin(t * 40) > -.3 ? .5 : .15) : 0;
          return interiorCarro(t, { vel: 520, tela: 'rota', espelho: vis ? 'vulto' : 'vazio', vultoOp: vis,
            motorista: { olhoX: 0, piscar: Math.abs(t - 7) < .12 } });
        }
        const op = seg(t, 11.3, 12.2);
        return `<rect width="${W}" height="${H}" fill="#020308"/>` +
          `<g opacity="${f(op * 100) / 100}">${sans(W / 2, 470, 30, '#8fa3c4', 'NO PRÓXIMO EPISÓDIO', 'text-anchor="middle" letter-spacing="8"')}
           ${txt(W / 2, 570, 84, '#f2ead6', 'EP02 · O banco de trás', 'text-anchor="middle"')}</g>`;
      } },
    { id: 'S10', nome: 'Cartela final', d: 8, chave: 4,
      desc: 'Legenda das camadas (documentado, relato oral, hipótese, reconstrução) e aviso: nenhuma identidade é atribuída à mulher.',
      draw: (t) => {
        let s = `<rect width="${W}" height="${H}" fill="#04060c"/>`;
        s += txt(W / 2, 200, 56, '#f2ead6', 'Como ler este episódio', 'text-anchor="middle"');
        const linhas = [
          ['DOCUMENTADO', 'O Cemitério do Bonfim existe e foi inaugurado em 1897, o primeiro de Belo Horizonte.'],
          ['RELATO ORAL', 'A Loira do Bonfim é uma lenda urbana contada há décadas na cidade, com muitas versões.'],
          ['HIPÓTESE', 'Explicações possíveis apresentadas como possibilidade, nunca como fato.'],
          ['RECONSTRUÇÃO', 'O motorista, a corrida e os diálogos são ficção criada para este episódio.']
        ];
        linhas.forEach(([tag, tx], i) => {
          const op = seg(t, .3 + i * .5, 1 + i * .5), y = 330 + i * 120;
          s += `<g opacity="${f(op * 100) / 100}"><rect x="260" y="${y - 38}" width="300" height="52" rx="26" fill="${TAGS[tag]}" opacity=".18" stroke="${TAGS[tag]}" stroke-width="2"/>${sans(410, y - 3, 24, TAGS[tag], tag, 'text-anchor="middle" font-weight="700" letter-spacing="3"')}${sans(600, y - 2, 28, '#d9deea', tx)}</g>`;
        });
        s += `<g opacity="${f(seg(t, 2.8, 3.8) * 100) / 100}">${sans(W / 2, 880, 26, '#9aa6c0', 'Nenhum nome, família ou identidade real é atribuído à mulher desta história.', 'text-anchor="middle"')}
          ${txt(W / 2, 960, 40, P.sodioClaro, 'LOIRA DO BONFIM · EP01', 'text-anchor="middle" letter-spacing="6"')}</g>`;
        return s;
      } }
  ];
  let acc = 0; CENAS.forEach(c => { c.t0 = acc; acc += c.d; });
  const DURACAO = acc;

  // ---------- NARRAÇÃO / FALAS (tempo local de cada cena) ----------
  // tag: camada da informação. FALA = única voz da personagem.
  const DEIXAS = [
    ['S01', .8, 10.6, 'RECONSTRUÇÃO', 'Belo Horizonte, 2026. Sexta-feira, quase uma da manhã. Em Santa Tereza ainda tem bar aberto, mesa na calçada, música saindo pela porta.'],
    ['S02', .3, 10.6, 'RECONSTRUÇÃO', 'Ele roda por aplicativo há dois anos. Uma corrida toca. Ele demora pra aceitar, e ela expira. Noite fraca, conta pra pagar.'],
    ['S03', .3, 9.7, 'RECONSTRUÇÃO', 'Por isso, quando uma mulher acena da esquina, ele para. Corrida por fora do aplicativo. Bem vestida, cabelo claro, sozinha.'],
    ['S04', .4, 3.0, 'RECONSTRUÇÃO', 'Ela entra e senta atrás.'],
    ['S04', 3.2, 5.6, 'FALA', 'Bonfim, por favor.'],
    ['S04', 6.0, 11.6, 'RECONSTRUÇÃO', 'É só o que ela diz. Ele também não pergunta mais nada.'],
    ['S05', .4, 5.6, 'RECONSTRUÇÃO', 'O caminho corta a cidade: Floresta, Centro, Lagoinha, Bonfim.'],
    ['S05', 5.8, 10.8, 'DOCUMENTADO', 'No Bonfim fica o cemitério mais antigo de Belo Horizonte, inaugurado em 1897.'],
    ['S05', 11.0, 17.7, 'RELATO ORAL', 'Há décadas, boêmios e motoristas contam ali a história de uma loira que pede carona até o cemitério.'],
    ['S06', .4, 2.4, 'RECONSTRUÇÃO', 'Perto do muro, ela fala de novo.'],
    ['S06', 2.5, 4.2, 'FALA', 'Aqui.'],
    ['S06', 4.4, 11.7, 'RECONSTRUÇÃO', 'Ela abre a porta e desce rápido. Passa pelo portão meio aberto. Não paga. Não olha pra trás.'],
    ['S07', .4, 5.6, 'RECONSTRUÇÃO', 'Ele desce. Corrida por fora do aplicativo: sem registro, sem nome, sem pagamento.'],
    ['S07', 5.8, 12.7, 'HIPÓTESE', 'Pode ter sido só um calote. É a explicação mais simples. Ele dá dois passos na direção do portão.'],
    ['S08', .4, 10.6, 'RECONSTRUÇÃO', 'O celular vibra. Corrida no Centro, embarque em quatro minutos. Dessa vez ele aceita na hora. A conta do mês decide por ele.'],
    ['S09', .4, 4.4, 'RECONSTRUÇÃO', 'Ele arranca. O portão fica pra trás, meio aberto.'],
    ['S09', 5.0, 10.9, 'RECONSTRUÇÃO', 'No retrovisor, o banco de trás parece vazio. Ele não olha. Ainda.']
  ].map(([id, a, b, tag, texto]) => { const c = CENAS.find(c => c.id === id); return { cena: id, t0: c.t0 + a, t1: c.t0 + b, tag, texto, fala: tag === 'FALA' }; });

  // camada visível no canto (por cena), independente da fala
  const TAG_CENA = { S01: 'RECONSTRUÇÃO', S02: 'RECONSTRUÇÃO', S03: 'RECONSTRUÇÃO', S04: 'RECONSTRUÇÃO', S06: 'RECONSTRUÇÃO', S07: 'RECONSTRUÇÃO', S08: 'RECONSTRUÇÃO', S09: 'RECONSTRUÇÃO' };

  function cenaEm(T) {
    T = clamp(T, 0, DURACAO - 1e-3);
    const c = CENAS.find(c => T >= c.t0 && T < c.t0 + c.d) || CENAS[CENAS.length - 1];
    return { cena: c, t: T - c.t0 };
  }
  function quadro(T) { const { cena, t } = cenaEm(T); return svg(cena.draw(t, cena.d)); }

  // ---------- FOLHAS DE MODELO (para revisão de consistência) ----------
  function folhaMotorista() {
    let s = `<rect width="${W}" height="${H}" fill="#0c1120"/>`;
    s += txt(60, 90, 52, '#f2ead6', 'PERSONAGEM · O motorista') + sans(60, 132, 24, '#9aa6c0', 'Não fala. Homem ~40 anos, pele morena, cabelo crespo curto, barba por fazer, jaqueta cinza-azulada, jeans.');
    s += `<g>${motoristaPerfil(380, 520, 1.2, {})}</g>`;
    s += `<g transform="translate(0,0)">${motoristaCorpo(950, 960, 1.15, {})}</g>`;
    s += `<g>${motoristaCorpo(1320, 960, 1.15, { celular: true, passo: 1, olhoX: 4 })}</g>`;
    [['pele', P.pele1], ['sombra', P.pele1s], ['cabelo', P.cabelo1], ['jaqueta', P.jaqueta], ['camisa', P.camisa], ['jeans', P.jeans]].forEach(([n, c], i) => {
      s += `<rect x="1600" y="${240 + i * 110}" width="70" height="70" rx="10" fill="${c}" stroke="#fff" stroke-width="2"/>` + sans(1690, 270 + i * 110, 22, '#e6e9f2', n) + sans(1690, 298 + i * 110, 18, '#8a96b0', c);
    });
    s += sans(380, 1040, 20, '#8a96b0', 'busto · interior do carro', 'text-anchor="middle"') + sans(950, 1040, 20, '#8a96b0', 'corpo · neutro', 'text-anchor="middle"') + sans(1320, 1040, 20, '#8a96b0', 'corpo · celular, andando', 'text-anchor="middle"');
    return svg(s);
  }
  function folhaMulher() {
    let s = `<rect width="${W}" height="${H}" fill="#0c1120"/>`;
    s += txt(60, 90, 52, '#f2ead6', 'PERSONAGEM · A mulher') + sans(60, 132, 24, '#9aa6c0', 'Sem nome, sem identidade. Cabelo loiro-claro ondulado, vestido marfim clássico, cinto e bolsa vinho. Fala só: "Bonfim, por favor." / "Aqui."');
    s += mulherCorpo(260, 960, 1.15, { pose: 'parada' });
    s += mulherCorpo(620, 960, 1.15, { pose: 'acena', aceno: .6 });
    s += mulherCorpo(1000, 960, 1.15, { pose: 'corre', fase: 1.2 });
    s += `<rect x="1180" y="300" width="330" height="330" rx="20" fill="#101626" stroke="#06080f" stroke-width="8"/>`;
    s += `<g clip-path="url(#cM)"><defs><clipPath id="cM"><rect x="1180" y="300" width="330" height="330" rx="20"/></clipPath></defs>${rostoMulherBusto(1345, 1050, 1.4)}</g>`;
    [['cabelo', P.loiro], ['cabelo sombra', P.loiroS], ['pele', P.pele2], ['vestido', P.vestido], ['vestido sombra', P.vestidoS], ['cinto/bolsa', P.vinho]].forEach(([n, c], i) => {
      s += `<rect x="1600" y="${240 + i * 110}" width="70" height="70" rx="10" fill="${c}" stroke="#fff" stroke-width="2"/>` + sans(1690, 270 + i * 110, 22, '#e6e9f2', n) + sans(1690, 298 + i * 110, 18, '#8a96b0', c);
    });
    ['parada', 'acena (S03)', 'corre (S06)'].forEach((n, i) => s += sans([260, 620, 1000][i], 1040, 20, '#8a96b0', n, 'text-anchor="middle"'));
    s += sans(1345, 670, 20, '#8a96b0', 'rosto · retrovisor (S04)', 'text-anchor="middle"');
    return svg(s);
  }
  const AMBIENTES = [
    { id: 'A01', arq: 'A01_ambiente_rua_santa_tereza', nome: 'Ambiente · Rua de Santa Tereza', draw: () => ruaSantaTereza(2, -190) },
    { id: 'A02', arq: 'A02_ambiente_interior_carro', nome: 'Ambiente · Interior do carro', draw: () => interiorCarro(2, { vel: 0, tela: 'mapa', espelho: 'vazio' }) },
    { id: 'A03', arq: 'A03_ambiente_cemiterio_bonfim', nome: 'Ambiente · Muro e portão do Cemitério do Bonfim (estilizado)', draw: () => cemiterioFundo(2, { portao: .55 }) },
    { id: 'A04', arq: 'A04_ambiente_carro_seda_prata', nome: 'Ambiente · Carro (sedã prata genérico)', draw: () => `<rect width="${W}" height="${H}" fill="#0c1120"/>` + carroLateral(760, 640, 1.4, { farol: true, motorista: true }) + carroLateral(1300, 1000, .9, { freio: true, vulto: .5 }) }
  ];

  return { W, H, P, TAGS, CENAS, DEIXAS, TAG_CENA, DURACAO, quadro, cenaEm, svg, folhaMotorista, folhaMulher, AMBIENTES };
})();
if (typeof module !== 'undefined') module.exports = LB;
