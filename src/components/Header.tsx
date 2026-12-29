import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/servicesData";
import { useLanguage } from "@/i18n/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onOpenQuote: () => void;
  onOpenSitemap?: () => void;
  onOpenShare?: () => void;
  onReturnToSatellite?: () => void;
}

const PRIMARY_NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Events", href: "#events" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const Header: React.FC<HeaderProps> = ({
  onOpenQuote,
  onOpenSitemap,
  onOpenShare,
  onReturnToSatellite,
}) => {
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const getNavLabel = (label: string) => {
    switch (label) {
      case "Home":
        return t("nav.home");
      case "About":
        return t("nav.about");
      case "Director":
        return t("nav.director");
      case "Services":
        return t("nav.services");
      case "Projects":
        return t("nav.projects");
      case "Insights":
        return t("nav.insights");
      case "Events":
        return t("nav.events");
      case "Contact":
        return t("nav.contact");
      default:
        return label;
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }
    }
  };

  return (
    <header
      id="main-header"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 border-b",
        isScrolled
          ? "bg-gradient-to-r from-[#0B1B36]/95 via-[#13315C]/95 to-[#1B4A8B]/95 backdrop-blur-md border-white/15 shadow-lg shadow-[#0B1B36]/20"
          : "bg-gradient-to-r from-[#0B1B36]/92 via-[#13315C]/92 to-[#1D4ED8]/90 backdrop-blur-sm border-white/12 shadow-md shadow-[#0B1B36]/15"
      )}
    >
      {/* Strict 3-zone top bar contract */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent">
        {/* Zone 1: Company Logo & Brand Wordmark */}
        <a
          id="nav-brand-link"
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="inline-flex items-center shrink-0 hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 rounded-md"
        >
          <Logo variant="light" size="sm" subtitleColor="#CBD5E1" subtitle={t("company.shortSubtitle")} />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          id="desktop-navigation-menu"
          aria-label={t("nav.primaryNavAria")}
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-100"
        >
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-slate-100 hover:text-white transition-colors whitespace-nowrap shrink-0 relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-sky-300 after:rounded-full after:transition-all hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 rounded-sm"
            >
              {getNavLabel(item.label)}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action (+ Mobile menu trigger on narrow viewports) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            id="header-get-quote-btn"
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-white text-[#0B1B36] hover:bg-sky-50 text-xs sm:text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-px cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#13315C]"
          >
            {t("nav.getQuote")}
          </button>

          <button
            id="mobile-menu-toggle-btn"
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-white hover:bg-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            aria-expanded={isMobileMenuOpen}
            aria-label={t("nav.toggleMenuAria")}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-border bg-background/98 backdrop-blur-md px-5 py-4 space-y-2 max-h-[calc(100dvh-3.5rem)] overflow-y-auto"
        >
          <div className="pb-3 border-b border-border/70">
            <LanguageSelector variant="mobile" />
          </div>

          <div className="space-y-1 py-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors min-h-[44px]"
              >
                {getNavLabel(item.label)}
              </a>
            ))}
            <a
              href="#corporate-charter"
              onClick={(e) => handleNavClick(e, "#corporate-charter")}
              className="flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors min-h-[44px]"
            >
              {t("nav.charter")}
            </a>
          </div>

          <div className="pt-3 border-t border-border/70 grid grid-cols-2 gap-2">
            {onOpenSitemap && (
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenSitemap();
                }}
                className="px-3 py-2.5 rounded-lg border border-border bg-background text-xs font-medium text-foreground hover:bg-muted cursor-pointer min-h-[44px]"
              >
                {t("nav.sitemap")}
              </button>
            )}
            {onOpenShare && (
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenShare();
                }}
                className="px-3 py-2.5 rounded-lg border border-border bg-background text-xs font-medium text-foreground hover:bg-muted cursor-pointer min-h-[44px]"
              >
                {t("nav.shareWebsite")}
              </button>
            )}
          </div>

          {onReturnToSatellite && (
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onReturnToSatellite();
              }}
              className="w-full px-4 py-2.5 rounded-lg border border-border bg-muted/60 text-xs font-medium text-foreground hover:bg-muted cursor-pointer min-h-[44px]"
            >
              Satellite Map
            </button>
          )}

          <button
            id="mobile-menu-get-quote-btn"
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenQuote();
            }}
            className="w-full px-4 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium cursor-pointer min-h-[44px]"
          >
            {t("nav.getQuote")}
          </button>
        </div>
      )}
    </header>
  );
};
