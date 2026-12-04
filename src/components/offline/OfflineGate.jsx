/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RefreshCw, Wifi, WifiOff } from "lucide-react";
import OfflineGame from "./OfflineGame";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const WELCOME_BACK_MS = 2800;

export default function OfflineGate() {
  const { online, recheck } = useOnlineStatus();
  const { spring, tween } = useMotionTheme();

  const [dismissed, setDismissed] = useState(false);
  const [checking, setChecking] = useState(false);
  const [stillOffline, setStillOffline] = useState(false);
  const [welcomeBack, setWelcomeBack] = useState(false);
  const wasOffline = useRef(false);

  const showOverlay = !online && !dismissed;

  // when the connection returns: reset, and say so
  useEffect(() => {
    if (!online) {
      wasOffline.current = true;
      return undefined;
    }

    setDismissed(false);
    setStillOffline(false);

    if (!wasOffline.current) return undefined;
    wasOffline.current = false;
    setWelcomeBack(true);
    const id = setTimeout(() => setWelcomeBack(false), WELCOME_BACK_MS);
    return () => clearTimeout(id);
  }, [online]);

  // no page scroll behind the overlay
  useEffect(() => {
    if (!showOverlay) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [showOverlay]);

  const retry = async () => {
    setChecking(true);
    setStillOffline(false);
    const ok = await recheck();
    setChecking(false);
    if (!ok) setStillOffline(true);
  };

  return (
    <>
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            key="offline"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="offline-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={tween}
            className="fixed inset-0 z-[110] overflow-y-auto bg-ink"
          >
            <div className="mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center gap-8 px-6 py-12 text-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={spring}
                className="grid h-16 w-16 place-items-center rounded-full border border-accent/40 text-accent"
              >
                <WifiOff size={28} />
              </motion.div>

              <div>
                <h1
                  id="offline-title"
                  className="text-4xl font-bold tracking-tight sm:text-5xl"
                >
                  You're offline
                </h1>
                <p className="mx-auto mt-4 max-w-md text-paper/60">
                  No signal right now. Pages you have already opened still work, and here
                  is a game while you wait.
                </p>
              </div>

              <OfflineGame />

              <div className="flex flex-col items-center gap-3">
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={retry}
                    disabled={checking}
                    className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-ink disabled:opacity-60"
                  >
                    <RefreshCw size={16} className={checking ? "animate-spin" : ""} />
                    {checking ? "Checking" : "Try again"}
                  </button>
                  <button
                    onClick={() => setDismissed(true)}
                    className="rounded-full border border-paper/20 px-6 py-3 transition-colors hover:border-accent"
                  >
                    Keep exploring
                  </button>
                </div>
                {stillOffline && (
                  <p className="text-sm text-paper/60">Still no connection.</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {welcomeBack && (
          <motion.div
            key="back-online"
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={spring}
            className="fixed bottom-20 left-1/2 z-[110] flex -translate-x-1/2 items-center gap-2 rounded-full border border-accent/40 bg-ink px-5 py-3 text-sm font-bold"
          >
            <Wifi size={16} className="text-accent" /> Back online
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
