import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Globe,
  Mail,
  Mic,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import Reveal from "../components/kit/Reveal";
import SpotlightCard from "../components/kit/SpotlightCard";
import MorphMenu from "../components/kit/MorphMenu";
import TextScramble from "../components/kit/TextScramble";

const menu = [
  { label: "Links" },
  { label: "Projects" },
  { label: "About" },
  { label: "Contact" },
];

const socials = [
  { icon: Mail, label: "Email" },
  { icon: Globe, label: "Website" },
  { icon: Sparkles, label: "Showreel" },
];

const links = [
  { icon: Globe, title: "Portfolio", note: "Selected work and case studies" },
  { icon: CalendarDays, title: "Book a call", note: "30 minutes, free, no pressure" },
  { icon: BookOpen, title: "Newsletter", note: "One useful idea every Friday" },
  { icon: Mic, title: "Latest podcast", note: "Episode 24: Designing in public" },
  { icon: ShoppingBag, title: "Shop", note: "Templates and UI kits" },
];

export default function LinkBioTemplate() {
  return (
    <div className="@container relative w-full overflow-hidden bg-ink text-paper">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-md px-5 pt-14 pb-12 @2xl:pt-20">
        {/* the menu drops down over the profile only */}
        <MorphMenu
          items={menu}
          overlayClassName="absolute inset-x-0 top-0 h-[520px] rounded-b-[2.5rem]"
        />

        {/* Profile */}
        <header className="flex flex-col items-center text-center">
          <div className="mb-5 grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-accent to-accent/30 text-3xl font-bold text-ink">
            YN
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            <TextScramble text="Your Name" />
          </h1>
          <p className="label mt-2">@yourhandle</p>
          <p className="mt-4 max-w-xs text-paper/70">
            Designer and developer building calm, fast interfaces. Sharing what I learn
            along the way.
          </p>

          <div className="mt-5 flex gap-3">
            {socials.map(({ icon: Icon, label }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-paper/15 transition-colors hover:border-accent hover:text-accent"
              >
                <Icon size={18} />
              </button>
            ))}
          </div>
        </header>

        {/* Featured */}
        <div className="mt-10">
          <Reveal delay={0.1}>
            <SpotlightCard className="p-5">
              <span className="label inline-block rounded-full border border-accent/40 px-3 py-1 !text-accent">
                Featured
              </span>
              <h2 className="mt-4 text-xl font-bold tracking-tight">
                Launch week: my new UI kit
              </h2>
              <p className="mt-1 text-sm text-paper/60">
                50 animated components. 20% off until Sunday.
              </p>
              <button
                type="button"
                className="mt-5 flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink"
              >
                Get it now <ArrowUpRight size={16} />
              </button>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Links (swap each button for an <a href="..."> in your project) */}
        <ul className="mt-4 space-y-3">
          {links.map(({ icon: Icon, title, note }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.06}>
                <SpotlightCard>
                  <button
                    type="button"
                    className="flex w-full items-center gap-4 p-4 text-left"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper/10 text-accent">
                      <Icon size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold">{title}</span>
                      <span className="block truncate text-sm text-paper/60">{note}</span>
                    </span>
                    <ArrowUpRight size={18} className="shrink-0 text-paper/40" />
                  </button>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="label mt-10 text-center">Made with Motion Playground</p>
      </div>
    </div>
  );
}
