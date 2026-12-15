"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function DevDiagnostics() {
  // true only after hydration — proves JS is actually running on the device
  const ready = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    const add = (message: string) =>
      setErrors((prev) => (prev.includes(message) ? prev : [...prev, message]));

    const onError = (event: ErrorEvent) => {
      const target = event.target as HTMLElement | null;
      if (target instanceof HTMLElement) {
        const src = (target as HTMLScriptElement).src || (target as HTMLLinkElement).href;
        if (src) {
          add(`Resource failed to load: ${src}`);
          return;
        }
      }
      add(event.message || "Unknown error");
    };

    const onRejection = (event: PromiseRejectionEvent) =>
      add(`Unhandled rejection: ${String(event.reason)}`);

    window.addEventListener("error", onError, true);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError, true);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return (
    <div className="fixed bottom-2 left-2 z-[9999] flex max-w-[90vw] flex-col gap-1 text-[11px] leading-tight">
      {ready && errors.length === 0 && (
        <span className="rounded bg-green-600 px-2 py-1 font-mono text-white shadow">
          JS OK
        </span>
      )}
      {errors.map((error) => (
        <span
          key={error}
          className="rounded bg-red-600 px-2 py-1 font-mono text-white shadow"
        >
          {error}
        </span>
      ))}
    </div>
  );
}
