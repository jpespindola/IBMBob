import * as fs from "fs";
import * as path from "path";
import type { TrilhasData, Trilha } from "./types";

// ─── helpers ─────────────────────────────────────────────────────────────────

function dataHoje(): string {
  const hoje = new Date();
  const dia = String(hoje.getDate()).padStart(2, "0");
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const ano = hoje.getFullYear();
  return `${dia}/${mes}/${ano}`;
}

function gerarCodigo(trilha: Trilha): string {
  const sufixo = Math.floor(1000 + Math.random() * 9000);
  return `DIO-${trilha.id.toUpperCase()}-${sufixo}`;
}

function gerarCertificado(nome: string, trilha: Trilha): string {
  const badges = trilha.badges_disponiveis.join(" · ");
  const codigo = gerarCodigo(trilha);
  const data = dataHoje();

  return `
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║          🎓  CERTIFICADO DE CONCLUSÃO  🎓                    ║
║                                                              ║
║              Digital Innovation One — DIO                    ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝

  Certificamos que

         ★  ${nome.toUpperCase()}  ★

  concluiu com êxito a trilha de estudos:

         "${trilha.nome}"

  ──────────────────────────────────────────────────────────
  Tecnologia   : ${trilha.tecnologia}
  Nível        : ${trilha.nivel}
  Módulos      : ${trilha.numero_de_modulos}
  XP Conquistado: ${trilha.xp_total.toLocaleString("pt-BR")} XP
  ──────────────────────────────────────────────────────────

  Badges Obtidos:
  ${badges}

  ──────────────────────────────────────────────────────────
  Data de Emissão  : ${data}
  Código           : ${codigo}
  ──────────────────────────────────────────────────────────

  "Transformando talentos em oportunidades."

                              [ dio.me ]

══════════════════════════════════════════════════════════════
`;
}

function gerarCertificadoMarkdown(nome: string, trilha: Trilha): string {
  const badges = trilha.badges_disponiveis.join(" · ");
  const codigo = gerarCodigo(trilha);
  const data = dataHoje();

  return `
---

<div align="center">

# 🎓 CERTIFICADO DE CONCLUSÃO

### Digital Innovation One — DIO

---

**Certificamos que**

# ${nome}

**concluiu com êxito a trilha**

## ${trilha.nome}

**Tecnologia:** ${trilha.tecnologia} &nbsp;·&nbsp; **Nível:** ${trilha.nivel}

---

| Módulos concluídos | XP Conquistado | Data de Emissão |
|:-:|:-:|:-:|
| ${trilha.numero_de_modulos} | ${trilha.xp_total.toLocaleString("pt-BR")} XP | ${data} |

---

**Badges Obtidos:**

${trilha.badges_disponiveis.map((b) => `\`${b}\``).join("  ·  ")}

---

**Código do Certificado:** \`${codigo}\`

---

*Este certificado comprova a dedicação e o aprendizado de **${nome}** na plataforma DIO.*

*"Transformando talentos em oportunidades."*

**[dio.me](https://dio.me)**

</div>

---
`;
}

// ─── carrega JSON ─────────────────────────────────────────────────────────────

const dataPath = path.resolve(__dirname, "../data/trilhas_dio.json");
const raw = fs.readFileSync(dataPath, "utf-8");
const { trilhas }: TrilhasData = JSON.parse(raw);

// ─── argumentos CLI ───────────────────────────────────────────────────────────

const allArgs = process.argv.slice(2);
const usarMarkdown = allArgs.includes("--md");
const args = allArgs.filter((a) => a !== "--md");

if (args.length < 2) {
  console.error(
    '❌  Uso: npx ts-node src/certificado.ts "<nome>" "<trilha>" [--md]\n' +
      '   Exemplo: npx ts-node src/certificado.ts "João Silva" Python --md'
  );
  process.exit(1);
}

const argNome = args[0];
const argTrilha = args.slice(1).join(" ").trim();

// ─── busca trilha ─────────────────────────────────────────────────────────────

const trilha = trilhas.find(
  (t) =>
    t.tecnologia.toLowerCase().includes(argTrilha.toLowerCase()) ||
    t.nome.toLowerCase().includes(argTrilha.toLowerCase())
);

if (!trilha) {
  console.log(`\n❌  Trilha não encontrada para: "${argTrilha}"\n`);
  console.log("📋  Trilhas disponíveis:\n");
  trilhas.forEach((t) => console.log(`  • ${t.nome}  (${t.tecnologia})`));
  process.exit(1);
}

// ─── formato de saída (--md para Markdown, padrão: ASCII) ─────────────────────

if (usarMarkdown) {
  console.log(gerarCertificadoMarkdown(argNome, trilha));
} else {
  console.log(gerarCertificado(argNome, trilha));
}
