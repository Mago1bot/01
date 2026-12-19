// Etapa 1 — TODAS AS IMAGENS PRIMEIRO.
// Gera folhas de personagem, ambientes e quadros-chave (SVG) e os PNG para revisão.
// Não sobrescreve nada: se o arquivo já existir, grava com sufixo _v2, _v3...
// Uso: node fonte/gerar_imagens.js [--png] [--substituir]   (--substituir só para uso interno de rascunho)
const fs = require('fs'), path = require('path');
const LB = require('./cenas.js');
const RAIZ = path.join(__dirname, '..'), DIR = path.join(RAIZ, 'imagens');
const substituir = process.argv.includes('--substituir');
fs.mkdirSync(path.join(DIR, 'png'), { recursive: true });

function destino(nome) {
  let p = path.join(DIR, nome);
  if (substituir || !fs.existsSync(p)) return p;
  const ext = path.extname(nome), base = nome.slice(0, -ext.length);
  for (let v = 2; ; v++) { p = path.join(DIR, `${base}_v${v}${ext}`); if (!fs.existsSync(p)) return p; }
}
const gerados = [];
function salvar(nome, conteudo) { const p = destino(nome); fs.writeFileSync(p, conteudo); gerados.push(p); }

salvar('P01_personagem_motorista.svg', LB.folhaMotorista());
salvar('P02_personagem_mulher.svg', LB.folhaMulher());
LB.AMBIENTES.forEach(a => salvar(`${a.arq}.svg`, LB.svg(a.draw())));
LB.CENAS.forEach(c => salvar(`${c.id}_quadro_chave.svg`, LB.svg(c.draw(c.chave, c.d))));
console.log(gerados.map(p => path.relative(RAIZ, p)).join('\n'));

if (process.argv.includes('--png')) (async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const p of gerados) {
    await pg.setContent(`<html><body style="margin:0;background:#000">${fs.readFileSync(p, 'utf8')}</body></html>`);
    const out = path.join(DIR, 'png', path.basename(p, '.svg') + '.png');
    if (!substituir && fs.existsSync(out)) continue;
    await pg.screenshot({ path: out });
  }
  await b.close(); console.log('PNG ok');
})();
