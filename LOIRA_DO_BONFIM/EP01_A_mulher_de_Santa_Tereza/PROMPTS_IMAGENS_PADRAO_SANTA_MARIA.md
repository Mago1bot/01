# Loira do Bonfim EP01: prompts de imagem no padrão Santa Maria

Baseado em 4 imagens de referência do Santa Maria: a senhora com o terço, o motoboy na rua, o lampião no cemitério e o bar com a porta de enrolar.

## Análise do estilo Santa Maria (o que tem que repetir)

| Elemento | Como é no Santa Maria |
|---|---|
| Traço | Quadrinho adulto / graphic novel. Contorno preto de nanquim grosso e irregular, rosto com rugas e sombra hachurada. |
| Textura | Retícula (pontinhos de halftone) nas sombras, parede manchada, rachaduras, musgo, sujeira. Nada liso. |
| Paleta | Noite verde-petróleo e azul-ardósia dessaturados. Pretos fechados. |
| Luz | **Uma** fonte quente amarela por quadro (vela, lampião, farol, poste) que vira o foco da composição. O resto fica frio. |
| Atmosfera | Neblina rasteira, céu fechado, poeira no ar. |
| Proporção | Realismo de quadrinho: corpo e rosto proporcionais, nada cartunesco. |
| Enquadramento | 16:9 cinematográfico, cenário rico em detalhe, personagem ocupando um terço do quadro. |
| Terror | Sugerido: vulto no vidro, mãos na fresta, figuras na neblina. Nunca gore. |

## Bloco de estilo (colar no início de TODO prompt)

```
dark graphic novel comic illustration, heavy black ink linework, cross-hatching shadows, halftone dot texture, grungy weathered textures, cracked plaster, desaturated teal-green and slate-blue night palette, deep blacks, one single warm yellow light source as focal glow, low drifting fog, cinematic 16:9 wide composition, highly detailed environment, Brazilian urban setting, no text, no logos, no watermark
```

## Travas de personagem (repetir igual em toda imagem em que aparecem)

**MOTORISTA** (não fala):
```
Brazilian man around 40, brown skin, short tight curly black hair, light stubble, tired eyes, grey-blue zip jacket over dark t-shirt, dark jeans
```

**CARRO**:
```
silver generic compact sedan from the 2010s, no brand, phone in a dashboard mount showing a generic ride app map
```

**A MULHER** (sem nome, sem identidade, rosto nunca monstruoso):
```
pale young woman, shoulder-length wavy platinum blonde hair, elegant ivory 1950s-cut midi dress with wine-red belt, small wine-red purse, wine-red shoes, serene face half in shadow
```

## Os 10 quadros

1. **S01 · Santa Tereza, 1h da manhã**
   `[ESTILO] night street in Santa Tereza neighborhood, Belo Horizonte, old two-story colorful houses turned into bars, plastic tables on the cobblestone sidewalk, string lights, people as dark silhouettes drinking, a sodium street lamp on the corner, hills of the city in the background`
2. **S02 · A corrida que expira**
   `[ESTILO] inside the car at night, [MOTORISTA] at the wheel seen from the passenger seat, his face lit only by the phone screen in the dashboard mount, the screen glows red with an expired ride notification, bar lights blurred through the windshield`
3. **S03 · O aceno na esquina**
   `[ESTILO] [A MULHER] standing alone under a sodium street lamp on a cobblestone corner, raising one hand to hail, [CARRO] approaching with headlights on, empty bar tables behind her, fog at ground level`
4. **S04 · "Bonfim, por favor."**
   `[ESTILO] close shot of the car rearview mirror at night, reflecting [A MULHER] sitting in the back seat, only her eyes and blonde hair visible in the mirror, [MOTORISTA] eyes glancing up at the mirror in the foreground, city lights streaking outside`
5. **S05 · O caminho até o Bonfim**
   `[ESTILO] [CARRO] seen from above driving through empty old streets of Lagoinha district at night, an old viaduct, closed shops, a single headlight beam cutting through fog` (o mapa do trajeto entra animado por cima desta imagem)
6. **S06 · O portão meio aberto**
   `[ESTILO] long old cemetery wall at night with a tall iron gate half open, darkness and tombstones beyond, [CARRO] stopped at the curb with headlights on, [A MULHER] running through the gate seen from behind, her ivory dress glowing faintly, fog`
7. **S07 · Ele desce**
   `[ESTILO] [MOTORISTA] standing beside the car facing the half-open cemetery gate, phone glowing in his hand, taking a step forward, the gate interior pitch black, sodium lamp light on the wall`
8. **S08 · Corrida no Centro**
   `[ESTILO] close-up of a man's brown hand holding a phone, generic ride app new ride notification glowing teal, out-of-focus cemetery gate behind, warm lamp bokeh`
9. **S09 · O banco de trás (gancho)**
   `[ESTILO] inside the moving car at night, [MOTORISTA] driving looking straight ahead, in the rearview mirror a faint blurred silhouette of platinum blonde hair in the back seat, like the shadow behind the frosted window, ambiguous`
10. **Capa / cartela**
    `[ESTILO] the half-open iron gate of an old Belo Horizonte cemetery at night, a single strand of ivory fabric caught on the gate, warm lamp glow, fog`

## Regras para a geração
- Mesma ferramenta e mesmas configurações usadas no Santa Maria (mesmo modelo, proporção 16:9, mesmo nível de detalhe).
- Gerar todas as 10 antes de animar. Reprovar e refazer a que fugir das travas de personagem.
- Salvar como `imagens_v2/S01.png` … `S10.png`, sem sobrescrever as atuais.
