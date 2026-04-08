import { useGetStartedModal } from "@/contexts/GetStartedModalContext";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  DollarSign,
  Quote,
  Users,
} from "lucide-react";

const STATS = [
  { value: "2,400+", label: "venues" },
  { value: "10M+", label: "events managed" },
  { value: "40%", label: "faster bookings" },
];

const TRUST_LOGOS = [
  "Radio City Music Hall",
  "House of Blues",
  "AEG Presents",
  "Live Nation",
  "Goldenvoice",
  "WME Entertainment",
  "CAA Music",
  "United Talent Agency",
];

const VALUE_PROPS = [
  {
    Icon: Calendar,
    heading: "Book it, hold it, confirm it.",
    body: "See all your dates, deals in progress, and confirmations in one shared calendar. No more double-bookings, no more lost holds.",
  },
  {
    Icon: Users,
    heading: "Know your artists before the call.",
    body: "Search 1 million+ artists by genre, market, draw size, and touring history. Walk into negotiations knowing more.",
  },
  {
    Icon: DollarSign,
    heading: "From offer to invoice, without switching apps.",
    body: "Build your deal in Offers, send the contract from Invoicing, collect payment via Stripe. Done.",
  },
];

const FEATURE_ROWS = [
  {
    badge: "Event Calendar",
    headline:
      "Hold dates, track confirmations, and settle shows — all in one calendar.",
    body: "From the first hold to the final settlement, every event state is tracked in real time. Your whole team sees the same picture.",
    cta: "See Event Calendar",
    href: "/features/event-calendar",
    reverse: false,
  },
  {
    badge: "Artist Database",
    headline: "1 million+ artists. Social reach, touring history, draw size.",
    body: "Stop guessing. Search by market, genre, and fan base size. See an artist's recent shows, ticket sales, and Spotify stats before you make the call.",
    cta: "Explore Artist Database",
    href: "/features/artist-database",
    reverse: true,
  },
  {
    badge: "Invoicing",
    headline: "E-sign contracts, collect payments, sync to QuickBooks.",
    body: "Send a branded contract, collect an e-signature, and charge the deposit — all before the artist even leaves the building.",
    cta: "See Invoicing",
    href: "/features/invoicing",
    reverse: false,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "We used to live in spreadsheets and email chains. Now our whole team knows what's happening the second it changes.",
    name: "Marcus T.",
    role: "Venue Director",
    venue: "The Paramount",
  },
  {
    quote:
      "The artist database alone saved us 10 hours a week in research. I found three new headliners I'd never have found on my own.",
    name: "Priya K.",
    role: "Talent Buyer",
    venue: "Goldenwave Presents",
  },
  {
    quote:
      "Settlement used to take two days after every show. Now it takes two hours. That's the kind of change you actually feel.",
    name: "James R.",
    role: "GM",
    venue: "Soundstage Live",
  },
];

const INTEGRATION_PILLS = [
  "Spotify",
  "Ticketmaster",
  "QuickBooks",
  "AXS",
  "Stripe",
  "Google Calendar",
  "Slack",
  "Salesforce",
];

