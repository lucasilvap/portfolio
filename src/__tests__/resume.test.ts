import { describe, it, expect } from "vitest";
import {
  PROFILE,
  CORE_COMPETENCIES,
  EXPERIENCES,
  EDUCATION,
  CERTIFICATIONS,
  LANGUAGES,
} from "@/data/resume";

describe("Resume data integrity", () => {
  it("contains accurate profile identity and contact links", () => {
    expect(PROFILE.name).toBe("Lucas Silva");
    expect(PROFILE.initials).toBe("LS");
    expect(PROFILE.email).toBe("silva.pereira.92@gmail.com");
    expect(PROFILE.linkedin).toBe("https://www.linkedin.com/in/lucasilvap");
    expect(PROFILE.github).toBe("https://github.com/lucasilvap");
    expect(JSON.stringify(PROFILE)).not.toMatch(/Lucas Pereira|engenheiro\.dev|Staff Systems/i);
  });

  it("keeps only the 4 most recent professional experiences", () => {
    expect(EXPERIENCES).toHaveLength(4);
    expect(EXPERIENCES.map((exp) => exp.company)).toEqual([
      "Kev Seguros",
      "keV System Technology",
      "Atento",
      "Hidracomp Componentes Hidráulicos Ltda.",
    ]);

    for (const exp of EXPERIENCES) {
      expect(exp.role.trim().length).toBeGreaterThan(0);
      expect(exp.period.trim().length).toBeGreaterThan(0);
      expect(exp.details.length).toBeGreaterThan(0);
      expect(exp.stack.length).toBeGreaterThan(0);
    }
  });

  it("includes education, certifications, languages, and core competencies", () => {
    expect(EDUCATION).toHaveLength(2);
    expect(EDUCATION.map((e) => e.field)).toEqual([
      "Big Data para Negócios",
      "Engenharia de Produção",
    ]);
    expect(CERTIFICATIONS).toHaveLength(4);
    expect(LANGUAGES).toHaveLength(2);
    expect(CORE_COMPETENCIES).toEqual(["Apache Airflow", "Engenharia de Dados", "Docker"]);
  });
});
