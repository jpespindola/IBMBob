import * as fs from "fs";
import * as path from "path";
import type { TrilhasData, Trilha } from "./types";

// ─── helpers ────────────────────────────────────────────────────────────────

function gerarModulos(trilha: Trilha): string {
  const topicos: Record<string, string[]> = {
    Java: [
      "Introdução ao Java e configuração do ambiente",
      "Tipos primitivos, operadores e estruturas de controle",
      "Orientação a Objetos — classes, herança e polimorfismo",
      "Interfaces, generics e coleções",
      "Tratamento de exceções e I/O",
      "Programação funcional com Streams e Lambdas",
      "Concorrência e threads",
      "JDBC e persistência com JPA",
      "Introdução ao Spring Framework",
      "Spring Boot — criando APIs REST",
      "Testes unitários com JUnit 5 e Mockito",
      "Deploy e empacotamento com Docker",
    ],
    Python: [
      "Configuração do ambiente Python",
      "Tipos de dados, variáveis e operadores",
      "Estruturas de controle e funções",
      "Programação orientada a objetos em Python",
      "Manipulação de arquivos e módulos",
      "Introdução ao NumPy",
      "Análise de dados com Pandas",
      "Visualização de dados com Matplotlib",
      "Visualização avançada com Seaborn e Plotly",
      "Fundamentos de Machine Learning",
      "Modelos supervisionados com Scikit-Learn",
      "Projetos práticos e deploy",
    ],
    React: [
      "HTML5 e CSS3 modernos",
      "JavaScript ES6+ — arrow functions, destructuring, módulos",
      "Fundamentos do React e JSX",
      "Componentes, props e estado",
      "React Hooks — useState, useEffect, useContext",
      "Gerenciamento de rotas com React Router",
      "Consumo de APIs com Axios e Fetch",
      "Gerenciamento global com Redux Toolkit",
      "Estilização com Tailwind CSS",
      "Testes com React Testing Library",
      "Performance e otimização",
      "Build e deploy com Vite",
    ],
  };

  // Mapeamento flexível por tecnologia
  const chave = Object.keys(topicos).find((k) =>
    trilha.tecnologia.toLowerCase().includes(k.toLowerCase())
  );

  const base = chave ? topicos[chave] : [];
  const modulos: string[] = [];

  for (let i = 1; i <= trilha.numero_de_modulos; i++) {
    const descricao =
      base[i - 1] ??
      `Módulo avançado ${i} — ${trilha.tecnologia} na prática`;
    modulos.push(`**Módulo ${i}** — ${descricao}`);
  }

  return modulos.join("\n");
}

function formatarData(dataIso: string): string {
  const [ano, mes, dia] = dataIso.split("-");
  return `${dia}/${mes}/${ano}`;
}

// ─── carrega JSON ────────────────────────────────────────────────────────────

const dataPath = path.resolve(__dirname, "../data/trilhas_dio.json");
const raw = fs.readFileSync(dataPath, "utf-8");
const { trilhas }: TrilhasData = JSON.parse(raw);

// ─── argumento CLI ───────────────────────────────────────────────────────────

const argTecnologia = process.argv.slice(2).join(" ").trim();

if (!argTecnologia) {
  console.error(
    "❌  Uso: npx ts-node src/trilha.ts <tecnologia>\n" +
      "   Exemplo: npx ts-node src/trilha.ts Python"
  );
  process.exit(1);
}

// ─── busca trilha ────────────────────────────────────────────────────────────

const trilha = trilhas.find((t) =>
  t.tecnologia.toLowerCase().includes(argTecnologia.toLowerCase()) ||
  t.nome.toLowerCase().includes(argTecnologia.toLowerCase())
);

if (!trilha) {
  console.log(`\n❌  Trilha não encontrada para: "${argTecnologia}"\n`);
  console.log("📋  Trilhas disponíveis:\n");
  trilhas.forEach((t) => console.log(`  • ${t.nome}  (${t.tecnologia})`));
  process.exit(1);
}

// ─── saída formatada ─────────────────────────────────────────────────────────

const output = `
# 🎯 Trilha: ${trilha.nome}

**Tecnologia:** ${trilha.tecnologia}
**Nível:** ${trilha.nivel}
**Módulos:** ${trilha.numero_de_modulos}
**XP Total:** ${trilha.xp_total.toLocaleString("pt-BR")} XP

---

## 📚 Módulos da Trilha

${gerarModulos(trilha)}

---

## 🏅 Badges Disponíveis

${trilha.badges_disponiveis.map((b) => `- ${b}`).join("\n")}

---

## 🎁 Promoção Especial

- **Desconto:** ${trilha.promocoes.desconto_percentual}%
- **Código:** \`${trilha.promocoes.codigo}\`
- **Válido até:** ${formatarData(trilha.promocoes.validade)}
- **Descrição:** ${trilha.promocoes.descricao}

---

## 📡 Próximas Lives

${trilha.lives_ao_vivo
  .map(
    (l) =>
      `- **${l.titulo}**  \n  📅 ${formatarData(l.data)} às ${l.horario} · 👨‍🏫 ${l.instrutor} · 🎥 ${l.plataforma}`
  )
  .join("\n")}
`;

console.log(output);
