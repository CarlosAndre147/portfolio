---
system: estate
title: Sistema de gestão para imobiliárias
summary: Back-end que saiu do PHP para o NestJS em 2024 e, em 2026, virou uma API só para todas as imobiliárias.
role: Reescrevi o back-end em 2024 e fui o único desenvolvedor dele na versão de 2026, de março a junho. Depois passou para um colega. Dezenas de imobiliárias já usam a versão nova.
stack: [TypeScript, NestJS, Prisma, PostgreSQL, MySQL, Redis, Next.js, Docker, AWS, GitHub Actions]
drawing: Antes, cada imobiliária tinha a sua API e o seu banco, separados. Agora todas entram pela mesma API. Um middleware descobre de qual imobiliária é a requisição, e a camada do Prisma filtra toda consulta por ela antes de chegar ao PostgreSQL, que guarda os dados de todas.
---

O sistema cuida de imóveis, aluguéis, contratos, recibos e repasses. Cada imobiliária também tem um site de anúncios que lê os mesmos dados.

## Uma API no lugar de várias

Cada imobiliária tinha a sua API e o seu banco, e toda correção era publicada uma vez por cliente. Juntei todas num PostgreSQL só. A camada do Prisma filtra cada consulta pela imobiliária, e quem escreve uma rota nova não precisa lembrar disso. Quase todos os testes que escrevi no projeto são dessa camada.

## Trazer os dados antigos

Cada registro novo guarda o id do antigo, então a carga pode rodar outra vez sem duplicar. O cliente que já existe é reconhecido pelo CPF ou CNPJ, depois pelo e-mail e só então pelo nome.

## Um servidor que dá para montar do zero

Tudo roda em Docker Compose numa EC2, e o GitHub Actions troca o contêiner a cada versão. Deixei escrito como montar essa máquina do zero, porque o projeto ia ficar com outra pessoa.
