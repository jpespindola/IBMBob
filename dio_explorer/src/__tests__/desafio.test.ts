import * as fs from "fs";
import * as path from "path";
import type { TrilhasData } from "../types";
import {
  normalizar,
  resolverNivel,
  selecionarDesafio,
  formatarSaidaDesafio,
  DESAFIOS_POR_NIVEL,
  XP_POR_NIVEL,
  type NivelKey,
} from "../lib/desafio.lib";

// ─── dados de apoio ──────────────────────────────────────────────────────────

const dataPath = path.resolve(__dirname, "../../data/trilhas_dio.json");
const { trilhas }: TrilhasData = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

const trilhaJava = trilhas.find((t) =>
  t.tecnologia.toLowerCase().includes("java")
)!;

// ─── SUITE: normalizar ───────────────────────────────────────────────────────

describe("normalizar()", () => {
  test("converte para minúsculas", () => {
    expect(normalizar("JAVA")).toBe("java");
  });

  test("remove acentos", () => {
    expect(normalizar("Intermediário")).toBe("intermediario");
    expect(normalizar("Avançado")).toBe("avancado");
  });

  test("string vazia permanece vazia", () => {
    expect(normalizar("")).toBe("");
  });

  test("preserva números e caracteres especiais que não são acentos", () => {
    expect(normalizar("abc123")).toBe("abc123");
  });
});

// ─── SUITE: resolverNivel ────────────────────────────────────────────────────

describe("resolverNivel()", () => {
  test("reconhece 'Iniciante'", () => {
    expect(resolverNivel("Iniciante")).toBe("iniciante");
  });

  test("reconhece 'intermediário' com acento", () => {
    expect(resolverNivel("Intermediário")).toBe("intermediário");
  });

  test("reconhece 'Avançado' com acento", () => {
    expect(resolverNivel("Avançado")).toBe("avançado");
  });

  test("reconhece variação 'INICIANTE' maiúsculo", () => {
    expect(resolverNivel("INICIANTE")).toBe("iniciante");
  });

  test("reconhece variação 'INTERMEDIARIO' sem acento", () => {
    expect(resolverNivel("INTERMEDIARIO")).toBe("intermediário");
  });

  test("reconhece variação 'AVANCADO' sem acento", () => {
    expect(resolverNivel("AVANCADO")).toBe("avançado");
  });

  test("retorna 'iniciante' como fallback para desconhecido", () => {
    expect(resolverNivel("especialista")).toBe("iniciante");
  });
});

// ─── SUITE: selecionarDesafio ────────────────────────────────────────────────

describe("selecionarDesafio()", () => {
  test("retorna um desafio válido para Java iniciante", () => {
    const desafio = selecionarDesafio(trilhaJava.tecnologia, "iniciante");
    expect(desafio).toBeDefined();
    expect(desafio.titulo).toBeTruthy();
    expect(desafio.descricao).toBeTruthy();
  });

  test("retorna desafio com os campos obrigatórios preenchidos", () => {
    const desafio = selecionarDesafio("Java", "intermediário");
    expect(desafio).toHaveProperty("titulo");
    expect(desafio).toHaveProperty("descricao");
    expect(desafio).toHaveProperty("requisitos");
    expect(desafio).toHaveProperty("exemplo_entrada");
    expect(desafio).toHaveProperty("exemplo_saida");
    expect(desafio).toHaveProperty("dica");
    expect(desafio).toHaveProperty("criterios");
    expect(desafio).toHaveProperty("tempo_minutos");
  });

  test("retorna desafio para nível avançado", () => {
    const desafio = selecionarDesafio("Java", "avançado");
    expect(desafio).toBeDefined();
    expect(desafio.tempo_minutos).toBeGreaterThan(0);
  });

  test("retorna desafio do pool default para tecnologia desconhecida", () => {
    const desafio = selecionarDesafio("COBOL", "iniciante");
    expect(desafio).toBeDefined();
    // deve cair no default
    const defaults = DESAFIOS_POR_NIVEL["iniciante"]["default"];
    expect(defaults).toContainEqual(desafio);
  });

  test("requisitos é um array não vazio", () => {
    const desafio = selecionarDesafio("Java", "iniciante");
    expect(Array.isArray(desafio.requisitos)).toBe(true);
    expect(desafio.requisitos.length).toBeGreaterThan(0);
  });

  test("criterios é um array não vazio", () => {
    const desafio = selecionarDesafio("Java", "iniciante");
    expect(Array.isArray(desafio.criterios)).toBe(true);
    expect(desafio.criterios.length).toBeGreaterThan(0);
  });
});

// ─── SUITE: XP_POR_NIVEL ────────────────────────────────────────────────────

describe("XP_POR_NIVEL", () => {
  test("iniciante tem 500 XP", () => {
    expect(XP_POR_NIVEL["iniciante"]).toBe(500);
  });

  test("intermediário tem 1200 XP", () => {
    expect(XP_POR_NIVEL["intermediário"]).toBe(1200);
  });

  test("avançado tem 2500 XP", () => {
    expect(XP_POR_NIVEL["avançado"]).toBe(2500);
  });

  test("xp avançado > intermediário > iniciante", () => {
    expect(XP_POR_NIVEL["avançado"]).toBeGreaterThan(XP_POR_NIVEL["intermediário"]);
    expect(XP_POR_NIVEL["intermediário"]).toBeGreaterThan(XP_POR_NIVEL["iniciante"]);
  });
});

// ─── SUITE: formatarSaidaDesafio ─────────────────────────────────────────────

describe("formatarSaidaDesafio()", () => {
  const niveis: NivelKey[] = ["iniciante", "intermediário", "avançado"];

  niveis.forEach((nivel) => {
    describe(`nível: ${nivel}`, () => {
      let saida: string;

      beforeAll(() => {
        const desafio = selecionarDesafio("Java", nivel);
        saida = formatarSaidaDesafio(trilhaJava.tecnologia, nivel, desafio);
      });

      test("contém a tecnologia no cabeçalho", () => {
        expect(saida).toContain(trilhaJava.tecnologia);
      });

      test("contém o nível formatado", () => {
        const nivelLabel = nivel.charAt(0).toUpperCase() + nivel.slice(1);
        expect(saida).toContain(nivelLabel);
      });

      test("contém o XP correto", () => {
        expect(saida).toContain(String(XP_POR_NIVEL[nivel]));
      });

      test("contém seção de Requisitos", () => {
        expect(saida).toContain("Requisitos");
      });

      test("contém seção de Critérios de Avaliação", () => {
        expect(saida).toContain("Critérios de Avaliação");
      });

      test("contém o tempo estimado", () => {
        expect(saida).toContain("Tempo estimado");
      });
    });
  });
});
