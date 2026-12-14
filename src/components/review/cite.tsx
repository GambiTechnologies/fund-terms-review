import type { ReactNode } from "react";

/** Public web source: opens in a new tab. */
export function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary underline decoration-primary/40 hover:decoration-primary"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Project repository document: cited by description only, no link. */
export function Doc({ children }: { children: ReactNode }) {
  return <span className="italic text-muted-foreground">{children} (project repository)</span>;
}

/** Hugging Face artifact that is currently private: named, not linked or fetched. */
export function Priv({ name, rev, children }: { name: string; rev: string; children: ReactNode }) {
  return (
    <span>
      {children}:{" "}
      <code className="break-all text-xs">
        {name}@{rev}
      </code>{" "}
      <span className="rounded-xs border border-destructive/50 px-1 text-[0.7rem] uppercase tracking-wider text-destructive">
        private
      </span>
    </span>
  );
}

export function Sources({ children }: { children: ReactNode }) {
  return (
    <p className="mb-6 mt-3 border-t border-border pt-2 text-sm leading-relaxed [&>*:not(:last-child)]:after:content-['_·_']">
      {children}
    </p>
  );
}
