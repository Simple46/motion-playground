import { ArrowRight, Layers, ShieldCheck, Zap } from "lucide-react";
import Button from "../components/kit/Button";
import Reveal from "../components/kit/Reveal";
import Counter from "../components/kit/Counter";
import Accordion from "../components/kit/Accordion";

const links = ["Features", "Pricing", "Docs"];

const stats = [
  { to: 12000, suffix: "+", label: "Teams" },
  { to: 99, suffix: "%", label: "Uptime" },
  { to: 4, suffix: "x", label: "Faster launches" },
];

const features = [
  {
    icon: Zap,
    title: "Lightning fast",
    body: "Go from idea to live product in minutes with sensible defaults.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    body: "Encryption, roles and audit logs are built in, not bolted on.",
  },
  {
    icon: Layers,
    title: "Built to scale",
    body: "Start with one user and grow to millions without a rewrite.",
  },
];

const faqs = [
  {
    title: "Can I try it for free?",
    body: "Yes. The free plan has no time limit and needs no card.",
  },
  {
    title: "Can I switch plans later?",
    body: "Anytime. Upgrades apply instantly and downgrades at the next cycle.",
  },
  {
    title: "Do you offer support?",
    body: "Every plan includes email support, and paid plans get live chat.",
  },
];

export default function SaasTemplate() {
  return (
    <div className="@container w-full bg-ink text-paper">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 @2xl:px-12">
        <p className="text-xl font-bold tracking-tight">
          Launchpad<span className="text-accent">.</span>
        </p>
        <nav className="hidden items-center gap-8 @2xl:flex">
          {links.map((link) => (
            <button
              key={link}
              type="button"
              className="label transition-colors hover:text-accent"
            >
              {link}
            </button>
          ))}
        </nav>
        <Button variant="outline">Sign in</Button>
      </header>

      {/* Hero */}
      <section className="px-6 py-16 text-center @2xl:px-12 @2xl:py-28">
        <p className="label mb-6">New · Version 2.0 is live</p>
        <h1 className="mx-auto max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight @2xl:text-7xl">
          Launch your product <span className="text-accent">faster than ever</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-paper/60">
          Everything you need to design, build and ship, in one calm workspace.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 @md:flex-row">
          <Button>Start free</Button>
          <Button variant="outline">Book a demo</Button>
        </div>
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

      {/* Features */}
      <section className="grid gap-4 px-6 py-16 @2xl:grid-cols-3 @2xl:px-12 @2xl:py-24">
        {features.map(({ icon: Icon, title, body }, i) => (
          <Reveal key={title} delay={i * 0.1}>
            <div className="h-full rounded-3xl border border-paper/10 bg-paper/[0.02] p-6">
              <Icon className="mb-8 text-accent" size={28} />
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-paper/60">{body}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-2xl px-6 pb-16 @2xl:pb-24">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tight @2xl:text-4xl">
          Questions, answered
        </h2>
        <Accordion items={faqs} />
      </section>

      {/* Call to action */}
      <section className="mx-6 mb-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-accent p-8 text-ink @2xl:mx-12 @2xl:flex-row @2xl:items-center @2xl:p-14">
        <h2 className="max-w-md text-3xl leading-tight font-bold tracking-tight @2xl:text-4xl">
          Ready to build something great?
        </h2>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-bold text-paper"
        >
          Get started <ArrowRight size={18} />
        </button>
      </section>

      <footer className="border-t border-paper/10 px-6 py-8 @2xl:px-12">
        <p className="label">© 2027 Launchpad. All rights reserved.</p>
      </footer>
    </div>
  );
}
