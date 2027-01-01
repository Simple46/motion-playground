import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Check,
  Copy,
  ExternalLink,
  Eye,
  MessageCircle,
  PenLine,
  Share2,
  ShieldCheck,
} from "lucide-react";
import CardPlayer from "../cards/CardPlayer";
import ToggleRow from "../components/ui/ToggleRow";
import { Group, TextField } from "../studio/ui/Field";
import { LIMITS, OCCASION_IDS, cardLink, cleanCard } from "../cards/codec";
import { OCCASIONS, OCCASION_LIST, THEMES, blankCard } from "../cards/occasions";

const DRAFT = "mp-card-draft";

function loadDraft() {
  try {
    const raw = JSON.parse(localStorage.getItem(DRAFT));
    return raw && OCCASION_IDS.includes(raw.occasion) ? cleanCard(raw) : null;
  } catch {
    return null;
  }
}

// a link like /cards?occasion=eid opens that card, and a saved draft is brought back
function startCard(requested) {
  const draft = loadDraft();
  const occasion = OCCASION_IDS.includes(requested)
    ? requested
    : (draft?.occasion ?? "birthday");

  if (draft && draft.occasion === occasion) return { card: draft, edited: true };
  return { card: blankCard(occasion, draft), edited: false };
}

export default function CardMaker() {
  const [params] = useSearchParams();
  const [initial] = useState(() => startCard(params.get("occasion")));
  const [card, setCard] = useState(initial.card);
  const [edited, setEdited] = useState(initial.edited); // once you write your own message, we stop replacing it
  const [tab, setTab] = useState("write");
  const [copied, setCopied] = useState(false);
  const field = useRef(null);

  const def = OCCASIONS[card.occasion];
  const set = (patch) => setCard((c) => ({ ...c, ...patch }));

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT, JSON.stringify(card));
    } catch {
      // storage is blocked, so the draft lasts until the page closes
    }
  }, [card]);

  const pickOccasion = (id) =>
    setCard((c) => ({
      ...c,
      occasion: id,
      theme: edited ? c.theme : OCCASIONS[id].theme,
      message: edited ? c.message : OCCASIONS[id].samples[0],
    }));

  const ready = card.message.trim().length > 0;
  const url = useMemo(() => (ready ? cardLink(card) : ""), [card, ready]);
  const shown = {
    ...card,
    message: ready ? card.message : "Your message will appear here.",
  };

  const canShare = typeof navigator !== "undefined" && Boolean(navigator.share);
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(
    `${card.to.trim() ? `Hi ${card.to.trim()}, ` : ""}I made you a card. Open it here: ${url}`
  )}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      field.current?.select();
    }
  };

  const share = () =>
    navigator
      .share({ title: "A card for you", text: "I made you a card.", url })
      .catch(() => {});

  const action =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-8 max-w-2xl">
        <p className="label mb-4">
          <span className="text-accent">Cards</span> — Send a little joy
        </p>
        <h1 className="text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl md:text-7xl">
          Make a card
        </h1>
        <p className="mt-4 text-lg text-paper/60">
          Pick an occasion, write your message, and send the link. Your friend opens the
          card, watches it come alive, and reads what you wrote.
        </p>
      </header>

      <div className="mb-6 flex rounded-full border border-paper/15 p-1 lg:hidden">
        {[
          { id: "write", label: "Write", icon: PenLine },
          { id: "preview", label: "Preview", icon: Eye },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            aria-pressed={tab === id}
            className={`label flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 ${tab === id ? "bg-accent !text-ink" : ""}`}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div className={`${tab === "write" ? "block" : "hidden"} space-y-5 lg:block`}>
          <Group title="1. Choose a card">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {OCCASION_LIST.map((o) => {
                const Icon = o.icon;
                const active = card.occasion === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => pickOccasion(o.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-3 rounded-2xl border p-3 text-left text-sm font-bold transition-colors ${
                      active
                        ? "border-accent text-accent"
                        : "border-paper/10 hover:border-paper/30"
                    }`}
                  >
                    <Icon size={18} /> {o.name}
                  </button>
                );
              })}
            </div>
          </Group>

          <Group title="2. Write it">
            <TextField
              label="Who is it for?"
              value={card.to}
              onChange={(to) => set({ to })}
              maxLength={LIMITS.to}
              placeholder="Eleha Alhaji"
              hint="Their name is shown on the cover and in the voice greeting."
            />
            <TextField
              label="Your message"
              value={card.message}
              onChange={(message) => {
                set({ message });
                setEdited(true);
              }}
              multiline
              rows={5}
              maxLength={LIMITS.message}
              hint={`${card.message.length} of ${LIMITS.message}. Write it the way you would say it.`}
            />
            <div>
              <p className="mb-2 text-sm font-bold">Need a start? Tap one:</p>
              <div className="flex flex-wrap gap-2">
                {def.samples.map((sample, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => set({ message: sample })}
                    className="label rounded-full border border-paper/15 px-4 py-2 transition-colors hover:border-accent hover:text-accent"
                  >
                    Sample {i + 1}
                  </button>
                ))}
              </div>
            </div>
            <TextField
              label="From"
              value={card.from}
              onChange={(from) => set({ from })}
              maxLength={LIMITS.from}
              placeholder="Alhaji"
            />
          </Group>

          <Group title="3. Make it yours">
            <div>
              <p className="mb-2 text-sm font-bold">Colour</p>
              <div className="flex flex-wrap gap-3">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => set({ theme: t.id })}
                    aria-label={t.name}
                    aria-pressed={card.theme === t.id}
                    style={{ background: t.color }}
                    className={`h-10 w-10 rounded-full border-2 transition-transform ${
                      card.theme === t.id
                        ? "scale-110 border-paper"
                        : "border-transparent"
                    }`}
                  />
                ))}
              </div>
            </div>
            <ToggleRow
              label="Say a greeting out loud"
              hint="When the card opens, the browser speaks the greeting with their name. It can be muted at any time."
              value={card.voice}
              onChange={(voice) => set({ voice })}
            />
          </Group>

          <Group title="4. Send it">
            <input
              ref={field}
              readOnly
              value={url}
              placeholder="Write a message to get your link"
              aria-label="Your card link"
              onFocus={(e) => e.target.select()}
              className="w-full rounded-xl border border-paper/15 bg-transparent px-4 py-3 text-sm text-paper/80"
            />
            <div className="flex flex-wrap gap-3">
              <a
                href={ready ? whatsapp : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!ready}
                className={`${action} bg-accent text-ink hover:opacity-90 ${ready ? "" : "pointer-events-none opacity-40"}`}
              >
                <MessageCircle size={16} /> Send on WhatsApp
              </a>
              <button
                type="button"
                onClick={copy}
                disabled={!ready}
                className={`${action} border border-paper/20 hover:border-accent hover:text-accent`}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
                {copied ? "Copied" : "Copy link"}
              </button>
              {canShare && (
                <button
                  type="button"
                  onClick={share}
                  disabled={!ready}
                  className={`${action} border border-paper/20 hover:border-accent hover:text-accent`}
                >
                  <Share2 size={16} /> Share
                </button>
              )}
              <a
                href={ready ? url : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!ready}
                className={`${action} border border-paper/20 hover:border-accent hover:text-accent ${ready ? "" : "pointer-events-none opacity-40"}`}
              >
                <ExternalLink size={16} /> Open card
              </a>
            </div>
            <p className="flex gap-2 text-xs text-paper/50">
              <ShieldCheck size={14} className="mt-0.5 shrink-0" />
              Your message lives inside the link. We never store it on a server. Anyone
              who has the link can read it, so keep private things out.
            </p>
          </Group>
        </div>

        <div
          className={`${tab === "preview" ? "block" : "hidden"} lg:sticky lg:top-28 lg:block`}
        >
          <div className="h-[34rem] overflow-hidden rounded-3xl border border-paper/10">
            <CardPlayer key={card.occasion} card={shown} mode="preview" cta={false} />
          </div>
          <p className="label mt-3 text-center">This is what your friend will see</p>
        </div>
      </div>
    </main>
  );
}
