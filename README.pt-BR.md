# Portfólio

[![As iniciais CA desenhadas por cinco faixas de cor, com o nome Carlos André de Almeida](public/og-pt.png)](https://www.carlosandrealmeida.dev/pt)

Este é o código do meu site, que está no ar em [www.carlosandrealmeida.dev](https://www.carlosandrealmeida.dev/pt). Sou o Carlos André, desenvolvedor full stack em Minas Gerais.

[Read this in English](README.md)

## A ideia

Cinco faixas de cor desenham minhas iniciais na abertura. Cada cor é uma camada de um sistema, da interface à nuvem, e continua com o mesmo significado no resto do site. Ela aparece na arte de cada projeto, na tabela do que cada sistema usa e na página que conta como ele foi feito.

## Como foi feito

São doze páginas estáticas, seis em cada idioma, geradas pelo Astro. Não há framework no navegador. As interações são scripts pequenos em TypeScript, e a página inicial baixa cerca de 17 KB de JavaScript. No Lighthouse, simulando um celular, o site no ar fica entre 97 e 99 em desempenho e tira 100 em acessibilidade, boas práticas e SEO.

As faixas são calculadas, não são imagens. O [`ribbon.ts`](src/lib/ribbon.ts) gera caminhos paralelos com curvas concêntricas, e a abertura mede a tela para que cada fio termine no texto da sua cor. As animações usam CSS e as APIs do próprio navegador, e quem prefere menos movimento vê tudo parado.

Cada idioma tem um único arquivo de textos. Dele saem as páginas, os dados estruturados, o sitemap e uma versão em Markdown de cada página para assistentes de IA, então nada fica desatualizado em relação ao resto.

O site roda num contêiner com o Caddy. Um push na `main` monta a imagem no GitHub Actions, confere se ela responde e a publica. O servidor busca a imagem nova sozinho e volta para a anterior se ela não subir.

## Tecnologias

| Parte | O que usa |
|---|---|
| Páginas | [Astro 7](https://astro.build) e [TypeScript](https://www.typescriptlang.org) |
| Estilo | CSS sobre a base do [Tailwind CSS 4](https://tailwindcss.com) |
| Movimento | CSS, Web Animations e View Transitions |
| Formulário | [EmailJS](https://www.emailjs.com) |
| Servidor | [Caddy](https://caddyserver.com) em Docker, atrás do Cloudflare |
| Publicação | GitHub Actions e systemd |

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
Caddyfile         regras do servidor
```

A [arquitetura](docs/architecture.pt-BR.md) explica as decisões por trás do código, e a [publicação](docs/publishing.pt-BR.md) mostra o caminho do push até o servidor. O padrão de branches e commits está no [CONTRIBUTING](CONTRIBUTING.pt-BR.md).

## Licença

O código está aqui para ser lido. Os direitos são reservados, nos termos do [LICENSE](LICENSE). A fonte Google Sans Flex tem [licença própria](src/fonts/OFL.txt).
