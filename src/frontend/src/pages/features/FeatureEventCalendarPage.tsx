import { FeaturePageTemplate } from "@/components/FeaturePageTemplate";

const submodules = [
  {
    label: "Holds & Confirmations",
    heading: "Holds & Confirmations",
    body: "Mark dates as holds, soft holds, or confirmations. Your team sees status in real time — no more surprise conflicts.",
  },
  {
    label: "Settlement Tracking",
    heading: "Settlement Tracking",
    body: "Track advances, deposits, and final settlements right from the event record. Know exactly where every deal stands.",
  },
  {
    label: "Multi-Room Views",
    heading: "Multi-Room Views",
    body: "Run a multi-room venue? See all your spaces in one calendar view, color-coded by room.",
  },
  {
    label: "Ticketing Sync",
    heading: "Ticketing Sync",
    body: "Connected to Ticketmaster, AXS, or SeatGeek? Booking Agent pulls your ticket counts directly into each event record.",
  },
];

const connectedModules = [
  { name: "Artist Database", href: "/features/artist-database" },
  { name: "Offers", href: "/features/offers" },
  { name: "Invoicing", href: "/features/invoicing" },
  { name: "Finance", href: "/features/finance" },
];

export function FeatureEventCalendarPage() {
  return (
    <FeaturePageTemplate
      moduleName="Event Calendar"
      hookLine="Every date, every hold, every confirmation — in one calendar your whole team can trust."
      planBadge="All plans"
      submodules={submodules}
      connectedModules={connectedModules}
      ocidPrefix="event-calendar"
    />
  );
}
