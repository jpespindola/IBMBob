---
description: Gera um desafio de código aleatório baseado em tecnologia e nível
argument-hint: <tecnologia> <nivel>
---

Leia o arquivo `data/trilhas.json` que está na raiz do workspace.

Localize a trilha cuja `tecnologia` corresponda a **$1** (busca parcial, sem diferenciar maiúsculas/minúsculas).

O nível solicitado é: **$2** (valores aceitos: `Iniciante`, `Intermediário`, `Avançado`; se não informado ou inválido, use `Iniciante`).

Usando os conteúdos e módulos dessa trilha como contexto temático, **crie um desafio de código inédito** adequado ao nível informado e apresente no chat com a seguinte estrutura Markdown:

---

## ⚔️ Desafio DIO — {tecnologia} | Nível: {nivel}

### 📌 Contexto
{Um parágrafo descrevendo o cenário do desafio}

### 🎯 Objetivo
{Uma frase clara do que o usuário deve implementar}

### 📝 Requisitos
- Requisito 1
- Requisito 2
- Requisito 3
(adicione mais requisitos conforme a complexidade do nível)

### 💡 Dicas
- Dica 1
- Dica 2

### ✅ Exemplo de entrada/saída esperada
```
Entrada: ...
Saída esperada: ...
```

### 🏆 Critérios de avaliação
- Critério 1
- Critério 2

---

> 💬 Quando terminar, cole seu código aqui e posso revisá-lo para você!

---

Regras para geração do desafio:
- Nível **Iniciante**: problema simples, 1 função, sem estruturas complexas
- Nível **Intermediário**: múltiplas funções, uso de estruturas de dados, lógica de negócio
- Nível **Avançado**: arquitetura, padrões de projeto, performance, casos de borda

Se a tecnologia não for encontrada no JSON, informe quais tecnologias estão disponíveis.
