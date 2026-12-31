---
system: merge
title: Junção de dois bancos de dados
summary: Script que levou os dados de um cliente para a instalação de outro, traduzindo as chaves e reaproveitando o que já existia.
role: Escrevi o script e juntei as instalações em fevereiro de 2026. A mudança na tela de login e nas senhas, que antes valiam para dois sistemas, foi de um colega.
room: Junção de|dois bancos
note: 155 de 161|modelos copiados
stack: [TypeScript, Prisma, MySQL]
drawing: À esquerda, o banco de origem. À direita, o de destino. Cada registro passa por duas perguntas no caminho. A primeira é se ele já existe do outro lado, e nesse caso o registro do destino é reaproveitado. A segunda é se o id é numérico, e nesse caso ele recebe um id novo e o par vai para um mapa, que traduz as chaves estrangeiras.
doors:
  - to: sales
    text: Os dois clientes já usavam esta plataforma, cada um na sua instalação.
---

Dois clientes usavam o mesmo código, cada um com o seu servidor e o seu MySQL. O esquema das tabelas era igual, e os registros se cruzavam. Havia gente com login nos dois lados, empresas cadastradas duas vezes com nomes um pouco diferentes e leads que podiam ser a mesma pessoa.

O script abre uma conexão em cada banco, lê de um e grava no outro. Dos 161 modelos de dados, 155 foram copiados. Ficou de fora o que é catálogo ou controle de cada instalação, como permissões e auditoria.

## A ordem e as chaves

Uma proposta aponta para uma unidade, que aponta para um andar, que aponta para uma torre. As tabelas são copiadas na ordem dessa dependência, começando pelas que não apontam para nenhuma outra.

Parte das tabelas usa id de texto, que é único em qualquer banco e foi mantido. A outra parte usa número sequencial, e os dois bancos contavam a partir de 1. Esses registros ganham id novo no destino, e um mapa guarda o par antigo e novo para traduzir cada chave estrangeira antes de gravar. Onde uma referência quebrada seria pior que um campo vazio, o script deixa o campo vazio.

## Quando dois cadastros são o mesmo

Usuário é o mesmo quando o e-mail é igual. Empresa é a mesma quando o nome bate depois de tirar acentos e maiúsculas, ou quando está numa lista de equivalências que montei à mão.

Com lead fui conservador. O script só junta dois cadastros se nome, telefones e e-mails forem idênticos. Preferi deixar a mesma pessoa em dois cadastros a misturar duas pessoas num só.

Funis e etapas não foram unificados de propósito. Os do cliente que chegou entraram ao lado dos que já existiam.

## Sem uma transação só

Cada registro é gravado na hora. Se um falha, o erro é anotado com detalhes e a cópia continua. O modo de ensaio percorre tudo sem gravar, e no fim sai um relatório por tabela com o que foi criado, o que foi reaproveitado e o que deu erro.

Esse desenho tem um custo. O mapa de ids vive na memória do processo, então uma queda no meio não permitiria simplesmente rodar de novo as tabelas de id numérico.

## Depois da virada

Os contratos assinados antes da junção ficaram na conta antiga do serviço de assinatura, e o download deles parou de funcionar. Corrigi em março, escolhendo a conta pela data e pelo empreendimento.

Em junho escrevi o caminho inverso, um script que separa um empreendimento, com propostas, reservas e histórico, para uma instância própria. A primeira fase dele não grava nada. Ela só percorre a origem e monta a lista do que pertence àquele empreendimento.
