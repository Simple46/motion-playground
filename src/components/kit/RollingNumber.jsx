import { motion } from "motion/react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function Digit({ digit, spring }) {
  return (
    <span aria-hidden className="relative inline-block h-[1em] overflow-hidden">
      <motion.span
        initial={{ y: "0%" }}
        animate={{ y: `${-digit * 10}%` }}
        transition={spring}
        className="flex flex-col"
      >
        {DIGITS.map((d) => (
          <span key={d} className="h-[1em] leading-[1em]">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

// minDigits: pad with leading zeros (2 gives 05 instead of 5)
export default function RollingNumber({
  value,
  prefix = "",
  minDigits = 1,
  className = "",
}) {
  const { spring } = useMotionTheme();
  const text = value.toLocaleString("en-US", { minimumIntegerDigits: minDigits });
  const chars = text.split("");

  return (
    <span
      aria-label={`${prefix}${text}`}
      className={`inline-flex items-center leading-none tabular-nums ${className}`}
    >
      {prefix && <span aria-hidden>{prefix}</span>}
      {chars.map((char, i) => {
        const key = chars.length - i; // counted from the right
        return /\d/.test(char) ? (
          <Digit key={key} digit={Number(char)} spring={spring} />
        ) : (
          <span key={key} aria-hidden>
            {char}
          </span>
        );
      })}
    </span>
  );
}
