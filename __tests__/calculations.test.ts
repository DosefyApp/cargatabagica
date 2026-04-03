import { describe, expect, it } from "vitest";
import { cargaTabagicaEngine } from "@/features/clinical-calculators/engines/engine";

describe("cargaTabagicaEngine", () => {
  it("classifica baixa exposicao acumulada", () => {
    const parsed = cargaTabagicaEngine.parse({ cigarettesPerDay: 10, yearsSmoked: 10 });
    expect(parsed.success).toBe(true);

    if (!parsed.success) return;
    const result = cargaTabagicaEngine.compute(parsed.data);

    expect(result.headline.value).toBe("5,00");
    expect(result.headline.status).toBe("Baixa exposição acumulada");
  });

  it("classifica exposicao significativa", () => {
    const parsed = cargaTabagicaEngine.parse({ cigarettesPerDay: 10, yearsSmoked: 30 });
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    const result = cargaTabagicaEngine.compute(parsed.data);
    expect(result.headline.value).toBe("15,00");
    expect(result.headline.status).toBe("Exposição significativa");
  });

  it("classifica alta exposicao acumulada", () => {
    const parsed = cargaTabagicaEngine.parse({ cigarettesPerDay: 20, yearsSmoked: 20 });
    expect(parsed.success).toBe(true);

    if (!parsed.success) return;

    const result = cargaTabagicaEngine.compute(parsed.data);
    expect(result.headline.value).toBe("20,00");
    expect(result.headline.status).toBe("Alta exposição acumulada");
  });
});