export function HomePage() {
  const { open } = useGetStartedModal();

  return (
    <div className="bg-ba-offwhite">
      {/* ── SECTION 1: CINEMATIC HERO ── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden ba-hero-bg"
        data-ocid="hero-section"
      >
        {/* Radial glow behind content */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(123,63,228,0.22) 0%, transparent 65%)",
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-10 pt-32 pb-20 flex flex-col items-start">
          <span className="text-xs font-semibold uppercase tracking-widest text-ba-lavender mb-5">
            The platform for live entertainment
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-ba-offwhite leading-tight max-w-3xl mb-6">
            Your shows run smoother when your tools do too.
          </h1>
          <p className="text-lg md:text-xl text-ba-gray max-w-2xl mb-10 leading-relaxed">
            Booking Agent brings your calendar, deals, artists, and team into
            one place — so you can focus on the show, not the spreadsheet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button
              type="button"
              onClick={open}
              className="ba-gradient text-white font-semibold px-8 py-4 rounded-xl text-base shadow-lg hover:opacity-90 transition-smooth"
              data-ocid="hero-cta-get-started"
            >
              Get Started Free
            </button>
            <button
              type="button"
              onClick={open}
              className="border border-ba-offwhite/40 text-ba-offwhite font-semibold px-8 py-4 rounded-xl text-base hover:bg-ba-offwhite/10 transition-smooth"
              data-ocid="hero-cta-demo"
            >
              Watch a Demo
            </button>
          </div>
        </div>

        {/* Floating stats row */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="max-w-5xl mx-auto px-6 md:px-10 pb-10">
            <div className="grid grid-cols-3 gap-4 md:gap-8 bg-ba-charcoal/80 backdrop-blur-sm border border-white/10 rounded-2xl px-6 py-5">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-black ba-gradient-text">
                    {s.value}
                  </div>
                  <div className="text-xs md:text-sm text-ba-gray mt-1 capitalize">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: SOCIAL PROOF / LOGOS ── */}
      <section
        className="bg-ba-offwhite py-16 px-6 md:px-10"
        data-ocid="logos-section"
      >
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-ba-gray mb-10">
            Trusted by the people who run the shows
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {TRUST_LOGOS.map((name) => (
              <span
                key={name}
                className="px-5 py-2.5 rounded-full border border-ba-gray/20 text-ba-gray text-sm font-medium bg-white shadow-sm hover:border-ba-lavender/40 hover:text-ba-charcoal transition-smooth"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: VALUE PROPS — THREE COLUMNS ── */}
      <section
        className="bg-white py-24 px-6 md:px-10"
        data-ocid="value-props-section"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-ba-charcoal mb-4">
              One platform. Every moving part.
            </h2>
            <p className="text-ba-gray text-lg max-w-2xl mx-auto">
              Built for the real workflow of booking, promoting, and operating
              live events.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUE_PROPS.map(({ Icon, heading, body }) => (
              <div
                key={heading}
                className="bg-ba-offwhite rounded-2xl p-8 ba-card-hover border border-transparent hover:border-ba-lavender/20"
                data-ocid="value-card"
              >
                <div className="w-12 h-12 rounded-xl ba-gradient flex items-center justify-center mb-6 shadow-md">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-ba-charcoal mb-3">
                  {heading}
                </h3>
                <p className="text-ba-gray text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: FEATURE SHOWCASE — ALTERNATING ── */}
      <section
        className="bg-ba-charcoal py-24 px-6 md:px-10"
        data-ocid="feature-showcase-section"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-black text-ba-offwhite mb-4">
              Everything your team needs, nothing they don't.
            </h2>
          </div>

          <div className="space-y-24">
            {FEATURE_ROWS.map((row) => (
              <div
                key={row.badge}
                className="max-w-2xl"
                data-ocid={`feature-row-${row.badge.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <span className="inline-block ba-gradient text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5">
                  {row.badge}
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-ba-offwhite mb-4 leading-snug">
                  {row.headline}
                </h3>
                <p className="text-ba-gray text-base leading-relaxed mb-6">
                  {row.body}
                </p>
                <Link
                  to={row.href}
                  className="inline-flex items-center gap-2 text-ba-lavender font-semibold text-sm hover:gap-3 transition-smooth"
                  data-ocid={`feature-cta-${row.badge.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {row.cta}
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: TESTIMONIALS ── */}
      <section
        className="bg-ba-offwhite py-24 px-6 md:px-10"
        data-ocid="testimonials-section"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-ba-charcoal mb-4">
              Real people. Real venues. Real results.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl p-8 shadow-md border border-ba-gray/10 ba-card-hover"
                data-ocid="testimonial-card"
              >
                <Quote className="w-8 h-8 text-ba-lavender mb-5 opacity-70" />
                <p className="text-ba-charcoal text-base leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
                <div className="border-t border-ba-gray/10 pt-5">
                  <div className="font-bold text-ba-charcoal text-sm">
                    {t.name}
                  </div>
                  <div className="text-ba-gray text-xs mt-0.5">
                    {t.role}, {t.venue}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: INTEGRATION PREVIEW ── */}
      <section
        className="bg-white py-20 px-6 md:px-10"
        data-ocid="integrations-section"
      >
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-ba-charcoal mb-4">
            Plays well with the tools you already use.
          </h2>
          <p className="text-ba-gray text-lg mb-12 max-w-xl mx-auto">
            Your stack doesn't have to change. Booking Agent connects where it
            counts.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {INTEGRATION_PILLS.map((name) => (
              <span
                key={name}
                className="px-5 py-2.5 rounded-full bg-ba-offwhite border border-ba-gray/20 text-ba-charcoal font-medium text-sm shadow-sm hover:border-ba-purple/40 hover:shadow-md transition-smooth"
                data-ocid="integration-pill"
              >
                {name}
              </span>
            ))}
          </div>
          <Link
            to="/integrations"
            className="inline-flex items-center gap-2 text-ba-purple font-semibold hover:gap-3 transition-smooth text-base"
            data-ocid="integrations-see-all"
          >
            See all integrations
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── SECTION 7: FINAL CTA BANNER ── */}
      <section
        className="relative py-28 px-6 md:px-10 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0B0F14 0%, #3d1a8a 60%, #7B3FE4 100%)",
        }}
        data-ocid="cta-banner-section"
      >
        {/* subtle decorative orb */}
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #A78BFA, transparent 70%)",
            transform: "translate(30%, -30%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-ba-offwhite mb-5 leading-tight">
            Ready to run a tighter ship?
          </h2>
          <p className="text-ba-gray text-lg mb-10">
            Join 2,400+ venues and promoters already on Booking Agent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={open}
              className="bg-ba-offwhite text-ba-charcoal font-bold px-8 py-4 rounded-xl text-base shadow-lg hover:bg-white transition-smooth"
              data-ocid="cta-banner-start-free"
            >
              Start Free
            </button>
            <button
              type="button"
              onClick={open}
              className="border-2 border-ba-offwhite/40 text-ba-offwhite font-semibold px-8 py-4 rounded-xl text-base hover:bg-ba-offwhite/10 transition-smooth"
              data-ocid="cta-banner-book-demo"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
