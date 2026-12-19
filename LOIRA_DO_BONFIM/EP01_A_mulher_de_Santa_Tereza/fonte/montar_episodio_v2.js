// EP01 v2 — padrão visual Santa Maria.
// Usa as 10 ilustrações de imagens_v2/ (geradas com as referências do Santa Maria)
// e anima por cima: câmera lenta (Ken Burns), neblina, luz tremendo, poeira, retícula,
// legendas com camadas, mapa do trajeto e narração. Mesmo roteiro e tempos da v1 (fonte/cenas.js).
// Não sobrescreve: grava _v2, _v3... se já existir.
const fs = require('fs'), path = require('path');
const LB = require('./cenas.js');
const RAIZ = path.join(__dirname, '..');
const substituir = process.argv.includes('--substituir');
function destino(nome) {
  let p = path.join(RAIZ, nome);
  if (substituir || !fs.existsSync(p)) return p;
  const ext = path.extname(nome), base = nome.slice(0, -ext.length);
  for (let v = 2; ; v++) { p = path.join(RAIZ, `${base}_v${v}${ext}`); if (!fs.existsSync(p)) return p; }
}
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const IMG = {};
LB.CENAS.forEach(c => IMG[c.id] = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(RAIZ, 'imagens_v2', 'jpg', c.id + '.jpg')).toString('base64'));

// Movimento de câmera e luzes por cena (coordenadas em px da imagem 1920x1080)
const DIRECAO = {
  S01: { z: [1.14, 1.0], x: [-60, 50], y: [20, 0], luzes: [[1525, 185, 150, '#ffc46a', .25], [1260, 520, 260, '#ffb04a', .12]], nevoa: .35 },
  S02: { z: [1.0, 1.1], x: [0, 60], y: [0, -10], luzes: [[1645, 830, 120, '#ff3b30', .5]], nevoa: .1 },
  S03: { z: [1.0, 1.12], x: [0, -60], y: [0, -20], luzes: [[1060, 90, 160, '#ffc46a', .3], [160, 720, 140, '#fff1c9', .15]], nevoa: .35 },
  S04: { z: [1.04, 1.16], x: [0, -90], y: [0, 40], luzes: [], nevoa: .05 },
  S05: { z: [1.12, 1.0], x: [40, -40], y: [-20, 10], luzes: [[820, 725, 170, '#fff1c9', .25]], nevoa: .45 },
  S06: { z: [1.0, 1.1], x: [0, -110], y: [0, -10], luzes: [[644, 120, 150, '#ffc46a', .3]], nevoa: .35 },
  S07: { z: [1.08, 1.18], x: [0, -70], y: [0, 0], luzes: [[1080, 110, 140, '#ffc46a', .3]], nevoa: .32 },
  S08: { z: [1.05, 1.15], x: [0, 30], y: [0, 10], luzes: [[960, 520, 260, '#4fe0c8', .18], [1610, 185, 140, '#ffc46a', .25]], nevoa: .25, tremor: [0, 1.6] },
  S09: { z: [1.0, 1.08], x: [0, -40], y: [0, 20], luzes: [[1315, 725, 120, '#4fe0c8', .25]], nevoa: .15, espelho: [1110, 50, 540, 200] },
  S10: { z: [1.12, 1.2], x: [0, 0], y: [0, 0], luzes: [[500, 275, 140, '#ffc46a', .35]], nevoa: .55 }
};

