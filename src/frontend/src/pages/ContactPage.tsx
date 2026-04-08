import {
  CheckCircle2,
  ChevronRight,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { useState } from "react";

const contactOptions = [
  {
    icon: MessageSquare,
    title: "Send a message",
    detail: null,
    sub: "Fill out the form below and we'll get back to you within one business day.",
  },
  {
    icon: Phone,
    title: "Call us",
    detail: "+1 (800) 555-BOOK",
    sub: "Mon–Fri, 9am–6pm PT",
  },
  {
    icon: Mail,
    title: "Email us",
    detail: "hello@bookingagent.com",
    sub: "For general inquiries and partnerships.",
  },
];

const offices = [
  {
    city: "Nashville",
    badge: "HQ",
    address: "500 Broadway, Suite 900",
    cityState: "Nashville, TN 37203",
    phone: "+1 (615) 555-0190",
    mapLink: "https://maps.google.com/?q=500+Broadway+Nashville+TN",
  },
  {
    city: "Los Angeles",
    badge: null,
    address: "8484 Wilshire Blvd, Suite 310",
    cityState: "Beverly Hills, CA 90211",
    phone: "+1 (310) 555-0147",
    mapLink: "https://maps.google.com/?q=8484+Wilshire+Blvd+Beverly+Hills+CA",
  },
  {
    city: "New York",
    badge: null,
    address: "30 W 21st St, 8th Floor",
    cityState: "New York, NY 10010",
    phone: "+1 (212) 555-0183",
    mapLink: "https://maps.google.com/?q=30+W+21st+St+New+York+NY",
  },
];

const faqs = [
  {
    q: "Do you offer onboarding help?",
    a: "Every plan includes guided onboarding with a real team member.",
  },
  {
    q: "How fast is your support?",
    a: "Starter gets email (1 business day). Pro gets priority (same day). Enterprise gets a dedicated contact.",
  },
  {
    q: "Can I request a feature?",
    a: "Yes — our roadmap is community-driven. Vote on features in your dashboard.",
  },
  {
    q: "Is there a free trial?",
    a: "14 days, no credit card needed. Full access to all Pro features.",
  },
];

const subjectOptions = [
  "General Inquiry",
  "Request a Demo",
  "Enterprise Sales",
  "Bug Report",
  "Press / Media",
  "Partnership",
  "Other",
];

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  }

  return (
    <div className="min-h-screen bg-[#F7F7FB]">
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden pt-24 pb-20 px-4 ba-hero-bg">
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-ba-lavender mb-4 opacity-80">
            Get in touch
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#F7F7FB] leading-tight mb-5">
            We're real people.{" "}
            <span className="ba-gradient-text">Reach us like one.</span>
          </h1>
          <p className="text-lg md:text-xl text-[#A1A1AA] max-w-xl mx-auto leading-relaxed">
            Whether you have a question, want a demo, or just want to talk shop
            — our team responds fast.
          </p>
        </div>
      </section>

      {/* SECTION 2: CONTACT OPTIONS */}
      <section className="bg-[#F7F7FB] py-16 px-4 border-b border-[#E5E5EA]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactOptions.map((opt) => (
            <div
              key={opt.title}
              className="bg-white rounded-2xl p-7 shadow-sm border border-[#E5E5EA] ba-card-hover flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-xl ba-gradient flex items-center justify-center mb-1">
                <opt.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-[#0B0F14] text-lg">{opt.title}</h3>
              {opt.detail && (
                <p className="text-[#7B3FE4] font-semibold text-base">
                  {opt.detail}
                </p>
              )}
              <p className="text-[#A1A1AA] text-sm leading-relaxed">
                {opt.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: FORM + OFFICES */}
      <section className="bg-[#F7F7FB] py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* FORM — 60% */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-[#0B0F14] mb-2">
              Send us a message
            </h2>
            <p className="text-[#A1A1AA] text-sm mb-8">
              We'll get back to you within one business day.
            </p>

            {submitted ? (
              <div
                className="bg-white border border-[#E5E5EA] rounded-2xl p-10 flex flex-col items-center text-center gap-4 shadow-sm"
                data-ocid="contact-success"
              >
                <CheckCircle2 className="w-14 h-14 text-[#7B3FE4]" />
                <h3 className="text-xl font-bold text-[#0B0F14]">
                  Thanks! We'll be in touch.
                </h3>
                <p className="text-[#A1A1AA] text-sm max-w-xs">
                  Expect a reply within one business day. We actually read every
                  message.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      company: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="mt-2 text-sm text-[#7B3FE4] underline underline-offset-2 hover:opacity-75 transition-smooth"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl shadow-sm border border-[#E5E5EA] p-8 flex flex-col gap-5"
                data-ocid="contact-form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-semibold uppercase tracking-wide text-[#0B0F14]"
                    >
                      Full Name <span className="text-[#7B3FE4]">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jamie Rivera"
                      className="rounded-xl border border-[#E5E5EA] px-4 py-3 text-sm bg-[#FAFAFA] text-[#0B0F14] placeholder-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#7B3FE4]/40 focus:border-[#7B3FE4] transition-smooth"
                      data-ocid="input-name"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-semibold uppercase tracking-wide text-[#0B0F14]"
                    >
                      Work Email <span className="text-[#7B3FE4]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@venue.com"
                      className="rounded-xl border border-[#E5E5EA] px-4 py-3 text-sm bg-[#FAFAFA] text-[#0B0F14] placeholder-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#7B3FE4]/40 focus:border-[#7B3FE4] transition-smooth"
                      data-ocid="input-email"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="company"
                    className="text-xs font-semibold uppercase tracking-wide text-[#0B0F14]"
                  >
                    Company{" "}
                    <span className="text-[#A1A1AA] font-normal normal-case">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Ryman Auditorium"
                    className="rounded-xl border border-[#E5E5EA] px-4 py-3 text-sm bg-[#FAFAFA] text-[#0B0F14] placeholder-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#7B3FE4]/40 focus:border-[#7B3FE4] transition-smooth"
                    data-ocid="input-company"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs font-semibold uppercase tracking-wide text-[#0B0F14]"
                  >
                    Subject <span className="text-[#7B3FE4]">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="rounded-xl border border-[#E5E5EA] px-4 py-3 text-sm bg-[#FAFAFA] text-[#0B0F14] focus:outline-none focus:ring-2 focus:ring-[#7B3FE4]/40 focus:border-[#7B3FE4] transition-smooth appearance-none cursor-pointer"
                    data-ocid="select-subject"
                  >
                    <option value="" disabled>
                      Select a subject…
                    </option>
                    {subjectOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-semibold uppercase tracking-wide text-[#0B0F14]"
                  >
                    Message <span className="text-[#7B3FE4]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what's on your mind…"
                    className="rounded-xl border border-[#E5E5EA] px-4 py-3 text-sm bg-[#FAFAFA] text-[#0B0F14] placeholder-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#7B3FE4]/40 focus:border-[#7B3FE4] transition-smooth resize-none"
                    data-ocid="input-message"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="ba-gradient text-white font-semibold py-3.5 rounded-xl text-sm hover:opacity-90 transition-smooth disabled:opacity-60 disabled:cursor-not-allowed shadow-md hover:shadow-lg mt-1"
                  data-ocid="btn-submit-contact"
                >
                  {loading ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>

          {/* OFFICES — 40% */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <h2 className="text-2xl font-bold text-[#0B0F14] mb-2">
                Our offices
              </h2>
              <p className="text-[#A1A1AA] text-sm">
                Stop by or give us a ring.
              </p>
            </div>

            {offices.map((office) => (
              <div
                key={office.city}
                className="bg-white rounded-2xl shadow-sm border border-[#E5E5EA] overflow-hidden"
              >
                {/* Map placeholder */}
                <div className="h-28 bg-[#F0EFF6] flex items-center justify-center relative group">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <MapPin className="w-7 h-7 text-[#7B3FE4] opacity-30" />
                  </div>
                  <a
                    href={office.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 flex items-center gap-1.5 text-xs font-semibold text-[#7B3FE4] bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#7B3FE4]/20 hover:bg-[#7B3FE4] hover:text-white transition-smooth"
                    data-ocid={`map-link-${office.city.toLowerCase().replace(" ", "-")}`}
                  >
                    View on Map <ChevronRight className="w-3 h-3" />
                  </a>
                </div>

                {/* Office info */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-[#0B0F14] text-base">
                      {office.city}
                    </h3>
                    {office.badge && (
                      <span className="text-[10px] font-bold uppercase tracking-widest ba-gradient text-white px-2 py-0.5 rounded-full">
                        {office.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {office.address}
                    <br />
                    {office.cityState}
                  </p>
                  <p className="text-sm text-[#7B3FE4] font-medium mt-2">
                    {office.phone}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FAQ MINI */}
      <section className="bg-white py-20 px-4 border-t border-[#E5E5EA]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0B0F14] mb-10 text-center">
            Quick answers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-[#F7F7FB] rounded-2xl p-6 border border-[#E5E5EA]"
              >
                <h4 className="font-semibold text-[#0B0F14] text-sm mb-2">
                  {faq.q}
                </h4>
                <p className="text-[#A1A1AA] text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
