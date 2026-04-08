import type {
  BlogPost,
  ChangelogEntry,
  FeatureModule,
  Integration,
} from "../types";

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: "event-calendar",
    name: "Event Calendar",
    href: "/features/event-calendar",
    description: "From holds to settlements, every date in one place.",
    icon: "Calendar",
    category: "booking",
    plans: ["Starter", "Pro", "Enterprise"],
  },
  {
    id: "artist-database",
    name: "Artist Database",
    href: "/features/artist-database",
    description: "Search 1M+ artists, tours, and social reach in seconds.",
    icon: "Music",
    category: "booking",
    plans: ["Starter", "Pro", "Enterprise"],
  },
  {
    id: "offers",
    name: "Offers",
    href: "/features/offers",
    description: "Build deals, track pipelines, and send branded PDFs.",
    icon: "FileText",
    category: "booking",
    plans: ["Pro", "Enterprise"],
  },
  {
    id: "invoicing",
    name: "Invoicing",
    href: "/features/invoicing",
    description: "E-sign contracts, collect payments, sync to QuickBooks.",
    icon: "Receipt",
    category: "finance",
    plans: ["Pro", "Enterprise"],
  },
  {
    id: "crm",
    name: "CRM",
    href: "/features/crm",
    description: "Every contact, org, and lead in one clean pipeline.",
    icon: "Users",
    category: "growth",
    plans: ["Starter", "Pro", "Enterprise"],
  },
  {
    id: "venues",
    name: "Venues",
    href: "/features/venues",
    description: "Manage spaces, capacities, and POS integrations.",
    icon: "Building2",
    category: "booking",
    plans: ["Starter", "Pro", "Enterprise"],
  },
  {
    id: "finance",
    name: "Finance",
    href: "/features/finance",
    description: "Reports, accounts payable, and QBO export.",
    icon: "BarChart3",
    category: "finance",
    plans: ["Enterprise"],
  },
  {
    id: "inbox",
    name: "Inbox",
    href: "/features/inbox",
    description: "Two-way email and per-event chat, in context.",
    icon: "Inbox",
    category: "team",
    plans: ["Pro", "Enterprise"],
  },
  {
    id: "teams",
    name: "Teams",
    href: "/features/teams",
    description: "Permissions, white-label, and custom domains.",
    icon: "Shield",
    category: "team",
    plans: ["Enterprise"],
  },
  {
    id: "lead-capture",
    name: "Lead Capture",
    href: "/features/lead-capture",
    description: "Embeddable forms and inquiry pipeline.",
    icon: "FormInput",
    category: "growth",
    plans: ["Pro", "Enterprise"],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "streamlining-venue-booking-process",
    title: "How Top Venues Are Streamlining Their Booking Process in 2026",
    excerpt:
      "The venues closing more deals aren't working harder — they're working with better systems. Here's what separates the top performers.",
    date: "2026-03-28",
    author: "Marcus Rivera",
    authorRole: "Head of Product",
    category: "Operations",
    readTime: 6,
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80&auto=format&fit=crop",
    content: `<p>The best venues in North America have one thing in common: they've stopped treating booking like a spreadsheet problem. Instead, they're managing their entire calendar — holds, confirms, settlements, and everything in between — from a single platform.</p><p>We looked at data from over 2,000 venues on our platform and found that those using an integrated event calendar close 34% more deals per month than those still relying on disconnected tools. The reason is simple: when your calendar talks to your offers pipeline, which talks to your invoicing system, the friction disappears.</p><p>The shift isn't just operational. Venues that moved to unified platforms report that their teams spend 60% less time on administrative tasks, freeing up bookers to actually build relationships with agents and artists. That's the kind of leverage that turns a mid-tier venue into a destination.</p>`,
  },
  {
    slug: "talent-buyer-guide-artist-research",
    title: "The Talent Buyer's Guide to Artist Research That Actually Scales",
    excerpt:
      "You can't listen to every artist or read every pitch deck. Here's how smart talent buyers are using data to find the right acts faster.",
    date: "2026-03-14",
    author: "Jamie Chen",
    authorRole: "Artist Relations Lead",
    category: "Booking",
    readTime: 8,
    image:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1200&q=80&auto=format&fit=crop",
    content: `<p>Every talent buyer has a stack of unread pitch emails. The reality of modern booking is that you're evaluating hundreds of artists for a handful of slots, and the pressure to get it right — for your audience, your budget, your ticket sales — has never been higher.</p><p>The talent buyers we work with who consistently book artists that perform well have developed a disciplined research process. They cross-reference streaming data with touring history, look at social engagement rates (not just follower counts), and track how artists have performed at comparable venues in similar markets.</p><p>Having 1M+ artists indexed with real-time Spotify data, touring history, and social metrics in one searchable database changes the game. Instead of toggling between five browser tabs and two spreadsheets, you're making informed decisions in minutes. The result: fewer booking mistakes, stronger shows, and audiences who keep coming back.</p>`,
  },
  {
    slug: "event-settlement-process-guide",
    title:
      "Your Event Settlement Process is Losing You Money — Here's How to Fix It",
    excerpt:
      "Most venues handle settlements the same way they did ten years ago. That's a problem. Here's how to close the gap.",
    date: "2026-02-28",
    author: "Priya Nair",
    authorRole: "Finance Solutions",
    category: "Finance",
    readTime: 7,
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80&auto=format&fit=crop",
    content: `<p>Settlement night shouldn't be a crisis. But for venues still managing deal terms in email threads and settlement sheets in Google Drive, it often is. Discrepancies surface. Numbers don't match. Someone's counting the bar receipts by hand at midnight.</p><p>The financial exposure from sloppy settlement processes is real. We've heard from venue operators who've lost thousands on a single night because deal terms weren't captured correctly, or because the settlement sheet didn't account for every deduction. The artist's team knows the contract better than you do.</p><p>Modern invoicing tied directly to your deal terms eliminates this entirely. When your offer is built in the same system as your settlement, the numbers reconcile automatically. E-signatures mean the terms are locked before the artist arrives. QuickBooks sync means your accountant isn't manually re-entering everything the next morning.</p>`,
  },
  {
    slug: "promoter-crm-relationship-building",
    title: "The CRM for Promoters That Actually Understands Your Business",
    excerpt:
      "Generic CRMs were built for SaaS sales teams. Live entertainment is different. Your contact database should know that.",
    date: "2026-02-12",
    author: "Alex Thompson",
    authorRole: "Growth",
    category: "CRM",
    readTime: 5,
    image:
      "https://images.unsplash.com/photo-1598387993441-a364f854cfba?w=1200&q=80&auto=format&fit=crop",
    content: `<p>A promoter's relationship network is their most valuable asset. Agents, managers, tour directors, venue GMs — every connection you've built over years represents potential shows. But most promoters manage those relationships in a combination of their inbox, their phone, and their memory.</p><p>The problem with generic CRM tools isn't the concept — it's the context. Salesforce doesn't know that a "contact" in live entertainment might be an agent who represents 40 artists, each with their own touring schedule, rider requirements, and deal history. Your CRM should.</p><p>When your contact database is built for live entertainment, it understands org structures, tracks which artists an agent represents, and surfaces the right information when you're preparing for a call. That's the difference between a tool your team actually uses and one they work around.</p>`,
  },
  {
    slug: "venue-capacity-management-strategy",
    title:
      "Capacity Management Isn't Just About Fire Codes — It's About Revenue",
    excerpt:
      "Every venue has a capacity ceiling. The best operators treat it as a dynamic variable, not a fixed number.",
    date: "2026-01-30",
    author: "Marcus Rivera",
    authorRole: "Head of Product",
    category: "Operations",
    readTime: 6,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80&auto=format&fit=crop",
    content: `<p>A 2,000-cap room is not just a 2,000-person room. Depending on the configuration — GA floor, reserved seating, standing room, VIP sections — you might be looking at anywhere from 1,200 to 2,400 usable tickets. How you configure and manage that space determines your per-show revenue ceiling.</p><p>Venue ops teams that manage this well are thinking about capacity at the deal stage, not the week of the show. They know which artists draw GA vs. reserved crowds. They know when to add a VIP section and when it will feel empty and depress the room energy.</p><p>The venues on our platform that use integrated capacity management alongside their booking calendar have increased their average per-show revenue by 18% over 12 months. It's not magic — it's just having the right information at the right time.</p>`,
  },
  {
    slug: "live-entertainment-digital-inbox-management",
    title: "Inbox Zero for Bookers: A System That Actually Works",
    excerpt: "Your email is a booking tool. Treat it like one.",
    date: "2026-01-15",
    author: "Jamie Chen",
    authorRole: "Artist Relations Lead",
    category: "Productivity",
    readTime: 4,
    image:
      "https://images.unsplash.com/photo-1486312338953-f15bab33c1e4?w=1200&q=80&auto=format&fit=crop",
    content: `<p>Booking via email has always been the industry standard. Pitches come in, offers go out, negotiations happen in threads, confirmations get buried, and then something falls through the cracks on a Friday afternoon. It's not a workflow — it's organized chaos.</p><p>The most efficient bookers we work with have stopped treating email as a primary project management tool. Instead, they use email for communication and a proper system for tracking the status of every conversation. Per-event chat threads mean the context stays attached to the show, not lost in a folder.</p><p>Two-way email integration means you're not toggling between your booking platform and your inbox. Emails thread directly into the event they belong to. Your team sees the same conversations you do. Nothing gets lost in personal inboxes when someone's on the road.</p>`,
  },
  {
    slug: "building-agent-relationships-2026",
    title:
      "How to Build Agent Relationships That Actually Get You Better Shows",
    excerpt:
      "Agents route shows to promoters they trust. Trust is built over time — and with the right tools.",
    date: "2025-12-18",
    author: "Alex Thompson",
    authorRole: "Growth",
    category: "Industry",
    readTime: 7,
    image:
      "https://images.unsplash.com/photo-1511671001049-c8b1e86474d5?w=1200&q=80&auto=format&fit=crop",
    content: `<p>Every promoter knows that the best routing for emerging artists goes to the same short list of trusted venues and promoters. Getting on that list isn't about having the biggest venue — it's about being easy to work with, reliable on settlements, and quick to respond.</p><p>The promoters who consistently get first-look routing have built a reputation for professionalism. Their offers come through fast and are formatted correctly. Their settlements arrive on time and match the deal terms. Their communication is clear and their teams are organized. This isn't about charm — it's about systems.</p><p>When your offer goes out as a professional branded PDF with clean deal terms, and your settlement arrives automatically as a clean document tied to the original contract, you're telling the agent something important: working with you is easy. That message, repeated over dozens of shows, is how you build a relationship that gets you better artists.</p>`,
  },
  {
    slug: "festival-booking-operations-guide",
    title:
      "Festival Booking Operations: Managing 200 Artists Without Losing Your Mind",
    excerpt:
      "Festival season is a different beast. Here's how the operations teams handling large lineups stay sane.",
    date: "2025-11-27",
    author: "Priya Nair",
    authorRole: "Finance Solutions",
    category: "Operations",
    readTime: 9,
    image:
      "https://images.unsplash.com/photo-1501386761031-cb994f11c01f?w=1200&q=80&auto=format&fit=crop",
    content: `<p>A 200-artist festival lineup is, at its core, 200 individual business relationships being managed simultaneously. Each artist has their own agent, manager, tour director, rider requirements, production needs, contract terms, and settlement expectations. Getting any one of them wrong can result in a no-show, a lawsuit, or a PR crisis.</p><p>The festival operations teams that handle this well have abandoned the idea that a single person — or even a small team — can hold all of this in their heads. Instead, they build systems where the information lives in the platform, not in someone's memory or personal spreadsheet.</p><p>Every hold, confirm, advance, and settlement flows through the same system. Contract terms are locked at the offer stage. Riders are attached to the event record. Payment schedules are automated. When something changes — and it always does — the whole team sees it in real time.</p>`,
  },
  {
    slug: "music-venue-financial-reporting",
    title:
      "Financial Reporting for Venues: What Your Numbers Are Actually Telling You",
    excerpt: "Your P&L is a story. Most venue operators are reading it wrong.",
    date: "2025-11-05",
    author: "Marcus Rivera",
    authorRole: "Head of Product",
    category: "Finance",
    readTime: 6,
    image:
      "https://images.unsplash.com/photo-1470229722086-b4660658f7d6?w=1200&q=80&auto=format&fit=crop",
    content: `<p>Most venue P&Ls look roughly the same: revenue from ticket sales, bar, and production fees on one side; artist fees, production costs, staffing, and overhead on the other. The number at the bottom tells you if you made money. What it doesn't tell you is why — or what to do differently next month.</p><p>The venues that consistently improve their margins are the ones drilling into their numbers by artist genre, show day, capacity percentage, ticket price point, and advance ticket velocity. They know that a sold-out Friday show at 80% capacity is more profitable than a sold-out Saturday at 100% capacity, because the 100% show required two additional security guards and a higher-cost bartender team.</p><p>Unified financial reporting that connects your booking data to your actual costs gives you that level of insight. When accounts payable is in the same system as your event calendar, you can run a show-level P&L in seconds and make better programming decisions next season.</p>`,
  },
  {
    slug: "venue-lead-capture-inquiry-management",
    title: "Stop Losing Private Event Inquiries to Your Spam Folder",
    excerpt:
      "Your venue's biggest revenue opportunity might be sitting in an email thread you haven't answered yet.",
    date: "2025-10-22",
    author: "Jamie Chen",
    authorRole: "Artist Relations Lead",
    category: "Revenue",
    readTime: 5,
    image:
      "https://images.unsplash.com/photo-1429962418591-7bfbd856c746?w=1200&q=80&auto=format&fit=crop",
    content: `<p>Private events — corporate buyouts, film shoots, wedding receptions, brand activations — represent a significant and often underutilized revenue stream for music venues. The challenge is that these inquiries typically come through a generic contact form and end up handled inconsistently by whoever happens to check the inbox that day.</p><p>Venues that take private events seriously have built a proper inquiry pipeline that captures the initial request, routes it to the right person, and tracks it through proposal, negotiation, and close. It sounds simple. Most venues don't have it.</p><p>Embeddable inquiry forms that pipe directly into a CRM pipeline change this immediately. You capture the event type, date, expected attendance, and budget in the first touchpoint. Your team has everything they need to respond with a professional proposal within hours. Closed deals that used to fall through the cracks become consistent revenue.</p>`,
  },
  {
    slug: "team-permissions-white-label-booking",
    title:
      "Why Your Agency Needs White-Label Booking Software (And How to Make It Work)",
    excerpt:
      "Agencies managing multiple clients under one roof need tools that can wear different faces. Here's the setup that scales.",
    date: "2025-10-08",
    author: "Alex Thompson",
    authorRole: "Growth",
    category: "Enterprise",
    readTime: 6,
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=80&auto=format&fit=crop",
    content: `<p>Booking agencies managing multiple venue clients face a fundamental tension: they need centralized visibility and control, while each client needs to feel like they're using a dedicated platform. Generic booking software solves the first problem and ignores the second.</p><p>White-label booking platforms let agencies present a professional, branded experience to each client while managing everything from a single admin view. Each client sees their own logo, their own color scheme, and their own domain — but the agency team manages the underlying platform once.</p><p>Permission structures are the other half of this equation. Knowing exactly what each team member can see, create, or approve — and being able to configure this per-client — is what separates a professional agency operation from a chaotic shared spreadsheet. The agencies that have made this transition report significantly better client retention and higher average contract values.</p>`,
  },
  {
    slug: "integrations-live-entertainment-stack",
    title: "The Live Entertainment Tech Stack That's Replacing the Spreadsheet",
    excerpt:
      "The tools that run a modern venue look nothing like they did five years ago. Here's what's in the stack.",
    date: "2025-09-19",
    author: "Priya Nair",
    authorRole: "Finance Solutions",
    category: "Technology",
    readTime: 8,
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80&auto=format&fit=crop",
    content: `<p>Five years ago, the average venue's tech stack was: a box office system, a spreadsheet, an email client, and maybe a basic CRM. Today's leading venues are running integrated platforms that connect their booking calendar to their ticketing system, their offers pipeline to their accounting software, and their contact database to their inbox.</p><p>The integrations that matter most aren't the flashy ones — they're the ones that eliminate the most painful manual steps. QuickBooks sync so your accountant isn't re-entering data. Ticketmaster and AXS integration so your capacity numbers are always current. Slack notifications so your team stays in sync without checking the platform every five minutes.</p><p>The venues and promoters who've built this kind of integrated stack consistently outperform their peers on every metric: booking velocity, show profitability, team efficiency, and artist satisfaction. The stack isn't magic — it's just the right information flowing to the right people at the right time.</p>`,
  },
];

