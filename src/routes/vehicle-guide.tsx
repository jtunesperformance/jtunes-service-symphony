import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/PageHero";
import { serviceHead } from "@/components/site/ServicePage";
import { VehicleChat } from "@/components/site/VehicleChat";

export const Route = createFileRoute("/vehicle-guide")({
  head: () => serviceHead("AI Vehicle Guide — JTunes Western Sydney", "Tell the JTunes AI vehicle guide about your car, one question at a time, before sending your tuning enquiry."),
  component: () => <><PageHero eyebrow="JTunes AI vehicle guide" title="Tell us about your car." /><Section className="max-w-4xl"><VehicleChat /></Section></>,
});