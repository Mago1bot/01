// Etapa 2 — monta o episódio animado (HTML único, 16:9), o storyboard e o roteiro
// a partir das MESMAS funções de desenho usadas nas imagens (fonte/cenas.js).
// Não sobrescreve nada: se o arquivo existir, grava com sufixo _v2, _v3...
// Uso: node fonte/montar_episodio.js [--substituir]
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
const salvar = (nome, c) => { const p = destino(nome); fs.writeFileSync(p, c); console.log(path.relative(RAIZ, p)); };
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const codigoCenas = fs.readFileSync(path.join(__dirname, 'cenas.js'), 'utf8');

// ---------------- REVISÃO DO DIRETOR DE CRIAÇÃO ----------------
const REVISAO = {
  S01: ['Paleta noturna e luz de sódio iguais às do S03 (mesma rua, mesmo poste da esquina).', 'Título legível sobre faixa escura; aviso "reconstrução ficcional" já na abertura.'],
  S02: ['Causa → efeito: a corrida expira, por isso ele aceita a passageira de rua.', 'Celular ampliado (1,25×) para a tela "CORRIDA EXPIROU" ficar legível.', 'Ele não fala: a reação é só o olhar e a mão chegando tarde.'],
  S03: ['CORRIGIDO: na 1ª versão a mulher estava do tamanho das casas e o carro parava em cima dela. Escala refeita (pessoa ≈ 0,56) e o carro para antes da esquina.', 'Câmera exatamente no ponto final do travelling do S01 (continuidade de ambiente).'],
  S04: ['Ela aparece só no retrovisor: mesmo cabelo, vestido e rosto da folha de personagem.', 'Fala curta única: "Bonfim, por favor."'],
  S05: ['Trajeto marcado como RECONSTRUÇÃO e mapa como "esquemático, fora de escala".', 'Único dado DOCUMENTADO: cemitério inaugurado em 1897, o primeiro de BH. A lenda entra como RELATO ORAL.'],
  S06: ['CORRIGIDO: ela corria "por cima" do carro e a porta abria para a câmera. Agora a rua é de mão única: ela desce pelo lado do muro e surge atrás do carro (geografia coerente).', 'Escala pessoa × muro ajustada (≈ 70% da altura do muro).'],
  S07: ['CORRIGIDO: motorista estava gigante em relação ao muro. Escala refeita + câmera aproximada (1,45×) para ler a expressão.', 'HIPÓTESE (calote) dita como possibilidade, não como fato.'],
  S08: ['CORRIGIDO: o contador zerava depois de aceitar; agora congela no número do momento do toque.', 'Efeito do S02: desta vez ele aceita na hora.'],
  S09: ['CORRIGIDO: as luzes da janela lateral vazavam sobre o motorista; agora ficam recortadas no vidro.', 'Gancho: vulto de cabelo claro no retrovisor por ~1,5 s; ele não olha. Nada é afirmado.'],
  S10: ['Legenda das quatro camadas e aviso: nenhuma identidade, nome ou família atribuídos à mulher.']
};

