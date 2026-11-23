"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { CheckIcon } from "./icons";

const ToastCtx = createContext<(message: string) => void>(() => {});

export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback((m: string) => {
    setMessage(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 2200);
  }, []);

  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {message && (
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-border bg-text px-4 py-2 text-sm font-medium text-bg shadow-lg">
            <CheckIcon width={16} height={16} />
            {message}
          </div>
        )}
      </div>
    </ToastCtx.Provider>
  );
}
