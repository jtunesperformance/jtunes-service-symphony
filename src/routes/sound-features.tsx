import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/sound-features")({
  head: () => serviceHead("Pops & Bangs, Launch Control & Driving Features — JTunes", "Vehicle-specific sound and driving features, offered only where supported and lawful."),
  component: () => <ServicePage slug="sound" />,
});
