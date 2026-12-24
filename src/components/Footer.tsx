import React from "react";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/data/servicesData";
import { useLanguage } from "@/i18n/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
  onOpenSitemap?: () => void;
  onOpenShare?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacy,
  onOpenTerms,
  onOpenSitemap,
  onOpenShare,
}) => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }
    }
  };

  const getNavLabel = (label: string): string => {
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

  return (
    <footer
      id="main-footer"
      className="w-full bg-background/90 backdrop-blur-md border-t border-border/80 text-foreground"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Brand */}
          <div className="space-y-3">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="text-xl font-bold tracking-tight text-foreground font-['Poppins']"
            >
              {t("company.brandTitle")}
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              {t("footer.tagline")}
            </p>
            <p className="text-xs text-muted-foreground">
              {t("company.name")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">
              {t("footer.quickLinks")}
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-6 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {getNavLabel(link.label)}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#corporate-charter"
                  onClick={(e) => handleNavClick(e, "#corporate-charter")}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {t("badge.charter")}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSitemap}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  {t("nav.sitemap")}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 md:text-right flex flex-col md:items-end">
            <h4 className="text-sm font-semibold text-foreground mb-1">
              {t("footer.contactUs")}
            </h4>
            <div className="flex items-start md:justify-end gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{t("company.location")}</span>
            </div>
            <div className="flex items-center md:justify-end gap-2 text-sm text-muted-foreground">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-primary transition-colors">
                {COMPANY_INFO.email}
              </a>
            </div>
            <div className="flex items-start md:justify-end gap-2 text-sm text-muted-foreground">
              <Phone className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div className="flex flex-col md:items-end space-y-0.5 tabular-nums">
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-primary transition-colors">
                  {t("company.phonePrefix")} {COMPANY_INFO.phone}
                </a>
                <a href={`tel:${COMPANY_INFO.phone2}`} className="hover:text-primary transition-colors text-xs">
                  {t("company.phonePrefix")} {COMPANY_INFO.phone2}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/70 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {t("company.name")}. {t("footer.rights")}
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 sm:gap-5">
            <div className="bg-slate-900 rounded-md px-1 py-0.5">
              <LanguageSelector variant="footer" />
            </div>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              {t("footer.privacy")}
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              {t("footer.terms")}
            </button>
            {onOpenShare && (
              <button
                type="button"
                onClick={onOpenShare}
                className="hover:text-foreground transition-colors cursor-pointer"
              >
                {t("nav.share")}
              </button>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors cursor-pointer"
              aria-label={t("footer.backToTop")}
            >
              <span>{t("footer.backToTop")}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
