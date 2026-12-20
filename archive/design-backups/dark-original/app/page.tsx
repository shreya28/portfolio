import fs from "node:fs";
import path from "node:path";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ExperienceSection } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Research } from "@/components/Research";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";

/** Resume buttons render only when the PDF actually exists — no dead links. */
function resolveResume(): string | null {
  if (!site.resumeFile) return null;
  const file = path.join(process.cwd(), "public", site.resumeFile);
  return fs.existsSync(file) ? `/${site.resumeFile}` : null;
}

export default function Home() {
  const resume = resolveResume();
  return (
    <>
      <Nav resume={resume} />
      <main id="main">
        <Hero resume={resume} />
        <About />
        <ExperienceSection />
        <Projects />
        <Skills />
        <Research />
        <Achievements />
        <Contact resume={resume} />
      </main>
      <Footer />
    </>
  );
}
