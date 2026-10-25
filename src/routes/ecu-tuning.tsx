import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/ecu-tuning")({
  head: () => serviceHead("Stage 1 ECU Tune Sydney | Mobile ECU Tuning Western Sydney — JTunes", "Mobile Stage 1, 2 and 3 ECU tuning across Western Sydney. Stage 1 from $799 with pre- and post-tune checks included."),
  component: () => <ServicePage slug="ecu" />,
});
