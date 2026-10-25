import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/economy-drivability")({
  head: () => serviceHead("Economy & Drivability Tuning Sydney — JTunes", "Throttle response, towing and efficiency-focused calibration for supported vehicles in Western Sydney."),
  component: () => <ServicePage slug="economy" />,
});
