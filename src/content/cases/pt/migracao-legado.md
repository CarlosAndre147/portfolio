---
system: estate
title: Sistema de gestão para imobiliárias
summary: Back-end que saiu do PHP para o NestJS em 2024 e, em 2026, virou uma API só para todas as imobiliárias.
role: Reescrevi o back-end em 2024 e fui o único desenvolvedor de back-end da versão de 2026, de março a junho. Depois o projeto passou para um colega. Dezenas de imobiliárias já usam a versão nova.
room: Gestão de|imobiliárias
note: Uma API para todas
stack: [TypeScript, NestJS, Prisma, PostgreSQL, MySQL, Redis, Next.js, Docker, AWS, GitHub Actions]
drawing: Antes, cada imobiliária tinha a sua API e o seu banco, separados. Agora todas entram pela mesma API. Um middleware descobre de qual imobiliária é a requisição, e a camada do Prisma filtra toda consulta por ela antes de chegar ao PostgreSQL, que guarda os dados de todas.
---

O sistema cuida do dia a dia de uma imobiliária, com imóveis, aluguéis, parcelas, contratos, recibos e repasses ao proprietário. Cada imobiliária também tem um site público de anúncios que lê os mesmos dados.

## Do PHP para o NestJS

Em 2024 reescrevi o back-end em PHP como uma API em NestJS, com Prisma e MySQL. O painel e o site passaram a usar a mesma API, então um imóvel cadastrado no painel aparece no site sem sincronização. Ela também gera o arquivo de anúncios que os portais de imóveis leem, numa fila com Redis.

O painel e os sites são, na maior parte, trabalho de outras pessoas. No painel fiz telas de recibos, contratos e aluguéis.

## Uma API no lugar de várias

Naquela versão cada imobiliária tinha a sua API e o seu banco. Toda correção precisava ser publicada uma vez por cliente. Em março de 2026 parti desse código para fazer uma API só, com os dados de todas no mesmo PostgreSQL.

Um middleware descobre de qual imobiliária é a requisição. A camada do Prisma acrescenta esse filtro em toda consulta, e quem escreve uma rota nova não precisa lembrar dele. Tabelas comuns, como estados e cidades, ficam numa lista à parte, e as rotas do painel interno que precisam ver todas as imobiliárias pedem isso de forma explícita.

Um erro nessa camada mostraria os dados de uma imobiliária para outra. Por isso quase todos os testes que escrevi no projeto são dela. O soft delete mora no mesmo lugar e alcança os registros que dependem do que foi apagado.

## Trazer os dados de cada uma

Escrevi as cargas que levam o banco de cada imobiliária para o novo, junto com o que ainda estava no MySQL do sistema em PHP. O registro novo guarda o id do antigo, então a carga pode rodar outra vez sem duplicar. O modo de ensaio mostra o que seria gravado.

Os dados antigos não vinham limpos. O cliente que já existe é reconhecido pelo CPF ou CNPJ, depois pelo e-mail e só então pelo nome. Cidade e bairro escritos de jeitos diferentes são comparados por semelhança com a tabela comum, e o que não encontra par aparece no relatório. As imagens saíram de um FTP para o S3.

## Servidor e deploy

O sistema roda em Docker Compose numa EC2, com a API, o PostgreSQL, o Redis e o Caddy, que cuida do HTTPS. O GitHub Actions monta a imagem, guarda no ECR e troca o contêiner no servidor. Deixei escrito o passo a passo para montar essa máquina do zero, porque o projeto ia ficar com outra pessoa.