// ---------------- ROTEIRO (Markdown) ----------------
let md = `# LOIRA DO BONFIM — EP01 "A mulher de Santa Tereza"\n\nRoteiro de narração e decupagem · 16:9 · duração ${mmss(LB.DURACAO)} (${LB.DURACAO}s)\n\n`;
md += `Camadas: **[DOCUMENTADO]** fato verificável · **[RELATO ORAL]** o que se conta na cidade · **[HIPÓTESE]** possibilidade, não fato · **[RECONSTRUÇÃO]** ficção criada para o episódio · **[FALA]** única voz da personagem (fala curta).\n\n`;
md += `O motorista **não fala**. Quem conta é a narração.\n\n`;
LB.CENAS.forEach(c => {
  md += `## ${c.id} · ${c.nome}  \`${mmss(c.t0)}–${mmss(c.t0 + c.d)}\` (${c.d}s)\n\n${c.desc}\n\n`;
  LB.DEIXAS.filter(d => d.cena === c.id).forEach(d => {
    md += d.fala ? `- \`${mmss(d.t0)}\` **[FALA — ela]** *"${d.texto}"*\n` : `- \`${mmss(d.t0)}\` **[${d.tag}]** NARRADOR: ${d.texto}\n`;
  });
  md += `\n`;
});
md += `## Cadeia de causa e efeito\n\n1. A corrida do aplicativo expira (S02) → noite fraca, ele fica disponível.\n2. Por isso para para a mulher que acena (S03) → corrida **por fora do aplicativo**.\n3. Por fora do app (S07) → sem registro, sem nome, sem pagamento: não tem a quem cobrar.\n4. Ela some pelo portão sem pagar (S06) → ele pensa em ir atrás (S07).\n5. A conta do mês pesa (S02) → ele aceita na hora a corrida no Centro (S08) e vai embora.\n6. Ele não olha o banco de trás (S09) → gancho para o EP02 "O banco de trás".\n\n`;
md += `## Notas de pesquisa (o que é e o que não é fato)\n\n- **DOCUMENTADO**: o Cemitério do Bonfim (Belo Horizonte) foi inaugurado em 1897 e é o primeiro cemitério da cidade. *Conferir a data exata em fonte primária (Prefeitura de BH / Fundação Municipal de Cultura) antes de publicar.*\n- **RELATO ORAL**: a Loira do Bonfim é lenda urbana com muitas versões (carona, táxi, bar, baile). O episódio não escolhe uma versão "verdadeira".\n- **NÃO INVENTADO**: nenhum nome, família, data de morte, túmulo ou identidade é atribuído à mulher.\n- **RECONSTRUÇÃO**: motorista, corrida, aplicativo (genérico, sem marca), diálogos e trajeto são ficção.\n`;

