import fs from "node:fs";
import path from "node:path";
import { achievements, experience, moreProjects, projects, site } from "@/content/site";
import { achievementExtras } from "@/content/pastel";
import { Nav } from "@/components/pastel/Nav";
import { Hero } from "@/components/pastel/Hero";
import { About, Research, Skills } from "@/components/pastel/Sections";
import { Heading } from "@/components/pastel/Heading";
import { ProjectShowcase } from "@/components/pastel/Projects";
import { Timeline } from "@/components/pastel/Timeline";
import { Collectibles } from "@/components/pastel/Collectibles";
import { Contact } from "@/components/pastel/Contact";
import { Guide } from "@/components/pastel/Guide";
import { CursorSparkles } from "@/components/pastel/CursorSparkles";

function resolveResume(): string | null {
  if (!site.resumeFile) return null;
  return fs.existsSync(path.join(process.cwd(), "public", site.resumeFile)) ? `/${site.resumeFile}` : null;
}

export default function PastelPage() {
  const resume = resolveResume();
  return (
    <>
      <div aria-hidden className="dream-bg fixed inset-0 -z-10" />
      <Nav resume={resume} />
      <main id="main">
        <Hero />
        <About />
        <Skills />

        <section id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <Heading
              id="projects"
              kicker="My little creations"
              title={
                <>
                  From intelligent systems to <span className="italic text-violet">real products</span>.
                </>
              }
              intro="AI research, full-stack products and mobile — each built end to end. Open any card for the engineering details."
              starColor="#8CC8FF"
            />
            <ProjectShowcase projects={projects} more={moreProjects} github={site.github} />
          </div>
        </section>

        <Research />

        <section id="experience" aria-labelledby="experience-title" className="relative py-24 md:py-32">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <Heading
              id="experience"
              kicker="Where I've worked"
              title={
                <>
                  Building with <span className="italic text-rose">real teams</span>.
                </>
              }
              starColor="#7FD3A2"
            />
            <Timeline items={experience} />
          </div>
        </section>

        <section id="achievements" aria-labelledby="achievements-title" className="relative py-24 md:py-32">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <Heading
              id="achievements"
              kicker="Achievements & certifications"
              title={
                <>
                  Milestones <span className="italic text-violet">along the way</span>.
                </>
              }
              intro="Tap a card to flip it over."
              starColor="#F5C84C"
            />
            <Collectibles items={achievements} extras={achievementExtras} />
          </div>
        </section>

        <Contact resume={resume} />
      </main>
      <Guide />
      <CursorSparkles />
    </>
  );
}
