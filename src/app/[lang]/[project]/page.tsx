import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import ProjectArt from "@/components/ProjectArt";
import { StripeLink } from "@/components/StripeTransition";
import StructuredData from "@/components/StructuredData";
import { headerProps } from "@/lib/client-copy";
import { getDictionary, isLang } from "@/lib/dictionaries";
import { layerStyle } from "@/lib/layers";
import { pageMetadata, supportedLanguages } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; project: string }> };

export function generateStaticParams() {
  return supportedLanguages.flatMap((lang) =>
    getDictionary(lang).projects.map(({ slug }) => ({ lang, project: slug })),
  );
}

async function load(props: Props) {
  const { lang, project: slug } = await props.params;
  if (!isLang(lang)) notFound();
  const dict = getDictionary(lang);
  const index = dict.projects.findIndex((project) => project.slug === slug);
  if (index < 0) notFound();
  return {
    dict,
    project: dict.projects[index],
    next: dict.projects[(index + 1) % dict.projects.length],
  };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { dict, project } = await load(props);
  return pageMetadata(dict, project);
}

export default async function ProjectPage(props: Props) {
  const { dict, project, next } = await load(props);
  const { ui, lang, layerNames } = dict;

  return (
    <>
      <StructuredData dict={dict} project={project} />
      <Header {...headerProps(dict)} backHref={`/${lang}#${project.slug}`} />
      <main id="content" className="case">
        <div className="case-top">
          <div>
            <h1>
              {project.titleLines.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </h1>
            <p>{project.context}</p>
            <p className="soft">{project.stack}</p>
            {project.liveUrl && (
              <a className="pill" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                {ui.play}
              </a>
            )}
          </div>
          <ProjectArt id={project.id} layers={project.layers.map((layer) => layer.index)} />
        </div>

        <ul className="case-layers">
          {project.layers.map((layer) => (
            <li key={layer.index} style={layerStyle(layer.index)}>
              <h2>{layerNames[layer.index]}</h2>
              <p className="case-tech">{layer.tech}</p>
              <p>{layer.text}</p>
            </li>
          ))}
        </ul>

        <div className="case-notes">
          {[...project.decisions, { title: ui.today, text: project.today }].map((note) => (
            <section key={note.title}>
              <h2>{note.title}</h2>
              <p>{note.text}</p>
            </section>
          ))}
        </div>

        <StripeLink className="case-next" href={`/${lang}/${next.slug}`}>
          <small>{ui.nextProject}</small>
          <span>{next.title}</span>
        </StripeLink>
      </main>
    </>
  );
}
