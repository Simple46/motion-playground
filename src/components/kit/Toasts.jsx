/* eslint-disable react-refresh/only-export-components */
import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, X } from "lucide-react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const LIFETIME_MS = 3000;

export function useToasts() {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((all) => all.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (message) => {
      const id = crypto.randomUUID();
      setToasts((all) => [...all, { id, message }]);
      setTimeout(() => dismiss(id), LIFETIME_MS);
    },
    [dismiss]
  );

  return { toasts, push, dismiss };
}

export function Toasts({ toasts, onDismiss }) {
  const { spring } = useMotionTheme();

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60 }}
            transition={spring}
            className="flex items-center gap-3 rounded-2xl border border-paper/15 bg-ink px-4 py-3"
          >
            <Check size={16} className="shrink-0 text-accent" />
            <p className="flex-1 text-sm">{toast.message}</p>
            <button
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss"
              className="text-paper/50 hover:text-accent"
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
