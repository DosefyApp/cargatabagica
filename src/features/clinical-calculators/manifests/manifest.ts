import type { CalculatorManifest } from "@/features/clinical-calculators/types";

export const cargaTabagicaManifest: CalculatorManifest = {
  slug: "carga-tabagica",
  title: "Carga Tabágica",
  shortTitle: "Carga Tabágica",
  description: "Calcule pack-years para estimar a exposição acumulada ao tabaco.",
  seoTitle: "Calculadora de Carga Tabágica | Dosefy",
  seoDescription: "Calcule pack-years e interprete a exposição tabágica acumulada.",
  heroEyebrow: "Ferramenta clínica",
  heroDescription:
    "Ferramenta rápida para transformar cigarros por dia e anos de tabagismo em pack-years, com interpretação clínica objetiva.",
  heroHighlights: [
    "Cálculo imediato em pack-years.",
    "Interpretação por faixas de exposição acumulada.",
    "Ajuda a contextualizar risco e triagem, sem substituir avaliação clínica.",
  ],
  resultMetricLabel: "Pack-years",
  actionLabel: "Calcular carga tabágica",
  note: "O ponto de corte de 20 pack-years pode aparecer em critérios de rastreamento, mas não deve ser usado isoladamente sem idade e status tabágico.",
  limitations: [
    "Não substitui avaliação clínica global nem anamnese tabágica detalhada.",
    "Não incorpora idade, tabagismo atual, tempo desde cessação ou outras exposições relevantes.",
    "Cigarros industrializados, cigarros enrolados, charutos e outros produtos não são perfeitamente equivalentes entre si.",
  ],
  references: [
    {
      label: "NCI Dictionary of Cancer Terms: pack year",
      href: "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/pack-year",
    },
    {
      label: "USPSTF Recommendation: Lung Cancer Screening",
      href: "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/lung-cancer-screening",
    },
  ],
  sections: [
    {
      id: "smoking-history",
      title: "História tabágica",
      description: "Informe o consumo médio diário e por quanto tempo a pessoa fumou.",
    },
  ],
  fields: [
    {
      name: "cigarettesPerDay",
      label: "Cigarros por dia",
      type: "number",
      sectionId: "smoking-history",
      placeholder: "Ex.: 20",
      inputMode: "numeric",
      min: 1,
      max: 200,
      suffix: "cigarros",
    },
    {
      name: "yearsSmoked",
      label: "Anos de tabagismo",
      type: "number",
      sectionId: "smoking-history",
      placeholder: "Ex.: 25",
      inputMode: "decimal",
      min: 0.1,
      max: 80,
      step: 0.1,
      suffix: "anos",
    },
  ],
  initialValues: {
    cigarettesPerDay: "",
    yearsSmoked: "",
  },
};

export const calculatorManifest = cargaTabagicaManifest;
