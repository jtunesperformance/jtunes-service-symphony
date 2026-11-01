import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/tuning-bundles")({
  head: () => serviceHead("ECU & TCU Tuning Bundles — JTunes Western Sydney", "Coordinated ECU and TCU packages plus individually assessed petrol and diesel requests. Vehicle compatibility and road-use requirements checked first."),
  component: () => <ServicePage slug="bundles" />,
});