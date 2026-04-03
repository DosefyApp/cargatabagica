import { z } from "zod";
import { buildEngine } from "@/features/clinical-calculators/engines/helpers";
import { formatDecimal } from "@/features/clinical-calculators/utils";

const schema = z.object({
  cigarettesPerDay: z.coerce
    .number()
    .int()
    .min(1, "Informe entre 1 e 200 cigarros por dia.")
    .max(200, "Informe entre 1 e 200 cigarros por dia."),
  yearsSmoked: z.coerce
    .number()
    .min(0.1, "Informe um tempo de tabagismo entre 0,1 e 80 anos.")
    .max(80, "Informe um tempo de tabagismo entre 0,1 e 80 anos."),
});

export const cargaTabagicaEngine = buildEngine(schema, ({ cigarettesPerDay, yearsSmoked }) => {
  const packsPerDay = cigarettesPerDay / 20;
  const packYears = packsPerDay * yearsSmoked;
  const formatted = formatDecimal(packYears, 2);

  let status = "Baixa exposição acumulada";
  let tone: "info" | "success" | "warning" | "danger" = "success";
  let interpretation =
    "Carga tabágica abaixo de 10 pack-years, sugerindo menor exposição acumulada em relação aos pontos de corte mais usados em triagem.";

  if (packYears >= 10 && packYears < 20) {
    status = "Exposição significativa";
    tone = "warning";
    interpretation =
      "Carga tabágica entre 10 e 19,99 pack-years, compatível com exposição acumulada significativa e necessidade de reforçar cessação e estratificação de risco.";
  } else if (packYears >= 20) {
    status = "Alta exposição acumulada";
    tone = "danger";
    interpretation =
      "Carga tabágica de 20 pack-years ou mais, associada a exposição importante. Em alguns contextos, esse ponto de corte entra em critérios de rastreamento de câncer de pulmão quando combinado com idade e status tabágico.";
  }

  return {
    headline: {
      label: "Carga tabágica",
      value: formatted,
      status,
      tone,
      description: "Pack-years estimam a exposição cumulativa ao cigarro ao longo da vida.",
    },
    interpretation: {
      title: "Interpretação clínica",
      tone,
      description: interpretation,
      bullets: [
        "Um pack-year equivale a fumar 20 cigarros por dia durante 1 ano.",
        "A carga tabágica não substitui anamnese completa, avaliação de cessação e estratificação global de risco.",
      ],
    },
    calculation: {
      title: "Como foi calculado",
      tone: "default",
      bullets: [
        `Maços por dia = ${cigarettesPerDay} / 20 = ${formatDecimal(packsPerDay, 2)}`,
        `Pack-years = ${formatDecimal(packsPerDay, 2)} x ${formatDecimal(yearsSmoked, 1)} = ${formatted}`,
      ],
    },
    extraPanels: [
      {
        title: "Leitura prática",
        tone,
        bullets: [
          packYears < 10
            ? "Baixa exposição acumulada não exclui dano individual associado ao tabaco."
            : packYears < 20
              ? "A exposição já é clinicamente relevante e merece intervenção estruturada para cessação."
              : "Valor elevado sugere exposição importante; critérios de rastreamento pulmonar dependem também de idade, tabagismo atual ou tempo desde cessação.",
        ],
      },
      {
        title: "Equivalências rápidas",
        tone: "info",
        bullets: [
          "20 cigarros/dia por 20 anos = 20 pack-years.",
          "10 cigarros/dia por 30 anos = 15 pack-years.",
          "40 cigarros/dia por 15 anos = 30 pack-years.",
        ],
      },
    ],
  };
});

export const calculatorEngine = cargaTabagicaEngine;