// ---------------- EPISÓDIO (HTML único) ----------------
const ep = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Loira do Bonfim — EP01 · A mulher de Santa Tereza</title>
<style>
html,body{margin:0;height:100%;background:#000;color:#dfe5f2;font-family:'Segoe UI',Arial,Helvetica,sans-serif;overflow:hidden}
#palco{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000}
#cena svg{display:block}
#grao{position:absolute;inset:0;pointer-events:none;opacity:.09;mix-blend-mode:overlay}
#vinheta{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%)}
#corte{position:absolute;inset:0;background:#000;pointer-events:none;opacity:1}
#leg{position:absolute;left:50%;bottom:36px;transform:translateX(-50%);width:max-content;max-width:1640px;text-align:center;font-size:34px;line-height:1.28;padding:10px 28px;background:rgba(3,5,10,.66);border-radius:8px;opacity:0;transition:opacity .2s;color:#eef1f8}
#leg.fala{font-family:Georgia,'Times New Roman',serif;font-style:italic;color:#f3dfa2;font-size:50px;background:rgba(3,5,10,.5)}
#tag{position:absolute;left:44px;top:38px;font-size:21px;letter-spacing:3px;font-weight:700;padding:8px 20px;border-radius:30px;border:2px solid;background:rgba(3,5,10,.55);opacity:0;transition:opacity .3s}
#barra{position:fixed;left:0;right:0;bottom:0;display:flex;gap:10px;align-items:center;padding:8px 14px;background:rgba(10,14,24,.94);font-size:14px;z-index:5}
#barra button,#inicio button{background:#1d2742;color:#e8ecf6;border:1px solid #3a4a72;border-radius:6px;padding:6px 12px;cursor:pointer;font:inherit}
#barra input[type=range]{flex:1;accent-color:#f2a541}
#barra label{white-space:nowrap;cursor:pointer}
body.gravando #barra{display:none} body.gravando{cursor:none}
#inicio{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(2,3,8,.9);z-index:10;text-align:center;gap:16px;padding:20px}
#inicio h1{font-family:Georgia,serif;font-weight:400;letter-spacing:8px;margin:0;color:#f2ead6;font-size:42px}
#inicio h2{font-family:Georgia,serif;font-style:italic;font-weight:400;margin:0;color:#ffd59a;font-size:24px}
#inicio p{max-width:640px;color:#9aa6c0;font-size:15px;line-height:1.5;margin:0}
#inicio button.grande{font-size:20px;padding:12px 34px;background:#f2a541;color:#140d02;border:0;font-weight:700}
</style></head>
<body>
<div id="palco"><div id="cena"></div><canvas id="grao" width="480" height="270"></canvas><div id="vinheta"></div><div id="tag"></div><div id="leg"></div><div id="corte"></div></div>
<div id="barra">
  <button id="bPlay" title="Espaço">▶</button><button id="bIni" title="Voltar ao início">⏮</button>
  <span id="tempo">0:00 / ${mmss(LB.DURACAO)}</span>
  <input id="scrub" type="range" min="0" max="${LB.DURACAO}" step="0.05" value="0">
  <label><input type="checkbox" id="cVoz" checked> narração por voz</label>
  <label><input type="checkbox" id="cLeg" checked> legendas</label>
  <label><input type="checkbox" id="cSom" checked> som</label>
  <button id="bGrav" title="Tecla G">modo gravação</button><button id="bFull" title="Tecla F">tela cheia</button>
</div>
<div id="inicio">
  <h1>LOIRA DO BONFIM</h1><h2>EP01 · A mulher de Santa Tereza</h2>
  <p>Episódio animado · 16:9 · ${mmss(LB.DURACAO)}. Lenda urbana de Belo Horizonte em reconstrução ficcional.<br>
  A narração por voz usa a voz em português do próprio navegador (rascunho de narração; a final deve ser gravada).<br>
  Atalhos: <b>Espaço</b> play/pausa · <b>G</b> modo gravação (esconde a barra e o cursor) · <b>F</b> tela cheia · <b>←/→</b> 5 s.</p>
  <button class="grande" id="bComecar">▶ Assistir</button>
  <p style="font-size:12px">MATERIAL INTERNO — não publicar sem aprovação.</p>
</div>
<script>
${codigoCenas}
</script>
<script>
(() => {
const D = LB.DURACAO, cenaEl = document.getElementById('cena'), palco = document.getElementById('palco');
const leg = document.getElementById('leg'), tagEl = document.getElementById('tag'), corte = document.getElementById('corte');
const scrub = document.getElementById('scrub'), tempo = document.getElementById('tempo'), bPlay = document.getElementById('bPlay');
const cVoz = document.getElementById('cVoz'), cLeg = document.getElementById('cLeg'), cSom = document.getElementById('cSom');
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

// ---- encaixe 16:9 ----
function encaixar() {
  const barra = document.body.classList.contains('gravando') ? 0 : 46;
  const k = Math.min(innerWidth / 1920, (innerHeight - barra) / 1080);
  palco.style.transform = 'translate(' + (innerWidth - 1920 * k) / 2 + 'px,' + (innerHeight - barra - 1080 * k) / 2 + 'px) scale(' + k + ')';
}
addEventListener('resize', encaixar); encaixar();

// ---- grão de filme ----
const g = document.getElementById('grao'), gx = g.getContext('2d'), gi = gx.createImageData(480, 270);
function grao() { for (let i = 0; i < gi.data.length; i += 4) { const v = Math.random() * 255; gi.data[i] = gi.data[i + 1] = gi.data[i + 2] = v; gi.data[i + 3] = 255; } gx.putImageData(gi, 0, 0); }

// ---- som (WebAudio, sintetizado, sem arquivos externos) ----
let ac = null, mestre, motorG, barG, droneF;
function iniciarAudio() {
  if (ac) return; ac = new (window.AudioContext || window.webkitAudioContext)();
  mestre = ac.createGain(); mestre.gain.value = .9; mestre.connect(ac.destination);
  droneF = ac.createBiquadFilter(); droneF.type = 'lowpass'; droneF.frequency.value = 260;
  const dg = ac.createGain(); dg.gain.value = .045; droneF.connect(dg); dg.connect(mestre);
  [55, 82.4, 110.3].forEach((fr, i) => { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = fr; o.detune.value = i * 4; o.connect(droneF); o.start(); });
  const ruido = () => { const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(); s.buffer = b; s.loop = true; return s; };
  const mo = ac.createOscillator(); mo.type = 'sawtooth'; mo.frequency.value = 36; const mf = ac.createBiquadFilter(); mf.type = 'lowpass'; mf.frequency.value = 110;
  motorG = ac.createGain(); motorG.gain.value = 0; mo.connect(mf); mf.connect(motorG); motorG.connect(mestre); mo.start();
  const rn = ruido(), rf = ac.createBiquadFilter(); rf.type = 'bandpass'; rf.frequency.value = 420; rf.Q.value = .7;
  barG = ac.createGain(); barG.gain.value = 0; rn.connect(rf); rf.connect(barG); barG.connect(mestre); rn.start();
}
function bip(fr, t0, dur, tipo = 'sine', vol = .12, fr2) {
  const o = ac.createOscillator(), gg = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(fr, t0); if (fr2) o.frequency.linearRampToValueAtTime(fr2, t0 + dur);
  gg.gain.setValueAtTime(0, t0); gg.gain.linearRampToValueAtTime(vol, t0 + .01); gg.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  o.connect(gg); gg.connect(mestre); o.start(t0); o.stop(t0 + dur + .05);
}
function ruidoCurto(t0, dur, f1, f2, vol, tipo = 'bandpass') {
  const b = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(); s.buffer = b; const fl = ac.createBiquadFilter(); fl.type = tipo; fl.Q.value = 8; fl.frequency.setValueAtTime(f1, t0); fl.frequency.linearRampToValueAtTime(f2, t0 + dur);
  const gg = ac.createGain(); gg.gain.setValueAtTime(0, t0); gg.gain.linearRampToValueAtTime(vol, t0 + dur * .2); gg.gain.linearRampToValueAtTime(0, t0 + dur);
  s.connect(fl); fl.connect(gg); gg.connect(mestre); s.start(t0);
}
const C0 = id => LB.CENAS.find(c => c.id === id).t0;
const EVENTOS = [
  [C0('S02') + 2.0, n => { bip(880, n, .18); bip(1320, n + .16, .25); }],
  [C0('S02') + 6.2, n => { bip(520, n, .35, 'sine', .1, 330); }],
  [C0('S03') + 4.5, n => ruidoCurto(n, .5, 300, 120, .05, 'lowpass')],
  [C0('S06') + 2.6, n => ruidoCurto(n, .6, 300, 120, .05, 'lowpass')],
  [C0('S06') + 4.5, n => ruidoCurto(n, .18, 180, 90, .35, 'lowpass')],
  [C0('S06') + 9.2, n => ruidoCurto(n, 1.3, 700, 1500, .22)],
  [C0('S07') + 1.0, n => ruidoCurto(n, .18, 180, 90, .3, 'lowpass')],
  [C0('S07') + 8.5, n => ruidoCurto(n, 1.0, 900, 600, .12)],
  [C0('S08') + .2, n => { for (let i = 0; i < 3; i++) bip(150, n + i * .45, .25, 'square', .05); }],
  [C0('S08') + 4.0, n => bip(1600, n, .06, 'square', .05)],
  [C0('S09') + 8.2, n => { bip(196, n, 1.6, 'sine', .07, 185); bip(233, n, 1.6, 'sine', .05, 220); }]
];
function nivelSom(T) {
  const { cena, t } = LB.cenaEm(T), id = cena.id;
  let motor = 0, bar = 0;
  if (id === 'S01') bar = .05; if (id === 'S03') { bar = .035; motor = t < 5.5 ? .05 : .02; }
  if (id === 'S02') motor = .02; if (id === 'S04') motor = t > 6 ? .06 : .02; if (id === 'S05') motor = .05;
  if (id === 'S06') motor = t < 3.4 ? .05 : .02; if (id === 'S07') motor = .015; if (id === 'S08') motor = .015;
  if (id === 'S09') motor = t < 11 ? .07 : 0;
  return { motor, bar };
}

// ---- narração por voz (rascunho, Web Speech API) ----
let vozes = [];
function carregarVozes() { vozes = speechSynthesis.getVoices().filter(v => /^pt(-|_)?BR/i.test(v.lang) || /portugu/i.test(v.name)); }
if ('speechSynthesis' in window) { carregarVozes(); speechSynthesis.onvoiceschanged = carregarVozes; }
const vozPor = re => vozes.find(v => re.test(v.name));
function falar(d) {
  if (!('speechSynthesis' in window) || !cVoz.checked) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(d.texto); u.lang = 'pt-BR';
  if (d.fala) { u.voice = vozPor(/Francisca|Maria|Luciana|Fernanda|female|feminina/i) || vozes[0] || null; u.rate = .82; u.pitch = 1.15; u.volume = .9; }
  else { u.voice = vozPor(/Antonio|Daniel|Ricardo|male|masculino/i) || vozes[0] || null; u.rate = 1.08; u.pitch = .88; }
  speechSynthesis.speak(u);
}

// ---- relógio ----
let T = 0, tocando = false, ultimo = 0, Tant = 0, ultimoQuadro = -1;
const q = new URLSearchParams(location.search); if (q.get('t')) T = +q.get('t') || 0;
function desenhar(T) {
  const fq = Math.round(T * 30); if (fq === ultimoQuadro) return; ultimoQuadro = fq;
  const { cena, t } = LB.cenaEm(T);
  cenaEl.innerHTML = LB.svg(cena.draw(t, cena.d));
  // cortes com fade rápido
  let a = Math.min(1, t / .35, (cena.d - t) / .35); if (cena.id === 'S01') a = Math.min(1, t / 1.2, (cena.d - t) / .35);
  if (cena.id === 'S10') a = Math.min(1, t / .5, (cena.d - t) / 1.2);
  corte.style.opacity = (1 - Math.max(0, a)).toFixed(3);
  // legenda e camada
  const d = LB.DEIXAS.find(d => T >= d.t0 && T <= d.t1);
  if (d && cLeg.checked) { leg.textContent = d.fala ? '“' + d.texto + '”' : d.texto; leg.className = d.fala ? 'fala' : ''; leg.style.opacity = 1; } else leg.style.opacity = 0;
  const tg = d ? (d.fala ? 'RECONSTRUÇÃO' : d.tag) : LB.TAG_CENA[cena.id];
  if (tg) { tagEl.textContent = '● ' + tg; tagEl.style.color = LB.TAGS[tg]; tagEl.style.borderColor = LB.TAGS[tg]; tagEl.style.opacity = 1; } else tagEl.style.opacity = 0;
  scrub.value = T; tempo.textContent = mmss(T) + ' / ' + mmss(D);
}
function passo(agora) {
  if (tocando) {
    const dt = Math.min(.1, (agora - ultimo) / 1000); ultimo = agora; Tant = T; T += dt;
    // deixas de narração e eventos sonoros que cruzaram o tempo atual
    LB.DEIXAS.forEach(d => { if (Tant < d.t0 && T >= d.t0) falar(d); });
    if (ac && cSom.checked) {
      EVENTOS.forEach(([te, fn]) => { if (Tant < te && T >= te) fn(ac.currentTime + .01); });
      const n = nivelSom(T); motorG.gain.setTargetAtTime(n.motor, ac.currentTime, .3); barG.gain.setTargetAtTime(n.bar, ac.currentTime, .3);
      droneF.frequency.setTargetAtTime(T > LB.CENAS.find(c => c.id === 'S06').t0 ? 420 : 240, ac.currentTime, 2);
    }
    if (T >= D) { T = D - .001; pausar(); }
  }
  if (Math.random() < .5) grao();
  desenhar(T); requestAnimationFrame(passo);
}
function tocar() { iniciarAudio(); if (ac.state === 'suspended') ac.resume(); if (mestre) mestre.gain.value = cSom.checked ? .9 : 0; if (T >= D - .01) T = 0; tocando = true; ultimo = performance.now(); bPlay.textContent = '❚❚';
  const d = LB.DEIXAS.find(d => T > d.t0 + .2 && T < d.t1 - 1); if (d) falar({ ...d, texto: d.texto }); }
function pausar() { tocando = false; bPlay.textContent = '▶'; if ('speechSynthesis' in window) speechSynthesis.cancel(); if (motorG) { motorG.gain.value = 0; barG.gain.value = 0; } }
function irPara(t) { T = Math.max(0, Math.min(D - .001, t)); ultimoQuadro = -1; if ('speechSynthesis' in window) speechSynthesis.cancel(); }
bPlay.onclick = () => tocando ? pausar() : tocar();
document.getElementById('bIni').onclick = () => irPara(0);
scrub.oninput = () => irPara(+scrub.value);
cSom.onchange = () => { if (mestre) mestre.gain.value = cSom.checked ? .9 : 0; };
cVoz.onchange = () => { if (!cVoz.checked && 'speechSynthesis' in window) speechSynthesis.cancel(); };
document.getElementById('bGrav').onclick = () => { document.body.classList.toggle('gravando'); encaixar(); };
document.getElementById('bFull').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
document.getElementById('bComecar').onclick = () => { document.getElementById('inicio').remove(); tocar(); };
addEventListener('keydown', e => {
  if (e.code === 'Space') { e.preventDefault(); tocando ? pausar() : tocar(); }
  if (e.key === 'g' || e.key === 'G') document.getElementById('bGrav').click();
  if (e.key === 'f' || e.key === 'F') document.getElementById('bFull').click();
  if (e.key === 'ArrowRight') irPara(T + 5); if (e.key === 'ArrowLeft') irPara(T - 5);
});
addEventListener('fullscreenchange', encaixar);
grao(); requestAnimationFrame(passo);
window.__EP = { irPara, get T() { return T; } };
})();
</script>
</body></html>`;

// ---------------- STORYBOARD (HTML) ----------------
const b64 = s => 'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');
const chip = tag => `<span class="chip" style="color:${LB.TAGS[tag]};border-color:${LB.TAGS[tag]}">${tag}</span>`;
let cards = '';
LB.CENAS.forEach(c => {
  const deixas = LB.DEIXAS.filter(d => d.cena === c.id).map(d =>
    `<li>${chip(d.tag)} <span class="t">${mmss(d.t0)}</span> ${d.fala ? `<i class="fala">“${esc(d.texto)}”</i>` : esc(d.texto)}</li>`).join('');
  cards += `<section class="card"><img src="${b64(LB.svg(c.draw(c.chave, c.d)))}" alt="${c.id}">
    <div class="info"><h3>${c.id} · ${esc(c.nome)} <span class="t">${mmss(c.t0)}–${mmss(c.t0 + c.d)} · ${c.d}s</span></h3>
    <p>${esc(c.desc)}</p>${deixas ? `<ul>${deixas}</ul>` : ''}
    <div class="rev"><b>Diretor de criação:</b><ul>${(REVISAO[c.id] || []).map(r => `<li>${esc(r)}</li>`).join('')}</ul><span class="ok">✔ aprovado para animação</span></div></div></section>`;
});
const folhas = [['P01 · Personagem — o motorista', LB.folhaMotorista()], ['P02 · Personagem — a mulher', LB.folhaMulher()]]
  .concat(LB.AMBIENTES.map(a => [a.id + ' · ' + a.nome, LB.svg(a.draw())]));
const sb = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Storyboard — Loira do Bonfim EP01</title>
<style>body{margin:0;background:#0a0e18;color:#dfe5f2;font-family:'Segoe UI',Arial,sans-serif}
header{padding:28px 40px;border-bottom:1px solid #222c44}h1{font-family:Georgia,serif;font-weight:400;letter-spacing:4px;margin:0 0 6px}
h2{font-family:Georgia,serif;font-weight:400;margin:34px 40px 14px;color:#ffd59a}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(560px,1fr));gap:18px;padding:0 40px}
.grid figure{margin:0;background:#111827;border-radius:8px;overflow:hidden}.grid img,.card img{width:100%;display:block}.grid figcaption{padding:8px 12px;font-size:14px;color:#9aa6c0}
.card{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:22px;margin:0 40px 22px;background:#111827;border-radius:8px;overflow:hidden}
.info{padding:16px 20px 16px 0}.info h3{margin:0 0 8px;font-size:19px}.t{color:#7d8bab;font-weight:400;font-size:13px}
.info p{color:#b9c2d6;margin:0 0 10px;font-size:14px;line-height:1.45}ul{padding-left:18px;margin:6px 0}li{margin:4px 0;font-size:14px;line-height:1.4}
.chip{display:inline-block;font-size:11px;font-weight:700;letter-spacing:1.5px;border:1px solid;border-radius:20px;padding:1px 8px}.fala{color:#f3dfa2}
.rev{margin-top:12px;padding:10px 12px;background:#0b1120;border-left:3px solid #f2a541;font-size:13px}.ok{color:#4fb3a9;font-weight:700}
.nota{margin:0 40px;color:#9aa6c0;font-size:14px;line-height:1.5}</style></head><body>
<header><h1>LOIRA DO BONFIM · EP01</h1><div>“A mulher de Santa Tereza” · storyboard e revisão · 16:9 · ${mmss(LB.DURACAO)} · MATERIAL INTERNO, não publicar sem aprovação</div></header>
<h2>1. Folhas de personagem e ambiente (feitas antes da animação)</h2>
<div class="grid">${folhas.map(([n, s]) => `<figure><img src="${b64(s)}"><figcaption>${esc(n)}</figcaption></figure>`).join('')}</div>
<p class="nota">Toda cena é desenhada pelas mesmas funções destas folhas (fonte/cenas.js): mesmo rosto, cabelo, roupa, carro, poste e paleta em todos os planos.</p>
<h2>2. Quadros-chave, narração e revisão</h2>${cards}
</body></html>`;

salvar('EP01_A_mulher_de_Santa_Tereza.html', ep);
salvar('STORYBOARD_EP01.html', sb);
salvar('ROTEIRO_EP01.md', md);
