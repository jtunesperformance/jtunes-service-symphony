import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/diagnostics")({
  head: () => serviceHead("Car Diagnostics Western Sydney — JTunes", "Included pre/post-tune checks plus extensive fault investigation from $149 across Western Sydney."),
  component: () => <ServicePage slug="diagnostics" />,
});
