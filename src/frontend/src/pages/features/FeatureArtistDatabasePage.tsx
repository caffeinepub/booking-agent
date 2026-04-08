import { FeaturePageTemplate } from "@/components/FeaturePageTemplate";

const submodules = [
  {
    label: "Universal Search",
    heading: "Universal Search",
    body: "Search by name, genre, market, or draw size. Filter by touring status and recent activity. Find the artist that fits the date and the budget.",
  },
  {
    label: "Spotify & Social Stats",
    heading: "Spotify & Social Stats",
    body: "See monthly Spotify listeners, social followers, and engagement rates before you pick up the phone.",
  },
  {
    label: "Touring History",
    heading: "Touring History",
    body: "View an artist's recent show history: markets, venues, ticket prices, and attendance. Know the market before you make an offer.",
  },
];

const connectedModules = [
  { name: "Event Calendar", href: "/features/event-calendar" },
  { name: "Offers", href: "/features/offers" },
  { name: "CRM", href: "/features/crm" },
];

export function FeatureArtistDatabasePage() {
  return (
    <FeaturePageTemplate
      moduleName="Artist Database"
      hookLine="Search 1 million+ artists by market, genre, and draw — and walk into every negotiation prepared."
      planBadge="All plans (full search on Pro+)"
      submodules={submodules}
      connectedModules={connectedModules}
      ocidPrefix="artist-database"
    />
  );
}
