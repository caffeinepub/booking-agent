import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { INTEGRATIONS } from "@/data/constants";
import type { Integration } from "@/types";
import { useState } from "react";

const DISPLAYED_CATEGORIES = [
  "All",
  "Ticketing",
  "Finance",
  "CRM",
  "Communication",
  "Productivity",
];

function InitialBadge({ name }: { name: string }) {
  const colors = [
    "bg-[#7B3FE4]/15 text-[#7B3FE4]",
    "bg-[#A78BFA]/15 text-[#A78BFA]",
    "bg-emerald-500/15 text-emerald-600",
    "bg-blue-500/15 text-blue-600",
    "bg-orange-500/15 text-orange-600",
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return (
    <span
      className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold ${colors[idx]}`}
    >
      {name[0]}
    </span>
  );
}

function IntegrationCard({ integration }: { integration: Integration }) {
  const isLive = integration.status === "live";

  return (
    <div
      className="bg-white rounded-2xl p-6 flex flex-col gap-4 ba-card-hover border border-[#E4E4E7] group"
      data-ocid={`integration-card-${integration.id}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#F4F4F5] flex items-center justify-center flex-shrink-0 border border-[#E4E4E7]">
          <InitialBadge name={integration.name} />
        </div>
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
            isLive
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-amber-50 text-amber-700 border border-amber-200"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${isLive ? "bg-emerald-500" : "bg-amber-500"}`}
          />
          {isLive ? "Live" : "Coming Soon"}
        </span>
      </div>

      <div className="flex-1">
        <h3 className="text-[#0B0F14] font-bold text-lg mb-1 group-hover:text-[#7B3FE4] transition-colors duration-200">
          {integration.name}
        </h3>
        <p className="text-[#A1A1AA] text-sm leading-relaxed">
          {integration.description}
        </p>
      </div>

      <Badge
        variant="secondary"
        className="self-start text-xs bg-[#F4F4F5] text-[#71717A] hover:bg-[#F4F4F5]"
      >
        {integration.category}
      </Badge>
    </div>
  );
}

export function IntegrationsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [requestName, setRequestName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filtered =
    activeCategory === "All"
      ? INTEGRATIONS
      : INTEGRATIONS.filter((i) => i.category === activeCategory);

  const liveCount = INTEGRATIONS.filter((i) => i.status === "live").length;
  const comingSoonCount = INTEGRATIONS.filter(
    (i) => i.status === "coming-soon",
  ).length;

  function handleRequest(e: React.FormEvent) {
    e.preventDefault();
    if (requestName.trim()) {
      setSubmitted(true);
      setRequestName("");
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F7FB]">
      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-20 ba-hero-bg">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#7B3FE4] opacity-10 blur-[120px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block text-[#A78BFA] text-sm font-semibold tracking-widest uppercase mb-5">
            Integrations
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F7F7FB] leading-tight mb-6">
            Connect the tools your{" "}
            <span className="ba-gradient-text">team already uses.</span>
          </h1>
          <p className="text-[#A1A1AA] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Booking Agent works with the software that runs live entertainment.
            More integrations ship every month.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
            <div className="text-center">
              <div className="text-3xl font-extrabold text-[#F7F7FB]">
                {liveCount}
              </div>
              <div className="text-[#A1A1AA] text-sm mt-0.5">Live now</div>
            </div>
            <div className="w-px h-10 bg-[#A1A1AA]/20 hidden sm:block" />
            <div className="text-center">
              <div className="text-3xl font-extrabold text-[#F7F7FB]">
                {comingSoonCount}
              </div>
              <div className="text-[#A1A1AA] text-sm mt-0.5">Coming soon</div>
            </div>
          </div>
          <Button
            variant="outline"
            type="button"
            className="border-[#A78BFA]/50 text-[#A78BFA] bg-transparent hover:bg-[#A78BFA]/10 hover:text-[#F7F7FB] rounded-xl px-8 py-3 text-base"
            onClick={() => {
              document
                .getElementById("request-integration")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            data-ocid="hero-request-integration-cta"
          >
            Request an integration
          </Button>
        </div>
      </section>

      {/* FILTER + GRID */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Filter tabs */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          data-ocid="integration-category-filter"
        >
          {DISPLAYED_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-smooth ${
                activeCategory === cat
                  ? "ba-gradient text-white shadow-md"
                  : "bg-white text-[#A1A1AA] hover:text-[#0B0F14] border border-[#E4E4E7]"
              }`}
              data-ocid={`filter-tab-${cat.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Result count */}
        <p className="text-[#A1A1AA] text-sm mb-8">
          Showing{" "}
          <span className="text-[#0B0F14] font-semibold">
            {filtered.length}
          </span>{" "}
          integration{filtered.length !== 1 ? "s" : ""}
          {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
        </p>

        {/* Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          data-ocid="integrations-grid"
        >
          {filtered.map((integration) => (
            <IntegrationCard key={integration.id} integration={integration} />
          ))}
        </div>
      </section>

      {/* REQUEST INTEGRATION */}
      <section
        id="request-integration"
        className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8 ba-hero-bg"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 right-1/3 w-[600px] h-[300px] bg-[#7B3FE4] opacity-10 blur-[100px] rounded-full" />
        </div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F7F7FB] mb-4">
            Don't see what you need?
          </h2>
          <p className="text-[#A1A1AA] text-lg mb-10">
            We're adding new integrations every month based on what our users
            request. Tell us what's missing and we'll add it to the roadmap.
          </p>

          {submitted ? (
            <div
              className="bg-emerald-900/30 border border-emerald-500/30 rounded-2xl p-8 text-center"
              data-ocid="request-success-state"
            >
              <div className="text-4xl mb-3">✓</div>
              <h3 className="text-[#F7F7FB] font-bold text-xl mb-2">
                Request received
              </h3>
              <p className="text-[#A1A1AA]">
                We'll let you know when it's on the roadmap.
              </p>
              <button
                type="button"
                className="mt-5 text-[#A78BFA] text-sm underline underline-offset-2"
                onClick={() => setSubmitted(false)}
              >
                Submit another
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleRequest}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
              data-ocid="request-integration-form"
            >
              <Input
                type="text"
                placeholder="Integration name (e.g. Asana, NetSuite…)"
                value={requestName}
                onChange={(e) => setRequestName(e.target.value)}
                className="flex-1 bg-white/5 border-white/10 text-[#F7F7FB] placeholder:text-[#A1A1AA] rounded-xl focus:border-[#7B3FE4] focus:ring-[#7B3FE4]/30"
                data-ocid="request-integration-input"
              />
              <Button
                type="submit"
                className="ba-gradient text-white font-semibold rounded-xl px-7 whitespace-nowrap hover:opacity-90 transition-smooth shadow-md"
                data-ocid="request-integration-submit"
              >
                Submit request
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
