import type { Trilha } from "../types";

// ─── funções puras exportadas ────────────────────────────────────────────────

export function dataHoje(): string {
  const hoje = new Date();
  const dia = String(hoje.getDate()).padStart(2, "0");
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const ano = hoje.getFullYear();
  return `${dia}/${mes}/${ano}`;
}

export function gerarCodigo(trilha: Trilha, sufixo?: number): string {
  const s = sufixo ?? Math.floor(1000 + Math.random() * 9000);
  return `DIO-${trilha.id.toUpperCase()}-${s}`;
}

export function gerarCertificado(nome: string, trilha: Trilha, sufixo?: number): string {
  const badges = trilha.badges_disponiveis.join(" · ");
  const codigo = gerarCodigo(trilha, sufixo);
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

export function gerarCertificadoMarkdown(nome: string, trilha: Trilha, sufixo?: number): string {
  const badges = trilha.badges_disponiveis.join(" · ");
  const codigo = gerarCodigo(trilha, sufixo);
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
