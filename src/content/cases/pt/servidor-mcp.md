---
system: mcp
title: Servidor MCP da plataforma de vendas
summary: Por ele, assistentes como Claude e ChatGPT consultam e alteram os dados da plataforma com o acesso de cada pessoa.
role: Criei em setembro de 2026 e escrevi a primeira versão e a camada de segurança. Em dezembro eram 65 ferramentas, parte delas escrita por um colega.
stack: [TypeScript, MCP, MySQL, AWS, GitHub Actions]
drawing: O assistente entra com o token da pessoa, que define escopos, empreendimentos e validade. Dali saem dois caminhos. A leitura usa um usuário do banco que só faz SELECT, e CPF e CNPJ voltam mascarados. A escrita primeiro mostra uma prévia com o que vai mudar e só grava depois que a pessoa confirma no chat.
---

Um gestor pergunta ao assistente quantas unidades vendeu no mês. Só uma conexão com o banco não bastaria, porque o modelo pode acertar o SQL e errar a regra, como o que conta como venda. As ferramentas de leitura já trazem essas regras prontas.

## Leitura que não consegue escrever

As consultas rodam com um usuário do MySQL que só tem SELECT. Cada pessoa entra com um token próprio, que limita os assuntos e os empreendimentos que ela enxerga. CPF e CNPJ voltam mascarados.

## Escrita em dois passos

A primeira chamada valida a mudança e devolve uma prévia. A segunda só acontece depois que a pessoa confirma no chat. Se o modelo entendeu errado, ela percebe antes de o dado mudar.

## Textos que tentam dar ordens

Qualquer um pode escrever uma ordem para o modelo na observação de um lead. Os textos do banco chegam marcados como dado, o que reduz o risco e não o elimina. Por isso o usuário só de leitura e a confirmação não dependem dessa marcação.
