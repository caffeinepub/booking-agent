import { FeaturePageTemplate } from "@/components/FeaturePageTemplate";

const submodules = [
  {
    label: "Two-Way Email",
    heading: "Two-Way Email",
    body: "Send and receive emails directly in Booking Agent. Every message is linked to the event, offer, or contact it's about.",
  },
  {
    label: "Per-Event Chat",
    heading: "Per-Event Chat",
    body: "Every event has its own thread. Your team can discuss holds, logistics, and settlements — without losing context in Slack.",
  },
  {
    label: "Notification Center",
    heading: "Notification Center",
    body: "Get notified when deals change, contracts are signed, or payments are received — in the app, not just in email.",
  },
];

const connectedModules = [
  { name: "Offers", href: "/features/offers" },
  { name: "CRM", href: "/features/crm" },
  { name: "Event Calendar", href: "/features/event-calendar" },
];

export function FeatureInboxPage() {
  return (
    <FeaturePageTemplate
      moduleName="Inbox"
      hookLine="Two-way email and per-event chat — all in one place, with context."
      planBadge="Pro and Enterprise"
      submodules={submodules}
      connectedModules={connectedModules}
      ocidPrefix="inbox"
    />
  );
}
