import { CalendarDays, Check, MapPin } from "lucide-react";
import Button from "../components/kit/Button";
import Reveal from "../components/kit/Reveal";
import Tabs from "../components/kit/Tabs";

const lineup = [
  { name: "Nova Kane", slot: "Day 1 · 9 PM" },
  { name: "The Lagos Echo", slot: "Day 1 · 7 PM" },
  { name: "Mira Sol", slot: "Day 2 · 9 PM" },
  { name: "DJ Ember", slot: "Day 2 · 11 PM" },
  { name: "Kofi Waves", slot: "Day 3 · 8 PM" },
  { name: "Aria Bloom", slot: "Day 3 · 10 PM" },
];

const schedule = [
  { id: "d1", label: "Day 1", content: "Doors 4 PM · Opening set 6 PM · Headliner 9 PM" },
  {
    id: "d2",
    label: "Day 2",
    content: "Food market 2 PM · Live bands 6 PM · Headliner 9 PM",
  },
  {
    id: "d3",
    label: "Day 3",
    content: "Sunset session 5 PM · Finale 8 PM · Fireworks 11 PM",
  },
];

const tickets = [
  { name: "Regular", price: "₦15,000", perks: ["General entry", "All 3 days"] },
  {
    name: "VIP",
    price: "₦35,000",
    perks: ["Front-section access", "Free drinks", "Fast entry"],
    featured: true,
  },
  {
    name: "Backstage",
    price: "₦90,000",
    perks: ["Meet the artists", "Private lounge", "Merch pack"],
  },
];

export default function EventTemplate() {
  return (
    <div className="@container w-full bg-ink text-paper">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-20 text-center @2xl:px-12 @2xl:py-32">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
        <p className="label relative mb-6">Live music festival</p>
        <h1 className="relative text-6xl leading-[0.9] font-bold tracking-tighter uppercase @2xl:text-9xl">
          Pulse <span className="text-accent">Fest</span>
        </h1>
        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 text-paper/70 @xl:flex-row @xl:gap-8">
          <span className="flex items-center gap-2">
            <CalendarDays size={18} className="text-accent" /> 14 to 16 August 2027
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={18} className="text-accent" /> Lagos, Nigeria
          </span>
        </div>
        <div className="relative mt-10">
          <Button>Get tickets</Button>
        </div>
      </section>

      {/* Lineup */}
      <section className="px-6 pb-16 @2xl:px-12 @2xl:pb-24">
        <h2 className="mb-8 text-3xl font-bold tracking-tight @2xl:text-5xl">
          The lineup
        </h2>
        <div className="grid grid-cols-2 gap-3 @2xl:grid-cols-3">
          {lineup.map((artist, i) => (
            <Reveal key={artist.name} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-paper/10 bg-paper/[0.02] p-5 @2xl:p-6">
                <p className="text-lg leading-tight font-bold @2xl:text-2xl">
                  {artist.name}
                </p>
                <p className="label mt-3">{artist.slot}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Schedule */}
      <section className="mx-auto max-w-2xl px-6 pb-16 @2xl:pb-24">
        <h2 className="mb-8 text-3xl font-bold tracking-tight @2xl:text-5xl">Schedule</h2>
        <Tabs tabs={schedule} />
      </section>

      {/* Tickets */}
      <section className="px-6 pb-20 @2xl:px-12 @2xl:pb-28">
        <h2 className="mb-8 text-3xl font-bold tracking-tight @2xl:text-5xl">Tickets</h2>
        <div className="grid gap-4 @2xl:grid-cols-3">
          {tickets.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.1}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-6 ${
                  tier.featured ? "border-accent bg-accent/5" : "border-paper/10"
                }`}
              >
                <p className="label">{tier.name}</p>
                <p className="mt-3 font-mono text-4xl font-bold">{tier.price}</p>
                <ul className="my-6 flex-1 space-y-3">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-paper/70">
                      <Check size={16} className="text-accent" /> {perk}
                    </li>
                  ))}
                </ul>
                <Button variant={tier.featured ? "primary" : "outline"}>
                  Choose {tier.name}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <footer className="border-t border-paper/10 px-6 py-8 @2xl:px-12">
        <p className="label">© 2027 Pulse Fest. See you there.</p>
      </footer>
    </div>
  );
}
