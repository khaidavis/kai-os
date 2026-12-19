import type { Metadata } from "next";
import Link from "next/link";
import { contactLinks, skills } from "@/lib/portfolio";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Kai — Selected Work",
  description:
    "Selected software projects, technical skills, and contact links for Kai, a computing student at UTech, Jamaica.",
  openGraph: {
    title: "Kai — Selected Work",
    description:
      "Selected software projects, technical skills, and contact links for Kai, a computing student at UTech, Jamaica.",
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-12 px-5 py-8 sm:px-8 sm:py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-line pb-4 font-mono text-sm font-semibold">
        <Link href="/" className="bg-gold px-3 py-2 text-[#111]">KAI OS</Link>
        <Link className="underline decoration-2 underline-offset-4" href="/">OPEN DESKTOP ↗</Link>
      </header>

      <section aria-labelledby="intro-title" className="max-w-3xl">
        <p className="mb-3 font-mono text-sm font-semibold tracking-wide">KAI DAVIS · SOFTWARE DEVELOPER · JAMAICA</p>
        <h1 id="intro-title" className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
          I build software that solves real problems.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">
          Computing student at UTech, Jamaica, focused on secure Java backends and the web interfaces built around them.
        </p>
      </section>

      <section aria-labelledby="projects-title">
        <h2 id="projects-title" className="mb-5 border-b-[3px] border-line pb-2 font-mono text-sm font-bold tracking-widest">PROJECTS</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.slug} className="flex flex-col border-[3px] border-line bg-panel p-5 shadow-[6px_6px_0_var(--shadow)]">
              <div className="mb-3 flex items-center justify-between gap-3 font-mono text-xs font-bold">
                <span>{project.status}</span>
                <a className="underline decoration-2 underline-offset-4" href={`/projects/${project.slug}`}>DETAILS ↗</a>
              </div>
              <h3 className="text-2xl font-black leading-tight">{project.name}</h3>
              <p className="mt-2 leading-relaxed">{project.summary}</p>
              <p className="mt-4 font-mono text-xs leading-relaxed">{project.stack.join(" · ")}</p>
              <div className="mt-auto flex flex-wrap gap-4 pt-5 font-mono text-sm font-bold">
                {project.liveUrl && <a className="underline decoration-2 underline-offset-4" href={project.liveUrl} target="_blank" rel="noopener noreferrer">LIVE DEMO ↗</a>}
                {project.codeUrl && <a className="underline decoration-2 underline-offset-4" href={project.codeUrl} target="_blank" rel="noopener noreferrer">SOURCE CODE ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="skills-title">
        <h2 id="skills-title" className="mb-5 border-b-[3px] border-line pb-2 font-mono text-sm font-bold tracking-widest">SKILLS</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {skills.map((skill) => (
            <li key={skill.area} className="border-l-[3px] border-line bg-panel px-4 py-3">
              <h3 className="font-mono text-xs font-bold tracking-widest">{skill.area}</h3>
              <p className="mt-1 font-semibold">{skill.mix}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer aria-labelledby="contact-title" className="border-t-[3px] border-line pt-5">
        <h2 id="contact-title" className="font-mono text-sm font-bold tracking-widest">CONTACT</h2>
        <p className="mt-2">Find me here:</p>
        <div className="mt-3 flex flex-wrap gap-4 font-mono font-bold">
          <a className="underline decoration-2 underline-offset-4" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            RESUME ↗
          </a>
          {contactLinks.map((contact) => (
            <a key={contact.label} className="underline decoration-2 underline-offset-4" href={contact.href} target="_blank" rel="noopener noreferrer">
              {contact.label.toUpperCase()} ↗
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}
