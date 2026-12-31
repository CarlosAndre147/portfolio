# Portfólio

[![Publicação](https://github.com/CarlosAndre147/portfolio/actions/workflows/publish.yml/badge.svg)](https://github.com/CarlosAndre147/portfolio/actions/workflows/publish.yml)

Este é o código do [www.carlosandrealmeida.dev](https://www.carlosandrealmeida.dev/pt), o meu site. Sou o Carlos André, desenvolvedor full stack em Minas Gerais.

[Read this in English](README.md)

<a href="https://www.carlosandrealmeida.dev/pt">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-pt-dark.png">
    <img src="docs/images/home-pt-light.png" alt="Página inicial do site, com uma planta baixa em que cada cômodo é um projeto meu">
  </picture>
</a>

## A ideia

Quase tudo o que faço no trabalho é para empresas que vendem e administram imóveis, então o site é uma planta baixa. Cada projeto é um cômodo, e só existe porta entre dois cômodos quando os dois sistemas conversam de verdade. As cores das paredes vêm das plantas de reforma, em que o preto fica, o vermelho está sendo construído e o amarelo vai ser demolido. O assistente de WhatsApp está em vermelho porque é um piloto, e a plataforma de terapia está em amarelo porque o contrato acabou.

Cada página de projeto tem o seu próprio desenho na mesma linguagem, com os dados numa linha azul que atravessa os cômodos.

## Decisões

### Páginas prontas, sem framework no navegador

O conteúdo só muda quando eu publico, então o Astro escreve todas as páginas antes e o navegador recebe o HTML pronto. Os scripts que sobraram trocam o tema, copiam o meu e-mail, enviam o formulário e guardam a posição de leitura. Mexer no DOM à mão funciona bem neste tamanho e não funcionaria numa aplicação com muito estado.

### Desenhos escritos como dados

A planta é uma lista de cômodos, paredes e vãos no [`plan.ts`](src/lib/plan.ts), e os desenhos das páginas de projeto ficam no [`drawings.ts`](src/lib/drawings.ts). O Astro transforma os dois em SVG durante o build. O texto de dentro é texto de verdade, por isso acompanha o idioma e o tema, e os cômodos são links.

No celular aparece uma segunda arrumação dos mesmos cômodos e portas, porque a planta larga encolhida ficaria com os nomes ilegíveis. Em troca, um projeto novo precisa ser posicionado à mão nas duas.

### Um arquivo Markdown por projeto e idioma

Cada projeto é um arquivo em [`src/content/cases`](src/content/cases). Os dois idiomas são escritos separados, e nenhum é tradução do outro. O build para se faltar um projeto num dos idiomas, ou se as duas versões não tiverem as mesmas seções, tecnologias e links.

As páginas, os dados estruturados, o sitemap, as imagens de compartilhamento e a versão em Markdown para assistentes de IA saem desses arquivos, e todos dizem a mesma coisa.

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

O código está aqui para ser lido. Os direitos são reservados, nos termos do [LICENSE](LICENSE). A fonte Archivo tem [licença própria](src/fonts/OFL.txt).
