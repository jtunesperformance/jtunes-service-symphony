import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/diesel-commercial")({
  head: () => serviceHead("Diesel, Ute & 4WD Tuning Western Sydney — JTunes", "Diesel performance, towing and economy calibration for compatible utes, 4WDs and commercial vehicles."),
  component: () => <ServicePage slug="diesel" />,
});
