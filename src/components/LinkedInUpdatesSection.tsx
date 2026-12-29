import React from "react";
import { ExternalLink } from "lucide-react";
import { LINKEDIN_COMPANY_URL } from "@/data/linkedinPosts";
import { Logo } from "./Logo";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

const LinkedInWordmark: React.FC<{ className?: string }> = ({ className }) => (
  <span
    className={cn(
      "inline-flex items-center gap-0.5 font-sans font-bold tracking-tight text-[#0A66C2] select-none shrink-0",
      className
    )}
    aria-label="LinkedIn"
  >
    <span className="text-[15px] leading-none">Linked</span>
    <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-[3px] bg-[#0A66C2] text-white text-[12px] font-extrabold leading-none">
      in
    </span>
  </span>
);

export const LinkedInUpdatesSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div
      id="linkedin-updates"
      className="pt-8 mt-8 border-t border-border/70 scroll-mt-24"
    >
      <div className="rounded-xl border border-border bg-white text-slate-900 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs">
        <div className="flex items-start gap-4 min-w-0">
          <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center p-2">
            <Logo variant="dark" showText={false} size="sm" />
          </div>
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                Connect on LinkedIn
              </h3>
              <LinkedInWordmark />
            </div>
            <p className="text-sm text-slate-600 leading-relaxed max-w-[60ch]">
              {t("linkedin.cardDesc")}
            </p>
          </div>
        </div>

        <a
          href={LINKEDIN_COMPANY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-medium transition-colors shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A66C2] focus-visible:ring-offset-2"
        >
          <span>{t("linkedin.follow")}</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
