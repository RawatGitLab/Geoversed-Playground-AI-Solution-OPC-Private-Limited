import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import Globe from "@/components/ui/globe";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

export interface ScrollGlobePosition {
  top: string;
  left: string;
  scale: number;
  opacity?: number;
}

export interface ScrollGlobeSection {
  id: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center" | "right";
  widthClass?: string;
  features?: { title: string; description: string }[];
  actions?: { label: string; variant: "primary" | "secondary"; onClick?: () => void }[];
  content?: React.ReactNode;
}

// Reusable ScrollGlobe component following shadcn/ui patterns
export interface ScrollGlobeProps {
  sections: ScrollGlobeSection[];
  globeConfig?: {
    positions: ScrollGlobePosition[];
  };
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  onActiveSectionChange?: (index: number, id: string) => void;
}

const defaultGlobeConfig = {
  positions: [
    { top: "50%", left: "75%", scale: 1.4, opacity: 0.85 }, // Hero: Right side, balanced
    { top: "25%", left: "50%", scale: 0.9, opacity: 0.72 }, // Innovation: Top side, subtle
    { top: "15%", left: "90%", scale: 2, opacity: 0.75 }, // Discovery: Right edge, expansive
    { top: "50%", left: "50%", scale: 1.8, opacity: 0.4 }, // Future: Center, large backdrop
  ],
};

// Parse percentage string to number
const parsePercent = (str: string): number => parseFloat(str.replace("%", ""));

