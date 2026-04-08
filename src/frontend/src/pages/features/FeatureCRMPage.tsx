import { FeaturePageTemplate } from "@/components/FeaturePageTemplate";

const submodules = [
  {
    label: "Contacts & Organizations",
    heading: "Contacts & Organizations",
    body: "Track individual contacts and the companies they represent. Link contacts to deals, events, and offers automatically.",
  },
  {
    label: "Lead Pipeline",
    heading: "Lead Pipeline",
    body: "Move prospects through your pipeline: New Lead → Qualified → Demo → Closed. See conversion rates at a glance.",
  },
  {
    label: "Activity Timeline",
    heading: "Activity Timeline",
    body: "Every email, call, note, and deal is logged against the contact automatically. No manual data entry.",
  },
];

const connectedModules = [
  { name: "Offers", href: "/features/offers" },
  { name: "Lead Capture", href: "/features/lead-capture" },
  { name: "Inbox", href: "/features/inbox" },
];

export function FeatureCRMPage() {
  return (
    <FeaturePageTemplate
      moduleName="CRM"
      hookLine="Every contact, organization, and lead in one clean pipeline — so your team never loses track of a relationship."
      planBadge="All plans"
      submodules={submodules}
      connectedModules={connectedModules}
      ocidPrefix="crm"
    />
  );
}
