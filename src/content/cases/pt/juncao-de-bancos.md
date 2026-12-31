---
system: merge
title: Junção de dois bancos de dados
summary: Script que levou os dados de um cliente para a instalação de outro e reaproveitou o que já existia.
role: Escrevi o script e juntei as instalações em fevereiro de 2026. A mudança no login e nas senhas foi de um colega.
stack: [TypeScript, Prisma, MySQL]
drawing: À esquerda, o banco de origem. À direita, o de destino. Cada registro passa por duas perguntas no caminho. A primeira é se ele já existe do outro lado, e nesse caso o registro do destino é reaproveitado. A segunda é se o id é numérico, e nesse caso ele recebe um id novo e o par vai para um mapa, que traduz as chaves estrangeiras.
---

Dois clientes usavam o mesmo código, cada um com o seu MySQL. O script lê de um banco e grava no outro, e copiou 155 dos 161 modelos de dados. Ficou de fora o que é controle de cada instalação, como permissões e auditoria.

## Os números que se repetiam

Em parte das tabelas, os dois bancos contavam os registros a partir de 1. Esses registros ganham um id novo no destino, e um mapa com o par antigo e novo traduz cada chave estrangeira antes de gravar.

## Quando dois cadastros são o mesmo

Usuário é o mesmo quando o e-mail é igual. Empresa é a mesma quando o nome bate ou está numa lista que montei à mão. Com lead fui conservador e só juntei cadastros idênticos, porque preferi a mesma pessoa em dois cadastros a duas pessoas num só.

## Ensaiar antes de gravar

Um modo de ensaio percorre tudo sem gravar nada. No fim sai um relatório por tabela, com o que foi criado, o que foi reaproveitado e o que deu erro.
