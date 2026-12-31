import { casesIn, technologies, type Case } from "./cases";
import { dictionaries, person } from "./dictionaries";
import { lastModified } from "./modified";
import { absoluteUrl, pagePath, shareImage } from "./seo";
import type { Lang } from "./systems";

const PERSON = absoluteUrl("/#person");
const WEBSITE = absoluteUrl("/#website");

function author(lang: Lang) {
  const { jobTitle, intro, city } = dictionaries[lang];
  return {
    "@type": "Person",
    "@id": PERSON,
    name: person.name,
    alternateName: person.shortName,
    jobTitle,
    description: intro,
    url: absoluteUrl(pagePath(lang)),
    image: { "@type": "ImageObject", url: absoluteUrl(person.avatar), width: 400, height: 400 },
    email: person.email,
    worksFor: { "@type": "Organization", name: "DataClix" },
    address: { "@type": "PostalAddress", addressLocality: city, addressCountry: person.country },
    knowsAbout: technologies(casesIn(lang)).map(({ name }) => name),
    sameAs: [person.github, person.linkedin],
  };
}

const website = {
  "@type": "WebSite",
  "@id": WEBSITE,
  url: absoluteUrl("/"),
  name: person.name,
  alternateName: person.shortName,
  inLanguage: ["pt-BR", "en"],
  publisher: { "@id": PERSON },
};

/** Structured data of a page, in a single graph with everything linked by @id. */
export function structuredData(lang: Lang, item?: Case) {
  const { title, description, htmlLang } = dictionaries[lang];
  const path = pagePath(lang, item);
  const url = absoluteUrl(path);
  const common = {
    "@id": `${url}#page`,
    url,
    inLanguage: htmlLang,
    isPartOf: { "@id": WEBSITE },
    dateModified: lastModified(path),
  };

  const page = item
    ? [
        {
          "@type": "WebPage",
          ...common,
          name: item.data.title,
          description: item.data.summary,
          primaryImageOfPage: { "@type": "ImageObject", url: shareImage(lang, item) },
          breadcrumb: { "@id": `${url}#breadcrumb` },
          mainEntity: { "@id": `${url}#article` },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: person.name, item: absoluteUrl(`/${lang}`) },
            { "@type": "ListItem", position: 2, name: item.data.title, item: url },
          ],
        },
        {
          "@type": "Article",
          "@id": `${url}#article`,
          headline: item.data.title,
          description: item.data.summary,
          image: shareImage(lang, item),
          inLanguage: htmlLang,
          dateModified: lastModified(path),
          author: { "@id": PERSON },
          mainEntityOfPage: { "@id": `${url}#page` },
          mentions: item.data.stack.map((name) => ({ "@type": "Thing", name })),
          ...(item.system === "skulled" && {
            about: {
              "@type": "VideoGame",
              name: item.data.title,
              description: item.data.summary,
              url: item.data.links[0].url,
              author: { "@id": PERSON },
            },
          }),
        },
      ]
    : [
        {
          "@type": "ProfilePage",
          ...common,
          name: title,
          description,
          mainEntity: { "@id": PERSON },
          hasPart: casesIn(lang).map(({ path, data }) => ({
            "@type": "WebPage",
            "@id": `${absoluteUrl(path)}#page`,
            url: absoluteUrl(path),
            name: data.title,
          })),
        },
      ];

  return { "@context": "https://schema.org", "@graph": [website, ...page, author(lang)] };
}
