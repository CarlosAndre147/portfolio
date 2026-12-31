---
system: estate
title: Sistema de gestão para imobiliárias
summary: Sistema em que imobiliárias cuidam de imóveis, aluguéis, contratos e repasses. Levei o back-end do PHP para o NestJS.
role: Reescrevi o back-end em 2024 e, em 2026, fiz a versão que reúne as imobiliárias numa API só. Dezenas delas já usam, e hoje um colega cuida do projeto.
stack: [TypeScript, NestJS, Prisma, PostgreSQL, MySQL, Redis, Next.js, Docker, AWS, GitHub Actions]
drawing: Antes, cada imobiliária tinha a sua API e o seu banco, separados. Agora todas entram pela mesma API. Um middleware descobre de qual imobiliária é a requisição, e a camada do Prisma filtra toda consulta por ela antes de chegar ao PostgreSQL, que guarda os dados de todas.
---

Cada imobiliária tem um painel para o dia a dia e um site de anúncios. Os dois usam a mesma API, então um imóvel cadastrado no painel já aparece no site. A versão de 2024 também gerava o arquivo de anúncios que os portais de imóveis leem.

## Uma API para todas as imobiliárias

Em 2026 construí uma API única, com PostgreSQL, e as imobiliárias passam para ela uma por uma. O sistema identifica a imobiliária em cada requisição e filtra os dados sozinho, e essa separação é coberta por testes.

## Migração dos dados

Escrevi as cargas que levam os dados e as imagens de cada imobiliária do sistema antigo para o novo. Elas reconhecem quem já está cadastrado e podem rodar outra vez sem duplicar nada.

## Servidor na AWS

A API, o PostgreSQL e o Redis rodam em Docker numa máquina da AWS. A cada versão, o GitHub Actions monta a imagem e atualiza o servidor. Deixei documentado como montar essa máquina do zero.
