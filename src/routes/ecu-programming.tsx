import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/ecu-programming")({
  head: () => serviceHead("ECU Programming Sydney — Reflash, Recovery & Cloning | JTunes", "ECU reading, writing, bench and boot-mode programming, recovery and cloning in Western Sydney."),
  component: () => <ServicePage slug="programming" />,
});
