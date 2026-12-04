import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import Button from "../components/kit/Button";
import Reveal from "../components/kit/Reveal";
import { useMotionTheme } from "../hooks/useMotionTheme";

const projects = [
  { name: "Atlas Dashboard", kind: "Web app" },
  { name: "Bloom Store", kind: "E-commerce" },
  { name: "Nova Banking", kind: "Mobile app" },
  { name: "Orbit Notes", kind: "Product design" },
];

const skills = ["React", "TypeScript", "Tailwind CSS", "Motion", "Node.js", "Figma"];

export default function PortfolioTemplate() {
  const { spring } = useMotionTheme();

  return (
    <div className="@container w-full bg-ink text-paper">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 @2xl:px-12">
        <p className="text-xl font-bold tracking-tight">Your Name</p>
        <p className="label flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Available for work
        </p>
      </header>

      {/* Hero */}
      <section className="px-6 py-16 @2xl:px-12 @2xl:py-28">
        <p className="label mb-6">Frontend developer</p>
        <h1 className="max-w-4xl text-5xl leading-[0.95] font-bold tracking-tighter @2xl:text-8xl">
          Designing and building for the <span className="text-accent">web.</span>
        </h1>
        <p className="mt-8 max-w-md text-lg text-paper/60">
          I turn ideas into fast, accessible and delightful interfaces.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button>View my work</Button>
          <Button variant="outline">Download CV</Button>
        </div>
      </section>

      {/* Projects */}
      <section className="px-6 pb-16 @2xl:px-12 @2xl:pb-24">
        <p className="label mb-6">Selected work</p>
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.08}>
            <div className="border-t border-paper/10 last:border-b">
              <motion.button
                type="button"
                whileHover={{ x: 8 }}
                transition={spring}
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
              >
                <span className="flex items-center gap-4 @2xl:gap-8">
                  <span className="font-mono text-sm text-paper/40">0{i + 1}</span>
                  <span className="text-2xl font-bold tracking-tight @2xl:text-4xl">
                    {project.name}
                  </span>
                </span>
                <span className="flex items-center gap-4">
                  <span className="label hidden @xl:block">{project.kind}</span>
                  <ArrowUpRight className="text-accent" size={24} />
                </span>
              </motion.button>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Skills */}
      <section className="px-6 pb-16 @2xl:px-12 @2xl:pb-24">
        <p className="label mb-6">Toolbox</p>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-paper/15 px-4 py-2 text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-paper/10 px-6 py-16 @2xl:px-12 @2xl:py-24">
        <p className="label mb-4">Let's talk</p>
        <button
          type="button"
          className="flex items-center gap-3 text-3xl font-bold tracking-tight transition-colors hover:text-accent @2xl:text-6xl"
        >
          <Mail size={36} className="shrink-0" /> hello@yourname.com
        </button>
      </section>
    </div>
  );
}
