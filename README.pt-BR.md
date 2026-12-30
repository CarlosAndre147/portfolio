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

## Conteúdo

- [A ideia](#a-ideia)
- [Resultados](#resultados)
- [Decisões](#decisões)
- [Do push até o site no ar](#do-push-até-o-site-no-ar)
- [Por onde começar a ler](#por-onde-começar-a-ler)
- [Rodar na sua máquina](#rodar-na-sua-máquina)
- [Organização](#organização)

## A ideia

Eu cuido de sistemas da interface até a nuvem e queria que o site mostrasse isso sem precisar repetir em cada parágrafo. Cinco faixas desenham as minhas iniciais, e cada uma representa uma camada.

| Faixa | Camada |
|---|---|
| Verde | Interface |
| Verde-claro | API |
| Amarelo | Integrações e IA |
| Azul-petróleo | Banco de dados |
| Azul | Nuvem |

Uma cor nunca muda de significado. Com a rolagem, as faixas se separam e cada uma termina na habilidade que representa. As mesmas cores voltam na arte de cada projeto e na tabela que mostra o que cada sistema usa.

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

No site publicado, que ainda tem a rede e o contador de visitas do Cloudflare, o desempenho ficou em 97 e 99 em duas medições. Acessibilidade, boas práticas e SEO tiraram 100 nas duas.

## Decisões

### Páginas prontas, sem framework no navegador

O conteúdo só muda quando eu publico, então não há motivo para montar uma página a cada visita. O Astro gera as doze páginas, seis em cada idioma, e o navegador recebe o HTML pronto. As partes interativas são scripts pequenos em TypeScript, cada um no mesmo arquivo do componente a que pertence.

O React fazia pouco aqui além de trocar o tema, copiar um e-mail e iniciar animações, e custava a maior parte dos 162 KB de JavaScript. O preço de sair dele é mexer no DOM à mão, o que funciona bem neste tamanho e não funcionaria numa aplicação com muito estado.

### Páginas de verdade que parecem contínuas

Cada endereço é uma página comum, sem roteador no navegador. As faixas cobrem a tela, o navegador carrega a página seguinte por baixo, e ela abre as faixas de novo. Um aviso no `sessionStorage`, lido antes da primeira pintura, diz à página nova que ela deve começar coberta.

Assim o histórico, os links e o botão Voltar funcionam como o navegador espera. Os navegadores que aceitam speculation rules também buscam a página enquanto o mouse está sobre o link, e muitas vezes ela já está pronta antes do clique. O cuidado fica com as falhas. Se a página seguinte não chegar, ou se o script dela não rodar, as faixas se abrem sozinhas.

### Faixas calculadas

O desenho precisa caber em qualquer tela e terminar em textos cuja posição depende do idioma e da fonte. Uma imagem não faria isso. O [`ribbon.ts`](src/lib/ribbon.ts) recebe uma linha de cantos retos e devolve o caminho de cada faixa. Em cada canto os arcos têm o mesmo centro e raios diferentes, e é isso que mantém cinco faixas encostadas numa curva sem sobra nem sobreposição.

O [`HeroRibbon.astro`](src/components/HeroRibbon.astro) mede o título e a lista de habilidades antes de desenhar. Na descida as faixas também afinam, e um traço de SVG só tem uma largura. Por isso esse trecho é um contorno preenchido, calculado a partir de pontos do caminho.

### Animação com o que o navegador já tem

Uma versão anterior do site usava quatro bibliotecas de animação. CSS, Web Animations e View Transitions dão conta de tudo o que o site faz hoje, e as quatro saíram.

A animação também é opcional. Quem pede menos movimento no sistema vê cada desenho já pronto, as páginas trocam sem as faixas, e nada no site depende de ter visto uma animação.

### Um arquivo de textos com tipos para cada idioma

Todo o texto mora no [`pt.ts`](src/lib/dictionaries/pt.ts) e no [`en.ts`](src/lib/dictionaries/en.ts), e os dois seguem o mesmo tipo do TypeScript. Se eu acrescentar uma frase num idioma e esquecer o outro, a conferência de tipos do pull request falha.

As páginas, os dados estruturados, o sitemap e as versões em Markdown saem desses arquivos, então os buscadores e os assistentes leem o mesmo que os visitantes. O custo é que corrigir um erro de digitação exige um commit. Como só eu escrevo aqui, um gerenciador de conteúdo seria mais uma coisa para manter sem nenhum ganho.

### Trocar de idioma sem perder o lugar

Mudar de idioma no meio de uma página costuma levar a pessoa de volta ao topo. Aqui a outra versão abre no trecho que ela estava lendo.

Guardar a rolagem em pixels não funciona, porque o mesmo parágrafo tem uma altura em cada idioma. O [`place.ts`](src/lib/place.ts) guarda qual bloco está diante dos olhos de quem lê e quanto dele já passou. Isso depende de as duas versões terem os mesmos blocos na mesma ordem, o que acontece porque elas usam os mesmos modelos.

### Idioma escolhido pelo servidor

Quem abre o endereço sem idioma vai para o primeiro da lista do navegador que o site tem, ou para o inglês. O Caddy faz isso com um redirecionamento temporário que nenhum cache pode guardar, já que a resposta depende de quem pergunta. Cada idioma tem o próprio endereço, e um link compartilhado sempre abre na língua em que foi enviado.

### Uma versão em Markdown para assistentes de IA

Cada vez mais gente pergunta a um assistente sobre um candidato antes de abrir o site dele. Toda página tem uma versão em Markdown no mesmo endereço, com `.md` no fim, e um agente que pede `text/markdown` a recebe sem mudar o endereço. Há também um `llms.txt` com o índice das páginas.

Essas versões apontam a página original como canônica e não disputam com ela nos buscadores.

### Um formulário de contato sem backend

Um único formulário não justifica uma API, um banco de dados e um servidor para manter atualizado. O navegador manda a mensagem direto para o EmailJS, e a biblioteca dele só é baixada quando alguém clica em enviar.

As chaves ficam no código do navegador. Elas são públicas por natureza e só enviam mensagens por modelos que eu controlo. Em troca, o formulário depende de um serviço de fora, então o botão logo acima copia o meu e-mail para quem preferir escrever direto.

### Uma fonte recortada

O site usa a Google Sans Flex, servida do próprio domínio e recortada para os caracteres latinos, os pesos e as larguras que aparecem nas páginas. O arquivo tem 61 KB, cerca de um terço do original. Enquanto ele carrega, a Arial fica no lugar com as medidas ajustadas, e o texto não se mexe quando a fonte chega.

### Um servidor que busca as próprias atualizações

O GitHub Actions monta a imagem e a guarda no registro. O servidor procura uma nova a cada dois minutos e a instala. O GitHub nunca tem uma chave do servidor, e o servidor não abre porta nenhuma para a internet, porque as visitas chegam por um túnel do Cloudflare.

O contêiner roda com um usuário comum, sem nenhuma das permissões especiais do Linux, e usa cerca de 15 MB de memória. A troca é esperar até dois minutos por publicação e ter um intervalo curto enquanto um contêiner substitui o outro, o que é aceitável num site como este.

### Cabeçalhos de segurança e o limite deles

A política de conteúdo bloqueia tudo o que não vem do próprio site, do EmailJS ou do contador de visitas do Cloudflare. Ela ainda permite scripts escritos no HTML, o que uma política mais rígida proibiria. A solução comum é um código gerado a cada visita, e páginas estáticas não têm como criar um. Aceitei isso porque o site nunca exibe algo que um visitante digitou, que é a porta de entrada desse tipo de ataque.

A [arquitetura](docs/architecture.pt-BR.md) conta em mais detalhe como cada uma dessas partes funciona.

## Do push até o site no ar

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

Antes de a imagem ser guardada, o fluxo a sobe sem nenhuma permissão especial do Linux, como no servidor, e pede páginas, o sitemap, um currículo e o redirecionamento de idioma. Uma imagem que monta mas não responde nunca chega ao registro. Os detalhes estão em [publicação](docs/publishing.pt-BR.md).

## Por onde começar a ler

| Arquivo | O que tem nele |
|---|---|
| [`src/lib/ribbon.ts`](src/lib/ribbon.ts) | A geometria das faixas, em menos de cinquenta linhas |
| [`src/components/HeroRibbon.astro`](src/components/HeroRibbon.astro) | A abertura e o que acontece com a rolagem |
| [`src/layouts/Base.astro`](src/layouts/Base.astro) | A transição entre páginas e o tema |
| [`src/lib/place.ts`](src/lib/place.ts) | O ponto da leitura entre os idiomas |
| [`Caddyfile`](Caddyfile) | Idiomas, Markdown, cache e cabeçalhos de segurança |
| [`infra/update.sh`](infra/update.sh) | A atualização no servidor e o caminho de volta |

## Rodar na sua máquina

O projeto usa o Node 26, a versão que está no `.nvmrc`.

```bash
npm install
cp .env.example .env.local
npm run dev
```

O site abre em `http://localhost:3000`. As chaves do `.env.local` são do EmailJS e só fazem falta para enviar mensagens pelo formulário.

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o site em modo de desenvolvimento |
| `npm run build` | Gera as páginas em `dist` |
| `npm run preview` | Abre o que o build gerou |
| `npm run check` | Confere os tipos |
| `npm run lint` | Confere o código e a acessibilidade |

O redirecionamento de idioma e a entrega em Markdown são do Caddy e só funcionam na imagem. Para testar, monte a imagem e abra `http://localhost:3000`.

```bash
docker build -t portfolio .
docker run --rm -p 3000:3000 portfolio
```

## Organização

```text
src/
  components/     partes das páginas, com o script de cada uma no próprio arquivo
    art/          desenho de cada projeto
  layouts/        estrutura comum e a transição entre páginas
  lib/            textos, cálculo das faixas, SEO e Markdown
    dictionaries/ um arquivo de textos por idioma
  pages/          endereços do site, incluindo sitemap, robots e llms.txt
  styles/         folha de estilo
public/           arquivos servidos como estão
scripts/          tarefa que roda antes do build
infra/            o que fica instalado no servidor
resume/           fonte em LaTeX dos currículos
docs/             arquitetura, publicação e as imagens desta página
Caddyfile         regras do servidor
```

O padrão de branches e commits está no [CONTRIBUTING](CONTRIBUTING.pt-BR.md).

## Licença

O código está aqui para ser lido. Os direitos são reservados, nos termos do [LICENSE](LICENSE). A fonte Google Sans Flex tem [licença própria](src/fonts/OFL.txt).
