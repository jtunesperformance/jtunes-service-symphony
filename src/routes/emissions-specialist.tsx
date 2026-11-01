import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/emissions-specialist")({
  head: () => serviceHead("Emissions & Specialist Assessment — JTunes Western Sydney", "DPF, EGR, AdBlue, GPF, catalyst and secondary-air request assessment. No removal or defeat of required emissions controls for road vehicles."),
  component: () => <ServicePage slug="emissions" />,
});