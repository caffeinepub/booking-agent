import { FeaturePageTemplate } from "@/components/FeaturePageTemplate";

const submodules = [
  {
    label: "E-Sign Contracts",
    heading: "E-Sign Contracts",
    body: "Send a contract for e-signature directly from an event or offer. Track when it's opened, signed, and countersigned.",
  },
  {
    label: "Stripe Payments",
    heading: "Stripe Payments",
    body: "Collect deposits and final payments via Stripe. Automatic reminders go out before each due date.",
  },
  {
    label: "QuickBooks Sync",
    heading: "QuickBooks Sync",
    body: "Every invoice, payment, and settlement syncs to QuickBooks automatically. Your accountant will thank you.",
  },
];

const connectedModules = [
  { name: "Offers", href: "/features/offers" },
  { name: "Event Calendar", href: "/features/event-calendar" },
  { name: "Finance", href: "/features/finance" },
];

export function FeatureInvoicingPage() {
  return (
    <FeaturePageTemplate
      moduleName="Invoicing"
      hookLine="E-sign contracts, collect payments, and sync to QuickBooks — without leaving the event record."
      planBadge="Pro and Enterprise"
      submodules={submodules}
      connectedModules={connectedModules}
      ocidPrefix="invoicing"
    />
  );
}
