"use client";

import { useId } from "react";

export function Field({ label, htmlFor, hint, children }: { label: string; htmlFor?: string; hint?: React.ReactNode; children: React.ReactNode }) {
  const cls = "text-sm font-medium text-text";
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        {htmlFor ? <label htmlFor={htmlFor} className={cls}>{label}</label> : <span className={cls}>{label}</span>}
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className = "",
}: {
  label: string;
  value: T;
  options: { id: T; label: React.ReactNode; title?: string }[];
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className={`flex gap-1 rounded-xl bg-surface-3 p-1 ${className}`}>
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            title={o.title}
            onClick={() => onChange(o.id)}
            className={`flex h-9 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-sm font-medium transition ${
              active ? "bg-surface text-text shadow-sm" : "text-muted hover:text-text"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Switch({
  checked,
  onChange,
  label,
  hint,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div className={`flex items-center justify-between gap-3 ${disabled ? "opacity-50" : ""}`}>
      <label htmlFor={id} className="min-w-0 cursor-pointer select-none">
        <span className="block text-sm text-text">{label}</span>
        {hint && <span className="block text-xs text-muted">{hint}</span>}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-accent" : "bg-border-strong"} disabled:cursor-not-allowed`}
      >
        <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
}

export function Chip({ active, onClick, children }: { active?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm transition ${
        active ? "border-accent bg-accent-soft font-medium text-accent" : "border-border bg-surface text-muted hover:border-border-strong hover:text-text"
      }`}
    >
      {children}
    </button>
  );
}

export function Button({
  onClick,
  label,
  children,
  variant = "secondary",
  iconOnly,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  iconOnly?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={iconOnly ? label : undefined}
      title={label}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-xl text-sm font-medium transition ${
        iconOnly ? "w-10" : "px-4"
      } ${variant === "primary" ? "btn-primary" : "border border-border bg-surface text-text hover:bg-surface-2"}`}
    >
      {children}
    </button>
  );
}

export const inputClass =
  "w-full rounded-xl border border-border bg-surface px-3 text-[15px] outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";
