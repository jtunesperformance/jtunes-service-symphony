import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/tcu-tuning")({
  head: () => serviceHead("TCU & DSG Tuning Western Sydney — JTunes", "DSG, ZF and automatic transmission calibration for supported vehicles across Western Sydney."),
  component: () => <ServicePage slug="tcu" />,
});
