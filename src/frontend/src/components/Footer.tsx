import { Link } from "@tanstack/react-router";
import { Calendar, Instagram, Linkedin, Twitter } from "lucide-react";
import { useGetStartedModal } from "../contexts/GetStartedModalContext";

export function Footer() {
  const { open } = useGetStartedModal();
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname
      : "bookingagent.io";

  return (
    <footer
      className="bg-[#0B0F14] border-t border-white/10"
      data-ocid="footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand column — text wordmark, no image */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg ba-gradient flex items-center justify-center">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg leading-none">
                <span className="text-[#7B3FE4]">Booking</span>
                <span className="text-[#F7F7FB]"> Agent</span>
              </span>
            </Link>
            <p className="text-[#A1A1AA] text-sm leading-relaxed mb-5 max-w-xs">
              The operating system for live entertainment. Built for venue
              operators, talent buyers, promoters, and agents.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com/bookingagent"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-[#A1A1AA] hover:text-[#F7F7FB] hover:bg-white/10 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/bookingagent"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-[#A1A1AA] hover:text-[#F7F7FB] hover:bg-white/10 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/company/bookingagent"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-[#A1A1AA] hover:text-[#F7F7FB] hover:bg-white/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-[#F7F7FB] text-sm font-semibold mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Features", to: "/features" },
                { label: "Pricing", to: "/pricing" },
                { label: "Enterprise", to: "/enterprise" },
                { label: "Integrations", to: "/integrations" },
                { label: "What's New", to: "/changelog" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to as "/features"}
                    className="text-[#A1A1AA] text-sm hover:text-[#F7F7FB] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#F7F7FB] text-sm font-semibold mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Blog", to: "/blog" },
                { label: "Contact", to: "/contact" },
                { label: "About", to: "/about" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to as "/blog"}
                    className="text-[#A1A1AA] text-sm hover:text-[#F7F7FB] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={open}
                  className="text-[#A1A1AA] text-sm hover:text-[#F7F7FB] transition-colors"
                  data-ocid="footer-get-started"
                >
                  Get Started
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-[#F7F7FB] text-sm font-semibold mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Features Hub", to: "/features" },
                { label: "Integrations", to: "/integrations" },
                { label: "What's New", to: "/changelog" },
                { label: "Blog", to: "/blog" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to as "/features"}
                    className="text-[#A1A1AA] text-sm hover:text-[#F7F7FB] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-[#F7F7FB] text-sm font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {[
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Refund Policy", href: "/refund-policy" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#A1A1AA] text-sm hover:text-[#F7F7FB] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#A1A1AA] text-sm">
            © {year} Booking Agent. All rights reserved.
          </p>
          <p className="text-[#A1A1AA] text-sm">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A78BFA] hover:text-[#A78BFA]/80 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
