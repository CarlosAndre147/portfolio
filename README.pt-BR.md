# Portfólio

[![Publicação](https://github.com/CarlosAndre147/portfolio/actions/workflows/publish.yml/badge.svg)](https://github.com/CarlosAndre147/portfolio/actions/workflows/publish.yml)

Este é o código do [www.carlosandrealmeida.dev](https://www.carlosandrealmeida.dev/pt), o meu site. Sou o Carlos André, desenvolvedor full stack em Minas Gerais.

[Read this in English](README.md)

<a href="https://www.carlosandrealmeida.dev/pt">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-pt-dark.png">
    <img src="docs/images/home-pt-light.png" alt="Abertura do site, com as iniciais CA desenhadas por cinco faixas de cor que descem pela página">
  </picture>
</a>

## A ideia

Eu cuido de sistemas da interface até a nuvem e queria que o site mostrasse isso sem precisar repetir em cada parágrafo. Cinco faixas desenham as minhas iniciais, e cada uma representa uma camada. Com a rolagem, as faixas se separam e cada uma termina na habilidade que representa. As mesmas cores voltam na arte de cada projeto e na tabela que mostra o que cada sistema usa.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/systems-pt-dark.png">
  <img src="docs/images/systems-pt-light.png" alt="Tabela dos projetos por camada, com a tecnologia de cada um dentro da faixa daquela camada">
</picture>

## Resultados

O site nasceu em Next.js e passou para o Astro em dezembro de 2026, com as mesmas páginas e a mesma aparência. Estes são os resultados do Lighthouse na página inicial antes e depois, simulando um celular, com as duas versões na mesma máquina.

| | Next.js | Astro |
|---|---|---|
| Desempenho | 96 | 100 |
| Largest Contentful Paint | 2,7 s | 1,65 s |
| JavaScript | 162 KB | 17 KB |
| Página inteira | 258 KB | 97 KB |

No site publicado, o desempenho ficou em 97 e 99 em duas medições, com 100 em acessibilidade, boas práticas e SEO nas duas.

## Decisões

### Páginas prontas, sem framework no navegador

O conteúdo só muda quando eu publico, então o Astro gera as doze páginas antes e o navegador recebe o HTML pronto. O React fazia pouco aqui além de trocar o tema, copiar um e-mail e iniciar animações, e custava a maior parte dos 162 KB de JavaScript. Scripts pequenos em TypeScript e as APIs de animação do navegador fazem o mesmo trabalho.

O preço é mexer no DOM à mão, o que funciona bem neste tamanho e não funcionaria numa aplicação com muito estado.

### Páginas de verdade que parecem contínuas

Cada endereço é uma página comum, sem roteador no navegador, e por isso o histórico, os links e o botão Voltar funcionam como ele espera. As faixas cobrem a tela, a página seguinte carrega por baixo e as abre de novo. Um aviso no `sessionStorage`, lido antes da primeira pintura, diz a ela que deve começar coberta.

Se a página seguinte não chegar, ou se o script dela não rodar, as faixas se abrem sozinhas.

### Faixas calculadas

O desenho precisa caber em qualquer tela e terminar em textos cuja posição depende do idioma e da fonte. Uma imagem não faria isso. O [`ribbon.ts`](src/lib/ribbon.ts) recebe uma linha de cantos retos e devolve o caminho de cada faixa. Em cada canto os arcos têm o mesmo centro e raios diferentes, e é isso que mantém cinco faixas encostadas numa curva sem sobra nem sobreposição.

O [`HeroRibbon.astro`](src/components/HeroRibbon.astro) mede o título e a lista de habilidades antes de desenhar. Na descida as faixas também afinam, e um traço de SVG só tem uma largura. Por isso esse trecho é um contorno preenchido, calculado a partir de pontos do caminho.

### Um arquivo de textos com tipos para cada idioma

Todo o texto mora no [`pt.ts`](src/lib/dictionaries/pt.ts) e no [`en.ts`](src/lib/dictionaries/en.ts), e os dois seguem o mesmo tipo do TypeScript. Se eu acrescentar uma frase num idioma e esquecer o outro, a conferência de tipos do pull request falha.

As páginas, os dados estruturados, o sitemap e uma versão em Markdown de cada página para assistentes de IA saem desses arquivos, e todos dizem a mesma coisa. O custo é que corrigir um erro de digitação exige um commit.

### Trocar de idioma sem perder o lugar

Mudar de idioma no meio de uma página costuma levar a pessoa de volta ao topo. Aqui a outra versão abre no trecho que ela estava lendo.

Guardar a rolagem em pixels não funciona, porque o mesmo parágrafo tem uma altura em cada idioma. O [`place.ts`](src/lib/place.ts) guarda qual bloco está diante dos olhos de quem lê e quanto dele já passou. Isso depende de as duas versões terem os mesmos blocos na mesma ordem, o que acontece porque elas usam os mesmos modelos.

### Um servidor que busca as próprias atualizações

O GitHub Actions monta a imagem e só a guarda se as páginas responderem. O servidor procura uma nova a cada dois minutos e volta para a anterior se ela não subir. O GitHub nunca tem uma chave do servidor, e o contêiner não publica porta nenhuma, porque as visitas chegam por um túnel do Cloudflare.

```mermaid
flowchart LR
  A[Pull request] -->|lint, tipos, build| B[main]
  B --> C[Monta a imagem]
  C -->|páginas respondem| D[Registro do GitHub]
  D -->|a cada 2 minutos| E[Servidor]
  E --> F{Saudável em 90 s?}
  F -->|sim| G[Versão nova no ar]
  F -->|não| H[A anterior volta]
```

Em troca, cada publicação espera até dois minutos e há um intervalo curto enquanto um contêiner substitui o outro.

A [arquitetura](docs/architecture.pt-BR.md) cobre o resto, da fonte aos cabeçalhos de segurança, e a [publicação](docs/publishing.pt-BR.md) detalha esse caminho.

## Rodar na sua máquina

Precisa do Node 26.

```bash
npm install
npm run dev
```

O site abre em `http://localhost:3000`. Para enviar mensagens pelo formulário, faltam ainda as chaves do EmailJS descritas no `.env.example`.

## Licença

O código está aqui para ser lido. Os direitos são reservados, nos termos do [LICENSE](LICENSE). A fonte Google Sans Flex tem [licença própria](src/fonts/OFL.txt).
