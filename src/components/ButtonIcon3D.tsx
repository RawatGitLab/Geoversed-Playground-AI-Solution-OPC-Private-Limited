import React from "react";

export type ButtonIcon3DVariant = "proposal" | "hq";

interface ButtonIcon3DProps {
  variant: ButtonIcon3DVariant;
  className?: string;
}

const LAYER_OFFSETS = [-1.5, -0.75, 0, 0.75, 1.5];

export const ButtonIcon3D: React.FC<ButtonIcon3DProps> = ({
  variant,
  className = "",
}) => {
  const isProposal = variant === "proposal";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center w-5 h-5 shrink-0 [perspective:140px] ${className}`}
    >
      <span className="relative block w-5 h-5 [transform-style:preserve-3d] geoversed-icon-3d-spin">
        {LAYER_OFFSETS.map((z, idx) => {
          const isOuter = idx === 0 || idx === LAYER_OFFSETS.length - 1;
          return (
            <span
              key={z}
              className="absolute inset-0 flex items-center justify-center [backface-visibility:visible]"
              style={{
                transform: `translateZ(${z}px)`,
                opacity: isOuter ? 1 : 0.78,
              }}
            >
              {isProposal ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5"
                  style={
                    isOuter
                      ? { filter: "drop-shadow(0 1px 2px rgba(15, 23, 42, 0.35))" }
                      : undefined
                  }
                >
                  {/* Folded Proposal Document Silhouette */}
                  <path
                    d="M5 3.5C5 2.67 5.67 2 6.5 2H14.5L19.5 7V20.5C19.5 21.33 18.83 22 18 22H6.5C5.67 22 5 21.33 5 20.5V3.5Z"
                    fill={isOuter ? "#FFFFFF" : "#93C5FD"}
                    stroke={isOuter ? "#1E3A8A" : "#3B82F6"}
                    strokeWidth="1.2"
                  />
                  {/* Corner Fold */}
                  {isOuter && (
                    <path
                      d="M14.5 2V6.2C14.5 6.64 14.86 7 15.3 7H19.5"
                      fill="#DBEAFE"
                      stroke="#1E3A8A"
                      strokeWidth="1.1"
                    />
                  )}
                  {/* Proposal Lines & Gold Approval Seal */}
                  {isOuter && (
                    <>
                      <rect x="8" y="9" width="8" height="1.5" rx="0.75" fill="#2563EB" />
                      <rect x="8" y="12.2" width="6.5" height="1.4" rx="0.7" fill="#64748B" />
                      <rect x="8" y="15.3" width="4.5" height="1.4" rx="0.7" fill="#94A3B8" />
                      <circle cx="15.2" cy="17.2" r="2.2" fill="#D4A76A" stroke="#92662F" strokeWidth="0.7" />
                    </>
                  )}
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5"
                  style={
                    isOuter
                      ? { filter: "drop-shadow(0 1px 2px rgba(15, 23, 42, 0.35))" }
                      : undefined
                  }
                >
                  {/* 3D Teardrop HQ Location Pin */}
                  <path
                    d="M12 2C7.86 2 4.5 5.36 4.5 9.5C4.5 14.9 11.15 21.18 11.43 21.44C11.75 21.74 12.25 21.74 12.57 21.44C12.85 21.18 19.5 14.9 19.5 9.5C19.5 5.36 16.14 2 12 2Z"
                    fill={isOuter ? "#0B1B36" : "#2563EB"}
                    stroke={isOuter ? "#D4A76A" : "#1D4ED8"}
                    strokeWidth="1.25"
                  />
                  {/* Inner Corporate Building / Peak Emblem */}
                  {isOuter && (
                    <>
                      <circle cx="12" cy="9.4" r="4.6" fill="#FFFFFF" stroke="#D4A76A" strokeWidth="0.85" />
                      <path
                        d="M9.6 11.8V8.1L12 6.8L14.4 8.1V11.8H9.6Z"
                        fill="#1D4ED8"
                      />
                      <rect x="11.2" y="9.9" width="1.6" height="1.9" rx="0.2" fill="#F8FAFC" />
                      <rect x="10.4" y="8.4" width="0.9" height="0.9" rx="0.15" fill="#93C5FD" />
                      <rect x="12.7" y="8.4" width="0.9" height="0.9" rx="0.15" fill="#93C5FD" />
                    </>
                  )}
                </svg>
              )}
            </span>
          );
        })}
      </span>
    </span>
  );
};
