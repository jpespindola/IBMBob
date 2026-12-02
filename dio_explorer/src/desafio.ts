import * as fs from "fs";
import * as path from "path";
import type { TrilhasData } from "./types";

// ─── banco de desafios ───────────────────────────────────────────────────────

interface Desafio {
  titulo: string;
  descricao: string;
  requisitos: string[];
  exemplo_entrada: string;
  exemplo_saida: string;
  dica: string;
  criterios: string[];
  tempo_minutos: number;
}

type NivelKey = "iniciante" | "intermediário" | "avançado";

const desafiosPorNivel: Record<NivelKey, Record<string, Desafio[]>> = {
  iniciante: {
    default: [
      {
        titulo: "Calculadora de IMC",
        descricao:
          "Crie um programa que receba o peso (kg) e a altura (m) de uma pessoa, calcule o IMC (peso / altura²) e retorne a classificação correspondente (Abaixo do peso, Normal, Sobrepeso, Obeso).",
        requisitos: [
          "Receber peso e altura via argumentos de linha de comando",
          "Calcular o IMC com precisão de 2 casas decimais",
          "Retornar a classificação correta conforme tabela OMS",
          "Tratar entradas inválidas (valores negativos ou zero)",
        ],
        exemplo_entrada: "peso=70 altura=1.75",
        exemplo_saida: "IMC: 22.86 — Peso Normal",
        dica: "Divida o problema em duas funções: uma para calcular e outra para classificar. Utilize constantes para os limites de cada faixa.",
        criterios: [
          "Cálculo correto do IMC",
          "Cobertura de todos os casos de classificação",
          "Tratamento de entradas inválidas",
        ],
        tempo_minutos: 30,
      },
      {
        titulo: "Contador de Vogais",
        descricao:
          "Implemente uma função que receba uma string e retorne a contagem de cada vogal (a, e, i, o, u) presente, ignorando maiúsculas e minúsculas.",
        requisitos: [
          "Aceitar qualquer string como entrada",
          "Ignorar case (maiúsculas/minúsculas)",
          "Retornar um objeto/map com a contagem individual por vogal",
          "Tratar string vazia retornando contagens zeradas",
        ],
        exemplo_entrada: '"Hello World"',
        exemplo_saida: "{ a: 0, e: 1, i: 0, o: 2, u: 0 }",
        dica: "Percorra a string caractere a caractere usando um loop. Um objeto com as vogais como chaves facilita a contagem incremental.",
        criterios: [
          "Insensibilidade a maiúsculas/minúsculas",
          "Contagem correta de todas as vogais",
          "Legibilidade do código",
        ],
        tempo_minutos: 20,
      },
    ],
  },
  intermediário: {
    default: [
      {
        titulo: "API de Gerenciamento de Tarefas",
        descricao:
          "Construa uma API REST simples com endpoints para criar, listar, atualizar e deletar tarefas (To-do). Cada tarefa deve ter id, título, descrição, status (pendente/concluída) e data de criação.",
        requisitos: [
          "Implementar os 4 endpoints: POST /tasks, GET /tasks, PUT /tasks/:id, DELETE /tasks/:id",
          "Persistir dados em memória (array) ou arquivo JSON",
          "Validar campos obrigatórios nas requisições",
          "Retornar status HTTP apropriados (201, 200, 404, 400)",
          "Filtrar tarefas por status via query string (?status=pendente)",
        ],
        exemplo_entrada: 'POST /tasks\n{ "titulo": "Estudar TypeScript", "descricao": "Completar módulo 3" }',
        exemplo_saida: '201 Created\n{ "id": "uuid", "titulo": "Estudar TypeScript", "status": "pendente", "criadoEm": "2025-07-01T10:00:00Z" }',
        dica: "Use Express.js ou Fastify para montar os endpoints. Gere IDs com crypto.randomUUID() disponível no Node.js 15+.",
        criterios: [
          "Todos os endpoints funcionando corretamente",
          "Validação adequada de entrada",
          "Respostas com status HTTP corretos",
        ],
        tempo_minutos: 60,
      },
    ],
  },
  avançado: {
    default: [
      {
        titulo: "Sistema de Cache com TTL",
        descricao:
          "Implemente uma classe Cache genérica que armazene pares chave-valor com suporte a TTL (Time to Live). Entradas expiradas devem ser removidas automaticamente e nunca retornadas.",
        requisitos: [
          "Implementar métodos set(key, value, ttlMs), get(key) e delete(key)",
          "Retornar null para chaves inexistentes ou expiradas",
          "Limpar entradas expiradas passivamente no get e ativamente a cada intervalo configurável",
          "Suportar tipos genéricos em TypeScript (<K, V>)",
          "Expor método size() que retorna apenas entradas válidas",
        ],
        exemplo_entrada: 'cache.set("user:1", { nome: "João" }, 5000)\n// 6 segundos depois\ncache.get("user:1")',
        exemplo_saida: "null  // entrada expirou após 5000ms",
        dica: "Armazene junto ao valor o timestamp de expiração (Date.now() + ttl). No get, verifique se Date.now() > expireAt antes de retornar.",
        criterios: [
          "Corretude do TTL (nunca retornar entradas expiradas)",
          "Tipagem genérica correta",
          "Limpeza eficiente sem vazamento de memória",
        ],
        tempo_minutos: 90,
      },
    ],
  },
};

