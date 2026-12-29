import React, { useEffect, useRef, useState } from "react";

interface CountUpStatProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export const CountUpStat: React.FC<CountUpStatProps> = ({
  target,
  suffix = "",
  durationMs = 1100,
  className,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<number>(() => {
    if (typeof window === "undefined") return target;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? target : 0;
  });
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setDisplayValue(target);
      hasAnimatedRef.current = true;
      return;
    }

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const start = performance.now();
      let rafId = 0;

      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        setDisplayValue(current);
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayValue(target);
        }
      };

      rafId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(rafId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs]);

  return (
    <span ref={ref} className={className}>
      {displayValue.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};
