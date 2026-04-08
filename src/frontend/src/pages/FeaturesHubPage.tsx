import { useGetStartedModal } from "@/contexts/GetStartedModalContext";
import { FEATURE_MODULES } from "@/data/constants";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart2,
  Building,
  Calendar,
  Contact,
  FileText,
  Inbox,
  Megaphone,
  Receipt,
  Shield,
  Users,
} from "lucide-react";
import { useState } from "react";

// Map module id → lucide icon component
const MODULE_ICONS: Record<string, React.ElementType> = {
  "event-calendar": Calendar,
  "artist-database": Users,
  offers: FileText,
  invoicing: Receipt,
  crm: Contact,
  venues: Building,
  finance: BarChart2,
  inbox: Inbox,
  teams: Shield,
  "lead-capture": Megaphone,
};

const CATEGORY_COLORS: Record<string, string> = {
  booking: "bg-ba-purple/10 text-ba-lavender border border-ba-purple/20",
  finance: "bg-emerald-900/30 text-emerald-300 border border-emerald-700/30",
  team: "bg-sky-900/30 text-sky-300 border border-sky-700/30",
  growth: "bg-amber-900/30 text-amber-300 border border-amber-700/30",
};

const PLAN_COLORS: Record<string, string> = {
  Starter: "bg-ba-offwhite/10 text-ba-offwhite/70",
  Pro: "bg-ba-lavender/10 text-ba-lavender",
  Enterprise: "bg-ba-purple/20 text-ba-purple",
};

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Booking", value: "booking" },
  { label: "Finance", value: "finance" },
  { label: "Team", value: "team" },
  { label: "Growth", value: "growth" },
];

const STATS = [
  { value: "1M+", label: "artists in the database" },
  { value: "10", label: "modules, one platform" },
  { value: "14-day", label: "free trial, no card needed" },
  { value: "24/7", label: "uptime monitoring" },
];

// Connection flow data for the "how it connects" diagram
const PRIMARY_FLOW = [
  { id: "artist-database", label: "Artist Database" },
  { id: "event-calendar", label: "Event Calendar" },
  { id: "offers", label: "Offers" },
  { id: "invoicing", label: "Invoicing" },
  { id: "finance", label: "Finance" },
];

const SECONDARY_FLOWS = [
  {
    nodes: ["CRM", "Lead Capture", "Event Calendar"],
  },
  {
    nodes: ["Inbox ↔ Offers", "Teams wraps everything"],
  },
];

