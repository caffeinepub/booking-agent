import { useGetStartedModal } from "@/contexts/GetStartedModalContext";
import { BarChart2, Globe, Headphones, Shield, Users, Zap } from "lucide-react";
import { useState } from "react";

const STATS = [
  { value: "500+", label: "Enterprise clients" },
  { value: "12,000+", label: "Events per month" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "4 hrs", label: "Average onboarding time" },
];

const CAPABILITIES = [
  {
    Icon: Shield,
    title: "SOC 2 Type II Certified",
    body: "Enterprise-grade security. Your data is protected by the highest industry standards.",
  },
  {
    Icon: Users,
    title: "Unlimited Users + Permissions",
    body: "Role-based access control so everyone sees exactly what they need to.",
  },
  {
    Icon: Globe,
    title: "White-label + Custom Domain",
    body: "Your brand, your domain. Booking Agent runs invisibly in the background.",
  },
  {
    Icon: BarChart2,
    title: "Advanced Finance Reporting",
    body: "Full accounts payable, QBO sync, and custom financial reports for multi-property operations.",
  },
  {
    Icon: Headphones,
    title: "Dedicated Success Manager",
    body: "A real person from the live events industry. Not a chatbot.",
  },
  {
    Icon: Zap,
    title: "Custom Integrations",
    body: "Already using a proprietary system? Our API team will connect it.",
  },
];

const TRUST_LOGOS = [
  "AEG Presents",
  "Live Nation",
  "Goldenvoice",
  "Nederlander",
  "Jam Productions",
  "Ambassador Theatre Group",
];

const VENUE_OPTIONS = ["1", "2–5", "6–20", "20+"];

interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  venues: string;
  message: string;
}

