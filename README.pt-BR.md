# Portfólio

[![Publicação](https://github.com/CarlosAndre147/portfolio/actions/workflows/publish.yml/badge.svg)](https://github.com/CarlosAndre147/portfolio/actions/workflows/publish.yml)

Este é o código do [www.carlosandrealmeida.dev](https://www.carlosandrealmeida.dev/pt), o meu site. Sou o Carlos André, desenvolvedor full stack em Minas Gerais.

[Read this in English](README.md)

<a href="https://www.carlosandrealmeida.dev/pt">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-pt-dark.png">
    <img src="docs/images/home-pt-light.png" alt="Página inicial do site, com cinco faixas coloridas que desenham as letras C e A e descem ao lado da lista de projetos">
  </picture>
</a>

## A ideia

Eu trabalho num sistema desde a tela até o servidor, então o site tem uma faixa para cada uma dessas partes. São a interface, a API, o banco de dados, as integrações e o servidor. Na página inicial as cinco desenham as minhas iniciais e descem ao lado do texto.

A página de um projeto só tem as faixas das partes em que eu trabalhei. A junção de dois bancos tem uma amarela sozinha, e a plataforma de vendas tem as cinco. As mesmas cores fazem a figura de cada projeto, o desenho que mostra como ele funciona e a lista de tecnologias.

## Decisões

### Páginas prontas, sem framework no navegador

O conteúdo só muda quando eu publico, então o Astro escreve todas as páginas antes e o navegador recebe o HTML pronto. Os scripts que sobraram trocam o tema, copiam o meu e-mail, enviam o formulário e guardam a posição de leitura. Mexer no DOM à mão funciona bem neste tamanho e não funcionaria numa aplicação com muito estado.

### Desenhos escritos como dados

As faixas saem de uma lista de pontos no [`ribbon.ts`](src/lib/ribbon.ts), que calcula as cinco linhas paralelas e as curvas. A figura de cada projeto é feita com elas no [`art.ts`](src/lib/art.ts). Os desenhos que mostram como os sistemas funcionam são listas de etapas e caminhos no [`drawings.ts`](src/lib/drawings.ts). O Astro transforma tudo em SVG durante o build. Um script pequeno, no [`motion.ts`](src/lib/motion.ts), desenha cada figura quando ela aparece e dá um movimento a ela.

As palavras dentro dos desenhos são texto de verdade, por isso acompanham o idioma e podem ser selecionadas. Em troca, posiciono à mão cada etapa de um desenho novo.

### Um arquivo Markdown por projeto e idioma

Cada projeto é um arquivo em [`src/content/cases`](src/content/cases). Os dois idiomas são escritos separados, e nenhum é tradução do outro. O build para se faltar um projeto num dos idiomas, ou se as duas versões não tiverem as mesmas seções, tecnologias e links.

As páginas, os dados estruturados, o sitemap e as imagens de compartilhamento saem desses arquivos, e todos dizem a mesma coisa.

### Trocar de idioma sem perder o lugar

Mudar de idioma no meio de uma página costuma levar a pessoa de volta ao topo. Aqui a outra versão abre na seção que ela estava lendo.

Guardar a rolagem em pixels não funciona, porque os textos têm tamanhos diferentes. O [`place.ts`](src/lib/place.ts) guarda qual seção está diante dos olhos de quem lê e quanto dela já passou.

### Um servidor que busca as próprias atualizações

O GitHub Actions monta a imagem e só a guarda se as páginas responderem. O servidor procura uma nova a cada dois minutos e volta para a anterior se ela não subir. O GitHub nunca tem uma chave do servidor, e o contêiner não publica porta nenhuma, porque as visitas chegam por um túnel do Cloudflare.

```mermaid
flowchart LR
  A[Pull request] -->|lint, tipos, build, endereços| B[main]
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
