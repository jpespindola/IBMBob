import * as fs from "fs";
import * as path from "path";
import type { Trilha, TrilhasData } from "../types";
import {
  formatarData,
  gerarModulos,
  buscarTrilha,
  formatarSaidaTrilha,
  TOPICOS,
} from "../lib/trilha.lib";

// ─── dados de apoio ──────────────────────────────────────────────────────────

const dataPath = path.resolve(__dirname, "../../data/trilhas_dio.json");
const { trilhas }: TrilhasData = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

const trilhaJava = trilhas.find((t) =>
  t.tecnologia.toLowerCase().includes("java")
)!;

const trilhaFake: Trilha = {
  id: "fake-001",
  nome: "Trilha Fake",
  tecnologia: "Rust",
  nivel: "Intermediário",
  numero_de_modulos: 3,
  xp_total: 900,
  badges_disponiveis: ["Badge A", "Badge B"],
  promocoes: {
    desconto_percentual: 10,
    validade: "2025-12-31",
    codigo: "FAKE10",
    descricao: "Desconto fake",
  },
  lives_ao_vivo: [
    {
      titulo: "Live Rust 1",
      data: "2025-08-10",
      horario: "19:00",
      instrutor: "Instrutor X",
      plataforma: "YouTube",
    },
  ],
};

// ─── SUITE: formatarData ─────────────────────────────────────────────────────

describe("formatarData()", () => {
  test("converte ISO yyyy-MM-dd para dd/MM/yyyy", () => {
    expect(formatarData("2025-07-15")).toBe("15/07/2025");
  });

  test("converte mês de um dígito corretamente", () => {
    expect(formatarData("2025-01-05")).toBe("05/01/2025");
  });

  test("converte 31 de dezembro", () => {
    expect(formatarData("2025-12-31")).toBe("31/12/2025");
  });
});

// ─── SUITE: gerarModulos ─────────────────────────────────────────────────────

describe("gerarModulos()", () => {
  test("gera exatamente numero_de_modulos linhas", () => {
    const output = gerarModulos(trilhaJava);
    const linhas = output.split("\n");
    expect(linhas).toHaveLength(trilhaJava.numero_de_modulos);
  });

  test("cada linha começa com **Módulo N**", () => {
    const output = gerarModulos(trilhaJava);
    output.split("\n").forEach((linha, idx) => {
      expect(linha).toMatch(new RegExp(`\\*\\*Módulo ${idx + 1}\\*\\*`));
    });
  });

  test("usa tópicos Java para trilha Java", () => {
    const output = gerarModulos(trilhaJava);
    expect(output).toContain(TOPICOS["Java"][0]);
  });

  test("tecnologia desconhecida usa fallback 'Módulo avançado N'", () => {
    const output = gerarModulos(trilhaFake);
    expect(output).toContain("Módulo avançado 1");
  });

  test("trilha com 1 módulo retorna exatamente 1 linha", () => {
    const trilha1: Trilha = { ...trilhaFake, numero_de_modulos: 1 };
    const output = gerarModulos(trilha1);
    expect(output.split("\n")).toHaveLength(1);
  });
});

// ─── SUITE: buscarTrilha ─────────────────────────────────────────────────────

describe("buscarTrilha()", () => {
  test("encontra trilha Java pelo nome da tecnologia", () => {
    const resultado = buscarTrilha(trilhas, "java");
    expect(resultado).toBeDefined();
    expect(resultado!.tecnologia.toLowerCase()).toContain("java");
  });

  test("busca é case-insensitive", () => {
    const r1 = buscarTrilha(trilhas, "JAVA");
    const r2 = buscarTrilha(trilhas, "java");
    expect(r1?.id).toBe(r2?.id);
  });

  test("retorna undefined para tecnologia inexistente", () => {
    expect(buscarTrilha(trilhas, "COBOL_INEXISTENTE_XYZ")).toBeUndefined();
  });

  test("encontra trilha pela palavra no nome da trilha", () => {
    // pega o nome real de uma trilha e busca por parte dele
    const primeiroNome = trilhas[0].nome.split(" ")[0];
    const resultado = buscarTrilha(trilhas, primeiroNome);
    expect(resultado).toBeDefined();
  });
});

// ─── SUITE: formatarSaidaTrilha ───────────────────────────────────────────────

describe("formatarSaidaTrilha()", () => {
  let saida: string;

  beforeAll(() => {
    saida = formatarSaidaTrilha(trilhaJava);
  });

  test("contém o nome da trilha", () => {
    expect(saida).toContain(trilhaJava.nome);
  });

  test("contém a tecnologia", () => {
    expect(saida).toContain(trilhaJava.tecnologia);
  });

  test("contém o nível", () => {
    expect(saida).toContain(trilhaJava.nivel);
  });

  test("contém o código da promoção", () => {
    expect(saida).toContain(trilhaJava.promocoes.codigo);
  });

  test("contém pelo menos um badge", () => {
    expect(saida).toContain(trilhaJava.badges_disponiveis[0]);
  });

  test("contém informação de live ao vivo", () => {
    if (trilhaJava.lives_ao_vivo.length > 0) {
      expect(saida).toContain(trilhaJava.lives_ao_vivo[0].instrutor);
    }
  });

  test("a data de validade da promoção está formatada como dd/MM/yyyy", () => {
    const dataFormatada = formatarData(trilhaJava.promocoes.validade);
    expect(saida).toContain(dataFormatada);
  });
});
