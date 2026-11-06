import { Link } from "@tanstack/react-router";
import logo from "@/assets/jtunes-logo.png.asset.json";
import { CATEGORIES } from "@/data/services";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-graphite">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-1">
          <img src={logo.url} alt="JTunes Western Sydney" className="h-16 w-auto" loading="lazy" width={240} height={160} />
          <p className="mt-4 text-sm text-muted-foreground">Mobile ECU & TCU tuning, programming and diagnostics across Western Sydney, NSW.</p>
          <p className="mt-2 font-display text-sm italic text-foreground">Performance is a journey.</p>
        </div>
        <div>
          <p className="eyebrow mb-4">Services</p>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}><Link to={c.path} className="text-muted-foreground hover:text-foreground">{c.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">JTunes</p>
          <ul className="space-y-2 text-sm">
            {([
              ["/performance-lab", "Performance Lab"],
              ["/learn", "Tuning Learning Guide"],
              ["/compatibility", "Vehicle Compatibility"],
              ["/quote", "Instant Quote"],
              ["/about", "About JTunes"],
              ["/contact", "Contact & Booking"],
            ] as const).map(([to, l]) => (
              <li key={to}><Link to={to} className="text-muted-foreground hover:text-foreground">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Policies</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/terms" className="text-muted-foreground hover:text-foreground">Service Terms</Link></li>
            <li><Link to="/privacy" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground md:px-8">
          © {new Date().getFullYear()} JTunes Western Sydney. JTunes uses AutoTuner equipment and ZenTune calibration files and is not an official representative of either brand. Prices are indicative and in AUD.
        </p>
      </div>
    </footer>
  );
}
