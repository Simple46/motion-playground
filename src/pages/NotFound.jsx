import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Gamepad2 } from "lucide-react";

const digits = ["4", "0", "4"];

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-32 text-center">
      <div>
        <div className="flex justify-center gap-2 text-[28vw] leading-none font-bold tracking-tighter sm:text-[200px]">
          {digits.map((digit, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -18, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
              className={i === 1 ? "text-accent" : ""}
            >
              {digit}
            </motion.span>
          ))}
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          This page wandered off
        </h1>
        <p className="mx-auto mt-4 max-w-md text-paper/60">
          The link may be broken, or the page may have moved. Head back and keep
          exploring.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-ink"
          >
            <ArrowLeft size={16} /> Back to showcase
          </Link>
          <Link
            to="/offline"
            className="flex items-center gap-2 rounded-full border border-paper/20 px-6 py-3 transition-colors hover:border-accent"
          >
            <Gamepad2 size={16} /> Play a game
          </Link>
        </div>
      </div>
    </main>
  );
}
