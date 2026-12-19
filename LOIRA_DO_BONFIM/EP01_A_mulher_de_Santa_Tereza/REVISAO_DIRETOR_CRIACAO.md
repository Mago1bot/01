# Revisão do diretor de criação — EP01

Processo: 1) desenhar todas as imagens (personagens, ambientes, quadros-chave) → 2) revisar cada uma renderizada em 1920×1080 → 3) corrigir → 4) re-renderizar e aprovar → 5) só então animar → 6) revisar quadros do episódio rodando.

## Rodada 1 — imagens (antes da animação)

| Cena | Problema encontrado | Correção |
|---|---|---|
| S03 | Mulher do tamanho das casas; o carro parava em cima dela. | Escala refeita (pessoa ≈ 0,56; carro 0,72). O carro para antes da esquina. |
| S06 | Ela parecia "correr por cima" do carro; a porta traseira abria para a câmera, o que é incoerente com o lado da calçada. | Rua de mão única: ela desce pelo lado do muro (oposto à câmera) e surge atrás do carro. Carro recuado para ela atravessar a calçada à vista. |
| S06/S07 | Personagens maiores que o muro do cemitério. | Proporção fixada: pessoa ≈ 70% da altura do muro. Câmera aproximada 1,45× no S07 para ler o rosto dele. |
| S07 | Porta aberta do lado da câmera. | Ele sai pelo lado do muro e contorna a frente do carro. |
| S02/S04/S09 | Tela do celular ilegível. | Celular ampliado 1,25× no suporte. |
| S09 | Luzes da janela lateral vazavam por cima do motorista. | Luzes recortadas dentro do vidro lateral. |
| S08 | Contador zerava depois de aceitar a corrida. | O contador congela no número do momento do toque. |

## Rodada 2 — episódio rodando

| Ponto | Problema | Correção |
|---|---|---|
| Legendas (S03, S06, S09) | Legenda de duas linhas cobria o carro. | Legenda menor (34 px) e mais baixa; carro elevado no quadro (S03: y 925, cemitério: y 960). |
| Desempenho | — | 60 fps no Chromium, sem erros de console. |

## Checklist de consistência (aprovado)

- [x] Mulher: cabelo `#efe1ac`, vestido `#efe7d4`, cinto/bolsa `#6e1f2e`, igual no S03, S04 (retrovisor), S06 e S09 (vulto).
- [x] Motorista: pele `#a8714f`, cabelo crespo, jaqueta `#46566a`, igual no S02, S04, S07, S08 (mão) e S09.
- [x] Carro: o mesmo sedã prata em S03, S06, S07 e S09. Portão sempre entreaberto (`portao: .55`) do S06 ao S09.
- [x] Rua de Santa Tereza: o S03 começa exatamente onde termina o travelling do S01.
- [x] O motorista não fala. Ela só diz "Bonfim, por favor." e "Aqui."
- [x] Camada sinalizada na tela em toda narração. Nenhuma identidade atribuída a ela.
- [x] Causa e efeito: corrida expira → aceita passageira de rua → sem registro, não tem a quem cobrar → a conta do mês pesa → aceita a corrida no Centro → não olha o banco de trás → gancho EP02.

## Pendente (fora do alcance desta revisão)

- Comparar lado a lado com o Santa Maria (pasta não acessível nesta sessão) e ajustar a paleta, se preciso.
- Conferir a data de 1897 em fonte primária.
- Aprovação final: Alan.

## Rodada 3: versão v2 no padrão Santa Maria

Ilustrações novas (`imagens_v2/S01–S10.png`, 1920×1080), feitas no gerador de imagens do Canva usando 4 imagens do Santa Maria como referência de estilo. O episódio anima por cima delas: câmera lenta, neblina, luz tremendo, poeira e retícula.

| Ponto | Avaliação / correção |
|---|---|
| Estilo | Nanquim, noite verde-petróleo e luz quente como foco: perto do Santa Maria. Aprovado. |
| A mulher | Cabelo platinado, vestido marfim e cinto vinho iguais no S03, S04 e S06. Aprovado. |
| Motorista | Mesmo tipo (pele morena, cabelo crespo, barba, jaqueta), mas o rosto varia um pouco entre o S02, o S07 e o S09. **Atenção:** refazer se for exigida trava total de rosto. |
| S09 (gancho) | A imagem já trazia o vulto no retrovisor. O espelho fica coberto e só revela o vulto entre 8,2 e 9,7 s, piscando, coerente com "parece vazio". |
| S06 / S07 | Neblina reduzida (0,5 → 0,35 / 0,32): cobria as pernas e o carro. |
| S05 | Mapa do trajeto entra como inserto sobre a ilustração, mantendo o dado DOCUMENTADO. |
| Técnica | Sem erros de console. Arquivo único de 3,3 MB. |
