---
system: mcp
title: Servidor MCP da plataforma de vendas
summary: Liga assistentes como Claude e ChatGPT aos dados da plataforma de vendas, com o acesso de cada pessoa.
role: Criei em setembro de 2026 e escrevi a primeira versão e a camada de segurança. Em dezembro eram 65 ferramentas, parte delas escrita por um colega.
stack: [TypeScript, MCP, MySQL, AWS, GitHub Actions]
drawing: O assistente entra com o token da pessoa, que define escopos, empreendimentos e validade. Dali saem dois caminhos. A leitura usa um usuário do banco que só faz SELECT, e CPF e CNPJ voltam mascarados. A escrita primeiro mostra uma prévia com o que vai mudar e só grava depois que a pessoa confirma no chat.
---

MCP é o protocolo que liga assistentes de IA a outros sistemas. Com este servidor, um gestor pergunta ao assistente quantas unidades vendeu no mês ou quais boletos venceram, e a resposta vem dos dados da empresa.

## Respostas com as regras do negócio

As ferramentas já trazem o que a empresa considera uma venda ou uma parcela em atraso. O assistente não precisa adivinhar, e a resposta segue as mesmas regras do sistema.

## Cada pessoa com o seu acesso

Cada um cria o próprio token, que limita os assuntos, os empreendimentos e a validade. CPF e CNPJ aparecem mascarados, e toda consulta fica registrada numa tela de monitoramento.

## Alterações com confirmação

Antes de alterar um dado, o assistente mostra como ele está e como vai ficar. A mudança só é gravada depois que a pessoa confirma no chat. As consultas usam um usuário do banco que só consegue ler.
