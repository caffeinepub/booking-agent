import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetStartedModal } from "@/contexts/GetStartedModalContext";
import { Check, Minus } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface PricingTier {
  id: string;
  name: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  tagline: string;
  features: string[];
  cta: string;
  ctaStyle: "outline-purple" | "gradient" | "outline-dark";
  recommended: boolean;
  badge?: string;
}

interface FeatureRow {
  name: string;
  starter: boolean;
  pro: boolean;
  enterprise: boolean;
}

interface FaqItem {
  question: string;
  answer: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 95,
    annualPrice: 76,
    tagline:
      "Perfect for independent venues and promoters just getting started.",
    features: [
      "Up to 3 users",
      "Event Calendar",
      "Artist Database (basic)",
      "CRM (up to 500 contacts)",
      "Venues management",
      "Email support",
    ],
    cta: "Start Free",
    ctaStyle: "outline-purple",
    recommended: false,
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 295,
    annualPrice: 236,
    tagline: "For growing operations that need more automation and deal flow.",
    features: [
      "Everything in Starter",
      "Up to 15 users",
      "Offers + Deal builder",
      "Invoicing with e-sign + Stripe",
      "Inbox (two-way email)",
      "Lead Capture forms",
      "Artist Database (full 1M+ search)",
      "Priority support",
    ],
    cta: "Start Free",
    ctaStyle: "gradient",
    recommended: true,
    badge: "Most Popular",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: null,
    annualPrice: null,
    tagline:
      "For large venues, multi-property operators, and regional networks.",
    features: [
      "Everything in Pro",
      "Unlimited users",
      "Finance module (reports, AP, QBO)",
      "Teams (permissions, white-label)",
      "Custom domain + SSO",
      "Dedicated success manager",
      "SLA guarantees",
      "Custom onboarding",
    ],
    cta: "Talk to Sales",
    ctaStyle: "outline-dark",
    recommended: false,
  },
];

const FEATURE_ROWS: FeatureRow[] = [
  { name: "Event Calendar", starter: true, pro: true, enterprise: true },
  { name: "Artist Database", starter: true, pro: true, enterprise: true },
  { name: "Offers", starter: false, pro: true, enterprise: true },
  { name: "Invoicing", starter: false, pro: true, enterprise: true },
  { name: "CRM", starter: true, pro: true, enterprise: true },
  { name: "Venues", starter: true, pro: true, enterprise: true },
  { name: "Finance", starter: false, pro: false, enterprise: true },
  { name: "Inbox", starter: false, pro: true, enterprise: true },
  { name: "Teams", starter: false, pro: false, enterprise: true },
  { name: "Lead Capture", starter: false, pro: true, enterprise: true },
];

