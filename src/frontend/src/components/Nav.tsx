import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  Building2,
  Calendar,
  ChevronDown,
  FileText,
  FormInput,
  Inbox,
  Menu,
  Music,
  Receipt,
  Shield,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useGetStartedModal } from "../contexts/GetStartedModalContext";
import { FEATURE_MODULES } from "../data/constants";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Calendar,
  Music,
  FileText,
  Receipt,
  Users,
  Building2,
  BarChart3,
  Inbox,
  Shield,
  FormInput,
};

export function Nav() {
  const { open } = useGetStartedModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [mobileFeaturesOpen, setMobileFeaturesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setFeaturesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0B0F14] border-b border-white/10 shadow-lg"
            : "bg-[#0B0F14]"
        }`}
        data-ocid="main-nav"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo — text wordmark */}
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0"
              data-ocid="nav-logo"
            >
              {/* Purple accent icon */}
              <div className="w-7 h-7 rounded-lg ba-gradient flex items-center justify-center">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg leading-none">
                <span className="text-[#7B3FE4]">Booking</span>
                <span className="text-[#F7F7FB]"> Agent</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {/* Features dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setFeaturesOpen(!featuresOpen)}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#A1A1AA] hover:text-[#F7F7FB] transition-colors rounded-md"
                  data-ocid="nav-features-trigger"
                >
                  Features
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${featuresOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {featuresOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[600px] bg-[#0B0F14] border border-white/10 rounded-xl shadow-2xl p-5"
                    data-ocid="nav-features-dropdown"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {FEATURE_MODULES.map((mod) => {
                        const Icon = ICON_MAP[mod.icon] || Calendar;
                        return (
                          <Link
                            key={mod.id}
                            to={mod.href as "/features"}
                            className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group"
                            onClick={() => setFeaturesOpen(false)}
                            data-ocid={`nav-feature-${mod.id}`}
                          >
                            <div className="w-8 h-8 rounded-lg ba-gradient flex items-center justify-center shrink-0 mt-0.5">
                              <Icon className="w-4 h-4 text-white" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[#F7F7FB] text-sm font-medium group-hover:text-white">
                                {mod.name}
                              </div>
                              <div className="text-[#A1A1AA] text-xs mt-0.5 leading-snug truncate">
                                {mod.description}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <Link
                        to="/features"
                        className="text-sm text-[#A78BFA] hover:text-[#A78BFA]/80 font-medium transition-colors"
                        onClick={() => setFeaturesOpen(false)}
                      >
                        View all features →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              {[
                { label: "Pricing", to: "/pricing" },
                { label: "Enterprise", to: "/enterprise" },
                { label: "Blog", to: "/blog" },
                { label: "Contact", to: "/contact" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to as "/pricing"}
                  className="px-3 py-2 text-sm font-medium text-[#A1A1AA] hover:text-[#F7F7FB] transition-colors rounded-md"
                  activeProps={{
                    className:
                      "px-3 py-2 text-sm font-medium text-[#7B3FE4] rounded-md",
                  }}
                  data-ocid={`nav-link-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="text-[#A1A1AA] hover:text-[#F7F7FB] hover:bg-white/5"
                data-ocid="nav-login-btn"
                onClick={() => {
                  window.location.href = "https://app.bookingagent.io/login";
                }}
              >
                Login
              </Button>
              <Button
                size="sm"
                onClick={open}
                className="ba-gradient text-white border-0 hover:opacity-90 font-semibold px-4"
                data-ocid="nav-get-started-btn"
              >
                Get Started
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-[#F7F7FB] p-2 rounded-md"
              aria-label="Toggle mobile menu"
              data-ocid="nav-mobile-toggle"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0B0F14] flex flex-col pt-16"
          data-ocid="nav-mobile-drawer"
        >
          <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
            {/* Features accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileFeaturesOpen(!mobileFeaturesOpen)}
                className="flex items-center justify-between w-full px-3 py-3 text-base font-medium text-[#F7F7FB] rounded-lg hover:bg-white/5"
              >
                Features
                <ChevronDown
                  className={`w-5 h-5 text-[#A1A1AA] transition-transform ${mobileFeaturesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileFeaturesOpen && (
                <div className="pl-4 mt-1 space-y-1">
                  {FEATURE_MODULES.map((mod) => {
                    const Icon = ICON_MAP[mod.icon] || Calendar;
                    return (
                      <Link
                        key={mod.id}
                        to={mod.href as "/features"}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-[#A1A1AA] hover:text-[#F7F7FB] rounded-lg hover:bg-white/5"
                        onClick={() => setMobileOpen(false)}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        {mod.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
            {[
              { label: "Pricing", to: "/pricing" },
              { label: "Enterprise", to: "/enterprise" },
              { label: "Blog", to: "/blog" },
              { label: "Contact", to: "/contact" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to as "/pricing"}
                className="block px-3 py-3 text-base font-medium text-[#F7F7FB] rounded-lg hover:bg-white/5"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="px-4 pb-8 pt-4 border-t border-white/10 flex flex-col gap-3">
            <Button
              variant="ghost"
              className="w-full text-[#A1A1AA] hover:text-[#F7F7FB] hover:bg-white/5 border border-white/10"
              onClick={() => {
                setMobileOpen(false);
                window.location.href = "https://app.bookingagent.io/login";
              }}
              data-ocid="nav-mobile-login-btn"
            >
              Login
            </Button>
            <Button
              onClick={() => {
                setMobileOpen(false);
                open();
              }}
              className="w-full ba-gradient text-white border-0 hover:opacity-90 font-semibold"
              data-ocid="nav-mobile-get-started-btn"
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
