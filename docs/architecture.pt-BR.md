# Arquitetura

[Read this in English](architecture.md)

O site é um conjunto de páginas prontas. O build do Astro escreve tudo em `dist`, e em produção só existe um Caddy entregando esses arquivos. Não há banco de dados nem código rodando no servidor.

## Textos

Cada projeto é um arquivo Markdown em [`src/content/cases`](../src/content/cases). A pasta é o idioma e o nome do arquivo é o endereço, então `pt/servidor-mcp.md` aparece em `/pt/servidor-mcp`. O começo do arquivo tem o título, o resumo, as tecnologias e os sistemas com que ele conversa, e o [`content.config.ts`](../src/content.config.ts) confere se não falta nada.

A página inicial e a interface ficam em [`src/lib/dictionaries`](../src/lib/dictionaries), um arquivo por idioma, com a mesma forma garantida pelo tipo `Dictionary`.

As páginas, os dados estruturados, o sitemap, o `llms.txt`, as versões em Markdown e as imagens de compartilhamento leem desses arquivos.

## Datas do sitemap

O sitemap informa quando cada página mudou. Antes do build, o [`content-dates.ts`](../scripts/content-dates.ts) compara o texto de cada uma com o que está anotado em `content-dates.json` e só troca a data das que mudaram.

Na publicação o arquivo não é alterado, porque a mudança não voltaria para o repositório. Por isso, quem mexe nos textos roda o build na própria máquina e inclui esse arquivo no commit. Se alguém esquecer, a página sai sem data, em vez de sair com uma data errada.

## Planta e desenhos

O [`plan.ts`](../src/lib/plan.ts) tem os cômodos, as paredes e os vãos da planta, uma vez para telas largas e outra para o celular. O [`Plan.astro`](../src/components/Plan.astro) desenha a planta grande, com os links, e a pequena, no alto de cada página de projeto. A seção de tecnologias usa os mesmos cômodos e pinta os que usam cada uma.

O [`drawings.ts`](../src/lib/drawings.ts) tem o desenho de cada projeto, com os textos nos dois idiomas. Um vão é por onde o dado passa, e uma porta com folha é uma conferência que só deixa passar alguns. A descrição para leitores de tela fica no campo `drawing` do arquivo Markdown.

O [`og/[name].png.ts`](../src/pages/og/%5Bname%5D.png.ts) faz as imagens de compartilhamento durante o build, com a mesma planta. Ele usa o resvg em WebAssembly e os dois arquivos TrueType de `src/fonts`, porque a imagem do build não tem nenhuma fonte instalada.

## Troca de página

Cada endereço é uma página de verdade, com carregamento normal do navegador. Uma transição em CSS liga uma página à seguinte, e a planta da página inicial encolhe até o canto da página do projeto. Navegadores que não conhecem o recurso, e quem pede menos movimento, veem uma troca comum.

Na troca de idioma, o [`place.ts`](../src/lib/place.ts) guarda qual seção está sendo lida e quanto dela já passou. Os textos têm tamanhos diferentes em cada idioma, e guardar a posição em pixels levaria ao lugar errado.

## Tema

Um script curto no topo do HTML aplica o tema antes da primeira pintura, para a página não piscar na cor errada. Sem escolha salva, vale a preferência do sistema, e escolher o tema que o sistema já usa apaga a escolha salva.

## Idioma e Markdown

O [`Caddyfile`](../Caddyfile) decide o que depende de quem está pedindo. Quem chega na raiz vai para o primeiro idioma da lista do navegador que o site tem, ou para o inglês. O mesmo vale para um projeto aberto sem idioma no endereço.

Cada projeto tem um endereço por idioma. Os do inglês já foram em português, e os antigos redirecionam para os novos. Um endereço novo em português entra na mesma lista do `Caddyfile`.

Cada página existe também em Markdown, no mesmo endereço com `.md` no fim. Um agente que pede `text/markdown` no cabeçalho `Accept` recebe essa versão sem precisar mudar o endereço.

## Fonte

O arquivo em `src/fonts` é um recorte da Archivo com os caracteres latinos, pesos de 400 a 700 e larguras de 100 a 112. Um valor fora disso no CSS precisa de um recorte novo.

Enquanto ela carrega, o texto usa a Arial ajustada para as mesmas medidas, e nada sai do lugar na troca.

## Currículo

Os dois PDFs que o site oferece saem dos arquivos em [`resume`](../resume), feitos em LaTeX. O build do site não os gera. Depois de mudar o texto, é preciso montar os PDFs com o [Tectonic](https://tectonic-typesetting.github.io) e incluir os dois no commit.

```bash
tectonic -X compile resume/pt.tex -o public && mv public/pt.pdf public/Carlos-Andre-de-Almeida-Curriculo.pdf
tectonic -X compile resume/en.tex -o public && mv public/en.pdf public/Carlos-Andre-de-Almeida-Resume.pdf
```

## Segurança

O Caddy envia uma política de conteúdo que só aceita scripts do próprio site e do contador do Cloudflare. Os scripts escritos no HTML são permitidos, porque as páginas são estáticas e não há como gerar um código por visita.

O contêiner roda sem nenhuma permissão especial, com um usuário comum e sem porta publicada.