function ModuleCard({ mod }: { mod: (typeof FEATURE_MODULES)[number] }) {
  const Icon = MODULE_ICONS[mod.id] ?? Calendar;
  const categoryColor =
    CATEGORY_COLORS[mod.category] ?? CATEGORY_COLORS.booking;

  return (
    <Link
      to={mod.href}
      className="group block rounded-2xl bg-white border border-border p-6 transition-all duration-200 hover:border-ba-purple hover:shadow-[0_8px_32px_rgba(123,63,228,0.13)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ba-purple"
      data-ocid={`feature-card-${mod.id}`}
    >
      {/* Icon */}
      <div className="w-11 h-11 rounded-xl bg-ba-purple/10 flex items-center justify-center mb-4 group-hover:bg-ba-purple/20 transition-colors duration-200">
        <Icon className="w-5 h-5 text-ba-purple" />
      </div>

      {/* Name + category */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-[#0B0F14] font-semibold text-base leading-tight">
          {mod.name}
        </h3>
        <span
          className={`shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${categoryColor}`}
        >
          {mod.category}
        </span>
      </div>

      {/* Description */}
      <p className="text-[#A1A1AA] text-sm leading-relaxed mb-4">
        {mod.description}
      </p>

      {/* Plan badges */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {mod.plans.map((plan) => (
          <span
            key={plan}
            className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${PLAN_COLORS[plan] ?? "bg-muted text-muted-foreground"}`}
          >
            {plan}
          </span>
        ))}
      </div>

      {/* Explore CTA */}
      <span className="inline-flex items-center gap-1 text-ba-purple text-sm font-medium group-hover:gap-2 transition-all duration-200">
        Explore <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </Link>
  );
}

function FlowPill({ label, id }: { label: string; id?: string }) {
  const Icon = id ? MODULE_ICONS[id] : undefined;
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-ba-purple/40 bg-ba-purple/10 text-ba-offwhite text-sm font-medium whitespace-nowrap">
      {Icon && <Icon className="w-3.5 h-3.5 text-ba-lavender shrink-0" />}
      {label}
    </div>
  );
}

export function FeaturesHubPage() {
  const { open } = useGetStartedModal();
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredModules =
    activeFilter === "all"
      ? FEATURE_MODULES
      : FEATURE_MODULES.filter((m) => m.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#F7F7FB] pt-16">
      {/* ── SECTION 1: HERO ── */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-[600px] px-4 py-28 overflow-hidden ba-hero-bg">
        {/* Decorative gradient overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#7B3FE4] opacity-10 blur-[140px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-[#A78BFA] opacity-5 blur-[100px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-block text-ba-lavender text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-full border border-ba-lavender/30 bg-ba-lavender/10">
            Platform Features
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F7F7FB] leading-tight mb-5">
            Every part of the job.{" "}
            <span className="ba-gradient-text">One platform.</span>
          </h1>
          <p className="text-[#A1A1AA] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
            From the first hold to the final settlement, Booking Agent covers
            the full cycle of live event operations.
          </p>
          <button
            type="button"
            onClick={open}
            data-ocid="hero-start-free"
            className="inline-flex items-center gap-2 ba-gradient text-white font-semibold px-8 py-3.5 rounded-full shadow-lg hover:opacity-90 transition-opacity duration-200 text-base"
          >
            Start Free <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ── SECTION 2: FEATURE MODULES GRID ── */}
      <section className="bg-[#F7F7FB] py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B0F14] mb-3">
              Explore the platform
            </h2>
            <p className="text-[#A1A1AA] text-base max-w-xl mx-auto">
              Ten modules built to work together — use the ones you need today,
              unlock the rest as you grow.
            </p>
          </div>

          {/* Filter tabs */}
          <div
            className="flex items-center justify-center gap-2 flex-wrap mb-10"
            role="tablist"
            aria-label="Filter modules by category"
          >
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.value}
                data-ocid={`filter-tab-${f.value}`}
                onClick={() => setActiveFilter(f.value)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === f.value
                    ? "ba-gradient text-white shadow-md"
                    : "bg-white border border-border text-[#A1A1AA] hover:border-ba-purple/40 hover:text-ba-purple"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Modules grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredModules.map((mod) => (
              <ModuleCard key={mod.id} mod={mod} />
            ))}
          </div>

          {filteredModules.length === 0 && (
            <p className="text-center text-[#A1A1AA] py-10">
              No modules in this category.
            </p>
          )}
        </div>
      </section>

      {/* ── SECTION 3: HOW IT CONNECTS ── */}
      <section className="bg-[#0B0F14] py-20 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#F7F7FB] mb-4">
              The modules work better together.
            </h2>
            <p className="text-[#A1A1AA] text-base md:text-lg max-w-2xl mx-auto">
              Booking Agent isn't a collection of tools — it's one integrated
              workflow. Each module feeds into the next.
            </p>
          </div>

          {/* Primary flow */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {PRIMARY_FLOW.map((node, i) => (
              <div key={node.id} className="flex items-center gap-2">
                <FlowPill label={node.label} id={node.id} />
                {i < PRIMARY_FLOW.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-ba-purple shrink-0" />
                )}
              </div>
            ))}
          </div>

          {/* Secondary flows */}
          <div className="flex flex-col items-center gap-4">
            {SECONDARY_FLOWS.map((flow) => (
              <div
                key={flow.nodes.join("-")}
                className="flex flex-wrap items-center justify-center gap-2"
              >
                {flow.nodes.map((node, i) => (
                  <div key={node} className="flex items-center gap-2">
                    <FlowPill label={node} />
                    {i < flow.nodes.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-ba-gray shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Connection callout cards */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                heading: "Booking flows into Finance",
                body: "Every confirmed show generates settlement data that flows straight into your financial reports — no manual entry.",
              },
              {
                heading: "CRM powers your pipeline",
                body: "Leads captured by your forms land in CRM, move through your pipeline, and convert to holds on the calendar.",
              },
              {
                heading: "Inbox keeps context alive",
                body: "Emails thread into the events they belong to. Your team stays synced without digging through inboxes.",
              },
            ].map((card) => (
              <div
                key={card.heading}
                className="rounded-2xl border border-ba-purple/20 bg-ba-purple/5 p-6"
              >
                <h3 className="text-[#F7F7FB] font-semibold text-base mb-2">
                  {card.heading}
                </h3>
                <p className="text-[#A1A1AA] text-sm leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: BY THE NUMBERS ── */}
      <section className="bg-[#F7F7FB] py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B0F14] mb-3">
              Built for the scale of live entertainment.
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="rounded-2xl bg-white border border-border p-6 text-center shadow-sm"
                data-ocid={`stat-${stat.value.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`}
              >
                <div className="text-4xl md:text-5xl font-bold ba-gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-[#A1A1AA] text-sm leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: CTA ── */}
      <section
        className="relative py-24 px-4 text-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0B0F14 0%, #1a0e33 60%, #0B0F14 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 0%, rgba(123,63,228,0.5) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#F7F7FB] mb-4">
            See the whole picture in one demo.
          </h2>
          <p className="text-[#A1A1AA] text-base md:text-lg mb-8 max-w-lg mx-auto">
            We'll walk through the modules that matter most to your operation.
          </p>
          <button
            type="button"
            onClick={open}
            data-ocid="cta-book-demo"
            className="inline-flex items-center gap-2 bg-[#F7F7FB] text-[#0B0F14] font-semibold px-8 py-3.5 rounded-full hover:bg-white transition-colors duration-200 text-base shadow-lg"
          >
            Book a Demo <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
