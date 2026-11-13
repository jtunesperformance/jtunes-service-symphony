import type { ReactNode } from "react";

export function PageHero({
  code,
  eyebrow,
  title,
  children,
}: {
  code?: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-graphite">
      <div className="absolute inset-y-0 right-0 w-1/3 border-l border-border" aria-hidden="true" />
      <div className="reveal-in relative mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <p className="eyebrow flex items-center gap-3">
          {code && <span className="text-primary">{code}</span>}
          <span className="h-px w-8 bg-primary" />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl break-words text-4xl font-black uppercase leading-[1.05] md:text-6xl">
          {title}
        </h1>
        {children && (
          <div className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`mx-auto max-w-7xl px-5 py-14 md:px-8 ${className}`}>{children}</section>
  );
}
