import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Layout } from "./components/Layout";
import { BlogIndexPage } from "./pages/BlogIndexPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { ChangelogPage } from "./pages/ChangelogPage";
import { ContactPage } from "./pages/ContactPage";
import { EnterprisePage } from "./pages/EnterprisePage";
import { FeaturesHubPage } from "./pages/FeaturesHubPage";
import { HomePage } from "./pages/HomePage";
import { IntegrationsPage } from "./pages/IntegrationsPage";
import { PricingPage } from "./pages/PricingPage";
import { FeatureArtistDatabasePage } from "./pages/features/FeatureArtistDatabasePage";
import { FeatureCRMPage } from "./pages/features/FeatureCRMPage";
import { FeatureEventCalendarPage } from "./pages/features/FeatureEventCalendarPage";
import { FeatureFinancePage } from "./pages/features/FeatureFinancePage";
import { FeatureInboxPage } from "./pages/features/FeatureInboxPage";
import { FeatureInvoicingPage } from "./pages/features/FeatureInvoicingPage";
import { FeatureLeadCapturePage } from "./pages/features/FeatureLeadCapturePage";
import { FeatureOffersPage } from "./pages/features/FeatureOffersPage";
import { FeatureTeamsPage } from "./pages/features/FeatureTeamsPage";
import { FeatureVenuesPage } from "./pages/features/FeatureVenuesPage";

const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const pricingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pricing",
  component: PricingPage,
});
const enterpriseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/enterprise",
  component: EnterprisePage,
});
const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: BlogIndexPage,
});
const blogPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$slug",
  component: BlogPostPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const featuresRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features",
  component: FeaturesHubPage,
});
const featureEventCalendarRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features/event-calendar",
  component: FeatureEventCalendarPage,
});
const featureArtistDatabaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features/artist-database",
  component: FeatureArtistDatabasePage,
});
const featureOffersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features/offers",
  component: FeatureOffersPage,
});
const featureInvoicingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features/invoicing",
  component: FeatureInvoicingPage,
});
const featureCRMRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features/crm",
  component: FeatureCRMPage,
});
const featureVenuesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features/venues",
  component: FeatureVenuesPage,
});
const featureFinanceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features/finance",
  component: FeatureFinancePage,
});
const featureInboxRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features/inbox",
  component: FeatureInboxPage,
});
const featureTeamsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features/teams",
  component: FeatureTeamsPage,
});
const featureLeadCaptureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/features/lead-capture",
  component: FeatureLeadCapturePage,
});
const integrationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/integrations",
  component: IntegrationsPage,
});
const changelogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/changelog",
  component: ChangelogPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  pricingRoute,
  enterpriseRoute,
  blogRoute,
  blogPostRoute,
  contactRoute,
  featuresRoute,
  featureEventCalendarRoute,
  featureArtistDatabaseRoute,
  featureOffersRoute,
  featureInvoicingRoute,
  featureCRMRoute,
  featureVenuesRoute,
  featureFinanceRoute,
  featureInboxRoute,
  featureTeamsRoute,
  featureLeadCaptureRoute,
  integrationsRoute,
  changelogRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export function AppRouter() {
  return <RouterProvider router={router} />;
}
