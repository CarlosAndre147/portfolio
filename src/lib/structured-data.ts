import { technologies } from "./content";
import type { Dictionary, Project } from "./dictionaries/types";
import { lastModified } from "./modified";
import { absoluteUrl, pagePath, shareImage } from "./seo";

const PERSON = absoluteUrl("/#person");
const WEBSITE = absoluteUrl("/#website");

const pageId = (dict: Dictionary, project?: Project) =>
  `${absoluteUrl(pagePath(dict.lang, project))}#page`;

function person({ person, projects, lang }: Dictionary) {
  return {
    "@type": "Person",
    "@id": PERSON,
    name: person.name,
    alternateName: person.nameLines[0],
    jobTitle: person.jobTitle,
    description: person.sentence,
    url: absoluteUrl(pagePath(lang)),
    image: { "@type": "ImageObject", url: absoluteUrl(person.avatar), width: 512, height: 512 },
    email: person.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: person.place.split(",")[0],
      addressCountry: person.country,
    },
    knowsAbout: technologies(projects),
    sameAs: [person.github, person.linkedin],
  };
}

const website = ({ person }: Dictionary) => ({
  "@type": "WebSite",
  "@id": WEBSITE,
  url: absoluteUrl("/"),
  name: person.name,
  alternateName: person.nameLines[0],
  inLanguage: ["pt-BR", "en"],
  publisher: { "@id": PERSON },
});

/** Structured data of a page, in a single graph with everything linked by @id. */
export function structuredData(dict: Dictionary, project?: Project) {
  const { meta, htmlLang, projects } = dict;
  const url = absoluteUrl(pagePath(dict.lang, project));
  const common = {
    "@id": pageId(dict, project),
    url,
    inLanguage: htmlLang,
    isPartOf: { "@id": WEBSITE },
    dateModified: lastModified(dict, project),
  };

  const page = project
    ? [
        {
          "@type": "WebPage",
          ...common,
          name: project.title,
          description: project.summary,
          primaryImageOfPage: { "@type": "ImageObject", url: shareImage(dict.lang, project) },
          breadcrumb: { "@id": `${url}#breadcrumb` },
          mainEntity: { "@id": `${url}#article` },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: dict.person.name,
              item: absoluteUrl(pagePath(dict.lang)),
            },
            { "@type": "ListItem", position: 2, name: project.title, item: url },
          ],
        },
        {
          "@type": "Article",
          "@id": `${url}#article`,
          headline: project.title,
          description: project.summary,
          image: shareImage(dict.lang, project),
          inLanguage: htmlLang,
          dateModified: lastModified(dict, project),
          author: { "@id": PERSON },
          mainEntityOfPage: { "@id": pageId(dict, project) },
          mentions: technologies([project]).map((name) => ({ "@type": "Thing", name })),
          ...(project.liveUrl && {
            about: {
              "@type": "VideoGame",
              name: project.title,
              description: project.summary,
              url: project.liveUrl,
              author: { "@id": PERSON },
            },
          }),
        },
      ]
    : [
        {
          "@type": "ProfilePage",
          ...common,
          name: meta.title,
          description: meta.description,
          mainEntity: { "@id": PERSON },
          hasPart: projects.map((item) => ({
            "@type": "WebPage",
            "@id": pageId(dict, item),
            url: absoluteUrl(pagePath(dict.lang, item)),
            name: item.title,
          })),
        },
      ];

  return { "@context": "https://schema.org", "@graph": [website(dict), ...page, person(dict)] };
}