const codigoCenas = fs.readFileSync(path.join(__dirname, 'cenas.js'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Loira do Bonfim — EP01 · A mulher de Santa Tereza (padrão Santa Maria)</title>
<style>
html,body{margin:0;height:100%;background:#000;color:#dfe5f2;font-family:'Segoe UI',Arial,Helvetica,sans-serif;overflow:hidden}
#palco{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000}
#tela{position:absolute;inset:0}
#retic{position:absolute;inset:0;pointer-events:none;opacity:.10;background-image:radial-gradient(#000 1.1px,transparent 1.3px);background-size:6px 6px;mix-blend-mode:multiply}
#grao{position:absolute;inset:0;pointer-events:none;opacity:.08;mix-blend-mode:overlay;width:1920px;height:1080px}
#vinheta{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 50%,rgba(0,0,0,.6) 100%)}
.cam{position:absolute;inset:0;pointer-events:none}
#mapa{position:absolute;right:56px;top:120px;width:800px;height:450px;border:3px solid #0a0d14;box-shadow:0 0 0 2px #c9b98a,0 20px 60px rgba(0,0,0,.8);opacity:0;overflow:hidden}
#mapa svg{width:800px;height:450px;display:block}
#titulo,#ep02,#final{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;pointer-events:none;text-align:center}
#titulo h1{font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:120px;letter-spacing:16px;margin:0;color:#f2ead6;text-shadow:0 4px 30px #000,0 0 4px #000}
#titulo h2{font-family:Georgia,serif;font-style:italic;font-weight:400;font-size:50px;margin:14px 0 0;color:#ffd59a;text-shadow:0 2px 16px #000}
#titulo p{font-size:22px;letter-spacing:4px;color:#b9c2d6;margin:18px 0 0;text-shadow:0 2px 8px #000}
#titulo .linha{width:620px;height:3px;background:#f2a541;margin-top:14px}
#ep02{background:#020308}#ep02 small{font-size:30px;letter-spacing:8px;color:#8fa3c4}#ep02 b{font-family:Georgia,serif;font-weight:400;font-size:86px;color:#f2ead6;margin-top:24px}
#final{background:rgba(3,5,10,.78)}#final h3{font-family:Georgia,serif;font-weight:400;font-size:56px;margin:0 0 40px;color:#f2ead6}
#final .l{display:flex;align-items:center;gap:30px;width:1400px;margin:14px 0;font-size:28px;color:#d9deea;text-align:left}
#final .c{flex:0 0 300px;text-align:center;font-size:22px;font-weight:700;letter-spacing:3px;border:2px solid;border-radius:30px;padding:10px 0}
#final .n{margin-top:50px;font-size:24px;color:#9aa6c0}#final .t{margin-top:20px;font-family:Georgia,serif;font-size:40px;letter-spacing:6px;color:#ffd59a}
#corte{position:absolute;inset:0;background:#000;pointer-events:none;opacity:1}
#leg{position:absolute;left:50%;bottom:40px;transform:translateX(-50%);width:max-content;max-width:1640px;text-align:center;font-size:36px;line-height:1.28;padding:10px 28px;background:rgba(3,5,10,.68);border-radius:6px;opacity:0;transition:opacity .2s;color:#eef1f8}
#leg.fala{font-family:Georgia,'Times New Roman',serif;font-style:italic;color:#f3dfa2;font-size:52px;background:rgba(3,5,10,.5)}
#tag{position:absolute;left:44px;top:38px;font-size:21px;letter-spacing:3px;font-weight:700;padding:8px 20px;border-radius:30px;border:2px solid;background:rgba(3,5,10,.6);opacity:0;transition:opacity .3s}
#barra{position:fixed;left:0;right:0;bottom:0;display:flex;gap:10px;align-items:center;padding:8px 14px;background:rgba(10,14,24,.94);font-size:14px;z-index:5}
#barra button,#inicio button{background:#1d2742;color:#e8ecf6;border:1px solid #3a4a72;border-radius:6px;padding:6px 12px;cursor:pointer;font:inherit}
#barra input[type=range]{flex:1;accent-color:#f2a541}#barra label{white-space:nowrap;cursor:pointer}
body.gravando #barra{display:none} body.gravando{cursor:none}
#inicio{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(2,3,8,.9);z-index:10;text-align:center;gap:16px;padding:20px}
#inicio h1{font-family:Georgia,serif;font-weight:400;letter-spacing:8px;margin:0;color:#f2ead6;font-size:42px}
#inicio h2{font-family:Georgia,serif;font-style:italic;font-weight:400;margin:0;color:#ffd59a;font-size:24px}
#inicio p{max-width:640px;color:#9aa6c0;font-size:15px;line-height:1.5;margin:0}
#inicio button.grande{font-size:20px;padding:12px 34px;background:#f2a541;color:#140d02;border:0;font-weight:700}
</style></head><body>
<div id="palco">
  <canvas id="tela" width="1920" height="1080"></canvas>
  <div id="retic"></div><canvas id="grao" width="480" height="270"></canvas><div id="vinheta"></div>
  <div id="mapa"></div>
  <div id="titulo"><h1>LOIRA DO BONFIM</h1><div class="linha"></div><h2>EP01 · A mulher de Santa Tereza</h2><p>lenda urbana de Belo Horizonte · reconstrução ficcional</p></div>
  <div id="ep02"><small>NO PRÓXIMO EPISÓDIO</small><b>EP02 · O banco de trás</b></div>
  <div id="final"><h3>Como ler este episódio</h3>
    <div class="l"><span class="c" style="color:#4fb3a9">DOCUMENTADO</span>O Cemitério do Bonfim existe e foi inaugurado em 1897, o primeiro de Belo Horizonte.</div>
    <div class="l"><span class="c" style="color:#e0a44a">RELATO ORAL</span>A Loira do Bonfim é uma lenda urbana contada há décadas na cidade, com muitas versões.</div>
    <div class="l"><span class="c" style="color:#b48ad6">HIPÓTESE</span>Explicações possíveis, apresentadas como possibilidade, nunca como fato.</div>
    <div class="l"><span class="c" style="color:#8fa3c4">RECONSTRUÇÃO</span>O motorista, a corrida e os diálogos são ficção criada para este episódio.</div>
    <div class="n">Nenhum nome, família ou identidade real é atribuído à mulher desta história.</div><div class="t">LOIRA DO BONFIM · EP01</div></div>
  <div id="tag"></div><div id="leg"></div><div id="corte"></div>
</div>
<div id="barra">
  <button id="bPlay" title="Espaço">▶</button><button id="bIni">⏮</button><span id="tempo">0:00 / ${mmss(LB.DURACAO)}</span>
  <input id="scrub" type="range" min="0" max="${LB.DURACAO}" step="0.05" value="0">
  <label><input type="checkbox" id="cVoz" checked> narração por voz</label><label><input type="checkbox" id="cLeg" checked> legendas</label><label><input type="checkbox" id="cSom" checked> som</label>
  <button id="bGrav">modo gravação</button><button id="bFull">tela cheia</button>
</div>
<div id="inicio"><h1>LOIRA DO BONFIM</h1><h2>EP01 · A mulher de Santa Tereza</h2>
  <p>Versão no padrão visual Santa Maria · 16:9 · ${mmss(LB.DURACAO)}.<br>A voz de narração é a do navegador (guia; a final deve ser gravada).<br>
  <b>Espaço</b> play/pausa · <b>G</b> modo gravação · <b>F</b> tela cheia · <b>←/→</b> 5 s.</p>
  <button class="grande" id="bComecar">▶ Assistir</button><p style="font-size:12px">MATERIAL INTERNO — não publicar sem aprovação.</p></div>
<script>${codigoCenas}</script>
<script>
(() => {
const IMG = ${JSON.stringify(IMG)};
const DIR = ${JSON.stringify(DIRECAO)};
const D = LB.DURACAO, cv = document.getElementById('tela'), cx = cv.getContext('2d'), palco = document.getElementById('palco');
const $ = id => document.getElementById(id);
const leg = $('leg'), tagEl = $('tag'), corte = $('corte'), scrub = $('scrub'), tempo = $('tempo'), bPlay = $('bPlay'), cVoz = $('cVoz'), cLeg = $('cLeg'), cSom = $('cSom');
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
const suave = k => k * k * (3 - 2 * k);
const imgs = {}; Object.keys(IMG).forEach(k => { const i = new Image(); i.src = IMG[k]; imgs[k] = i; });

function encaixar() { const barra = document.body.classList.contains('gravando') ? 0 : 46; const k = Math.min(innerWidth / 1920, (innerHeight - barra) / 1080);
  palco.style.transform = 'translate(' + (innerWidth - 1920 * k) / 2 + 'px,' + (innerHeight - barra - 1080 * k) / 2 + 'px) scale(' + k + ')'; }
addEventListener('resize', encaixar); encaixar();

// grão
const g = $('grao'), gx = g.getContext('2d'), gi = gx.createImageData(480, 270);
function grao() { for (let i = 0; i < gi.data.length; i += 4) { const v = Math.random() * 255; gi.data[i] = gi.data[i + 1] = gi.data[i + 2] = v; gi.data[i + 3] = 255; } gx.putImageData(gi, 0, 0); }

// neblina: textura gerada uma vez
const nv = document.createElement('canvas'); nv.width = 1280; nv.height = 540; const nx = nv.getContext('2d');
(function () { let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 90; i++) { const x = r() * 1280, y = 200 + r() * 340, rad = 60 + r() * 160, gr = nx.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, 'rgba(170,190,185,.22)'); gr.addColorStop(1, 'rgba(170,190,185,0)'); nx.fillStyle = gr; nx.fillRect(x - rad, y - rad, rad * 2, rad * 2); } })();
// poeira
const poeira = Array.from({ length: 70 }, (_, i) => ({ x: Math.random() * 1920, y: Math.random() * 1080, v: 6 + Math.random() * 18, r: .8 + Math.random() * 1.8, f: Math.random() * 6 }));

function pintar(T) {
  const { cena, t } = LB.cenaEm(T), id = cena.id, d = DIR[id], k = suave(clamp(t / cena.d));
  const im = imgs[id];
  cx.fillStyle = '#000'; cx.fillRect(0, 0, 1920, 1080);
  if (id === 'S09' && t >= 11) return; // cartela EP02 cobre
  // câmera
  let z = lerp(d.z[0], d.z[1], k), ox = lerp(d.x[0], d.x[1], k), oy = lerp(d.y[0], d.y[1], k);
  if (d.tremor && t > d.tremor[0] && t < d.tremor[1]) { ox += Math.sin(t * 95) * 5; oy += Math.cos(t * 80) * 3; }
  const w = 1920 * z, h = 1080 * z, x0 = (1920 - w) / 2 + ox, y0 = (1080 - h) / 2 + oy;
  const P = (px, py) => [x0 + px * z, y0 + py * z];
  if (im.complete) cx.drawImage(im, x0, y0, w, h);
  // retrovisor do S09: o vulto só aparece no instante do gancho
  if (d.espelho) { const [ex, ey, ew, eh] = d.espelho, vis = t > 8.2 && t < 9.7 ? (Math.sin(t * 38) > -.3 ? 0 : .55) : .92;
    const [a, b] = P(ex, ey); cx.fillStyle = 'rgba(9,16,20,' + vis + ')'; cx.beginPath(); cx.roundRect(a, b, ew * z, eh * z, 30 * z); cx.fill(); }
  // luzes tremendo
  cx.globalCompositeOperation = 'lighter';
  d.luzes.forEach(([lx, ly, r, cor, a], i) => { const fl = a * (0.75 + .25 * Math.sin(t * 9 + i * 2) * Math.sin(t * 23 + i) + (Math.random() < .02 ? -.3 : 0));
    const [px, py] = P(lx, ly); const gr = cx.createRadialGradient(px, py, 0, px, py, r * z); gr.addColorStop(0, cor); gr.addColorStop(1, 'rgba(0,0,0,0)');
    cx.globalAlpha = clamp(fl); cx.fillStyle = gr; cx.fillRect(px - r * z, py - r * z, r * 2 * z, r * 2 * z); });
  cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
  // neblina rasteira em duas camadas
  if (d.nevoa) { cx.globalAlpha = d.nevoa; const s1 = (T * 22) % 1280, s2 = (T * 9) % 1280;
    for (let i = -1; i < 2; i++) { cx.drawImage(nv, i * 1280 + s1, 560, 1280 * 1.1, 540); cx.drawImage(nv, i * 1280 - s2, 440, 1280 * 1.3, 700); }
    cx.globalAlpha = 1; }
  // poeira no ar
  cx.fillStyle = 'rgba(230,225,200,.5)'; poeira.forEach(p => { const y = (p.y + T * p.v) % 1080, x = (p.x + Math.sin(T * .5 + p.f) * 30) % 1920; cx.globalAlpha = .25 + .25 * Math.sin(T * 2 + p.f); cx.beginPath(); cx.arc(x, y, p.r, 0, 7); cx.fill(); });
  cx.globalAlpha = 1;
}

// som (mesmo desenho sonoro da v1)
let ac = null, mestre, motorG, barG, droneF;
function iniciarAudio() { if (ac) return; ac = new (window.AudioContext || window.webkitAudioContext)();
  mestre = ac.createGain(); mestre.gain.value = .9; mestre.connect(ac.destination);
  droneF = ac.createBiquadFilter(); droneF.type = 'lowpass'; droneF.frequency.value = 260; const dg = ac.createGain(); dg.gain.value = .045; droneF.connect(dg); dg.connect(mestre);
  [55, 82.4, 110.3].forEach((fr, i) => { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = fr; o.detune.value = i * 4; o.connect(droneF); o.start(); });
  const ruido = () => { const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(); s.buffer = b; s.loop = true; return s; };
  const mo = ac.createOscillator(); mo.type = 'sawtooth'; mo.frequency.value = 36; const mf = ac.createBiquadFilter(); mf.type = 'lowpass'; mf.frequency.value = 110;
  motorG = ac.createGain(); motorG.gain.value = 0; mo.connect(mf); mf.connect(motorG); motorG.connect(mestre); mo.start();
  const rn = ruido(), rf = ac.createBiquadFilter(); rf.type = 'bandpass'; rf.frequency.value = 420; rf.Q.value = .7; barG = ac.createGain(); barG.gain.value = 0; rn.connect(rf); rf.connect(barG); barG.connect(mestre); rn.start(); }
function bip(fr, t0, dur, tipo = 'sine', vol = .12, fr2) { const o = ac.createOscillator(), gg = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(fr, t0); if (fr2) o.frequency.linearRampToValueAtTime(fr2, t0 + dur);
  gg.gain.setValueAtTime(0, t0); gg.gain.linearRampToValueAtTime(vol, t0 + .01); gg.gain.exponentialRampToValueAtTime(.0001, t0 + dur); o.connect(gg); gg.connect(mestre); o.start(t0); o.stop(t0 + dur + .05); }
function ruidoCurto(t0, dur, f1, f2, vol, tipo = 'bandpass') { const b = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(); s.buffer = b; const fl = ac.createBiquadFilter(); fl.type = tipo; fl.Q.value = 8; fl.frequency.setValueAtTime(f1, t0); fl.frequency.linearRampToValueAtTime(f2, t0 + dur);
  const gg = ac.createGain(); gg.gain.setValueAtTime(0, t0); gg.gain.linearRampToValueAtTime(vol, t0 + dur * .2); gg.gain.linearRampToValueAtTime(0, t0 + dur); s.connect(fl); fl.connect(gg); gg.connect(mestre); s.start(t0); }
const C0 = id => LB.CENAS.find(c => c.id === id).t0;
const EVENTOS = [[C0('S02') + 2.0, n => { bip(880, n, .18); bip(1320, n + .16, .25); }], [C0('S02') + 6.2, n => bip(520, n, .35, 'sine', .1, 330)],
  [C0('S03') + 4.5, n => ruidoCurto(n, .5, 300, 120, .05, 'lowpass')], [C0('S06') + 2.6, n => ruidoCurto(n, .6, 300, 120, .05, 'lowpass')],
  [C0('S06') + 4.5, n => ruidoCurto(n, .18, 180, 90, .35, 'lowpass')], [C0('S06') + 9.2, n => ruidoCurto(n, 1.3, 700, 1500, .22)],
  [C0('S07') + 1.0, n => ruidoCurto(n, .18, 180, 90, .3, 'lowpass')], [C0('S07') + 8.5, n => ruidoCurto(n, 1.0, 900, 600, .12)],
  [C0('S08') + .2, n => { for (let i = 0; i < 3; i++) bip(150, n + i * .45, .25, 'square', .05); }], [C0('S08') + 4.0, n => bip(1600, n, .06, 'square', .05)],
  [C0('S09') + 8.2, n => { bip(196, n, 1.6, 'sine', .07, 185); bip(233, n, 1.6, 'sine', .05, 220); }]];
function nivelSom(T) { const { cena, t } = LB.cenaEm(T), id = cena.id; let motor = 0, bar = 0;
  if (id === 'S01') bar = .05; if (id === 'S03') { bar = .035; motor = t < 5.5 ? .05 : .02; } if (id === 'S02') motor = .02; if (id === 'S04') motor = t > 6 ? .06 : .02; if (id === 'S05') motor = .05;
  if (id === 'S06') motor = t < 3.4 ? .05 : .02; if (id === 'S07' || id === 'S08') motor = .015; if (id === 'S09') motor = t < 11 ? .07 : 0; return { motor, bar }; }

// narração (rascunho)
let vozes = []; function carregarVozes() { vozes = speechSynthesis.getVoices().filter(v => /^pt(-|_)?BR/i.test(v.lang) || /portugu/i.test(v.name)); }
if ('speechSynthesis' in window) { carregarVozes(); speechSynthesis.onvoiceschanged = carregarVozes; }
const vozPor = re => vozes.find(v => re.test(v.name));
function falar(d) { if (!('speechSynthesis' in window) || !cVoz.checked) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(d.texto); u.lang = 'pt-BR';
  if (d.fala) { u.voice = vozPor(/Francisca|Maria|Luciana|Fernanda|female|feminina/i) || vozes[0] || null; u.rate = .82; u.pitch = 1.15; }
  else { u.voice = vozPor(/Antonio|Daniel|Ricardo|male|masculino/i) || vozes[0] || null; u.rate = 1.08; u.pitch = .88; } speechSynthesis.speak(u); }

const mapaEl = $('mapa'), S05 = LB.CENAS.find(c => c.id === 'S05');
let T = 0, tocando = false, ultimo = 0, Tant = 0, ultMapa = -1;
const q = new URLSearchParams(location.search); if (q.get('t')) T = +q.get('t') || 0;
function desenhar(T) {
  const { cena, t } = LB.cenaEm(T), id = cena.id;
  pintar(T);
  let a = Math.min(1, t / .45, (cena.d - t) / .45); if (id === 'S01') a = Math.min(1, t / 1.5, (cena.d - t) / .45); if (id === 'S10') a = Math.min(1, t / .6, (cena.d - t) / 1.5);
  corte.style.opacity = (1 - Math.max(0, a)).toFixed(3);
  $('titulo').style.opacity = id === 'S01' ? (seg(t, 1.5, 3) * (1 - seg(t, 8.5, 10))).toFixed(3) : 0;
  $('ep02').style.opacity = id === 'S09' ? seg(t, 11, 11.8).toFixed(3) : 0;
  $('final').style.opacity = id === 'S10' ? seg(t, .3, 1.5).toFixed(3) : 0;
  // mapa do trajeto (S05): entra como inserto sobre a ilustração
  const mo = id === 'S05' ? seg(t, .3, 1.1) * (1 - seg(t, S05.d - .8, S05.d - .2)) : 0; mapaEl.style.opacity = mo.toFixed(3);
  if (mo > 0) { const fq = Math.round(t * 20); if (fq !== ultMapa) { ultMapa = fq; mapaEl.innerHTML = LB.svg(S05.draw(t, S05.d)); } }
  const d = LB.DEIXAS.find(d => T >= d.t0 && T <= d.t1);
  if (d && cLeg.checked) { leg.textContent = d.fala ? '“' + d.texto + '”' : d.texto; leg.className = d.fala ? 'fala' : ''; leg.style.opacity = 1; } else leg.style.opacity = 0;
  const tg = d ? (d.fala ? 'RECONSTRUÇÃO' : d.tag) : LB.TAG_CENA[id];
  if (tg) { tagEl.textContent = '● ' + tg; tagEl.style.color = LB.TAGS[tg]; tagEl.style.borderColor = LB.TAGS[tg]; tagEl.style.opacity = 1; } else tagEl.style.opacity = 0;
  scrub.value = T; tempo.textContent = mmss(T) + ' / ' + mmss(D);
}
function passo(agora) {
  if (tocando) { const dt = Math.min(.1, (agora - ultimo) / 1000); ultimo = agora; Tant = T; T += dt;
    LB.DEIXAS.forEach(d => { if (Tant < d.t0 && T >= d.t0) falar(d); });
    if (ac && cSom.checked) { EVENTOS.forEach(([te, fn]) => { if (Tant < te && T >= te) fn(ac.currentTime + .01); });
      const n = nivelSom(T); motorG.gain.setTargetAtTime(n.motor, ac.currentTime, .3); barG.gain.setTargetAtTime(n.bar, ac.currentTime, .3);
      droneF.frequency.setTargetAtTime(T > C0('S06') ? 420 : 240, ac.currentTime, 2); }
    if (T >= D) { T = D - .001; pausar(); } }
  if (Math.random() < .5) grao(); desenhar(T); requestAnimationFrame(passo);
}
function tocar() { iniciarAudio(); if (ac.state === 'suspended') ac.resume(); mestre.gain.value = cSom.checked ? .9 : 0; if (T >= D - .01) T = 0; tocando = true; ultimo = performance.now(); bPlay.textContent = '❚❚';
  const d = LB.DEIXAS.find(d => T > d.t0 + .2 && T < d.t1 - 1); if (d) falar(d); }
function pausar() { tocando = false; bPlay.textContent = '▶'; if ('speechSynthesis' in window) speechSynthesis.cancel(); if (motorG) { motorG.gain.value = 0; barG.gain.value = 0; } }
function irPara(t) { T = Math.max(0, Math.min(D - .001, t)); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
bPlay.onclick = () => tocando ? pausar() : tocar(); $('bIni').onclick = () => irPara(0); scrub.oninput = () => irPara(+scrub.value);
cSom.onchange = () => { if (mestre) mestre.gain.value = cSom.checked ? .9 : 0; }; cVoz.onchange = () => { if (!cVoz.checked && 'speechSynthesis' in window) speechSynthesis.cancel(); };
$('bGrav').onclick = () => { document.body.classList.toggle('gravando'); encaixar(); };
$('bFull').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
$('bComecar').onclick = () => { $('inicio').remove(); tocar(); };
addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); tocando ? pausar() : tocar(); } if (e.key === 'g' || e.key === 'G') $('bGrav').click();
  if (e.key === 'f' || e.key === 'F') $('bFull').click(); if (e.key === 'ArrowRight') irPara(T + 5); if (e.key === 'ArrowLeft') irPara(T - 5); });
addEventListener('fullscreenchange', encaixar);
grao(); requestAnimationFrame(passo);
window.__EP = { irPara, get T() { return T; } };
})();
</script></body></html>`;
const p = destino('EP01_A_mulher_de_Santa_Tereza_v2_PADRAO_SANTA_MARIA.html');
fs.writeFileSync(p, html); console.log(path.relative(RAIZ, p), (html.length / 1e6).toFixed(1) + ' MB');
