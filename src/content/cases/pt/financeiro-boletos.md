---
system: finance
title: Financeiro e boletos
summary: Back-end que acompanha o contrato depois da venda e emite boletos pelas APIs de cinco bancos.
role: Comecei em fevereiro de 2025 e escrevi quase todo o back-end. Continuo cuidando dele, e clientes já usam os cinco bancos.
room: Financeiro|e boletos
note: APIs de|cinco bancos
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, AWS, GitHub Actions]
drawing: Um pedido de boleto chega com uma chave de idempotência. O sistema confere se essa chave já foi usada. Se foi, devolve o boleto que existe. Se não foi, pede a emissão ao banco e grava o resultado. O pagamento entra por outra porta, que trava a cobrança antes de dar baixa.
doors:
  - to: sales
    text: Cada incorporadora tem o seu banco de dados de vendas, e o financeiro abre o banco certo a cada requisição.
  - to: mcp
    text: Parcelas, boletos e inadimplência também são consultados por ele.
---

Um apartamento na planta é pago em anos de parcelas. O sistema recebe o contrato assinado, passa por uma aprovação em etapas, gera as parcelas e cobra cada uma. O valor muda no caminho, corrigido por índices como INCC e IPCA, e o comprador pode atrasar ou pagar só uma parte.

## Não cobrar duas vezes

Quando a resposta do banco demora, não dá para saber se o boleto foi emitido. Tentar de novo sem cuidado põe dois boletos na mão do comprador. Cada emissão leva uma chave de idempotência, e uma nova tentativa com a mesma chave encontra a anterior em vez de abrir outra.

O registro de pagamento trava a cobrança enquanto trabalha, para duas baixas ao mesmo tempo não passarem uma por cima da outra. Uma conferência separada procura cobranças em que a soma dos boletos passou do saldo.

O pior momento para o sistema cair é depois que o banco emitiu e antes de gravar o resultado. Tratei esse caso quando fiz a junção de várias parcelas num boleto só.

## Cinco bancos

Cada banco tem API, autenticação e regras próprias, e um deles exige certificado digital. No código, cada um tem o seu serviço, com o formato que aquele banco espera, e escrevi quase tudo neles. Um dos formatos só ficou certo depois de validado no ambiente de testes do banco.

## Parcela com mais de um pagamento

No começo uma parcela tinha um pagamento. Em outubro de 2026 troquei isso por uma lista, e a mesma parcela passou a aceitar pagamento parcial e mais de um boleto em aberto. Quem paga a mais fica com o excedente registrado como excedente, e não como juros.

## O banco de dados de cada incorporadora

A API do financeiro é uma só, mas os dados de venda ficam na instalação de cada incorporadora. Um middleware lê de quem é a requisição, e um serviço único abre a conexão com o banco daquela incorporadora na primeira vez e guarda em cache. As rotinas agendadas não nascem de uma requisição, então pedem a conexão pelo identificador.

A plataforma de vendas resolve a mesma questão de outro jeito, com uma instalação por cliente. No financeiro uma correção vale para todos assim que é publicada. Em troca, o serviço que escolhe a conexão não pode errar nunca, e por isso só ele abre conexões.

## Deploy que volta sozinho

Em dezembro de 2026 refiz o deploy. A compilação acontecia no próprio servidor e passou para fora dele. O pacote chega pronto, a versão é trocada, e a anterior volta se a nova não responder. Ensaiei as falhas num contêiner, com versão quebrada, banco fora do ar e dois deploys ao mesmo tempo.