const FAQS: FaqItem[] = [
  {
    question: "Can I try Booking Agent before paying?",
    answer:
      "Yes. Every plan starts with a 14-day free trial. No credit card required.",
  },
  {
    question: "What happens at the end of my trial?",
    answer:
      "You'll be prompted to choose a plan. Your data stays safe either way.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Anytime. Upgrades take effect immediately. Downgrades happen at your next billing cycle.",
  },
  {
    question: "Do you offer discounts for non-profits or schools?",
    answer:
      "We work with 50+ non-profit performing arts organizations. Reach out to our team for pricing.",
  },
  {
    question: "Is there a setup fee?",
    answer:
      "None. You can have your first event on the calendar within 20 minutes of signing up.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Visa, Mastercard, American Express, and ACH bank transfers for annual plans.",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function BillingToggle({
  annual,
  onChange,
}: {
  annual: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-3 mt-8">
      <span
        className={`text-sm font-medium ${!annual ? "text-ba-offwhite" : "text-ba-gray"}`}
      >
        Monthly
      </span>
      <button
        type="button"
        onClick={() => onChange(!annual)}
        className="relative w-12 h-6 rounded-full transition-smooth focus-visible:ring-2 focus-visible:ring-ba-lavender focus-visible:outline-none"
        style={{ background: annual ? "#7B3FE4" : "#374151" }}
        aria-label="Toggle annual billing"
        data-ocid="billing-toggle"
      >
        <span
          className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-smooth"
          style={{ transform: annual ? "translateX(24px)" : "translateX(0)" }}
        />
      </button>
      <span
        className={`text-sm font-medium ${annual ? "text-ba-offwhite" : "text-ba-gray"}`}
      >
        Annual
      </span>
      {annual && (
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full ba-gradient text-white">
          Save ~20%
        </span>
      )}
    </div>
  );
}

function FeatureCheck({ has }: { has: boolean }) {
  return has ? (
    <Check className="w-4 h-4 text-ba-purple mx-auto" aria-label="Included" />
  ) : (
    <Minus className="w-4 h-4 text-ba-gray mx-auto" aria-label="Not included" />
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const { open: openModal } = useGetStartedModal();

  function handleCtaClick(tier: PricingTier) {
    if (tier.id === "enterprise") {
      window.location.href = "/contact";
    } else {
      openModal();
    }
  }

  function getPrice(tier: PricingTier) {
    if (!tier.monthlyPrice) return null;
    return annual ? tier.annualPrice : tier.monthlyPrice;
  }

  return (
    <div className="min-h-screen">
      {/* ── SECTION 1: Hero ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24 px-4 text-center ba-hero-bg">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 max-w-2xl mx-auto"
        >
          <span className="text-ba-lavender text-sm font-semibold uppercase tracking-widest mb-4 block">
            Pricing
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-ba-offwhite leading-tight mb-4">
            Simple pricing.{" "}
            <span className="ba-gradient-text">No surprises.</span>
          </h1>
          <p className="text-ba-gray text-lg md:text-xl leading-relaxed">
            Pay for what your team actually uses. Start free, scale when you're
            ready.
          </p>
          <BillingToggle annual={annual} onChange={setAnnual} />
        </motion.div>
      </section>

      {/* ── SECTION 2: Pricing Tiers ───────────────────────────────────── */}
      <section className="bg-ba-offwhite py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {TIERS.map((tier, index) => {
            const price = getPrice(tier);
            const isRecommended = tier.recommended;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className={[
                  "relative flex flex-col rounded-2xl p-8 bg-white",
                  isRecommended
                    ? "ring-2 ring-ba-purple shadow-xl md:scale-[1.02]"
                    : "border border-border shadow-md",
                ].join(" ")}
                data-ocid={`pricing-card-${tier.id}`}
              >
                {/* Badge */}
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <Badge className="ba-gradient text-white border-0 px-3 py-1 text-xs font-semibold shadow">
                      {tier.badge}
                    </Badge>
                  </div>
                )}

                {/* Header */}
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-ba-charcoal mb-1">
                    {tier.name}
                  </h2>
                  <p className="text-ba-gray text-sm leading-relaxed">
                    {tier.tagline}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  {price !== null ? (
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-extrabold text-ba-charcoal">
                        ${price}
                      </span>
                      <span className="text-ba-gray text-sm mb-1.5">/mo</span>
                    </div>
                  ) : (
                    <div className="text-3xl font-extrabold text-ba-charcoal">
                      Custom
                    </div>
                  )}
                  {annual && price !== null && (
                    <p className="text-xs text-ba-gray mt-1">
                      Billed annually — ${price * 12}/yr
                    </p>
                  )}
                  {!annual && price !== null && tier.annualPrice !== null && (
                    <p className="text-xs text-ba-lavender mt-1">
                      Switch to annual and save $
                      {tier.monthlyPrice! - tier.annualPrice}/mo
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-ba-charcoal"
                    >
                      <Check className="w-4 h-4 text-ba-purple mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                {tier.ctaStyle === "gradient" && (
                  <button
                    type="button"
                    onClick={() => handleCtaClick(tier)}
                    className="w-full py-3 px-6 rounded-xl ba-gradient text-white font-semibold text-sm transition-smooth hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ba-purple focus-visible:outline-none"
                    data-ocid={`cta-${tier.id}`}
                  >
                    {tier.cta}
                  </button>
                )}
                {tier.ctaStyle === "outline-purple" && (
                  <button
                    type="button"
                    onClick={() => handleCtaClick(tier)}
                    className="w-full py-3 px-6 rounded-xl border-2 border-ba-purple text-ba-purple font-semibold text-sm transition-smooth hover:bg-ba-purple hover:text-white focus-visible:ring-2 focus-visible:ring-ba-purple focus-visible:outline-none"
                    data-ocid={`cta-${tier.id}`}
                  >
                    {tier.cta}
                  </button>
                )}
                {tier.ctaStyle === "outline-dark" && (
                  <button
                    type="button"
                    onClick={() => handleCtaClick(tier)}
                    className="w-full py-3 px-6 rounded-xl border-2 border-ba-charcoal text-ba-charcoal font-semibold text-sm transition-smooth hover:bg-ba-charcoal hover:text-ba-offwhite focus-visible:ring-2 focus-visible:ring-ba-charcoal focus-visible:outline-none"
                    data-ocid={`cta-${tier.id}`}
                  >
                    {tier.cta}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── SECTION 3: Feature Comparison Table ───────────────────────── */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-ba-charcoal mb-3">
              See what's included
            </h2>
            <p className="text-ba-gray">
              A side-by-side look at every feature across plans.
            </p>
          </motion.div>

          <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
            <table
              className="w-full text-sm"
              data-ocid="feature-comparison-table"
            >
              <thead className="sticky top-0 z-10">
                <tr className="bg-ba-charcoal text-ba-offwhite">
                  <th className="py-4 px-6 text-left font-semibold w-1/2">
                    Feature
                  </th>
                  <th className="py-4 px-4 text-center font-semibold w-1/6">
                    Starter
                  </th>
                  <th className="py-4 px-4 text-center font-semibold w-1/6 text-ba-lavender">
                    Pro
                  </th>
                  <th className="py-4 px-4 text-center font-semibold w-1/6">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {FEATURE_ROWS.map((row, i) => (
                  <tr
                    key={row.name}
                    className={i % 2 === 0 ? "bg-ba-offwhite/60" : "bg-white"}
                  >
                    <td className="py-3.5 px-6 text-ba-charcoal font-medium">
                      {row.name}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <FeatureCheck has={row.starter} />
                    </td>
                    <td className="py-3.5 px-4 text-center bg-ba-purple/5">
                      <FeatureCheck has={row.pro} />
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <FeatureCheck has={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: FAQ Accordion ───────────────────────────────────── */}
      <section className="bg-ba-offwhite/70 py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-ba-charcoal mb-3">
              Got questions? We've got answers.
            </h2>
          </motion.div>

          <Accordion
            type="single"
            collapsible
            className="space-y-3"
            data-ocid="faq-accordion"
          >
            {FAQS.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
              >
                <AccordionItem
                  value={`faq-${index}`}
                  className="bg-white rounded-xl border border-border shadow-sm px-6 data-[state=open]:shadow-md data-[state=open]:ring-1 data-[state=open]:ring-ba-purple/20"
                  data-ocid={`faq-item-${index}`}
                >
                  <AccordionTrigger className="text-ba-charcoal font-semibold text-left py-5 hover:no-underline hover:text-ba-purple transition-smooth">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-ba-gray leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── SECTION 5: Final CTA ───────────────────────────────────────── */}
      <section
        className="py-24 px-4 text-center"
        style={{
          background:
            "linear-gradient(135deg, #0B0F14 0%, #1a0d35 50%, #0B0F14 100%)",
        }}
        data-ocid="pricing-final-cta"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-ba-offwhite mb-4 leading-tight">
            Still deciding?{" "}
            <span className="ba-gradient-text">
              Talk to someone who gets it.
            </span>
          </h2>
          <p className="text-ba-gray text-lg leading-relaxed mb-10">
            Our team comes from live events. We'll walk you through exactly what
            makes sense for your operation.
          </p>
          <Button
            type="button"
            onClick={() => {
              window.location.href = "/contact";
            }}
            className="bg-ba-offwhite text-ba-charcoal font-semibold px-8 py-3 rounded-xl text-sm hover:bg-white transition-smooth shadow-lg"
            data-ocid="book-call-cta"
          >
            Book a call
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