export function ScrollGlobe({
  sections,
  globeConfig = defaultGlobeConfig,
  className,
  header,
  footer,
  onActiveSectionChange,
}: ScrollGlobeProps) {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [globeTransform, setGlobeTransform] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const animationFrameId = useRef<number | undefined>(undefined);
  const activeSectionRef = useRef(0);

  // Pre-calculate positions for performance
  const calculatedPositions = useMemo(() => {
    const source = globeConfig.positions.length > 0 ? globeConfig.positions : defaultGlobeConfig.positions;
    return source.map((pos) => ({
      top: parsePercent(pos.top),
      left: parsePercent(pos.left),
      scale: pos.scale,
      opacity: pos.opacity ?? 0.82,
    }));
  }, [globeConfig.positions]);

  const getPositionForIndex = useCallback(
    (index: number) => {
      return calculatedPositions[index % calculatedPositions.length];
    },
    [calculatedPositions]
  );

  // Direct scroll tracking synchronized with active section
  const updateScrollPosition = useCallback(() => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(Math.max(scrollTop / docHeight, 0), 1);

    setScrollProgress(progress);

    // Pick section spanning the viewport vertical center
    const viewportCenter = window.innerHeight / 2;
    let newActiveSection = 0;
    let minDistance = Infinity;

    sectionRefs.current.forEach((ref, index) => {
      if (ref) {
        const rect = ref.getBoundingClientRect();
        // If viewport center lies within this tall section, prioritize it immediately
        if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
          newActiveSection = index;
          minDistance = -1;
          return;
        }
        if (minDistance !== -1) {
          const sectionCenter = rect.top + rect.height / 2;
          const distance = Math.abs(sectionCenter - viewportCenter);
          if (distance < minDistance) {
            minDistance = distance;
            newActiveSection = index;
          }
        }
      }
    });

    const currentPos = getPositionForIndex(newActiveSection);
    const transform = `translate3d(${currentPos.left}vw, ${currentPos.top}vh, 0) translate3d(-50%, -50%, 0) scale3d(${currentPos.scale}, ${currentPos.scale}, 1)`;

    setGlobeTransform(transform);

    if (activeSectionRef.current !== newActiveSection) {
      activeSectionRef.current = newActiveSection;
      setActiveSection(newActiveSection);
      onActiveSectionChange?.(newActiveSection, sections[newActiveSection]?.id || "");
    }
  }, [getPositionForIndex, onActiveSectionChange, sections]);

  // Throttled scroll handler with RAF
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        animationFrameId.current = requestAnimationFrame(() => {
          updateScrollPosition();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    updateScrollPosition();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrameId.current !== undefined) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [updateScrollPosition]);

  // Initial globe position
  useEffect(() => {
    const initialPos = getPositionForIndex(0);
    const initialTransform = `translate3d(${initialPos.left}vw, ${initialPos.top}vh, 0) translate3d(-50%, -50%, 0) scale3d(${initialPos.scale}, ${initialPos.scale}, 1)`;
    setGlobeTransform(initialTransform);
  }, [getPositionForIndex]);

  const currentOpacity = getPositionForIndex(activeSection)?.opacity ?? 0.78;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full max-w-full overflow-x-clip min-h-screen bg-background text-foreground",
        className
      )}
    >
      {/* Top Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-0.5 bg-gradient-to-r from-border/20 via-border/40 to-border/20 z-[60] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-primary via-blue-600 to-blue-900 will-change-transform shadow-sm"
          style={{
            transform: `scaleX(${scrollProgress})`,
            transformOrigin: "left center",
            transition: "transform 0.15s ease-out",
            filter: "drop-shadow(0 0 2px rgba(37, 99, 235, 0.35))",
          }}
        />
      </div>

      {/* Optional Sticky/Fixed Header */}
      {header}

      {/* Enhanced Section Navigation with Auto-Hiding Labels */}
      <nav
        aria-label={t("nav.sectionNavAria")}
        className="hidden sm:flex fixed right-3 sm:right-5 lg:right-8 top-1/2 -translate-y-1/2 z-40"
      >
        <div className="relative space-y-3 sm:space-y-4 lg:space-y-5">
          {sections.map((section, index) => (
            <div key={section.id} className="relative group flex items-center justify-end">
              {/* Auto-hiding section label + always visible on hover */}
              <div
                className={cn(
                  "nav-label absolute right-6 lg:right-7 top-1/2 -translate-y-1/2 pointer-events-none",
                  "px-2.5 lg:px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap",
                  "bg-background/95 backdrop-blur-md border border-border/70 shadow-lg z-50 text-foreground transition-opacity duration-200",
                  activeSection === index
                    ? "animate-fadeOut group-hover:!opacity-100 group-hover:[animation:none]"
                    : "opacity-0 group-hover:opacity-100"
                )}
              >
                {section.badge || `${index + 1}`}
              </div>

              <button
                type="button"
                onClick={() => {
                  const target = sectionRefs.current[index];
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                    window.history.replaceState(null, "", `#${section.id}`);
                  }
                }}
                className={cn(
                  "relative w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full border-2 transition-all duration-300 hover:scale-125 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                  activeSection === index
                    ? "bg-primary border-primary shadow-md"
                    : "bg-background/70 border-muted-foreground/40 hover:border-primary/70 hover:bg-primary/15"
                )}
                aria-label={`${t("nav.goToSection")} ${section.badge || section.id}`}
                aria-current={activeSection === index ? "true" : undefined}
              />
            </div>
          ))}

          {/* Connecting hairline rail */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/25 to-transparent -translate-x-1/2 -z-10" />
        </div>
      </nav>

      {/* Ultra-smooth Fixed Globe with responsive scaling */}
      <div
        className="fixed top-0 left-0 z-10 pointer-events-none will-change-transform transition-[transform,opacity] duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        style={{
          transform: globeTransform,
          opacity: currentOpacity,
        }}
        aria-hidden="true"
      >
        <div className="scale-75 sm:scale-90 lg:scale-100">
          <Globe />
        </div>
      </div>

      {/* Dynamic Scroll Sections */}
      <main className="relative z-20 w-full">
        {sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            ref={(el) => {
              sectionRefs.current[index] = el;
            }}
            className={cn(
              "relative min-h-screen flex flex-col px-5 sm:px-8 md:px-12 lg:px-16 z-20 scroll-mt-16",
              index === 0
                ? "justify-start pt-20 sm:pt-20 lg:pt-20 pb-12 sm:pb-16"
                : section.id === "services"
                  ? "justify-center pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12"
                  : section.id === "events"
                    ? "justify-center pt-12 sm:pt-14 pb-20 sm:pb-24 lg:pb-28"
                    : "justify-center py-20 sm:py-24 lg:py-28",
              "w-full max-w-full",
              section.align === "center" && "items-center text-center",
              section.align === "right" && "items-end text-right",
              section.align !== "center" && section.align !== "right" && "items-start text-left"
            )}
          >
            {section.content ? (
              <div
                className={cn(
                  "w-full will-change-transform transition-all duration-700",
                  section.widthClass || "max-w-[1280px] mx-auto"
                )}
              >
                {section.content}
              </div>
            ) : (
              <div
                className={cn(
                  "w-full max-w-sm sm:max-w-lg md:max-w-2xl lg:max-w-4xl xl:max-w-5xl will-change-transform transition-all duration-700",
                  "opacity-100 translate-y-0"
                )}
              >
                {section.title && (
                  <h1
                    className={cn(
                      "font-bold mb-6 sm:mb-8 leading-[1.1] tracking-tight text-balance",
                      index === 0
                        ? "text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
                        : "text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
                    )}
                  >
                    {section.subtitle ? (
                      <div className="space-y-1 sm:space-y-2">
                        <div className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                          {section.title}
                        </div>
                        <div className="text-muted-foreground text-[0.58em] sm:text-[0.65em] font-medium tracking-tight">
                          {section.subtitle}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
                        {section.title}
                      </div>
                    )}
                  </h1>
                )}

                {section.description && (
                  <div
                    className={cn(
                      "text-muted-foreground leading-relaxed mb-8 sm:mb-10 text-base sm:text-lg lg:text-xl font-normal",
                      section.align === "center" ? "max-w-2xl mx-auto text-center" : "max-w-2xl"
                    )}
                  >
                    <p className="mb-3 sm:mb-4">{section.description}</p>
                    {index === 0 && (
                      <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-muted-foreground/80 mt-5">
                        <span>Interactive Experience</span>
                        <span aria-hidden="true">·</span>
                        <span>Scroll to Explore</span>
                      </div>
                    )}
                  </div>
                )}

                {section.features && (
                  <div className="grid gap-3 sm:gap-4 mb-8 sm:mb-10">
                    {section.features.map((feature) => (
                      <div
                        key={feature.title}
                        className="group p-4 sm:p-5 lg:p-6 rounded-xl border border-border/70 bg-card/75 backdrop-blur-md hover:bg-card/90 transition-all duration-300 hover:shadow-md hover:border-primary/25 hover:-translate-y-0.5"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <h3 className="font-semibold text-card-foreground text-base sm:text-lg">
                            {feature.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {section.actions && (
                  <div
                    className={cn(
                      "flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4",
                      section.align === "center" && "justify-center",
                      section.align === "right" && "justify-end",
                      (!section.align || section.align === "left") && "justify-start"
                    )}
                  >
                    {section.actions.map((action) => (
                      <button
                        key={action.label}
                        type="button"
                        onClick={action.onClick}
                        className={cn(
                          "relative px-6 sm:px-7 py-3 rounded-lg font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] text-sm sm:text-base cursor-pointer whitespace-nowrap",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 w-full sm:w-auto",
                          action.variant === "primary"
                            ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                            : "border border-border bg-background/80 backdrop-blur-sm hover:bg-accent text-foreground"
                        )}
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        ))}
      </main>

      {/* Optional Footer */}
      {footer && <div className="relative z-20">{footer}</div>}
    </div>
  );
}

// Demo component showcasing the ScrollGlobe
export default function GlobeScrollDemo() {
  const demoSections: ScrollGlobeSection[] = [
    {
      id: "hero",
      badge: "Welcome",
      title: "Explore",
      subtitle: "Our World",
      description:
        "Journey through an immersive experience where technology meets innovation. Watch as perspectives shift and possibilities unfold with every interaction.",
      align: "left",
      actions: [
        { label: "Begin Journey", variant: "primary", onClick: () => {} },
        { label: "Learn More", variant: "secondary", onClick: () => {} },
      ],
    },
    {
      id: "innovation",
      badge: "Innovation",
      title: "Connected Worldwide",
      description:
        "From every corner of the globe, we witness the interconnected web of human achievement. Each connection represents progress into uncharted territories.",
      align: "center",
    },
    {
      id: "discovery",
      badge: "Discovery",
      title: "Expanding",
      subtitle: "Possibilities",
      description:
        "As we push beyond familiar boundaries, new worlds of opportunity emerge from the horizon.",
      align: "left",
      features: [
        { title: "Limitless Exploration", description: "Discover new dimensions of possibility and innovation" },
        { title: "Seamless Integration", description: "Where cutting-edge technology meets human intuition" },
        { title: "Future-Ready Solutions", description: "Built for tomorrow's challenges and opportunities" },
      ],
    },
    {
      id: "future",
      badge: "Future",
      title: "Our Shared",
      subtitle: "Tomorrow",
      description:
        "In this moment of unity, we see not just a planet, but a canvas of infinite human potential.",
      align: "center",
      actions: [
        { label: "Join the Movement", variant: "primary", onClick: () => {} },
        { label: "Explore More", variant: "secondary", onClick: () => {} },
      ],
    },
  ];

  return (
    <ScrollGlobe
      sections={demoSections}
      className="bg-gradient-to-br from-background via-muted/20 to-background"
    />
  );
}
