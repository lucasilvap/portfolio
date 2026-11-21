import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommandMenu } from "@/components/ui/command-menu";

const setThemeMock = vi.fn();

vi.mock("next-themes", () => ({
  useTheme: () => ({
    resolvedTheme: "dark",
    setTheme: setThemeMock,
  }),
}));

describe("CommandMenu", () => {
  it("renders navigation, quick actions, and profile links when open", () => {
    render(<CommandMenu isOpen={true} onClose={vi.fn()} />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Ir para Especialidades")).toBeInTheDocument();
    expect(screen.getByText("Ir para Projetos em Destaque")).toBeInTheDocument();
    expect(screen.getByText("Ver Trajetória Profissional")).toBeInTheDocument();
    expect(screen.getByText("Ver Formação & Certificações")).toBeInTheDocument();
    expect(screen.getByText("Copiar E-mail de Contato")).toBeInTheDocument();
    expect(screen.getByText("silva.pereira.92@gmail.com")).toBeInTheDocument();
    expect(screen.getByText("Abrir Perfil no LinkedIn")).toBeInTheDocument();
    expect(screen.getByText("Abrir Repositório GitHub")).toBeInTheDocument();
  });

  it("filters commands by search query and shows empty state when unmatched", async () => {
    const user = userEvent.setup();
    render(<CommandMenu isOpen={true} onClose={vi.fn()} />);

    const input = screen.getByPlaceholderText("Digite um comando ou busque uma seção...");
    await user.type(input, "LinkedIn");

    expect(screen.getByText("Abrir Perfil no LinkedIn")).toBeInTheDocument();
    expect(screen.queryByText("Ir para Especialidades")).not.toBeInTheDocument();

    await user.clear(input);
    await user.type(input, "comando-inexistente");
    expect(screen.getByText(/Nenhum comando encontrado/)).toBeInTheDocument();
  });

  it("calls onClose when Escape is pressed", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<CommandMenu isOpen={true} onClose={onClose} />);

    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
