---
system: mcp
title: Servidor MCP da plataforma de vendas
summary: Por ele, assistentes como Claude e ChatGPT consultam e alteram dados de CRM, vendas e financeiro com o acesso de cada pessoa.
role: Criei em setembro de 2026 e escrevi a primeira versão, as ferramentas de leitura, o primeiro fluxo de escrita e a camada de segurança. Hoje são 65 ferramentas, parte delas escrita por um colega.
room: Servidor|MCP
note: 65 ferramentas para|assistentes de IA
stack: [TypeScript, MCP, MySQL, AWS, GitHub Actions]
drawing: O assistente entra com o token da pessoa, que define escopos, empreendimentos e validade. Dali saem dois caminhos. A leitura usa um usuário do banco que só faz SELECT, e CPF e CNPJ voltam mascarados. A escrita primeiro mostra uma prévia com o que vai mudar e só grava depois que a pessoa confirma no chat.
doors:
  - to: sales
    text: Leads, funil, unidades e propostas vêm do banco desta plataforma.
  - to: finance
    text: Boletos, parcelas e contratos vêm do banco do financeiro.
---

Um gestor quer saber quantas unidades vendeu no mês ou quais boletos venceram, e pergunta isso a um assistente de IA. O servidor MCP fica entre o assistente e os bancos da plataforma. É escrito em TypeScript com a SDK oficial e funciona com Claude, ChatGPT, Cursor e qualquer outro cliente do protocolo.

Dar ao modelo só uma conexão com o banco não basta. Ele pode acertar o SQL e errar a regra, como o que conta como venda ou como parcela em atraso. As ferramentas de leitura já trazem essas regras prontas.

## Cada pessoa entra com o seu acesso

A pessoa cria o próprio token numa tela da plataforma. Ele define que assuntos ela consulta, que empreendimentos enxerga e até quando vale. O servidor guarda só o hash, então nem quem lê o banco consegue usar o token de outra pessoa. Cada consulta fica registrada numa tela de monitoramento.

## Leitura que não consegue escrever

As consultas rodam com um usuário do MySQL que só tem SELECT. Um erro no código das ferramentas ou uma instrução maliciosa não alteram o banco por esse caminho, porque o próprio MySQL recusa.

Quem tem o escopo certo também pode mandar SQL livre. O servidor recusa a consulta que toca em colunas de segredo ou em tabelas internas. CPF e CNPJ voltam mascarados.

## Escrita em dois passos

A primeira chamada valida a mudança com as mesmas regras da tela e devolve a diferença entre o que está gravado e o que vai ficar, com um código que só serve uma vez. A segunda precisa desse código e só acontece depois que a pessoa confirma no chat.

O modelo pode entender errado o que foi pedido. Com a prévia, quem percebe é a pessoa, antes de o dado mudar.

## Textos que tentam dar ordens

Observação de lead é texto livre, e qualquer um pode escrever ali uma ordem para o modelo. Os textos que vêm do banco chegam marcados como dado, para o assistente não obedecer ao que estiver escrito neles. A marcação reduz o risco e não o elimina. Por isso o usuário só de leitura e a confirmação não dependem dela.

## Conferência e deploy

Um teste de fumaça chama todas as ferramentas, e um roteiro percorre o fluxo inteiro por HTTP. O deploy sai pelo GitHub Actions para um servidor Linux com pm2. O servidor também lê anexos em PDF, imagem, Word e planilha, para a pessoa perguntar sobre um documento sem abrir o arquivo.
