import { useEffect, useRef, useState } from "react";
import { BellRing, Lock, Rocket, Zap } from "lucide-react";
import Button from "../components/kit/Button";
import Reveal from "../components/kit/Reveal";
import Counter from "../components/kit/Counter";
import RollingNumber from "../components/kit/RollingNumber";
import SpotlightCard from "../components/kit/SpotlightCard";
import TextScramble from "../components/kit/TextScramble";
import CheckLoader from "../components/kit/CheckLoader";
import { Confetti, useConfetti } from "../components/kit/Confetti";

const DAY = 24 * 60 * 60 * 1000;
// Replace with your real launch date, e.g. new Date("2027-03-01T09:00:00").getTime()
const LAUNCH_AT = Date.now() + 30 * DAY;

const START_COUNT = 2847;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const taglines = [
  "Plan your week in seconds",
  "Share work without the chaos",
  "Keep every team in sync",
];

const stats = [
  { to: 1200, suffix: "+", label: "Beta testers" },
  { to: 48, suffix: "", label: "Countries" },
  { to: 96, suffix: "%", label: "Would recommend" },
];

const features = [
  {
    icon: Zap,
    title: "Instant sync",
    body: "Changes appear on every device in under a second.",
  },
  {
    icon: Lock,
    title: "Private by default",
    body: "Your work is encrypted and visible only to your team.",
  },
  {
    icon: BellRing,
    title: "Smart alerts",
    body: "Get pinged only when something truly needs you.",
  },
];

/* ---------- Countdown ---------- */
function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = Math.max(0, target - now);

  return {
    days: Math.floor(left / DAY),
    hours: Math.floor((left / 3600000) % 24),
    minutes: Math.floor((left / 60000) % 60),
    seconds: Math.floor((left / 1000) % 60),
  };
}

function Countdown() {
  const time = useCountdown(LAUNCH_AT);
  const units = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Min", time.minutes],
    ["Sec", time.seconds],
  ];

  return (
    <div className="mx-auto grid max-w-xl grid-cols-4 gap-2 @xl:gap-4">
      {units.map(([label, value]) => (
        <div
          key={label}
          className="rounded-2xl border border-paper/10 bg-paper/[0.03] py-4 text-center @xl:py-6"
        >
          <RollingNumber
            value={value}
            minDigits={2}
            className="text-3xl font-bold @xl:text-5xl"
          />
          <p className="label mt-2">{label}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Waitlist form ---------- */
function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done
  const [error, setError] = useState("");
  const [count, setCount] = useState(START_COUNT);
  const { bursts, fire } = useConfetti();
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const submit = (e) => {
    e.preventDefault();

    if (!EMAIL.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setStatus("loading");
    const form = e.currentTarget;

    // Replace this timeout with a real request to your API
    timer.current = setTimeout(() => {
      setStatus("done");
      setCount((c) => c + 1);
      fire(form);
    }, 1400);
  };

  return (
    <div className="mx-auto w-full max-w-md">
      {status === "done" ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-accent/40 bg-accent/5 p-6 text-center">
          <CheckLoader status="success" size={72} />
          <p className="text-xl font-bold">You're on the list!</p>
          <p className="text-sm text-paper/60">
            You are number{" "}
            <span className="font-mono font-bold text-accent">
              #{count.toLocaleString("en-US")}
            </span>
            . We will email you the moment the doors open.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-3 @md:flex-row">
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            id="waitlist-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            disabled={status === "loading"}
            aria-invalid={Boolean(error)}
            className="min-w-0 flex-1 rounded-full border border-paper/20 bg-transparent px-5 py-3 outline-none focus:border-accent"
          />
          <Button
            type="submit"
            disabled={status === "loading"}
            aria-busy={status === "loading"}
          >
            {status === "loading" ? "Joining..." : "Join waitlist"}
          </Button>
        </form>
      )}

      {error && (
        <p role="alert" className="mt-3 text-center text-sm text-red-400">
          {error}
        </p>
      )}

      <p className="mt-4 flex items-center justify-center gap-2 text-sm text-paper/60">
        <RollingNumber value={count} className="font-mono font-bold text-paper" /> people
        are already waiting
      </p>

      <Confetti bursts={bursts} />
    </div>
  );
}

/* ---------- Page ---------- */
export default function WaitlistTemplate() {
  const [tagIndex, setTagIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTagIndex((i) => (i + 1) % taglines.length), 3600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="@container relative w-full overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[130px]" />

      <header className="relative flex items-center justify-between px-6 py-5 @2xl:px-12">
        <p className="text-xl font-bold tracking-tight">
          Liftoff<span className="text-accent">.</span>
        </p>
        <p className="label flex items-center gap-2">
          <Rocket size={14} className="text-accent" /> Private beta
        </p>
      </header>

      {/* Hero */}
      <section className="relative px-6 pt-12 pb-10 text-center @2xl:px-12 @2xl:pt-20">
        <p className="label mb-6">Launching soon</p>
        <h1 className="mx-auto max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight @2xl:text-7xl">
          The calm way to run your <span className="text-accent">projects</span>
        </h1>
        <p className="mx-auto mt-6 min-h-[2rem] font-mono text-base text-accent @xl:text-xl">
          <TextScramble text={taglines[tagIndex]} />
        </p>
      </section>

      <section className="relative px-6 pb-12 @2xl:px-12">
        <Countdown />
      </section>

      <section className="relative px-6 pb-16 @2xl:px-12">
        <WaitlistForm />
      </section>

      {/* Stats */}
      <section className="relative grid grid-cols-3 gap-4 border-y border-paper/10 px-6 py-10 text-center @2xl:px-12">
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
      <section className="relative grid gap-4 px-6 py-16 @2xl:grid-cols-3 @2xl:px-12 @2xl:py-24">
        {features.map(({ icon: Icon, title, body }, i) => (
          <Reveal key={title} delay={i * 0.1}>
            <SpotlightCard className="h-full p-6">
              <Icon className="mb-8 text-accent" size={28} />
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-paper/60">{body}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </section>

      <footer className="relative border-t border-paper/10 px-6 py-8 @2xl:px-12">
        <p className="label">© 2027 Liftoff. All rights reserved.</p>
      </footer>
    </div>
  );
}
