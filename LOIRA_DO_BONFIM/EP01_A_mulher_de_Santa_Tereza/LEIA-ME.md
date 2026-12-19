# LOIRA DO BONFIM — EP01 "A mulher de Santa Tereza"

Episódio animado em HTML · 16:9 (1920×1080) · **1:59** · estilo ilustrado chapado, **não realista**.

> **MATERIAL INTERNO. Nada publicar sem o OK do Alan.**

## Versão v2: padrão Santa Maria (recomendada)

`EP01_A_mulher_de_Santa_Tereza_v2_PADRAO_SANTA_MARIA.html`: mesmo roteiro, tempos e narração, agora com 10 ilustrações no estilo do Santa Maria (`imagens_v2/`). Para refazer: `node fonte/montar_episodio_v2.js`.

## Arquivos

| Arquivo | O que é |
|---|---|
| `EP01_A_mulher_de_Santa_Tereza.html` | O episódio. Abrir no Chrome/Edge e clicar em **▶ Assistir**. Arquivo único, funciona offline. |
| `STORYBOARD_EP01.html` | Folhas de personagem, ambientes, os 10 quadros-chave, a narração de cada cena e as notas do diretor de criação. |
| `ROTEIRO_EP01.md` | Roteiro de narração com tempos, as camadas (documentado / relato oral / hipótese / reconstrução) e a cadeia de causa e efeito. |
| `REVISAO_DIRETOR_CRIACAO.md` | O que foi revisado e corrigido antes da animação. |
| `imagens/` | Todas as imagens, feitas **antes** da animação: `P01–P02` personagens, `A01–A04` ambientes, `S01–S10` quadros-chave (SVG editável + PNG 1920×1080). |
| `fonte/` | Código: `cenas.js` (todo o desenho), `gerar_imagens.js`, `montar_episodio.js`. |

## Como gravar em vídeo (MP4)

1. Abra o HTML no Chrome, aperte **F** (tela cheia) e **G** (modo gravação: some a barra e o cursor).
2. Grave com o OBS (Captura de janela/tela, 1920×1080, 30 ou 60 fps, com o áudio do desktop).
3. Aperte **Espaço** para tocar. A narração por voz é a voz em português do próprio navegador: serve de **rascunho/guia**. A narração final deve ser gravada a partir do `ROTEIRO_EP01.md`. Para gravar só a imagem, desmarque "narração por voz".

Atalhos: Espaço = play/pausa · ←/→ = volta/avança 5 s · `?t=60` na URL começa no segundo 60.

## Regras seguidas

- **Imagens primeiro**: personagens, ambientes e quadros-chave foram desenhados e revisados antes de qualquer animação.
- **Consistência**: toda cena usa as mesmas funções de desenho (`fonte/cenas.js`): mesmo rosto, cabelo, roupa, carro, poste e paleta em todos os planos.
- **Diretor de criação**: revisão de cada quadro, com correções registradas em `REVISAO_DIRETOR_CRIACAO.md`.
- **O motorista não fala.** A única voz da personagem são duas falas curtas: *"Bonfim, por favor."* e *"Aqui."*
- **A narração conta**, com **causa e efeito** e um **gancho para o EP02** ("O banco de trás").
- **Camadas separadas e sinalizadas na tela**: DOCUMENTADO · RELATO ORAL · HIPÓTESE · RECONSTRUÇÃO.
- **Nada inventado sobre ela**: sem nome, família, data, túmulo ou identidade.
- **Nada apagado ou sobrescrito**: os scripts gravam `_v2`, `_v3`... se o arquivo já existir.

## Pendências antes de publicar

1. **Referência visual do Santa Maria**: a pasta `F:\02_PRODUCAO_E_MIDIA\SERIE_SANTA_MARIA` não estava acessível quando isto foi feito. A identidade visual foi definida aqui (paleta noturna, contorno escuro, formas chapadas). Para alinhar ao Santa Maria, ajuste as cores em `P` no topo de `fonte/cenas.js` e rode:
   `node fonte/gerar_imagens.js --png` e depois `node fonte/montar_episodio.js` (geram versões `_v2`, sem apagar as anteriores).
2. **Conferir em fonte primária** a data de inauguração do Cemitério do Bonfim (1897). Fontes: Prefeitura de BH / Fundação Municipal de Cultura.
3. Gravar a narração final.
4. **OK do Alan.**

## Onde salvar

Copiar esta pasta inteira para `F:\02_PRODUCAO_E_MIDIA\LOIRA_DO_BONFIM\`. Se já existir uma pasta com o mesmo nome lá, copie com outro nome (ex.: `..._v2`) para não sobrescrever nada.
