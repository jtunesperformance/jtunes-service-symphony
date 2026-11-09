import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/PageHero";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — JTunes Western Sydney" },
      { name: "description", content: "How JTunes collects, uses and protects the personal information you send through our quote and contact forms." },
      { property: "og:title", content: "Privacy Policy — JTunes" },
      { property: "og:description", content: "How we handle your personal information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

const ITEMS: [string, string][] = [
  ["AI vehicle guide", "Your conversation is saved in this browser and sent to Lovable AI when you request a response. Avoid sensitive information. You can clear the conversation in the guide. It is not an enquiry until you submit the enquiry form."],
  ["What we collect", "Your name, email, optional phone number, suburb and postcode, vehicle details, selected services, modifications and any notes you send through our quote form."],
  ["Why", "To assess compatibility, prepare a quote, contact you and provide the service you request."],
  ["Storage & security", "Enquiries are stored in a secured database that is not publicly accessible. We do not sell your information."],
  ["Sharing", "We only share information where needed to deliver the service or where required by law."],
  ["Access & correction", "You can ask us to access, correct or delete your information at any time."],
];

function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy policy" />
      <Section className="max-w-4xl">
        {ITEMS.map(([t, d]) => (
          <div key={t} className="border-b border-border py-6"><h2 className="text-lg font-bold uppercase">{t}</h2><p className="mt-2 text-muted-foreground">{d}</p></div>
        ))}
      </Section>
    </>
  );
}
