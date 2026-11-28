// Shared building blocks for the /alphabet section.
// Design direction, written using the unslop method by Damir Sokolovsky
// (https://github.com/heydamir/unslop, CC BY 4.0):
//   Product   — phonics and spelling courses for children 3–8, used with a parent or tutor
//   Character — patient, printed, hands-on
//   World     — exercise books, letter tiles, reading aloud side by side
//   Moments   — a word lighting up sound by sound; reading text set large on ruled lines
//   Signature — faint exercise-book rules, only under text a child reads
// Chrome stays neutral; amber (the Zest brand colour) marks the primary action and the
// active sound tile only.

import { Link, useRouterState } from "@tanstack/react-router";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { ArrowLeft, Check, Star, Volume2, X } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { cn } from "@/lib/utils";
import { segment, isMagicE } from "@/lib/alphabet/phonics-data";
import { speak } from "@/lib/alphabet/client";

export const FONT_LINKS = [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous" as const,
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Andika&display=swap",
  },
];

export function alphabetHead(title: string, description?: string) {
  return {
    meta: [
      { title: `${title} | Zest Phonics` },
      ...(description ? [{ name: "description", content: description }] : []),
    ],
    links: FONT_LINKS,
  };
}

const SECTION_NAV = [
  { to: "/alphabet", label: "Overview", exact: true },
  { to: "/alphabet/phonics", label: "Phonics" },
  { to: "/alphabet/blending", label: "Blending" },
  { to: "/alphabet/sentences", label: "Sentences" },
  { to: "/alphabet/spelling", label: "Spelling" },
  { to: "/alphabet/fluency", label: "Fluency" },
  { to: "/alphabet/flashcards", label: "Flashcards" },
  { to: "/alphabet/word-bank", label: "Word bank" },
  { to: "/alphabet/awareness", label: "Listening" },
] as const;

export function AlphabetShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <SiteShell>
      <div className="border-b border-foreground/10 bg-background">
        <nav
          aria-label="Phonics courses"
          className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none]"
        >
          {SECTION_NAV.map((item) => {
            const active =
              "exact" in item
                ? path === item.to || path === `${item.to}/`
                : path.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "shrink-0 rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "bg-secondary text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_10%,transparent)]"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-8">{children}</div>
    </SiteShell>
  );
}

export function PageHeader({
  title,
  description,
  back,
  meta,
  actions,
}: {
  title: string;
  description?: ReactNode;
  back?: { to: string; label: string; params?: Record<string, string> };
  meta?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-8">
      {back && (
        <Link
          to={back.to}
          params={back.params}
          className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          {back.label}
        </Link>
      )}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-medium tracking-tight md:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="mt-2 text-muted-foreground">{description}</p>
          )}
          {meta && (
            <div className="mt-3 font-mono text-xs text-muted-foreground tabular-nums">
              {meta}
            </div>
          )}
        </div>
        {actions && <div className="flex shrink-0 gap-2">{actions}</div>}
      </div>
    </header>
  );
}

type Variant = "primary" | "quiet" | "ghost";
type Size = "sm" | "md" | "lg" | "icon";
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function btnClass(
  variant: Variant = "quiet",
  size: Size = "md",
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0",
    variant === "primary" &&
      "bg-primary text-primary-foreground hover:bg-primary/90",
    variant === "quiet" &&
      "border border-foreground/15 bg-card text-foreground hover:bg-secondary",
    variant === "ghost" &&
      "text-muted-foreground hover:bg-secondary hover:text-foreground",
    size === "sm" && "h-8 px-3",
    size === "md" && "h-10 px-4",
    size === "lg" && "h-12 px-5 text-base",
    size === "icon" && "h-10 w-10",
    className,
  );
}

export const Btn = forwardRef<HTMLButtonElement, BtnProps>(function Btn(
  { variant = "quiet", size = "md", className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={btnClass(variant, size, className)}
      {...props}
    />
  );
});

