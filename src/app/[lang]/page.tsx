import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import ClosingRibbon from "@/components/ClosingRibbon";
import CopyEmail from "@/components/CopyEmail";
import Header from "@/components/Header";
import HeroRibbon from "@/components/HeroRibbon";
import MessageForm from "@/components/MessageForm";
import ProjectArt from "@/components/ProjectArt";
import { StripeLink } from "@/components/StripeTransition";
import StructuredData from "@/components/StructuredData";
import { getDictionary, isLang } from "@/lib/dictionaries";
import type { Dictionary, Project } from "@/lib/dictionaries/types";
import { formCopy, headerProps } from "@/lib/client-copy";
import { layerStyle } from "@/lib/layers";
import { pageMetadata } from "@/lib/seo";

const LAYERS = [0, 1, 2, 3, 4] as const;
/** A linha do tempo pula o azul-petróleo para não encostar dois tons próximos. */
const YEAR_COLORS = [0, 1, 2, 4];

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLang(lang)) notFound();
  return pageMetadata(getDictionary(lang));
}

export default async function Home(props: Props) {
  const { lang } = await props.params;
  if (!isLang(lang)) notFound();
  const dict = getDictionary(lang);
  const { person, abilities, projects, about, contact, ui } = dict;

  return (
    <>
      <StructuredData dict={dict} />
      <Header {...headerProps(dict)} />
      <main id="content">
        <div className="home-top">
          <HeroRibbon />
          <div className="hero" data-hero="">
            <h1>
              {person.nameLines[0]} <br />
              {person.nameLines[1]}
            </h1>
            <div className="hero-foot">
              <p>{person.sentence}</p>
              <div className="hero-links">
                <CopyEmail
                  email={person.email}
                  label={ui.copyEmail}
                  copiedLabel={ui.emailCopied}
                  showAddress
                />
                <a className="pill" href={person.cv} target="_blank" rel="noopener noreferrer">
                  {ui.resume}
                </a>
                <a className="plain" href={person.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a
                  className="plain"
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <section id="what" className="abilities" aria-label={dict.nav.what}>
            <ul data-abilities="">
              {abilities.map((ability) => (
                <li key={ability.title}>
                  <h2>{ability.title}</h2>
                  <p>{ability.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section id="projects" className="projects" aria-label={dict.nav.projects}>
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} dict={dict} />
          ))}
        </section>

        <Systems dict={dict} />

        <section id="about" className="about">
          <h2>{about.title}</h2>
          <div className="about-intro">
            <p>{about.text}</p>
            <Image
              src={person.avatar}
              alt={person.name}
              width={512}
              height={512}
              sizes="(max-width: 700px) 60vw, 22vw"
            />
          </div>
          <ol className="years">
            {about.years.map(({ year, text }, i) => (
              <li key={year} style={{ "--c": `var(--c${YEAR_COLORS[i]})` } as CSSProperties}>
                <h3>{year}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer id="contact" className="contact">
        <h2>{contact.title}</h2>
        <CopyEmail
          email={person.email}
          label={ui.copyEmail}
          copiedLabel={ui.emailCopied}
          className="btn-large"
        />
        <MessageForm copy={formCopy(ui)} />
        <ClosingRibbon />
        <nav className="contact-links" aria-label={dict.nav.contact}>
          <a href={person.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={person.cv} target="_blank" rel="noopener noreferrer">
            {ui.resume}
          </a>
        </nav>
      </footer>
    </>
  );
}

function ProjectRow({ project, dict }: { project: Project; dict: Dictionary }) {
  const { ui, lang } = dict;
  return (
    <article id={project.slug} className="project">
      <ProjectArt id={project.id} layers={project.layers.map((layer) => layer.index)} />
      <div>
        <h2>
          {project.titleLines.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <p>{project.summary}</p>
        <p className="soft">{project.stack}</p>
        <div className="project-actions">
          <StripeLink
            className="pill"
            href={`/${lang}/${project.slug}`}
            aria-label={`${ui.openCase}, ${project.title}`}
          >
            {ui.openCase}
          </StripeLink>
          {project.liveUrl && (
            <a className="plain" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              {ui.play}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Systems({ dict }: { dict: Dictionary }) {
  const { projects, layerNames, ui, lang } = dict;
  return (
    <section className="systems">
      <h2>{ui.systemsTitle}</h2>
      <div className="systems-head" aria-hidden="true">
        <span />
        {layerNames.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <ul>
        {projects.map((project) => {
          const used = new Map(project.layers.map((layer) => [layer.index as number, layer]));
          return (
            <li key={project.id}>
              <h3>
                <StripeLink href={`/${lang}/${project.slug}`}>{project.title}</StripeLink>
              </h3>
              {LAYERS.map((index) => {
                const layer = used.get(index);
                if (!layer) return <span key={index} className="gap" aria-hidden="true" />;
                return (
                  <p
                    key={index}
                    className="cell"
                    data-first={!used.has(index - 1)}
                    data-last={!used.has(index + 1)}
                    style={layerStyle(index)}
                  >
                    <span className="cell-layer">{layerNames[index]}</span>
                    {layer.tech}
                  </p>
                );
              })}
            </li>
          );
        })}
      </ul>
      <p className="systems-also">{ui.systemsAlso}</p>
    </section>
  );
}
