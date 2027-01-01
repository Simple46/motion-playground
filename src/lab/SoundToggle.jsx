import { Volume2, VolumeX } from "lucide-react";
import { setMuted, useArcade } from "../arcade/store";
import { tone } from "../arcade/sound";
import { stopSpeaking } from "./celebrationSound";

// One switch for the whole site: the Lab and the Arcade share it
export default function SoundToggle() {
  const { muted } = useArcade();

  const toggle = (e) => {
    e.stopPropagation();

    if (muted) {
      setMuted(false);
      tone(784, 160, "triangle", 0.12); // a small chime, so you know it works
    } else {
      stopSpeaking();
      setMuted(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      onPointerDown={(e) => e.stopPropagation()}
      aria-pressed={!muted}
      aria-label={muted ? "Turn sound on" : "Turn sound off"}
      className="absolute top-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-paper/20 bg-ink/60 text-paper backdrop-blur transition-colors hover:border-accent hover:text-accent"
    >
      {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
    </button>
  );
}
