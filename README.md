# Carlos André — Software Engineer Portfolio

[Português](#português) | [English](#english)

---

<a name="português"></a>
## 🇧🇷 Português

Meu portfólio. Cinco faixas de cor desenham as iniciais na abertura, e cada cor é uma camada de um sistema (interface, API, integrações, banco de dados e nuvem). As mesmas cores formam a arte de cada projeto.

### 🚀 Tecnologias
- **Framework:** [Astro 7](https://astro.build)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com)
- **Animações:** CSS, Web Animations e View Transitions, sem biblioteca
- **E-mail:** [EmailJS](https://www.emailjs.com/) (Envio de formulário direto do frontend)
- **Internacionalização:** i18n nativo (`Caddyfile` + Dicionários)

### ⚙️ Configuração Local
O projeto usa o Node 26, a versão que está no `.nvmrc` e no `engines` do `package.json`.

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Configure as variáveis de ambiente:
   Crie um arquivo `.env.local` na raiz do projeto e preencha com suas chaves do EmailJS:
   ```env
   PUBLIC_EMAILJS_SERVICE_ID=seu_service_id
   PUBLIC_EMAILJS_TEMPLATE_ID=seu_template_id
   PUBLIC_EMAILJS_PUBLIC_KEY=sua_public_key
   ```
3. Inicie o servidor:
   ```bash
   npm run dev
   ```

### 🚢 Publicação
O build gera páginas prontas em `dist`, e o Caddy as entrega. O `Caddyfile` cuida do idioma de quem chega na raiz, dos cabeçalhos de segurança e do Markdown para agentes.

Cada push na `main` monta a imagem no GitHub Actions (`.github/workflows/publicar.yml`). A VPS procura uma imagem nova a cada 2 minutos e troca sozinha (`infra/atualizar.sh`); se a nova não subir, ela fica com a anterior. O que muda em `infra/` precisa ser copiado para `/opt/portifolio` na VPS.

### 📁 Destaques do Projeto
- **i18n Nativo:** Suporte completo para PT/EN. Quem entra em `/` vai para o idioma que o navegador prefere, ou para o inglês quando ele não pede nenhum dos dois.
- **Faixas:** `src/lib/ribbon.ts` calcula os caminhos paralelos, e `src/components/art` desenha a arte de cada projeto.
- **Textos:** ficam em `src/lib/dictionaries`, um arquivo por idioma. As páginas, os dados estruturados, o sitemap e os arquivos para robôs saem todos daí.
- **Datas do sitemap:** `npm run build` compara os textos com `src/lib/content-dates.json` e só muda a data da página que mudou. Rode o build no seu computador e inclua esse arquivo no commit quando mexer nos textos, porque na publicação ele não é alterado.
- **Leitura por IA:** `/llms.txt`, `/llms-full.txt` e uma versão em Markdown de cada página, no mesmo endereço com `.md` no fim. Tudo é gerado por `src/lib/markdown.ts`.
- **Fonte:** `src/fonts/google-sans-flex.woff2` é um recorte da Google Sans Flex com os caracteres latinos, os pesos de 400 a 740 e as larguras de 100 a 108. Um valor fora disso no CSS precisa de um recorte novo.
- **Imagens de compartilhamento:** ficam em `public/og-*.png` e `public/og`, e precisam ser refeitas quando o título de um projeto mudar.
- **Acessibilidade:** tema claro e escuro, navegação por teclado e respeito a `prefers-reduced-motion`.

---

<a name="english"></a>
## 🇺🇸 English

My portfolio. Five colour stripes draw my initials in the opening, and each colour is one layer of a system (interface, API, integrations, database and cloud). The same colours make up the artwork of each project.

### 🚀 Tech Stack
- **Framework:** [Astro 7](https://astro.build)
- **Language:** [TypeScript](https://www.typescriptlang.org)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Animations:** CSS, Web Animations and View Transitions, with no library
- **Email:** [EmailJS](https://www.emailjs.com/) (Serverless contact form)
- **Internationalization:** Native i18n (`Caddyfile` + Dictionaries)

### ⚙️ Local Setup
The project runs on Node 26, the version set in `.nvmrc` and in `engines` in `package.json`.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set up environment variables:
   Create a `.env.local` file in the root directory and fill it with your EmailJS keys:
   ```env
   PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

### 🚢 Publishing
The build writes finished pages to `dist` and Caddy serves them. The `Caddyfile` picks the language for visitors who land on the root, sets the security headers and hands Markdown to agents.

Every push to `main` builds the image on GitHub Actions (`.github/workflows/publicar.yml`). The VPS looks for a new image every 2 minutes and swaps it in (`infra/atualizar.sh`); if the new one fails to start, the previous one stays. Changes in `infra/` have to be copied to `/opt/portifolio` on the VPS.

### 📁 Project Highlights
- **Native i18n:** Full support for PT/EN. Visitors who land on `/` go to the language their browser prefers, or to English when it asks for neither.
- **Stripes:** `src/lib/ribbon.ts` computes the parallel paths and `src/components/art` draws the artwork of each project.
- **Copy:** lives in `src/lib/dictionaries`, one file per language. The pages, structured data, sitemap and files for AI readers all come from there.
- **Sitemap dates:** `npm run build` compares the copy with `src/lib/content-dates.json` and only moves the date of a page that changed. Run the build on your machine and commit that file when you edit the copy, because publishing leaves it untouched.
- **AI readers:** `/llms.txt`, `/llms-full.txt` and a Markdown version of every page, at the same address with `.md` at the end. `src/lib/markdown.ts` generates all of it.
- **Font:** `src/fonts/google-sans-flex.woff2` is a subset of Google Sans Flex with the Latin characters, weights 400 to 740 and widths 100 to 108. A value outside that range in the CSS needs a new subset.
- **Share images:** they live in `public/og-*.png` and `public/og`, and need to be redone when a project title changes.
- **Accessibility:** light and dark themes, keyboard navigation and support for `prefers-reduced-motion`.

---

## 📄 License
This project is for personal use. All rights reserved. © 2026 Carlos André.
