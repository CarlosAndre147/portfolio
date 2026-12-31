# Arquitetura

[Read this in English](architecture.md)

O site é um conjunto de páginas prontas. O build do Astro escreve tudo em `dist`, e em produção só existe um Caddy entregando esses arquivos. Não há banco de dados nem código rodando no servidor.

## Textos

Cada projeto é um arquivo Markdown em [`src/content/cases`](../src/content/cases). A pasta é o idioma e o nome do arquivo é o endereço, então `pt/servidor-mcp.md` aparece em `/pt/servidor-mcp`. O começo do arquivo tem o título, o resumo, a minha parte no projeto e as tecnologias, e o [`content.config.ts`](../src/content.config.ts) confere se não falta nada.

A página inicial e a interface ficam em [`src/lib/dictionaries`](../src/lib/dictionaries), um arquivo por idioma, com a mesma forma garantida pelo tipo `Dictionary`.

As páginas, os dados estruturados, o sitemap, o `llms.txt`, as versões em Markdown e as imagens de compartilhamento leem desses arquivos.

## Datas do sitemap

O sitemap informa quando cada página mudou. Antes do build, o [`content-dates.ts`](../scripts/content-dates.ts) compara o texto de cada uma com o que está anotado em `content-dates.json` e só troca a data das que mudaram.

Na publicação o arquivo não é alterado, porque a mudança não voltaria para o repositório. Por isso, quem mexe nos textos roda o build na própria máquina e inclui esse arquivo no commit. Se alguém esquecer, a página sai sem data, em vez de sair com uma data errada.

## Faixas e desenhos

O [`layers.ts`](../src/lib/layers.ts) diz quais das cinco faixas cada projeto tem e a qual faixa pertence cada tecnologia. Uma tecnologia sem faixa para o build. O [`ribbon.ts`](../src/lib/ribbon.ts) transforma uma linha de cantos retos em faixas paralelas de cantos redondos.

Em telas largas o [`HeroRibbon.astro`](../src/components/HeroRibbon.astro) desenha as iniciais. No celular e no tablet as faixas são mais finas e começam no [`Corner.astro`](../src/components/Corner.astro), onde cada uma deixa o seu nome. O [`Ribbon.astro`](../src/components/Ribbon.astro) é a parte reta ao lado do texto, e o [`ClosingRibbon.astro`](../src/components/ClosingRibbon.astro) é a curva do fim.

Como são elementos separados, todos são medidos a partir do lado direito da página, em pixels inteiros, e cada um entra 2 pixels embaixo do seguinte. Sem isso, algumas telas mostram um degrau pequeno ou uma linha fina onde dois deles se encontram.

O [`art.ts`](../src/lib/art.ts) tem a figura de cada projeto, feita com as faixas que o projeto tem. O [`Picture.astro`](../src/components/Picture.astro) põe a figura nas páginas, e as imagens de compartilhamento usam as mesmas formas. O [`motion.ts`](../src/lib/motion.ts) desenha as faixas quando a figura aparece e move as formas marcadas com `part`. Sem JavaScript, ou para quem pede menos movimento, a figura fica parada.

O [`drawings.ts`](../src/lib/drawings.ts) tem o desenho que mostra como cada sistema funciona, com os textos nos dois idiomas. Uma faixa é o que passa pelas etapas, na cor da parte que faz o trabalho, e um anel branco em volta dela é uma conferência que só deixa passar alguns. A descrição para leitores de tela fica no campo `drawing` do arquivo Markdown.

O [`og/[name].png.ts`](../src/pages/og/%5Bname%5D.png.ts) faz as imagens de compartilhamento durante o build. Ele usa o resvg em WebAssembly e os dois arquivos TrueType de `src/fonts`, porque a imagem do build não tem nenhuma fonte instalada.

## Troca de página

Cada endereço é uma página de verdade, com carregamento normal do navegador. Uma transição em CSS liga uma página à seguinte, e o título e a figura do projeto saem da lista e vão até o alto da página dele. Navegadores que não conhecem o recurso, e quem pede menos movimento, veem uma troca comum.

Na troca de idioma, o [`place.ts`](../src/lib/place.ts) guarda qual seção está sendo lida e quanto dela já passou. Os textos têm tamanhos diferentes em cada idioma, e guardar a posição em pixels levaria ao lugar errado.

## Tema

Um script curto no topo do HTML aplica o tema antes da primeira pintura, para a página não piscar na cor errada. Sem escolha salva, vale a preferência do sistema, e escolher o tema que o sistema já usa apaga a escolha salva.

## Idioma e Markdown

O [`Caddyfile`](../Caddyfile) decide o que depende de quem está pedindo. Quem chega na raiz vai para o primeiro idioma da lista do navegador que o site tem, ou para o inglês. O mesmo vale para um projeto aberto sem idioma no endereço.

Cada projeto tem um endereço por idioma. Os do inglês já foram em português, e os antigos redirecionam para os novos. Um endereço novo em português entra na mesma lista do `Caddyfile`.

Cada página existe também em Markdown, no mesmo endereço com `.md` no fim. Um agente que pede `text/markdown` no cabeçalho `Accept` recebe essa versão sem precisar mudar o endereço.

## Fonte

O arquivo em `src/fonts` é um recorte da Google Sans Flex com os caracteres latinos, cantos arredondados, pesos de 400 a 740 e larguras de 100 a 108. Um valor fora disso no CSS precisa de um recorte novo.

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
