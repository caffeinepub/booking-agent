import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CHANGELOG_ENTRIES } from "@/data/constants";
import type { ChangelogEntry } from "@/types";
import { useState } from "react";

type CategoryStyle = {
  badge: string;
  label: string;
  dot: string;
  border: string;
};

const CATEGORY_STYLES: Record<ChangelogEntry["category"], CategoryStyle> = {
  feature: {
    badge: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    label: "New Feature",
    dot: "bg-emerald-500",
    border: "border-emerald-200",
  },
  improvement: {
    badge: "bg-sky-50 text-sky-700 border border-sky-200",
    label: "Improvement",
    dot: "bg-sky-500",
    border: "border-sky-200",
  },
  fix: {
    badge: "bg-zinc-100 text-zinc-600 border border-zinc-200",
    label: "Bug Fix",
    dot: "bg-zinc-400",
    border: "border-zinc-200",
  },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function ChangelogEntryRow({
  entry,
  isLast,
}: { entry: ChangelogEntry; isLast: boolean }) {
  const style = CATEGORY_STYLES[entry.category];

  return (
    <div
      className={`flex flex-col md:flex-row gap-6 md:gap-10 py-10 ${!isLast ? "border-b border-[#E4E4E7]" : ""}`}
      data-ocid={`changelog-entry-${entry.version}`}
    >
      {/* Left: date + version */}
      <div className="md:w-44 flex-shrink-0">
        <div className="md:sticky md:top-24">
          <p className="text-[#0B0F14] font-bold text-sm mb-1">
            {formatDate(entry.date)}
          </p>
          <p className="text-[#A1A1AA] text-xs font-mono tracking-wider">
            v{entry.version}
          </p>
        </div>
      </div>

      {/* Right: content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${style.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
            {style.label}
          </span>
        </div>

        <h3 className="text-[#0B0F14] font-bold text-xl mb-3">{entry.title}</h3>
        <p className="text-[#A1A1AA] text-base leading-relaxed mb-5">
          {entry.description}
        </p>

        <ul className="space-y-2">
          {entry.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-[#52525B]"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#7B3FE4] flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ChangelogPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const sorted = [...CHANGELOG_ENTRIES].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F7FB]">
      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-20 ba-hero-bg">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#7B3FE4] opacity-10 blur-[100px] rounded-full" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block text-[#A78BFA] text-sm font-semibold tracking-widest uppercase mb-5">
            What's New
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F7F7FB] leading-tight mb-6">
            The platform keeps{" "}
            <span className="ba-gradient-text">getting better.</span>
          </h1>
          <p className="text-[#A1A1AA] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            New features, improvements, and fixes — shipped regularly. Here's
            what we've been up to.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-10">
            {(["feature", "improvement", "fix"] as const).map((cat) => {
              const count = sorted.filter((e) => e.category === cat).length;
              const style = CATEGORY_STYLES[cat];
              return (
                <div key={cat} className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                  <span className="text-[#A1A1AA] text-sm">
                    <span className="text-[#F7F7FB] font-bold">{count}</span>{" "}
                    {style.label}
                    {count !== 1 ? "s" : ""}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHANGELOG FEED */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Legend */}
          <div className="flex flex-wrap gap-3 mb-10">
            {(["feature", "improvement", "fix"] as const).map((cat) => {
              const style = CATEGORY_STYLES[cat];
              return (
                <span
                  key={cat}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${style.badge}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                  {style.label}
                </span>
              );
            })}
          </div>

          {/* Entries */}
          <div
            className="bg-white rounded-2xl border border-[#E4E4E7] px-6 sm:px-10"
            data-ocid="changelog-feed"
          >
            {sorted.map((entry, index) => (
              <ChangelogEntryRow
                key={entry.version}
                entry={entry}
                isLast={index === sorted.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SUBSCRIBE CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-[#E4E4E7]">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl ba-gradient mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
              aria-hidden="true"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0F14] mb-3">
            Get changelog updates in your inbox.
          </h2>
          <p className="text-[#A1A1AA] mb-8">
            We ship fast. Know about it first.
          </p>

          {subscribed ? (
            <div
              className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center"
              data-ocid="subscribe-success-state"
            >
              <div className="text-3xl mb-3">✓</div>
              <h3 className="text-[#0B0F14] font-bold text-lg mb-2">
                You're on the list
              </h3>
              <p className="text-[#A1A1AA] text-sm">
                We'll send you updates when we ship.
              </p>
              <button
                type="button"
                className="mt-4 text-[#7B3FE4] text-sm underline underline-offset-2"
                onClick={() => setSubscribed(false)}
              >
                Use a different email
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              data-ocid="subscribe-form"
            >
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 rounded-xl border-[#E4E4E7] focus:border-[#7B3FE4] focus:ring-[#7B3FE4]/20"
                data-ocid="subscribe-email-input"
              />
              <Button
                type="submit"
                className="ba-gradient text-white font-semibold rounded-xl px-7 whitespace-nowrap hover:opacity-90 transition-smooth shadow-md"
                data-ocid="subscribe-submit"
              >
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
