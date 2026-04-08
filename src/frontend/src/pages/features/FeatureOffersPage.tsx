import { FeaturePageTemplate } from "@/components/FeaturePageTemplate";

const submodules = [
  {
    label: "Deal Builder",
    heading: "Deal Builder",
    body: "Build offers with structured deal terms: guarantee, bonus, splits, hospitality, and production. No freeform fields to misread.",
  },
  {
    label: "Pipeline Kanban",
    heading: "Pipeline Kanban",
    body: "Track every offer from Proposed → Negotiating → Accepted → Declined. See your full pipeline in one view.",
  },
  {
    label: "Branded PDFs",
    heading: "Branded PDFs",
    body: "Generate professional offer letters and deal memos as branded PDFs. Share via link or download.",
  },
];

const connectedModules = [
  { name: "Artist Database", href: "/features/artist-database" },
  { name: "Event Calendar", href: "/features/event-calendar" },
  { name: "Invoicing", href: "/features/invoicing" },
];

export function FeatureOffersPage() {
  return (
    <FeaturePageTemplate
      moduleName="Offers"
      hookLine="Build deals, track your pipeline, and send branded PDFs — without the spreadsheet acrobatics."
      planBadge="Pro and Enterprise"
      submodules={submodules}
      connectedModules={connectedModules}
      ocidPrefix="offers"
    />
  );
}
