# Arquitetura

[Read this in English](architecture.md)

O site é um conjunto de páginas prontas. O build do Astro escreve tudo em `dist`, e em produção só existe um Caddy entregando esses arquivos. Não há banco de dados nem código rodando no servidor.

## Textos

Os textos ficam em [`src/lib/dictionaries`](../src/lib/dictionaries), um arquivo por idioma, com a mesma forma garantida pelo tipo `Dictionary`. Esquecer uma tradução quebra a conferência de tipos.

As páginas, os dados estruturados, o sitemap, o `llms.txt` e as versões em Markdown leem desses arquivos. Para mudar um texto no site inteiro, basta mudar ali.

As imagens de compartilhamento, em `public/og`, são a exceção. Elas têm o título desenhado e precisam ser refeitas quando ele muda.

## Datas do sitemap

O sitemap informa quando cada página mudou. Antes do build, o [`content-dates.ts`](../scripts/content-dates.ts) compara o texto de cada uma com o que está anotado em `content-dates.json` e só troca a data das que mudaram.

Na publicação o arquivo não é alterado, porque a mudança não voltaria para o repositório. Por isso, quem mexe nos textos roda o build na própria máquina e inclui esse arquivo no commit. Se alguém esquecer, a página sai sem data, em vez de sair com uma data errada.

## Faixas

O [`ribbon.ts`](../src/lib/ribbon.ts) recebe uma linha de cantos retos e devolve o caminho de cada faixa, deslocado para o lado. Nos cantos, os arcos têm o mesmo centro, e por isso as cinco faixas encostam umas nas outras também nas curvas.

Na abertura, o [`HeroRibbon.astro`](../src/components/HeroRibbon.astro) mede o título e a lista de habilidades antes de desenhar. Assim o desenho cabe em qualquer tela, e cada fio termina na altura do item da sua cor. As artes dos projetos têm tamanho fixo e já saem desenhadas no HTML.

## Troca de página

Cada endereço é uma página de verdade, com carregamento normal do navegador. A impressão de continuidade vem do [`Base.astro`](../src/layouts/Base.astro).

Ao clicar num link com `data-stripe`, as faixas cobrem a tela e a página deixa um aviso no `sessionStorage`. A página seguinte lê o aviso antes da primeira pintura, já aparece coberta e abre as faixas. Se o script falhar, uma animação em CSS descobre a tela depois de quatro segundos.

Na troca de idioma, o [`place.ts`](../src/lib/place.ts) guarda qual bloco está sendo lido e quanto dele já passou. Os textos têm tamanhos diferentes em cada idioma, e guardar a posição em pixels levaria ao lugar errado.

## Tema

Um script curto no topo do HTML aplica o tema antes da primeira pintura, para a página não piscar na cor errada. Sem escolha salva, vale a preferência do sistema.

## Idioma e Markdown

O [`Caddyfile`](../Caddyfile) decide o que depende de quem está pedindo. Quem chega na raiz vai para o primeiro idioma da lista do navegador que o site tem, ou para o inglês. O mesmo vale para um projeto aberto sem idioma no endereço.

Cada página existe também em Markdown, no mesmo endereço com `.md` no fim. Um agente que pede `text/markdown` no cabeçalho `Accept` recebe essa versão sem precisar mudar o endereço.

## Fonte

O arquivo em `src/fonts` é um recorte da Google Sans Flex com os caracteres latinos, pesos de 400 a 740 e larguras de 100 a 108. Um valor fora disso no CSS precisa de um recorte novo.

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
