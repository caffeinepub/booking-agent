import { FeaturePageTemplate } from "@/components/FeaturePageTemplate";

const submodules = [
  {
    label: "Role-Based Permissions",
    heading: "Role-Based Permissions",
    body: "Define exactly what each team member can see and do. Talent buyers see artist data. Finance sees money. Everyone sees what they need.",
  },
  {
    label: "White-Label Branding",
    heading: "White-Label Branding",
    body: "Remove Booking Agent branding and replace it with yours. For multi-property operators and enterprise clients.",
  },
  {
    label: "Custom Domain",
    heading: "Custom Domain",
    body: "Run Booking Agent on your own domain. app.yourvenue.com instead of bookingagent.com.",
  },
];

const connectedModules = [
  { name: "Event Calendar", href: "/features/event-calendar" },
  { name: "Offers", href: "/features/offers" },
  { name: "Finance", href: "/features/finance" },
  { name: "Inbox", href: "/features/inbox" },
];

export function FeatureTeamsPage() {
  return (
    <FeaturePageTemplate
      moduleName="Teams"
      hookLine="Role-based permissions, white-label branding, and custom domains — for operations that need more control."
      planBadge="Enterprise only"
      submodules={submodules}
      connectedModules={connectedModules}
      ocidPrefix="teams"
    />
  );
}
