import { FeaturePageTemplate } from "@/components/FeaturePageTemplate";

const submodules = [
  {
    label: "Venue Profiles",
    heading: "Venue Profiles",
    body: "Build detailed profiles for each venue: capacity, layout, technical specs, load-in times, and house rules.",
  },
  {
    label: "Multi-Space Management",
    heading: "Multi-Space Management",
    body: "Run a complex with multiple rooms? Manage every space independently — or see them together in one calendar view.",
  },
  {
    label: "POS Integration",
    heading: "POS Integration",
    body: "Connect your point-of-sale system to pull nightly bar and merch revenue directly into your event settlements.",
  },
];

const connectedModules = [
  { name: "Event Calendar", href: "/features/event-calendar" },
  { name: "Finance", href: "/features/finance" },
  { name: "Teams", href: "/features/teams" },
];

export function FeatureVenuesPage() {
  return (
    <FeaturePageTemplate
      moduleName="Venues"
      hookLine="Manage every space, every capacity, and every integration — from a single venue profile."
      planBadge="All plans"
      submodules={submodules}
      connectedModules={connectedModules}
      ocidPrefix="venues"
    />
  );
}
