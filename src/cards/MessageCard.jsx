/* eslint-disable react-hooks/immutability */
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { RotateCcw, Sparkles } from "lucide-react";

// The paper the message is written on. It is always light, so any colour stays easy to read.
export default function MessageCard({ card, def, accent, cta, demo, onReplay }) {
  const Icon = def.icon;
  const length = card.message.length;
  const size =
    length > 220
      ? "clamp(0.9rem,3.4cqw,1.05rem)"
      : length > 120
        ? "clamp(1rem,3.9cqw,1.2rem)"
        : "clamp(1.1rem,4.6cqw,1.45rem)";

  let word = 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 48, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ type: "spring", stiffness: 110, damping: 16 }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-4 overflow-y-auto p-4"
    >
      <article className="w-[min(92cqw,26rem)] shrink-0 rounded-3xl bg-[#fbf8f1] p-[clamp(1.25rem,6cqw,2rem)] text-[#1d1b16] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
        <div className="mb-4 flex items-center gap-3">
          <span
            style={{ background: accent }}
            className="grid h-10 w-10 place-items-center rounded-full text-[#111]"
          >
            <Icon size={20} />
          </span>
          <p className="font-mono text-[0.7rem] tracking-[0.3em] text-[#1d1b16]/60 uppercase">
            {def.title}
          </p>
        </div>

        {card.to && (
          <p className="mb-2 text-[clamp(1.2rem,5.4cqw,1.7rem)] leading-tight font-bold tracking-tight">
            Dear {card.to},
          </p>
        )}

        <p style={{ fontSize: size }} className="leading-[1.55] whitespace-pre-line">
          {card.message.split(/(\s+)/).map((token, i) => {
            if (/^\s+$/.test(token)) return token;
            word += 1;
            return (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + Math.min(word * 0.03, 1.6), duration: 0.4 }}
                className="inline-block"
              >
                {token}
              </motion.span>
            );
          })}
        </p>

        {card.from && (
          <>
            <span
              style={{ background: accent }}
              className="mt-5 block h-1 w-12 rounded-full"
            />
            <p className="mt-3 font-bold">— {card.from}</p>
          </>
        )}
      </article>

      {!demo && (
        <div className="flex shrink-0 flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-white/60"
          >
            <RotateCcw size={16} /> Replay
          </button>
          {cta && (
            <Link
              to={`/cards?occasion=${card.occasion}`}
              style={{ background: accent }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-[#111] transition-opacity hover:opacity-90"
            >
              <Sparkles size={16} /> Make your own card
            </Link>
          )}
        </div>
      )}
    </motion.div>
  );
}
