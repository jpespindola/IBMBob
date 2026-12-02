---
description: Gera um certificado fictício de conclusão de trilha DIO em Markdown
argument-hint: <seu_nome> <trilha>
---

Leia o arquivo `data/trilhas.json` que está na raiz do workspace.

Procure pela trilha cujo campo `tecnologia` (ou `nome`) corresponda a **$2** (busca parcial, sem diferenciar maiúsculas/minúsculas).

Com os dados encontrados, gere um **certificado fictício formatado em Markdown** no chat, exatamente nesta estrutura:

---

```markdown
╔══════════════════════════════════════════════════════════════╗
║                   🎓 CERTIFICADO DE CONCLUSÃO                ║
║                  Digital Innovation One — DIO                ║
╚══════════════════════════════════════════════════════════════╝

  Certificamos que

                        $1

  concluiu com êxito a trilha

              📚 {nome da trilha}
              🛠️ Tecnologia: {tecnologia}
              📊 Nível: {nivel}
              ⏱️ Carga horária: {carga_total} horas

  Módulos concluídos:
  {lista de todos os títulos dos módulos com ✅ na frente}

  Data de emissão: {data atual no formato DD/MM/AAAA}

  ──────────────────────────────────────────────
  🏅 Certificado emitido pela plataforma DIO
     Este é um certificado fictício gerado pelo Bob
  ──────────────────────────────────────────────

  ID do certificado: DIO-{ano}{mes}{dia}-{4 letras aleatórias maiúsculas da tecnologia}
```

---

Após renderizar o certificado, adicione esta mensagem:

> 🎉 Parabéns, **$1**! Você concluiu a trilha de **{tecnologia}** com sucesso!
> Compartilhe seu certificado no LinkedIn e mostre seu aprendizado para o mundo! 🚀

---

Se a trilha **não for encontrada** no JSON, liste as trilhas disponíveis e peça para o usuário tentar novamente com o nome correto.
