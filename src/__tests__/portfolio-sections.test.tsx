import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SelectedWorks } from "@/components/portfolio/selected-works";
import { ExperienceTimeline } from "@/components/portfolio/experience-timeline";
import { EducationCredentials } from "@/components/portfolio/education-credentials";

describe("Portfolio sections", () => {
  it("renders SelectedWorks without external Unsplash images", () => {
    const { container } = render(<SelectedWorks />);

    expect(screen.getByText("Pipelines de Dados Multi-Banco (ETL/ELT)")).toBeInTheDocument();
    expect(screen.getByText("Dashboard Financeiro & Projeção de PDD")).toBeInTheDocument();
    expect(screen.getByText("Ferramentas Internas Multi-Banco")).toBeInTheDocument();
    expect(screen.getByText("Automação de Carteiras & Comissões")).toBeInTheDocument();
    expect(container.innerHTML).not.toContain("unsplash.com");
  });

  it("renders ExperienceTimeline with 4 experiences and toggles expansion", async () => {
    const user = userEvent.setup();
    render(<ExperienceTimeline />);

    expect(screen.getByText("Kev Seguros")).toBeInTheDocument();
    expect(screen.getByText("keV System Technology")).toBeInTheDocument();
    expect(screen.getByText("Atento")).toBeInTheDocument();
    expect(screen.getByText("Hidracomp Componentes Hidráulicos Ltda.")).toBeInTheDocument();

    const kevJrButton = screen.getByRole("button", { name: /Desenvolvedor Python Jr II/i });
    expect(kevJrButton).toHaveAttribute("aria-expanded", "false");

    await user.click(kevJrButton);
    expect(kevJrButton).toHaveAttribute("aria-expanded", "true");
  });

  it("renders EducationCredentials with degrees, certifications, and languages", () => {
    render(<EducationCredentials />);

    expect(screen.getByText("Big Data para Negócios")).toBeInTheDocument();
    expect(screen.getByText("Engenharia de Produção")).toBeInTheDocument();
    expect(screen.getByText("Generative AI Explorer")).toBeInTheDocument();
    expect(screen.getByText("Preparing for Your Professional Data Engineer")).toBeInTheDocument();
    expect(screen.getByText("Português")).toBeInTheDocument();
    expect(screen.getByText("Inglês")).toBeInTheDocument();
  });
});
