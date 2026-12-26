import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Send,
  ThumbsUp,
} from "lucide-react";
import {
  LINKEDIN_COMPANY_URL,
  LINKEDIN_POSTS,
  type LinkedInPost,
} from "@/data/linkedinPosts";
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

const LinkedInPostCard: React.FC<{ post: LinkedInPost }> = ({ post }) => {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const authorName = post.authorName || t("company.name");
  const textContent = post.text || "";
  const shouldTruncate = textContent.length > 155;
  const visibleText =
    expanded || !shouldTruncate
      ? textContent
      : `${textContent.slice(0, 155).trimEnd()} `;

  const shareHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    post.url
  )}`;

  // If the user supplies an official LinkedIn iframe embed URL, render it directly
  if (post.embedUrl) {
    return (
      <article className="snap-start shrink-0 w-[86vw] sm:w-[370px] lg:w-[calc((100%-2.5rem)/3)] min-w-[300px] h-[560px] rounded-xl border border-border/80 bg-white overflow-hidden shadow-xs flex flex-col">
        <iframe
          src={post.embedUrl}
          title={post.headline || `${authorName} LinkedIn post`}
          loading="lazy"
          className="w-full h-full flex-1 border-0 bg-white"
          allowFullScreen
        />
      </article>
    );
  }

  return (
    <article className="snap-start shrink-0 w-[86vw] sm:w-[370px] lg:w-[calc((100%-2.5rem)/3)] min-w-[290px] rounded-xl border border-border/80 bg-white text-slate-900 overflow-hidden shadow-xs flex flex-col justify-between transition-shadow duration-200 hover:shadow-md">
      <div>
        {/* Card Header */}
        <div className="p-4 pb-3 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <a
              href={LINKEDIN_COMPANY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 w-10 h-10 rounded-md border border-slate-200 bg-white flex items-center justify-center overflow-hidden p-1"
              aria-label={authorName}
            >
              <Logo variant="dark" showText={false} size="sm" />
            </a>
            <div className="min-w-0">
              <a
                href={LINKEDIN_COMPANY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[13px] font-semibold text-slate-900 hover:text-[#0A66C2] hover:underline truncate"
              >
                {authorName}
              </a>
              {post.followersLabel && (
                <p className="text-[11px] text-slate-500 leading-tight truncate">
                  {post.followersLabel}
                </p>
              )}
              {(post.publishedLabel || post.edited) && (
                <p className="text-[11px] text-slate-500 leading-tight flex items-center gap-1 mt-0.5">
                  {post.publishedLabel && <span>{post.publishedLabel}</span>}
                  {post.publishedLabel && post.edited && (
                    <span aria-hidden="true">•</span>
                  )}
                  {post.edited && <span>{t("linkedin.edited")}</span>}
                </p>
              )}
            </div>
          </div>

          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 pt-0.5 hover:opacity-85 transition-opacity"
            title={t("linkedin.viewPost")}
          >
            <LinkedInWordmark />
          </a>
        </div>

        {/* Post Copy */}
        {(post.headline || textContent) && (
          <div className="px-4 pb-3 text-[13px] leading-[1.45] text-slate-800 space-y-1.5">
            {post.headline && (
              <p className="font-semibold text-slate-900">{post.headline}</p>
            )}
            {textContent && (
              <p className="whitespace-pre-line">
                {visibleText}
                {shouldTruncate && (
                  <button
                    type="button"
                    onClick={() => setExpanded((prev) => !prev)}
                    className="font-medium text-slate-500 hover:text-[#0A66C2] cursor-pointer"
                  >
                    {expanded ? ` ${t("linkedin.less")}` : t("linkedin.more")}
                  </button>
                )}
              </p>
            )}
          </div>
        )}

        {/* Media / Document Preview */}
        {post.imageUrl && (
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative w-full bg-slate-100 overflow-hidden group"
          >
            {(post.documentTitle || post.documentPages) && (
              <div className="bg-slate-800/95 text-white px-3.5 py-2 text-[12px] font-medium flex items-center gap-1.5 truncate">
                {post.documentTitle && (
                  <span className="truncate">{post.documentTitle}</span>
                )}
                {post.documentTitle && post.documentPages && (
                  <span aria-hidden="true">·</span>
                )}
                {post.documentPages && (
                  <span className="text-slate-300 shrink-0 tabular-nums">
                    {post.documentPages} {t("linkedin.pages")}
                  </span>
                )}
              </div>
            )}
            <div className="aspect-[16/11] w-full overflow-hidden bg-slate-100">
              <img
                src={post.imageUrl}
                alt={post.headline || authorName}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </a>
        )}
      </div>

      {/* Engagement + Action Footer */}
      <div>
        {(typeof post.reactionsCount === "number" ||
          typeof post.commentsCount === "number") && (
          <div className="px-4 py-2.5 flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
            <span>
              {typeof post.reactionsCount === "number"
                ? post.reactionsCount.toLocaleString()
                : ""}
            </span>
            <span>
              {typeof post.commentsCount === "number"
                ? `${post.commentsCount.toLocaleString()} ${t("linkedin.comments")}`
                : ""}
            </span>
          </div>
        )}

        <div className="mx-3 border-t border-slate-200 py-1.5 grid grid-cols-3 gap-1">
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-[12px] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>{t("linkedin.like")}</span>
          </a>
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-[12px] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t("linkedin.comment")}</span>
          </a>
          <a
            href={shareHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-[12px] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{t("linkedin.share")}</span>
          </a>
        </div>
      </div>
    </article>
  );
};

interface LinkedInUpdatesSectionProps {
  posts?: LinkedInPost[];
}

export const LinkedInUpdatesSection: React.FC<LinkedInUpdatesSectionProps> = ({
  posts = LINKEDIN_POSTS,
}) => {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateNavState = useCallback(() => {
    const el = trackRef.current;
    if (!el) {
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateNavState();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState, { passive: true });
    return () => {
      el.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
    };
  }, [posts.length, updateNavState]);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div
      id="linkedin-updates"
      className="pt-10 mt-10 border-t border-border/70 scroll-mt-24"
    >
      {/* Header Row matching reference screenshot */}
      <div className="flex items-center justify-between gap-4 mb-7">
        <h3 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-foreground leading-tight">
          {t("linkedin.heading")}
        </h3>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            disabled={!canPrev}
            aria-label={t("linkedin.prev")}
            className={cn(
              "inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors",
              canPrev
                ? "border-border bg-background text-foreground hover:bg-accent cursor-pointer"
                : "border-transparent text-muted-foreground/40 cursor-not-allowed"
            )}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            disabled={!canNext}
            aria-label={t("linkedin.next")}
            className={cn(
              "inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors",
              canNext
                ? "border-border bg-background text-foreground hover:bg-accent cursor-pointer"
                : "border-transparent text-muted-foreground/40 cursor-not-allowed"
            )}
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {posts.length > 0 ? (
        <div
          ref={trackRef}
          className="flex items-stretch gap-5 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth [scrollbar-width:thin]"
        >
          {posts.map((post) => (
            <LinkedInPostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-border/80 bg-white text-slate-900 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs">
          <div className="flex items-start gap-4 min-w-0">
            <div className="shrink-0 w-14 h-14 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center p-2">
              <Logo variant="dark" showText={false} size="md" />
            </div>
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <h4 className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                  {t("company.name")}
                </h4>
                <LinkedInWordmark />
              </div>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {t("linkedin.cardDesc")}
              </p>
            </div>
          </div>

          <a
            href={LINKEDIN_COMPANY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-medium transition-colors shrink-0 whitespace-nowrap"
          >
            <span>{t("linkedin.follow")}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      )}
    </div>
  );
};