export function SpeakButton({
  text,
  label,
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  return (
    <Btn
      size={label ? "md" : "icon"}
      className={className}
      onClick={(e) => {
        e.stopPropagation();
        speak(text);
      }}
      aria-label={`Hear ${text}`}
    >
      <Volume2 strokeWidth={1.5} />
      {label}
    </Btn>
  );
}

/** A word split into sound units. Multi-letter sounds sit on a shaded tile; a silent e is faded. */
export function WordUnits({
  word,
  active = -1,
  size = "lg",
}: {
  word: string;
  active?: number;
  size?: "md" | "lg" | "xl";
}) {
  const units = segment(word);
  const magic = isMagicE(word);
  return (
    <span
      className={cn(
        "font-reading inline-flex flex-wrap justify-center gap-1",
        size === "md" && "text-2xl",
        size === "lg" && "text-4xl md:text-5xl",
        size === "xl" && "text-5xl md:text-7xl",
      )}
    >
      {units.map((u, i) => {
        const silent = magic && i === units.length - 1;
        return (
          <span
            key={i}
            className={cn(
              "rounded-md px-1.5 transition-colors duration-150",
              i === active
                ? "bg-primary text-primary-foreground"
                : u.length > 1
                  ? "bg-secondary shadow-[inset_0_-2px_0_color-mix(in_oklab,var(--foreground)_12%,transparent)]"
                  : "",
              silent && "text-muted-foreground",
            )}
          >
            {u}
          </span>
        );
      })}
    </span>
  );
}

export function Stars({
  value,
  size = "sm",
}: {
  value: number;
  size?: "sm" | "lg";
}) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} of 3 stars`}>
      {[1, 2, 3].map((s) => (
        <Star
          key={s}
          strokeWidth={1.5}
          className={cn(
            size === "sm" ? "h-4 w-4" : "h-10 w-10",
            s <= value ? "fill-primary text-primary" : "text-foreground/20",
          )}
        />
      ))}
    </span>
  );
}

export function Meter({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn(
        "h-1.5 w-full overflow-hidden rounded-full bg-foreground/10",
        className,
      )}
    >
      <div
        className="h-full rounded-full bg-primary transition-[width] duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function Panel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-xl border border-foreground/10 bg-card p-5 md:p-8",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function StepHeading({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-medium">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

export function Stepper({
  steps,
  current,
  onSelect,
}: {
  steps: string[];
  current: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="mb-4">
      <nav
        aria-label="Lesson steps"
        className="flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none]"
      >
        {steps.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => onSelect(i)}
            aria-current={i === current ? "step" : undefined}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              i === current
                ? "bg-secondary text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_10%,transparent)]"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {i + 1}
            </span>
            {s}
          </button>
        ))}
      </nav>
      <Meter
        value={((current + 1) / steps.length) * 100}
        className="mt-2 h-1"
      />
    </div>
  );
}

/** Tile-style answer choice with correct/incorrect feedback. */
export function Choice({
  state,
  onClick,
  children,
  className,
}: {
  state: "idle" | "right" | "wrong" | "dim";
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative flex items-center justify-center gap-2 rounded-xl border p-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        state === "idle" &&
          "border-foreground/15 bg-card hover:border-foreground/30 hover:bg-secondary/60",
        state === "right" && "border-accent/60 bg-accent/10",
        state === "wrong" && "border-destructive/50 bg-destructive/10",
        state === "dim" && "border-foreground/10 opacity-50",
        className,
      )}
    >
      {state === "right" && (
        <Check
          className="absolute right-3 top-3 h-4 w-4 text-accent"
          strokeWidth={2}
        />
      )}
      {state === "wrong" && (
        <X
          className="absolute right-3 top-3 h-4 w-4 text-destructive"
          strokeWidth={2}
        />
      )}
      {children}
    </button>
  );
}

export function ResultPanel({
  score,
  total,
  stars,
  note,
  children,
}: {
  score: number;
  total: number;
  stars: number;
  note?: string;
  children?: ReactNode;
}) {
  return (
    <div className="py-6 text-center">
      <Stars value={stars} size="lg" />
      <h2 className="mt-4 text-2xl font-medium tabular-nums">
        {score} of {total} correct
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {note ?? "Stars saved on this device"}
      </p>
      {children && (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {children}
        </div>
      )}
    </div>
  );
}

export function Tip({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-foreground/10 bg-secondary/50 px-4 py-3 text-sm">
      <span className="text-muted-foreground">For grown-ups: </span>
      {children}
    </p>
  );
}

/** Link styled as a list row: one height, aligned columns. */
export function RowLink({
  to,
  params,
  index,
  title,
  detail,
  right,
}: {
  to: string;
  params?: Record<string, string>;
  index?: ReactNode;
  title: ReactNode;
  detail?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <Link
      to={to}
      params={params}
      className="flex min-h-16 items-center gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {index !== undefined && (
        <span className="w-8 shrink-0 text-right font-mono text-xs tabular-nums text-muted-foreground">
          {index}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate">{title}</span>
        {detail && (
          <span className="block truncate text-sm text-muted-foreground">
            {detail}
          </span>
        )}
      </span>
      {right && <span className="shrink-0">{right}</span>}
    </Link>
  );
}