const xpPorNivel: Record<NivelKey, number> = {
  iniciante: 500,
  intermediário: 1200,
  avançado: 2500,
};

// ─── helpers ─────────────────────────────────────────────────────────────────

function normalizar(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function resolverNivel(input: string): NivelKey {
  const n = normalizar(input);
  if (n.includes("inic")) return "iniciante";
  if (n.includes("inter")) return "intermediário";
  if (n.includes("avan")) return "avançado";
  return "iniciante";
}

function sorteiar<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── carrega JSON para obter tecnologias disponíveis ─────────────────────────

const dataPath = path.resolve(__dirname, "../data/trilhas_dio.json");
const raw = fs.readFileSync(dataPath, "utf-8");
const { trilhas }: TrilhasData = JSON.parse(raw);

// ─── argumentos CLI ───────────────────────────────────────────────────────────

const args = process.argv.slice(2);
if (args.length < 1) {
  console.error(
    "❌  Uso: npx ts-node src/desafio.ts <tecnologia> [nivel]\n" +
      "   Níveis disponíveis: Iniciante | Intermediário | Avançado\n" +
      "   Exemplo: npx ts-node src/desafio.ts Python Intermediário"
  );
  process.exit(1);
}

const argTecnologia = args[0];
const argNivel = args[1] ?? "Iniciante";
const nivel = resolverNivel(argNivel);

// Verifica se a tecnologia existe no JSON (aviso, não bloqueante)
const trilhaRef = trilhas.find((t) =>
  t.tecnologia.toLowerCase().includes(argTecnologia.toLowerCase()) ||
  t.nome.toLowerCase().includes(argTecnologia.toLowerCase())
);

// ─── seleciona desafio ────────────────────────────────────────────────────────

const pool = desafiosPorNivel[nivel];
const tecnologiaKey = Object.keys(pool).find((k) =>
  normalizar(argTecnologia).includes(normalizar(k))
) ?? "default";

const desafio = sorteiar(pool[tecnologiaKey] ?? pool["default"]);
const xp = xpPorNivel[nivel];
const tecnologiaLabel = trilhaRef?.tecnologia ?? argTecnologia;

// ─── saída formatada ──────────────────────────────────────────────────────────

const output = `
# ⚡ Desafio DIO — ${tecnologiaLabel} · Nível ${nivel.charAt(0).toUpperCase() + nivel.slice(1)}

## 📋 ${desafio.titulo}

${desafio.descricao}

---

## 📌 Requisitos

${desafio.requisitos.map((r, i) => `${i + 1}. ${r}`).join("\n")}

---

## 💡 Exemplo de Entrada / Saída

\`\`\`
Entrada: ${desafio.exemplo_entrada}

Saída:   ${desafio.exemplo_saida}
\`\`\`

---

## 🧩 Dica

${desafio.dica}

---

## 🏆 Critérios de Avaliação

${desafio.criterios.map((c) => `- ${c}`).join("\n")}

---

**⏱ Tempo estimado:** ${desafio.tempo_minutos} minutos  
**🌟 XP ao concluir:** ${xp} XP
`;

console.log(output);
