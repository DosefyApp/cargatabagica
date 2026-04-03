# Carga Tabagica Calculator

## Objetivo

Calcular a carga tabagica em pack-years para estimar exposicao acumulada ao tabaco.

## Formula

```text
pack-years = (cigarros por dia / 20) x anos de tabagismo
```

Exemplo: 20 cigarros/dia por 20 anos = 20 pack-years.

## Interpretação

- <10 pack-years: baixa exposicao acumulada
- 10 a <20 pack-years: exposicao significativa
- >=20 pack-years: alta exposicao acumulada

## Referencias

- NCI Dictionary of Cancer Terms: pack year
- USPSTF Lung Cancer Screening Recommendation

## Rodar localmente

```bash
npm install
npm run dev
```

## Testes

```bash
npm run test
```

## Build

```bash
npm run build
```

## Deploy

```bash
vercel deploy
```

## Aviso legal

Ferramenta de apoio à decisão. Nao substitui julgamento clinico. Elegibilidade para rastreamento pulmonar depende tambem de idade, status tabagico e tempo desde cessacao.
