import { RefreshCw, WifiOff, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { registerSW } from "virtual:pwa-register";
import "../styles/status.css";

export function PwaStatus() {
  const [message, setMessage] = useState<"offline-ready" | "update-ready" | null>(null);
  const updateServiceWorker = useRef<ReturnType<typeof registerSW> | null>(null);

  useEffect(() => {
    updateServiceWorker.current = registerSW({
      immediate: true,
      onOfflineReady: () => setMessage("offline-ready"),
      onNeedRefresh: () => setMessage("update-ready"),
    });
  }, []);

  if (!message) return null;

  return (
    <aside className="pwa-toast" role="status">
      <div>
        {message === "offline-ready" ? (
          <WifiOff aria-hidden="true" size={18} />
        ) : (
          <RefreshCw aria-hidden="true" size={18} />
        )}
        <p>
          {message === "offline-ready"
            ? "This edition is ready to read offline."
            : "A fresh MoodBoard build is ready."}
        </p>
      </div>
      {message === "update-ready" && (
        <button type="button" onClick={() => void updateServiceWorker.current?.(true)}>
          Refresh
        </button>
      )}
      <button
        className="pwa-toast__close"
        type="button"
        onClick={() => setMessage(null)}
        aria-label="Dismiss notice"
      >
        <X aria-hidden="true" size={17} />
      </button>
    </aside>
  );
}

export function NetworkStatus() {
  const [online, setOnline] = useState(() => navigator.onLine);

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

  if (online) return null;
  return <LinkStatus />;
}

function LinkStatus() {
  return (
    <a className="network-status" href="/offline">
      <WifiOff aria-hidden="true" size={16} /> Offline · local edition available
    </a>
  );
}
