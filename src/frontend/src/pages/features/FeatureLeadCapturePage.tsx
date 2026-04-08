import { FeaturePageTemplate } from "@/components/FeaturePageTemplate";

const submodules = [
  {
    label: "Embeddable Forms",
    heading: "Embeddable Forms",
    body: "Build custom inquiry forms and embed them on your venue website. Leads flow directly into your CRM.",
  },
  {
    label: "iFrame Integration",
    heading: "iFrame Integration",
    body: "Drop a booking inquiry form into any website with one line of code. No developer needed.",
  },
  {
    label: "Inquiry Pipeline",
    heading: "Inquiry Pipeline",
    body: "Every form submission becomes a lead in your pipeline. Qualify, respond, and convert — without switching tools.",
  },
];

const connectedModules = [
  { name: "CRM", href: "/features/crm" },
  { name: "Offers", href: "/features/offers" },
  { name: "Event Calendar", href: "/features/event-calendar" },
];

export function FeatureLeadCapturePage() {
  return (
    <FeaturePageTemplate
      moduleName="Lead Capture"
      hookLine="Capture inquiries, qualify leads, and move them directly into your booking pipeline."
      planBadge="Pro and Enterprise"
      submodules={submodules}
      connectedModules={connectedModules}
      ocidPrefix="lead-capture"
    />
  );
}
