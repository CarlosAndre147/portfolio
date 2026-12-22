// O Node só lê TypeScript direto a partir da versão 22. Nas anteriores o build
// segue sem anotar as datas, e a página que mudou fica sem data no sitemap.
if (process.features.typescript) {
  await import("./content-dates.ts");
} else {
  console.warn(`As datas das páginas não foram conferidas no Node ${process.versions.node}.`);
}
