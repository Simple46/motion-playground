import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Award, Clock, Users } from "lucide-react";
import Button from "../components/kit/Button";
import Reveal from "../components/kit/Reveal";
import Counter from "../components/kit/Counter";
import RollingNumber from "../components/kit/RollingNumber";
import Accordion from "../components/kit/Accordion";
import Stepper from "../components/kit/Stepper";

const highlights = [
  { icon: Clock, label: "12 weeks" },
  { icon: Users, label: "Live classes" },
  { icon: Award, label: "Certificate" },
];

const plans = [
  {
    id: "full",
    label: "Pay in full",
    price: 150000,
    note: "Save ₦30,000 compared to instalments",
  },
  { id: "split", label: "3 instalments", price: 60000, note: "per month, for 3 months" },
];

const stats = [
  { to: 2400, suffix: "+", label: "Graduates" },
  { to: 92, suffix: "%", label: "Hired in 6 months" },
  { to: 35, suffix: "", label: "Expert mentors" },
];

const phases = [
  {
    label: "Learn",
    title: "Learn the fundamentals",
    text: "Short daily lessons and live Q and A, so nothing stays confusing for long.",
  },
  {
    label: "Build",
    title: "Build real projects",
    text: "Every week you ship something: a landing page, an app, an API.",
  },
  {
    label: "Ship",
    title: "Ship to the world",
    text: "Deploy your capstone and get code reviews from working engineers.",
  },
  {
    label: "Hired",
    title: "Get hired",
    text: "CV and portfolio reviews, mock interviews and introductions to hiring partners.",
  },
];

const modules = [
  {
    title: "Weeks 1 to 3: Foundations",
    body: "HTML and CSS, JavaScript basics, Git and GitHub, and building responsive layouts.",
  },
  {
    title: "Weeks 4 to 6: Frontend with React",
    body: "Components, state, routing, forms, and fetching data from real APIs.",
  },
  {
    title: "Weeks 7 to 9: Backend and databases",
    body: "Node.js, Express, PostgreSQL, authentication, and deploying an API.",
  },
  {
    title: "Weeks 10 to 12: Capstone and career",
    body: "Build and ship a full-stack project, then CV, portfolio and interview practice.",
  },
];

const reviews = [
  {
    name: "Amaka O.",
    role: "Frontend developer",
    quote: "I went from zero to my first job offer in five months.",
  },
  {
    name: "Tunde A.",
    role: "Full-stack developer",
    quote: "The weekly projects forced me to ship. That is what employers noticed.",
  },
  {
    name: "Zainab K.",
    role: "Junior engineer",
    quote: "Mentors answered in minutes. I never felt stuck for long.",
  },
];

const faqs = [
  {
    title: "Do I need prior experience?",
    body: "No. We start from the basics and move quickly, with extra support in the first three weeks.",
  },
  {
    title: "How much time do I need each week?",
    body: "About 10 to 15 hours: two live classes plus project work you can do any time.",
  },
  {
    title: "What if I miss a class?",
    body: "Every class is recorded, and mentors hold office hours twice a week.",
  },
];

function Heading({ label, title }) {
  return (
    <div className="mb-10 text-center @2xl:mb-14">
      <p className="label mb-3">{label}</p>
      <h2 className="text-3xl font-bold tracking-tight @2xl:text-5xl">{title}</h2>
    </div>
  );
}

