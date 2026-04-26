import dynamic from "next/dynamic";
import Navbar from "@/components/ui/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Footer from "@/components/ui/Footer";
import { getDictionary } from "@/lib/dictionaries";

function SectionSkeleton({
  className,
  lines = 3,
}: {
  className?: string;
  lines?: number;
}) {
  return (
    <section className={className}>
      <div className="max-w-6xl mx-auto px-6 md:px-12 animate-pulse">
        <div className="h-8 w-48 rounded bg-[var(--surface)] mb-8" />
        <div className="space-y-3">
          {Array.from({ length: lines }).map((_, idx) => (
            <div
              key={idx}
              className="h-4 rounded bg-[var(--surface)]"
              style={{ width: `${100 - idx * 8}%` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const Projects = dynamic(() => import("@/components/sections/Projects"), {
  loading: () => (
    <SectionSkeleton
      className="py-20 md:py-32 border-t border-[var(--border-color)] bg-[var(--surface)]/30"
      lines={4}
    />
  ),
});

const Experience = dynamic(() => import("@/components/sections/Experience"), {
  loading: () => (
    <SectionSkeleton
      className="py-20 md:py-32 border-t border-[var(--border-color)] bg-[var(--background)]"
      lines={5}
    />
  ),
});

const Contact = dynamic(() => import("@/components/sections/Contact"), {
  loading: () => (
    <SectionSkeleton
      className="py-20 md:py-32 border-t border-[var(--border-color)] bg-[var(--background)]"
      lines={4}
    />
  ),
});

export default async function Home(props: { params: Promise<{ lang: string }> }) {
  const params = await props.params;
  const dict = getDictionary(params.lang);

  return (
    <>
      <ScrollProgress />
      <Navbar
        navItems={dict.navItems}
        personalInfo={{ firstName: dict.personalInfo.firstName }}
        lang={params.lang}
      />
      <main>
        <Hero dict={dict} />
        <About dict={dict} />
        <Skills dict={dict} />
        <Projects dict={dict} />
        <Experience dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
