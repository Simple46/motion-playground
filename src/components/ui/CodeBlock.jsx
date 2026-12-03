import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

// groups: 1 comment, 2 string, 3 keyword, 4 JSX tag, 5 number
const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(import|from|export|default|function|const|let|return|if|new|async|await)\b|(<\/?[A-Za-z][\w.]*)|(\b\d+(?:\.\d+)?\b)/gm;

const STYLES = {
  1: "italic text-paper/40",
  2: "text-accent",
  3: "font-bold text-paper",
  4: "text-accent/70",
  5: "text-accent",
};

function highlight(code) {
  const parts = [];
  let last = 0;

  for (const match of code.matchAll(TOKEN)) {
    if (match.index > last) parts.push(code.slice(last, match.index));

    const group = [1, 2, 3, 4, 5].find((g) => match[g]);
    parts.push(
      <span key={match.index} className={STYLES[group]}>
        {match[0]}
      </span>
    );
    last = match.index + match[0].length;
  }

  parts.push(code.slice(last));
  return parts;
}

export default function CodeBlock({ code, filename }) {
  const [copied, setCopied] = useState(false);
  const highlighted = useMemo(() => highlight(code), [code]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-paper/10 bg-black/30">
      <div className="flex items-center justify-between border-b border-paper/10 px-4 py-2.5">
        <span className="label">{filename}</span>
        <button
          onClick={copy}
          className="label flex items-center gap-1.5 transition-colors hover:text-accent"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="max-h-[420px] overflow-auto p-4 font-mono text-xs leading-relaxed">
        <code>{highlighted}</code>
      </pre>
    </div>
  );
}