/* ---------- Pricing ---------- */
function Pricing() {
  const [planId, setPlanId] = useState("full");
  const plan = plans.find((p) => p.id === planId);

  return (
    <div className="mx-auto mt-10 w-full max-w-md rounded-3xl border border-paper/10 bg-paper/[0.03] p-6 text-left">
      <div
        role="group"
        aria-label="Payment plan"
        className="flex rounded-full border border-paper/15 p-1"
      >
        {plans.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPlanId(p.id)}
            aria-pressed={planId === p.id}
            className={`label flex-1 rounded-full px-3 py-2.5 transition-colors ${
              planId === p.id ? "bg-accent !text-ink" : ""
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <RollingNumber
        value={plan.price}
        prefix="₦"
        className="mt-6 text-5xl font-bold text-accent"
      />
      <p className="mt-2 text-sm text-paper/60">{plan.note}</p>

      <div className="mt-6 flex">
        <Button>Reserve my seat</Button>
      </div>
    </div>
  );
}

/* ---------- Roadmap ---------- */
function Roadmap() {
  const [step, setStep] = useState(0);
  const phase = phases[step];
  const last = phases.length - 1;

  return (
    <div className="mx-auto max-w-2xl">
      <Stepper steps={phases.map((p) => p.label)} current={step} />

      <div className="mt-2 min-h-[130px] rounded-3xl border border-paper/10 p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={phase.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-2xl font-bold tracking-tight">{phase.title}</h3>
            <p className="mt-2 text-paper/60">{phase.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex justify-center gap-3">
        <Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))}>
          Back
        </Button>
        <Button onClick={() => setStep((s) => (s === last ? 0 : s + 1))}>
          {step === last ? "Start over" : "Next phase"}
        </Button>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function CourseTemplate() {
  return (
    <div className="@container w-full bg-ink text-paper">
      <header className="flex items-center justify-between px-6 py-5 @2xl:px-12">
        <p className="text-xl font-bold tracking-tight">
          Skillforge<span className="text-accent">.</span>
        </p>
        <Button variant="outline">Enrol now</Button>
      </header>

      {/* Hero */}
      <section className="px-6 pt-12 pb-16 text-center @2xl:px-12 @2xl:pt-20">
        <p className="label mb-6">Next cohort starts 3 March</p>
        <h1 className="mx-auto max-w-4xl text-4xl leading-[1.05] font-bold tracking-tight @2xl:text-7xl">
          Go from zero to <span className="text-accent">job-ready developer</span> in 12
          weeks
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-paper/60">
          Learn by building real projects with live classes, expert mentors and a
          community that keeps you moving.
        </p>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {highlights.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-paper/70">
              <Icon size={18} className="text-accent" /> {label}
            </li>
          ))}
        </ul>

        <Pricing />
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-4 border-y border-paper/10 px-6 py-10 text-center @2xl:px-12">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-mono text-2xl font-bold text-accent @2xl:text-4xl">
              <Counter to={s.to} suffix={s.suffix} />
            </p>
            <p className="label mt-1">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Roadmap */}
      <section className="px-6 py-16 @2xl:px-12 @2xl:py-24">
        <Heading label="Your path" title="From first lesson to first job" />
        <Roadmap />
      </section>

      {/* Curriculum */}
      <section className="mx-auto max-w-2xl px-6 pb-16 @2xl:pb-24">
        <Heading label="Curriculum" title="What you will learn" />
        <Accordion items={modules} />
      </section>

      {/* Reviews */}
      <section className="px-6 pb-16 @2xl:px-12 @2xl:pb-24">
        <Heading label="Graduates" title="Real stories" />
        <div className="grid gap-4 @2xl:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <figure className="h-full rounded-3xl border border-paper/10 bg-paper/[0.02] p-6">
                <blockquote className="text-lg leading-snug">{r.quote}</blockquote>
                <figcaption className="mt-6">
                  <p className="font-bold">{r.name}</p>
                  <p className="label mt-1">{r.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-2xl px-6 pb-16 @2xl:pb-24">
        <Heading label="FAQ" title="Questions, answered" />
        <Accordion items={faqs} />
      </section>

      {/* Call to action */}
      <section className="mx-6 mb-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-accent p-8 text-ink @2xl:mx-12 @2xl:flex-row @2xl:items-center @2xl:p-14">
        <h2 className="max-w-md text-3xl leading-tight font-bold tracking-tight @2xl:text-4xl">
          Your next career starts on 3 March.
        </h2>
        <button
          type="button"
          className="rounded-full bg-ink px-6 py-3 font-bold text-paper"
        >
          Reserve my seat
        </button>
      </section>

      <footer className="border-t border-paper/10 px-6 py-8 @2xl:px-12">
        <p className="label">© 2027 Skillforge. All rights reserved.</p>
      </footer>
    </div>
  );
}
