# baluarte-geo

Domínio **geo/tático** do [Projeto Nexus Baluarte](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte).
Criado pela decisão **D-001** como 21º domínio — as seis rotas de
geolocalização/tático não cabiam em nenhum dos 20 originais.

**Responsabilidade:** mapa, radar acústico, rastreio de posição, triangulação,
posicionamento indoor e o computador de tiro.

**Estado:** `vazio` — nada foi extraído ainda. Enquanto este domínio não estiver
`estavel`, **a versão que vale é a do Projeto-Baluarte**.

---

## A regra que define este repositório

**A física não mora aqui.** O motor de balística e de grade vem do
[Project-Vanguard](https://github.com/Lucas-Belucci-Bellini/Project-Vanguard),
cujo `src/engine/` tem **zero dependência e zero DOM** justamente pra ser
consumido de fora.

Hoje esse motor está **vendorizado** no monólito, em `src/utils/vanguard/`
(`angles`, `ballistics`, `charges`, `fire-mission`, `geo`, `gridref`, `mgrs`).
Cópia de física são duas implementações esperando divergir em silêncio — o
Vanguard proíbe isso por escrito: *uma implementação, dois hosts*. Ao extrair as
páginas pra cá, a cópia sai e a dependência entra.

Se você se pegar escrevendo cálculo de trajetória, azimute ou conversão de
grade **neste repositório**, pare: o lugar é o Vanguard.

## Rotas planejadas

Ainda não publicadas — `baluarte.module.js` declara `rotas: []` porque nada foi
extraído. Cada uma entra junto com a página, uma por vez.

| Rota | Página | Origem no monólito |
|---|---|---|
| `/mapa` | Mapa tático | `src/pages/mapa.js` |
| `/radar` | Radar acústico | `src/pages/radar.js` |
| `/geo` | GeoPulse (rastreio) | `src/pages/geopulse.js` |
| `/find` | Onde Estou? (posição indoor) | `src/pages/find.js` |
| `/triangulacao` | Triangulação | `src/pages/triangulacao.js` |
| `/vanguard` | Computador de tiro | `src/pages/vanguard.js` |

Motores que vêm junto: `maplibre-loader`, `geo-tracker`, `radar-dsp`,
`radar-source`, `radar-tracker`, `triangulation`, `fingerprint-engine` e o
dataset `camadas-mapa`.

> `fingerprint-engine.js` estava classificado em `cibersec` por causa do nome
> "find". Mas `/find` é **posicionamento indoor por impressão acústica**
> (conceito do schollz/find), não segurança. Vem pra cá — corrigido na D-001.

## Contrato

Implementa o **contrato v1.0.0**
([`docs/NEXUS-CONTRATO.md`](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte/blob/main/docs/NEXUS-CONTRATO.md)).
Entrada única: [`baluarte.module.js`](baluarte.module.js) — o orquestrador não
lê mais nada daqui.

- **Precisa:** `baluarte-core`, `baluarte-shell`, `baluarte-data`
- **Consome externo:** `Project-Vanguard` (motor, como biblioteca)
- **Não importa outro domínio direto.** Só o `core` e o contrato.

`npm run verificar` valida o manifesto contra o contrato — e roda no CI.

## Rodar

```bash
npm install
npm run verificar    # o manifesto bate com o contrato?
npm run dev          # servidor local (o host de página chega com a 1ª extração)
```

## Regras herdadas

- **JS puro (ES2022)**, sem TypeScript e sem framework. Vite só empacota.
- **Tokens primeiro:** nada de hex ou px solto — sempre `variables.css`.
- **Por feature:** branch própria → commit → PR draft → merge com CI verde.
- **Validar no navegador**, não só no build.
- **Número sem fonte não entra.** O que não foi medido aparece como ausente,
  nunca como zero.
- **Azimute de GRADE, não verdadeiro**, para tiro. Mil NATO (6400) ≠ MRAD (6283).