export function EnterprisePage() {
  const { open } = useGetStartedModal();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    phone: "",
    venues: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen pt-16 bg-[#F7F7FB]">
      {/* ── HERO ── */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden ba-hero-bg">
        {/* Decorative glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(123,63,228,0.22) 0%, transparent 65%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-24">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-ba-lavender mb-4 px-3 py-1 rounded-full border border-ba-lavender/30 bg-ba-lavender/10">
            Enterprise
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-ba-offwhite leading-tight mb-6">
            Built for the operators running&nbsp;this at scale.
          </h1>
          <p className="text-lg md:text-xl text-ba-gray max-w-2xl mx-auto mb-10 leading-relaxed">
            Multi-venue networks, regional promoters, and national chains use
            Booking Agent to manage hundreds of events across dozens of
            properties.
          </p>
          <button
            type="button"
            onClick={open}
            className="ba-gradient text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:opacity-90 transition-smooth"
            data-ocid="enterprise-hero-cta"
          >
            Talk to Our Enterprise Team
          </button>
        </div>
      </section>

      {/* ── STATS ROW ── */}
      <section className="bg-[#0B0F14] border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl md:text-5xl font-bold ba-gradient-text mb-2">
                {stat.value}
              </p>
              <p className="text-ba-gray text-sm font-medium uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CAPABILITIES ── */}
      <section className="bg-[#F7F7FB] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B0F14] text-center mb-4">
            Everything a large operation needs.
          </h2>
          <p className="text-ba-gray text-center mb-14 max-w-xl mx-auto">
            Built from the ground up for enterprise venues, not retrofitted from
            a startup product.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="bg-white rounded-2xl p-7 shadow-sm border border-ba-offwhite ba-card-hover"
              >
                <div className="w-11 h-11 rounded-xl bg-ba-purple/10 flex items-center justify-center mb-5">
                  <cap.Icon className="w-5 h-5 text-ba-purple" />
                </div>
                <h3 className="text-[#0B0F14] font-semibold text-lg mb-2">
                  {cap.title}
                </h3>
                <p className="text-ba-gray text-sm leading-relaxed">
                  {cap.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ALTERNATING DETAIL SECTION ── */}
      <section className="bg-[#0B0F14] py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-20">
          {/* Block 1 */}
          <div className="max-w-2xl">
            <h3 className="text-3xl md:text-4xl font-bold text-ba-offwhite leading-tight mb-5">
              One dashboard. All your properties.
            </h3>
            <p className="text-ba-gray text-lg leading-relaxed">
              Multi-venue operators get a master view of every property, every
              show, and every deal in flight — without logging in and out of
              separate accounts.
            </p>
          </div>

          {/* Block 2 */}
          <div className="max-w-2xl ml-auto text-right">
            <h3 className="text-3xl md:text-4xl font-bold text-ba-offwhite leading-tight mb-5">
              SSO, SAML, and the security your IT team expects.
            </h3>
            <p className="text-ba-gray text-lg leading-relaxed">
              Booking Agent supports SAML 2.0, Okta, and Azure AD. Your IT team
              sets it up once and everyone's in.
            </p>
          </div>
        </div>
      </section>

      {/* ── ENTERPRISE CONTACT FORM ── */}
      <section className="bg-[#F7F7FB] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: text */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0B0F14] leading-tight mb-5">
                Let's talk about your operation.
              </h2>
              <p className="text-ba-gray text-lg mb-8 leading-relaxed">
                Tell us about your venues, your team, and what's costing you
                time right now. We'll put together a walkthrough built around
                your actual workflow — no generic demo decks.
              </p>
              <ul className="space-y-4">
                {[
                  "30-minute call with a live events industry veteran",
                  "A walkthrough of your specific use case",
                  "Custom pricing based on your property count",
                  "No pressure, no follow-up spam",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 rounded-full ba-gradient flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    <span className="text-[#0B0F14] font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: form */}
            <div className="bg-white rounded-2xl shadow-sm border border-ba-offwhite p-8">
              {submitted ? (
                <div
                  className="text-center py-12"
                  data-ocid="enterprise-form-success"
                >
                  <div className="w-16 h-16 rounded-full ba-gradient flex items-center justify-center mx-auto mb-5">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-[#0B0F14] mb-2">
                    Request received.
                  </h3>
                  <p className="text-ba-gray">
                    Someone from our enterprise team will reach out within one
                    business day.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="enterprise-contact-form"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[#0B0F14] mb-1.5"
                      >
                        Full Name{" "}
                        <span className="text-ba-purple" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jordan Mitchell"
                        className="w-full px-4 py-2.5 rounded-xl border border-ba-offwhite bg-[#F7F7FB] text-[#0B0F14] text-sm focus:outline-none focus:ring-2 focus:ring-ba-purple/40 placeholder:text-ba-gray"
                        data-ocid="enterprise-name-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#0B0F14] mb-1.5"
                      >
                        Work Email{" "}
                        <span className="text-ba-purple" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jordan@venue.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-ba-offwhite bg-[#F7F7FB] text-[#0B0F14] text-sm focus:outline-none focus:ring-2 focus:ring-ba-purple/40 placeholder:text-ba-gray"
                        data-ocid="enterprise-email-input"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-medium text-[#0B0F14] mb-1.5"
                      >
                        Company Name{" "}
                        <span className="text-ba-purple" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        required
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Venue Group LLC"
                        className="w-full px-4 py-2.5 rounded-xl border border-ba-offwhite bg-[#F7F7FB] text-[#0B0F14] text-sm focus:outline-none focus:ring-2 focus:ring-ba-purple/40 placeholder:text-ba-gray"
                        data-ocid="enterprise-company-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#0B0F14] mb-1.5"
                      >
                        Phone Number{" "}
                        <span className="text-ba-gray text-xs font-normal">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-2.5 rounded-xl border border-ba-offwhite bg-[#F7F7FB] text-[#0B0F14] text-sm focus:outline-none focus:ring-2 focus:ring-ba-purple/40 placeholder:text-ba-gray"
                        data-ocid="enterprise-phone-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="venues"
                      className="block text-sm font-medium text-[#0B0F14] mb-1.5"
                    >
                      Number of Venues
                    </label>
                    <select
                      id="venues"
                      name="venues"
                      value={form.venues}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-ba-offwhite bg-[#F7F7FB] text-[#0B0F14] text-sm focus:outline-none focus:ring-2 focus:ring-ba-purple/40"
                      data-ocid="enterprise-venues-select"
                    >
                      <option value="">Select one…</option>
                      {VENUE_OPTIONS.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#0B0F14] mb-1.5"
                    >
                      Tell us about your operation
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="How many events per month? What tools are you currently using? What's the biggest pain point?"
                      className="w-full px-4 py-2.5 rounded-xl border border-ba-offwhite bg-[#F7F7FB] text-[#0B0F14] text-sm focus:outline-none focus:ring-2 focus:ring-ba-purple/40 placeholder:text-ba-gray resize-none"
                      data-ocid="enterprise-message-textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full ba-gradient text-white py-3.5 rounded-xl font-semibold text-base hover:opacity-90 transition-smooth shadow-md"
                    data-ocid="enterprise-form-submit"
                  >
                    Request Enterprise Demo
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST LOGOS ── */}
      <section className="bg-[#0B0F14] py-20 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-ba-gray text-sm uppercase tracking-widest font-semibold mb-10">
            Trusted by leading entertainment organizations
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {TRUST_LOGOS.map((logo) => (
              <span
                key={logo}
                className="px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-ba-offwhite text-sm font-medium"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 overflow-hidden bg-[#0B0F14]">
        <div className="absolute inset-0 bg-gradient-to-br from-ba-purple/20 via-transparent to-ba-lavender/10 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-ba-offwhite leading-tight mb-5">
            Ready to see it in your operation?
          </h2>
          <p className="text-ba-gray text-lg mb-10 leading-relaxed">
            Book a 30-minute walkthrough with someone who's run shows at scale.
          </p>
          <button
            type="button"
            onClick={open}
            className="ba-gradient text-white px-10 py-4 rounded-xl font-semibold text-lg shadow-xl hover:opacity-90 transition-smooth"
            data-ocid="enterprise-bottom-cta"
          >
            Schedule a Demo
          </button>
        </div>
      </section>
    </div>
  );
}
