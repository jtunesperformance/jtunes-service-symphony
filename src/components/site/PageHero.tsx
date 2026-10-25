import type { ReactNode } from "react";

export function PageHero({ code, eyebrow, title, children }: { code?: string; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="grid-lines border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <p className="eyebrow flex items-center gap-3">
          {code && <span className="text-primary">{code}</span>}
          <span className="h-px w-8 bg-primary" />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl text-4xl font-black uppercase leading-[0.95] md:text-6xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-7xl px-4 py-16 md:px-8 ${className}`}>{children}</section>;
}
