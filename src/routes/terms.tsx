import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/PageHero";
import { serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/terms")({
  head: () => serviceHead("Service Terms — JTunes Western Sydney", "Service scope, included checks, pricing approval and road-use requirements for JTunes mobile tuning."),
  component: () => <><PageHero eyebrow="Service terms" title="Clear scope. Agreed before work." /><Section className="max-w-4xl">{[
    ["Your consumer rights", "Nothing in these terms excludes, restricts or modifies rights or remedies that cannot lawfully be excluded under the Australian Consumer Law."],
    ["Compatibility & scope", "Work depends on your exact vehicle, ECU/TCU and software. We confirm suitability and scope before booking. No specific power, torque or fuel-saving result is guaranteed."],
    ["Included checks", "Standard pre-tune and immediate post-tune checks are included in applicable tuning prices. These checks are not a complete mechanical inspection."],
    ["Extra investigation", "If a concern needs deeper investigation, we explain the work and estimate first and only proceed with your approval. Parts and repairs are not automatically included."],
    ["Pricing & approval", "Prices are indicative AUD, not a confirmed final quote. Final pricing and GST treatment are confirmed before acceptance. Nothing is booked or charged without your approval."],
    ["Road use & insurance", "Required emissions controls must remain functional for road use. Features are assessed for compatibility and lawful use. Tell your insurer about modifications and check applicable vehicle requirements."],
  ].map(([title, text]) => <div key={title} className="border-b border-border py-6"><h2 className="text-xl font-bold">{title}</h2><p className="mt-3 text-muted-foreground">{text}</p></div>)}</Section></>,
});