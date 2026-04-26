import dynamic from "next/dynamic";
import Navbar from "@/components/ui/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Footer from "@/components/ui/Footer";
import { getDictionary } from "@/lib/dictionaries";

const Projects = dynamic(() => import("@/components/sections/Projects"));
const Experience = dynamic(() => import("@/components/sections/Experience"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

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
