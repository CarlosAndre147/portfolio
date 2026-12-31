---
system: merge
title: Junção de dois bancos de dados
summary: Script que juntou os sistemas de dois clientes num só, com os dados de um passando para o banco do outro.
role: Escrevi o script e fiz a junção em fevereiro de 2026. A mudança no login e nas senhas foi de um colega.
stack: [TypeScript, Prisma, MySQL]
drawing: À esquerda, o banco de origem. À direita, o de destino. Cada registro passa por duas perguntas no caminho. A primeira é se ele já existe do outro lado, e nesse caso o registro do destino é reaproveitado. A segunda é se o id é numérico, e nesse caso ele recebe um id novo e o par vai para um mapa, que traduz as chaves estrangeiras.
---

Dois clientes da plataforma de vendas passaram a usar a mesma instalação. Cada um tinha o seu banco MySQL, com empresas, usuários, leads, propostas e contratos. O script, em TypeScript, copiou 155 dos 161 modelos de dados. Os outros são controles internos de cada instalação.

## Cadastros que existiam nos dois lados

O script reconhece quem já estava no destino e reaproveita o cadastro. Usuários são comparados pelo e-mail, e empresas, pelo nome. Dois leads só são juntados quando nome, telefones e e-mails são iguais, para nunca misturar duas pessoas.

## Ligações entre os dados

Uma proposta pertence a uma unidade, que pertence a uma torre. O script copia as tabelas nessa ordem, dá números novos aos registros quando precisa e refaz as ligações entre eles no banco de destino.

## Ensaio antes da troca

Um modo de ensaio percorre os dois bancos sem gravar nada. No fim sai um relatório de cada tabela, com o que foi criado e o que foi reaproveitado.