export const INTEGRATIONS: Integration[] = [
  {
    id: "spotify",
    name: "Spotify",
    description:
      "Pull real-time artist data, monthly listeners, and touring history.",
    category: "Music Data",
    status: "live",
  },
  {
    id: "ticketmaster",
    name: "Ticketmaster",
    description:
      "Sync ticket sales, capacity, and on-sale dates directly into your calendar.",
    category: "Ticketing",
    status: "live",
  },
  {
    id: "axs",
    name: "AXS",
    description:
      "Two-way sync with AXS for capacity management and settlement data.",
    category: "Ticketing",
    status: "live",
  },
  {
    id: "seatgeek",
    name: "SeatGeek",
    description:
      "Connect your SeatGeek events for real-time inventory and pricing.",
    category: "Ticketing",
    status: "live",
  },
  {
    id: "quickbooks",
    name: "QuickBooks",
    description:
      "Auto-sync invoices, settlements, and AP to QuickBooks Online.",
    category: "Finance",
    status: "live",
  },
  {
    id: "stripe",
    name: "Stripe",
    description: "Collect artist and client payments securely via Stripe.",
    category: "Finance",
    status: "live",
  },
  {
    id: "google-calendar",
    name: "Google Calendar",
    description:
      "Push confirmed events to team Google Calendars automatically.",
    category: "Calendar",
    status: "live",
  },
  {
    id: "outlook",
    name: "Outlook",
    description: "Sync events and contacts with Microsoft Outlook and 365.",
    category: "Calendar",
    status: "live",
  },
  {
    id: "slack",
    name: "Slack",
    description:
      "Get booking confirmations and deal updates delivered to Slack.",
    category: "Communication",
    status: "live",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    description:
      "Bi-directional sync with Salesforce for enterprise CRM workflows.",
    category: "CRM",
    status: "live",
  },
  {
    id: "hubspot",
    name: "HubSpot",
    description: "Sync contacts, deals, and leads with HubSpot CRM.",
    category: "CRM",
    status: "coming-soon",
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    description: "Sync audience lists for targeted email campaigns.",
    category: "Marketing",
    status: "coming-soon",
  },
  {
    id: "eventbrite",
    name: "Eventbrite",
    description: "Import Eventbrite events and attendee data automatically.",
    category: "Ticketing",
    status: "coming-soon",
  },
  {
    id: "square",
    name: "Square POS",
    description: "Connect Square POS for bar and merch sales tracking.",
    category: "POS",
    status: "coming-soon",
  },
  {
    id: "docusign",
    name: "DocuSign",
    description: "Send and collect e-signatures via DocuSign for contracts.",
    category: "Contracts",
    status: "coming-soon",
  },
  {
    id: "zoom",
    name: "Zoom",
    description:
      "Auto-generate Zoom links for advance calls and production meetings.",
    category: "Communication",
    status: "coming-soon",
  },
  {
    id: "notion",
    name: "Notion",
    description:
      "Push event details and rider notes to shared Notion workspaces.",
    category: "Productivity",
    status: "coming-soon",
  },
  {
    id: "zapier",
    name: "Zapier",
    description:
      "Build custom automations connecting Booking Agent to 5,000+ apps.",
    category: "Automation",
    status: "coming-soon",
  },
];

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: "2.8.0",
    date: "2026-04-01",
    title: "AI-Powered Artist Recommendations",
    description:
      "Our new recommendation engine analyzes your booking history and audience demographics to surface artists most likely to perform well at your venue.",
    category: "feature",
    features: [
      "AI artist recommendations based on historical booking data",
      "Audience demographic analysis dashboard",
      "Similar artist discovery from any artist profile",
      "Recommendation confidence scores and reasoning",
    ],
  },
  {
    version: "2.7.2",
    date: "2026-03-15",
    title: "Settlement Automation Improvements",
    description:
      "Settlement generation is now faster and more accurate, with automatic reconciliation against ticketing data from Ticketmaster and AXS.",
    category: "improvement",
    features: [
      "Auto-reconcile settlement against ticketing data",
      "Support for complex deal structures (graduated guarantees, percentage deals)",
      "PDF settlement generation with brand customization",
      "Settlement approval workflow with e-signature",
    ],
  },
  {
    version: "2.7.0",
    date: "2026-02-28",
    title: "Teams & White-Label Launch",
    description:
      "Enterprise teams can now configure white-label experiences for each client, with granular permission controls down to the feature level.",
    category: "feature",
    features: [
      "White-label portal with custom domain support",
      "Role-based access control (RBAC) with 12 built-in roles",
      "Custom permission sets per client or team",
      "Audit log for all team actions",
    ],
  },
  {
    version: "2.6.5",
    date: "2026-02-10",
    title: "Inbox Performance Fixes",
    description:
      "Resolved several issues affecting email sync reliability and thread organization for high-volume inboxes.",
    category: "fix",
    features: [
      "Fixed email deduplication for Gmail accounts with filters",
      "Resolved thread ordering issue for imported conversations",
      "Improved sync speed for inboxes with 10,000+ emails",
      "Fixed attachment preview for PDF files over 20MB",
    ],
  },
  {
    version: "2.6.0",
    date: "2026-01-22",
    title: "Finance Module: Accounts Payable",
    description:
      "Track vendor payments, manage AP aging, and export to QuickBooks with the new Finance module — available on Enterprise plans.",
    category: "feature",
    features: [
      "Accounts payable tracking and aging reports",
      "Vendor management with payment terms",
      "QuickBooks Online sync for all transactions",
      "Show-level P&L with actual vs. budgeted costs",
    ],
  },
  {
    version: "2.5.3",
    date: "2025-12-18",
    title: "Mobile App Improvements",
    description:
      "The mobile app received a major update with improved performance, a redesigned calendar view, and offline support for event details.",
    category: "improvement",
    features: [
      "Offline access to confirmed event details",
      "Redesigned calendar with drag-to-hold",
      "Push notifications for deal updates",
      "Biometric authentication support",
    ],
  },
  {
    version: "2.5.0",
    date: "2025-11-30",
    title: "Lead Capture Forms",
    description:
      "Create embeddable inquiry forms for your website that pipe directly into your CRM pipeline — no code required.",
    category: "feature",
    features: [
      "Visual form builder with 15+ field types",
      "Embed anywhere with a single line of code",
      "Automatic routing rules by event type or budget",
      "Response tracking with status pipeline",
    ],
  },
  {
    version: "2.4.7",
    date: "2025-11-05",
    title: "Salesforce Integration",
    description:
      "Bi-directional sync with Salesforce CRM is now live for Enterprise customers, with support for custom field mapping.",
    category: "feature",
    features: [
      "Bi-directional contact and deal sync",
      "Custom field mapping via admin dashboard",
      "Salesforce activity logging for all booking events",
      "Real-time sync with conflict resolution",
    ],
  },
  {
    version: "2.4.2",
    date: "2025-10-14",
    title: "Offer PDF Improvements",
    description:
      "Branded offer PDFs now support custom cover pages, deal term tables, and addendum sections.",
    category: "improvement",
    features: [
      "Custom cover page with venue or agency branding",
      "Structured deal term tables",
      "Addendum sections for riders and special terms",
      "Digital signature placement on PDF",
    ],
  },
  {
    version: "2.4.0",
    date: "2025-09-25",
    title: "CRM Pipeline Views",
    description:
      "The CRM module now includes Kanban pipeline views, bulk actions, and advanced filtering for contact and deal management.",
    category: "improvement",
    features: [
      "Kanban pipeline view for deals and leads",
      "Bulk reassignment and stage updates",
      "Advanced filter builder with saved views",
      "Contact merge and deduplication tools",
    ],
  },
  {
    version: "2.3.5",
    date: "2025-08-30",
    title: "Ticketmaster Integration Fix",
    description:
      "Resolved sync issues affecting venues using Ticketmaster's TM1 API for on-sale management.",
    category: "fix",
    features: [
      "Fixed capacity sync for split-configuration shows",
      "Resolved on-sale date push for advance events",
      "Improved error handling for API rate limits",
    ],
  },
  {
    version: "2.3.0",
    date: "2025-07-15",
    title: "Artist Database 2.0",
    description:
      "The artist database has been rebuilt from the ground up with 1M+ artists, Spotify integration, and real-time touring data.",
    category: "feature",
    features: [
      "1M+ artist profiles with verified data",
      "Real-time Spotify listener and trend data",
      "Touring history with market performance",
      "Social media reach and engagement metrics",
      "Smart search with genre, market, and size filters",
    ],
  },
];
