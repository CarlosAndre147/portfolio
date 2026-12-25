import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import StripeTransition from "@/components/StripeTransition";
import { getDictionary } from "@/lib/dictionaries";
import { siteUrl, supportedLanguages } from "@/lib/seo";
import "../globals.css";

// Google Sans Flex recortada para o que o site usa: letras latinas, peso de 400
// a 740, largura de 100 a 108 e cantos sempre redondos. Fica com um terço do
// tamanho. Quem precisar de outro peso ou largura tem que gerar o arquivo de novo.
const sans = localFont({
  src: "../fonts/google-sans-flex.woff2",
  variable: "--font-flex",
  weight: "400 740",
  declarations: [{ prop: "font-stretch", value: "100% 108%" }],
});

// Roda antes da primeira pintura para a página não piscar no tema errado.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

const analyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

type Params = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return supportedLanguages.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef2ea" },
    { media: "(prefers-color-scheme: dark)", color: "#081f1a" },
  ],
};

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };

export default async function RootLayout(props: Params & { children: React.ReactNode }) {
  const { lang } = await props.params;
  const { ui, htmlLang, lang: known } = getDictionary(lang);

  return (
    <html
      lang={htmlLang}
      className={sans.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="describedby" type="text/plain" href={`/${known}/llms.txt`} />
        <noscript>
          <style>{`.art{--off:0;--late:1}`}</style>
        </noscript>
      </head>
      <body>
        <a className="skip" href="#content">
          {ui.skip}
        </a>
        <StripeTransition>{props.children}</StripeTransition>
        {/* As visitas são contadas pelo Cloudflare, sem cookie. */}
        {analyticsToken && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
          />
        )}
      </body>
    </html>
  );
}
