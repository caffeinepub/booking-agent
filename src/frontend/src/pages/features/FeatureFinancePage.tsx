import { FeaturePageTemplate } from "@/components/FeaturePageTemplate";

const submodules = [
  {
    label: "Financial Reports",
    heading: "Financial Reports",
    body: "Profit and loss by event, by venue, or by quarter. Export to PDF or CSV. Share with your board.",
  },
  {
    label: "Accounts Payable",
    heading: "Accounts Payable",
    body: "Track outstanding payments to artists, vendors, and contractors. Never miss a payment deadline.",
  },
  {
    label: "QuickBooks Export",
    heading: "QuickBooks Export",
    body: "Full two-way sync with QuickBooks Online. Your books stay current without manual reconciliation.",
  },
];

const connectedModules = [
  { name: "Invoicing", href: "/features/invoicing" },
  { name: "Venues", href: "/features/venues" },
  { name: "Event Calendar", href: "/features/event-calendar" },
];

export function FeatureFinancePage() {
  return (
    <FeaturePageTemplate
      moduleName="Finance"
      hookLine="Know exactly where your money is — across every show, every venue, and every quarter."
      planBadge="Enterprise only"
      submodules={submodules}
      connectedModules={connectedModules}
      ocidPrefix="finance"
    />
  );
}
