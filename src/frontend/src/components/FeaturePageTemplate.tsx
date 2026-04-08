import { useGetStartedModal } from "@/contexts/GetStartedModalContext";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export interface SubmoduleSection {
  label: string;
  heading: string;
  body: string;
  image?: string;
}

export interface ConnectedModule {
  name: string;
  href: string;
}

export interface FeaturePageProps {
  moduleName: string;
  hookLine: string;
  planBadge: string;
  submodules: SubmoduleSection[];
  connectedModules: ConnectedModule[];
  ocidPrefix: string;
  heroImage?: string;
  submoduleImages?: string[];
}

export function FeaturePageTemplate({
  moduleName,
  hookLine,
  planBadge,
  submodules,
  connectedModules,
  ocidPrefix,
}: FeaturePageProps) {
  const { open } = useGetStartedModal();

  return (
    <div className="bg-ba-offwhite">
      {/* ── HERO ── */}
      <section
        className="relative min-h-[70vh] flex items-end overflow-hidden ba-hero-bg"
        data-ocid={`${ocidPrefix}-hero`}
      >
        {/* Decorative purple radial glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(123,63,228,0.25) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-10 pt-32 pb-12">
          <span
            className="inline-flex items-center gap-2 ba-gradient text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5"
            data-ocid={`${ocidPrefix}-plan-badge`}
          >
            {planBadge}
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-ba-offwhite leading-tight max-w-3xl mb-5">
            {moduleName}
          </h1>
          <p className="text-lg md:text-xl text-ba-gray max-w-2xl mb-10 leading-relaxed">
            {hookLine}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              type="button"
              onClick={open}
              className="ba-gradient text-white font-semibold px-8 py-4 rounded-xl text-base shadow-lg hover:opacity-90 transition-smooth"
              data-ocid={`${ocidPrefix}-hero-start-free`}
            >
              Start Free
            </button>
            <button
              type="button"
              onClick={open}
              className="border border-ba-offwhite/40 text-ba-offwhite font-semibold px-8 py-4 rounded-xl text-base hover:bg-ba-offwhite/10 transition-smooth"
              data-ocid={`${ocidPrefix}-hero-book-demo`}
            >
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      {/* ── SUBMODULE WALKTHROUGH ── */}
      <section className="bg-white py-24 px-6 md:px-10">
        <div className="max-w-5xl mx-auto space-y-16">
          {submodules.map((section, i) => (
            <div
              key={section.label}
              className="max-w-2xl"
              data-ocid={`${ocidPrefix}-submodule-${i + 1}`}
            >
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-ba-purple mb-4 ba-gradient px-3 py-1.5 rounded-full text-white">
                {section.label}
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-ba-charcoal mb-4 leading-snug">
                {section.heading}
              </h2>
              <p className="text-ba-gray text-base leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT CONNECTS ── */}
      <section
        className="bg-ba-charcoal py-20 px-6 md:px-10"
        data-ocid={`${ocidPrefix}-connections`}
      >
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-black text-ba-offwhite mb-4">
            How it connects
          </h2>
          <p className="text-ba-gray text-base mb-12 max-w-xl mx-auto">
            {moduleName} doesn't operate in a vacuum. It feeds into — and pulls
            from — the other modules you already use.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3">
            <span className="px-5 py-2.5 rounded-full ba-gradient text-white font-bold text-sm shadow-md">
              {moduleName}
            </span>
            <span className="text-ba-gray text-xl">→</span>
            {connectedModules.map((mod, i) => (
              <div key={mod.name} className="flex items-center gap-3">
                <Link
                  to={mod.href}
                  className="px-5 py-2.5 rounded-full bg-ba-offwhite/10 text-ba-offwhite font-medium text-sm border border-ba-offwhite/20 hover:bg-ba-lavender/20 hover:border-ba-lavender/40 transition-smooth"
                  data-ocid={`${ocidPrefix}-connect-${mod.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {mod.name}
                </Link>
                {i < connectedModules.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-ba-gray opacity-50" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLAN AVAILABILITY ── */}
      <section
        className="bg-ba-offwhite py-16 px-6 md:px-10"
        data-ocid={`${ocidPrefix}-plan-availability`}
      >
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xl font-black text-ba-charcoal mb-4">
            Plan availability
          </h2>
          <span className="inline-block ba-gradient text-white font-semibold px-6 py-2 rounded-full text-sm shadow-md">
            {planBadge}
          </span>
          <p className="text-ba-gray text-sm mt-4 max-w-sm mx-auto">
            Not sure which plan is right for you?{" "}
            <Link
              to="/pricing"
              className="text-ba-purple font-semibold hover:underline"
            >
              Compare plans →
            </Link>
          </p>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section
        className="relative py-28 px-6 md:px-10 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0B0F14 0%, #3d1a8a 60%, #7B3FE4 100%)",
        }}
        data-ocid={`${ocidPrefix}-cta`}
      >
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #A78BFA, transparent 70%)",
            transform: "translate(30%, -30%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-ba-offwhite mb-5 leading-tight">
            Ready to try {moduleName}?
          </h2>
          <p className="text-ba-gray text-lg mb-10">
            Join 2,400+ venues and promoters already on Booking Agent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={open}
              className="bg-ba-offwhite text-ba-charcoal font-bold px-8 py-4 rounded-xl text-base shadow-lg hover:bg-white transition-smooth"
              data-ocid={`${ocidPrefix}-cta-start-free`}
            >
              Start Free
            </button>
            <button
              type="button"
              onClick={open}
              className="border-2 border-ba-offwhite/40 text-ba-offwhite font-semibold px-8 py-4 rounded-xl text-base hover:bg-ba-offwhite/10 transition-smooth"
              data-ocid={`${ocidPrefix}-cta-book-demo`}
            >
              Book a Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
