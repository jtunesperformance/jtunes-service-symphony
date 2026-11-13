import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/jtunes-logo.png.asset.json";
import { CATEGORIES } from "@/data/services";
import { Button } from "@/components/ui/button";

const MAIN = [
  { to: "/vehicle-guide", label: "Vehicle guide" },
  { to: "/learn", label: "Learn" },
  { to: "/performance-lab", label: "Performance Lab" },
  { to: "/compatibility", label: "Compatibility" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [services, setServices] = useState(false);
  const close = () => {
    setOpen(false);
    setServices(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl navigation-shadow">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 md:px-8">
        <Link
          to="/"
          onClick={close}
          className="flex items-center"
          aria-label="JTunes Western Sydney home"
        >
          <img
            src={logo.url}
            alt="JTunes Western Sydney"
            className="h-16 w-24 object-contain"
            width={180}
            height={120}
          />
        </Link>

        <nav
          className="hidden items-center gap-5 text-xs font-bold uppercase lg:flex"
          aria-label="Main"
        >
          <div className="relative">
            <Button
              variant="ghost"
              type="button"
              onClick={() => setServices((v) => !v)}
              aria-expanded={services}
              className="h-auto gap-1 p-0 text-xs font-bold uppercase text-muted-foreground hover:bg-transparent hover:text-foreground"
            >
              Services <ChevronDown className="h-4 w-4" />
            </Button>
            {services && (
              <div className="absolute left-0 top-9 w-[420px] border border-border bg-card p-2 shadow-2xl">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    to={c.path}
                    onClick={close}
                    className="flex gap-4 px-3 py-2.5 hover:bg-accent"
                  >
                    <span className="font-mono text-xs text-primary">{c.code}</span>
                    <span>
                      <span className="block text-foreground">{c.title}</span>
                      <span className="block text-xs text-muted-foreground">{c.short}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          {MAIN.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={close}
              className="py-3 text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground border-b border-primary" }}
            >
              {l.label}
            </Link>
          ))}
          <Button asChild className="rounded-sm text-xs font-bold uppercase">
            <Link to="/quote">
              Get a quote <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          type="button"
          className="lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open && (
        <nav
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-border bg-background px-4 pb-8 lg:hidden"
          aria-label="Mobile"
        >
          <p className="eyebrow mt-6 mb-2">Services</p>
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to={c.path}
              onClick={close}
              className="flex gap-3 border-b border-border py-3"
            >
              <span className="font-mono text-xs text-primary">{c.code}</span>
              {c.title}
            </Link>
          ))}
          <p className="eyebrow mt-6 mb-2">JTunes</p>
          {[...MAIN, { to: "/terms", label: "Service Terms" } as const].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={close}
              className="block border-b border-border py-3"
            >
              {l.label}
            </Link>
          ))}
          <Button asChild className="mt-6 h-12 w-full rounded-sm">
            <Link to="/quote" onClick={close}>
              Get a quote <ArrowUpRight />
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
