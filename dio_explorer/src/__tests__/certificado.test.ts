import * as fs from "fs";
import * as path from "path";
import type { Trilha, TrilhasData } from "../types";
import {
  dataHoje,
  gerarCodigo,
  gerarCertificado,
  gerarCertificadoMarkdown,
} from "../lib/certificado.lib";

// ─── dados de apoio ──────────────────────────────────────────────────────────

const dataPath = path.resolve(__dirname, "../../data/trilhas_dio.json");
const { trilhas }: TrilhasData = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

const trilhaJava = trilhas.find((t) =>
  t.tecnologia.toLowerCase().includes("java")
)!;

const ALUNO = "João Silva";
const SUFIXO_FIXO = 4242;

// ─── SUITE: dataHoje ────────────────────────────────────────────────────────

describe("dataHoje()", () => {
  test("retorna string no formato dd/MM/yyyy", () => {
    const data = dataHoje();
    expect(data).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
  });

  test("o ano é o ano corrente", () => {
    const data = dataHoje();
    const anoAtual = new Date().getFullYear().toString();
    expect(data).toContain(anoAtual);
  });

  test("o mês está entre 01 e 12", () => {
    const data = dataHoje();
    const mes = parseInt(data.split("/")[1], 10);
    expect(mes).toBeGreaterThanOrEqual(1);
    expect(mes).toBeLessThanOrEqual(12);
  });

  test("o dia está entre 01 e 31", () => {
    const data = dataHoje();
    const dia = parseInt(data.split("/")[0], 10);
    expect(dia).toBeGreaterThanOrEqual(1);
    expect(dia).toBeLessThanOrEqual(31);
  });
});

// ─── SUITE: gerarCodigo ──────────────────────────────────────────────────────

describe("gerarCodigo()", () => {
  test("começa com DIO-", () => {
    const codigo = gerarCodigo(trilhaJava, SUFIXO_FIXO);
    expect(codigo).toMatch(/^DIO-/);
  });

  test("contém o id da trilha em maiúsculas", () => {
    const codigo = gerarCodigo(trilhaJava, SUFIXO_FIXO);
    expect(codigo).toContain(trilhaJava.id.toUpperCase());
  });

  test("termina com o sufixo numérico fornecido", () => {
    const codigo = gerarCodigo(trilhaJava, SUFIXO_FIXO);
    expect(codigo).toEndWith(`-${SUFIXO_FIXO}`);
  });

  test("formato geral: DIO-<ID>-<NUMBER>", () => {
    const codigo = gerarCodigo(trilhaJava, SUFIXO_FIXO);
    expect(codigo).toMatch(/^DIO-[A-Z0-9_-]+-\d{4}$/);
  });

  test("sem sufixo fixo ainda retorna código no formato correto", () => {
    const codigo = gerarCodigo(trilhaJava);
    expect(codigo).toMatch(/^DIO-[A-Z0-9_-]+-\d{4}$/);
  });
});

// ─── SUITE: gerarCertificado (ASCII) ─────────────────────────────────────────

describe("gerarCertificado() — formato ASCII", () => {
  let cert: string;

  beforeAll(() => {
    cert = gerarCertificado(ALUNO, trilhaJava, SUFIXO_FIXO);
  });

  test("contém o nome do aluno em maiúsculas", () => {
    expect(cert).toContain(ALUNO.toUpperCase());
  });

  test("contém o nome da trilha", () => {
    expect(cert).toContain(trilhaJava.nome);
  });

  test("contém a tecnologia da trilha", () => {
    expect(cert).toContain(trilhaJava.tecnologia);
  });

  test("contém o nível da trilha", () => {
    expect(cert).toContain(trilhaJava.nivel);
  });

  test("contém o número de módulos", () => {
    expect(cert).toContain(String(trilhaJava.numero_de_modulos));
  });

  test("contém o código do certificado com sufixo fixo", () => {
    const codigo = `DIO-${trilhaJava.id.toUpperCase()}-${SUFIXO_FIXO}`;
    expect(cert).toContain(codigo);
  });

  test("contém a data de hoje", () => {
    expect(cert).toContain(dataHoje());
  });

  test("contém ao menos um badge", () => {
    expect(cert).toContain(trilhaJava.badges_disponiveis[0]);
  });

  test("contém o cabeçalho de CERTIFICADO DE CONCLUSÃO", () => {
    expect(cert).toContain("CERTIFICADO DE CONCLUSÃO");
  });

  test("contém a assinatura DIO", () => {
    expect(cert).toContain("dio.me");
  });

  test("contém o slogan da DIO", () => {
    expect(cert).toContain("Transformando talentos em oportunidades");
  });
});

// ─── SUITE: gerarCertificadoMarkdown ─────────────────────────────────────────

describe("gerarCertificadoMarkdown() — formato Markdown", () => {
  let md: string;

  beforeAll(() => {
    md = gerarCertificadoMarkdown(ALUNO, trilhaJava, SUFIXO_FIXO);
  });

  test("contém o nome do aluno (original)", () => {
    expect(md).toContain(ALUNO);
  });

  test("contém o nome da trilha como heading", () => {
    expect(md).toContain(`## ${trilhaJava.nome}`);
  });

  test("contém a tecnologia", () => {
    expect(md).toContain(trilhaJava.tecnologia);
  });

  test("contém o nível", () => {
    expect(md).toContain(trilhaJava.nivel);
  });

  test("contém o XP total formatado", () => {
    expect(md).toContain(trilhaJava.xp_total.toLocaleString("pt-BR"));
  });

  test("contém o código do certificado em backtick", () => {
    const codigo = `DIO-${trilhaJava.id.toUpperCase()}-${SUFIXO_FIXO}`;
    expect(md).toContain(`\`${codigo}\``);
  });

  test("contém a data de hoje na tabela", () => {
    expect(md).toContain(dataHoje());
  });

  test("contém os badges em backtick", () => {
    trilhaJava.badges_disponiveis.forEach((badge) => {
      expect(md).toContain(`\`${badge}\``);
    });
  });

  test("contém link para dio.me", () => {
    expect(md).toContain("dio.me");
  });

  test("contém o slogan da DIO", () => {
    expect(md).toContain("Transformando talentos em oportunidades");
  });

  test("contém div align center (estrutura HTML no Markdown)", () => {
    expect(md).toContain('<div align="center">');
  });
});

// ─── SUITE: certificado para trilha inexistente (busca retorna undefined) ─────

describe("Fluxo completo: trilha Java → aluno → certificado", () => {
  test("trilha Java está disponível no JSON", () => {
    expect(trilhaJava).toBeDefined();
    expect(trilhaJava.tecnologia.toLowerCase()).toContain("java");
  });

  test("certificado ASCII gerado tem estrutura completa", () => {
    const cert = gerarCertificado(ALUNO, trilhaJava, 1234);
    const campos = [
      ALUNO.toUpperCase(),
      trilhaJava.nome,
      trilhaJava.tecnologia,
      trilhaJava.nivel,
      "CERTIFICADO DE CONCLUSÃO",
      "Data de Emissão",
      "Código",
    ];
    campos.forEach((campo) => expect(cert).toContain(campo));
  });

  test("certificado Markdown gerado tem estrutura completa", () => {
    const md = gerarCertificadoMarkdown(ALUNO, trilhaJava, 1234);
    const campos = [
      ALUNO,
      trilhaJava.nome,
      trilhaJava.tecnologia,
      "CERTIFICADO DE CONCLUSÃO",
      "Código do Certificado",
      "dio.me",
    ];
    campos.forEach((campo) => expect(md).toContain(campo));
  });
});
