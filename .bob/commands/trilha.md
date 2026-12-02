---
description: Exibe o plano de estudos formatado de uma trilha DIO pela tecnologia
argument-hint: <tecnologia>
---

Leia o arquivo `data/trilhas.json` que está na raiz do workspace.

Procure pela trilha cujo campo `tecnologia` bata (mesmo que parcialmente, sem diferenciar maiúsculas/minúsculas) com: **$1**

Com os dados encontrados, gere a seguinte saída formatada em Markdown no chat:

---

## 🎯 Trilha: {nome}

> **Tecnologia:** {tecnologia} | **Nível:** {nivel} | **Carga horária total:** {carga_total}h

### 📋 Sobre a trilha
{descricao}

### 📚 Módulos

Para cada módulo do array `modulos`, exiba:

**Módulo {numero} — {titulo}** ⏱ {duracao}h

{descricao_modulo}

Conteúdos:
- Lista com todos os itens do array `conteudos` do módulo

---

Se a tecnologia **não for encontrada** no JSON, liste todas as trilhas disponíveis com seus campos `tecnologia` e `nivel` e oriente o usuário a tentar novamente com um nome correto.
