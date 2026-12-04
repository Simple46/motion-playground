import { useCallback, useEffect, useState } from "react";

const PING_URL = "/robots.txt";

export function useOnlineStatus() {
  const [online, setOnline] = useState(() =>
    typeof navigator === "undefined" ? true : navigator.onLine
  );

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);

    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);

    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  // A real request, because the browser's flag is sometimes wrong
  const recheck = useCallback(async () => {
    try {
      const res = await fetch(`${PING_URL}?ping=${Date.now()}`, { cache: "no-store" });
      setOnline(res.ok);
      return res.ok;
    } catch {
      setOnline(false);
      return false;
    }
  }, []);

  return { online, recheck };
}
