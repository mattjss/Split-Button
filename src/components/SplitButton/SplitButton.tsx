"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeftIcon } from "@/components/icons";

const DESIGN = {
  pillBg: "#f8f8f8",
  pillHeight: 37,
  gap: 12,
} as const;

const SPORTS = ["MLB", "NHL", "NBA", "NFL"] as const;

/** X offset to center: chevron +194, MLB +113, NHL +16, NBA -81, NFL -178 */
const TO_CENTER = [194, 113, 16, -81, -178] as const;

const pillBase =
  "flex shrink-0 items-center justify-center rounded-[32px] px-[16px] py-[8px] font-medium text-[16px] leading-normal tracking-[0.032px] text-[#444] whitespace-nowrap";

const t = { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] };

export function SplitButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <svg className="absolute h-0 w-0" aria-hidden>
        <defs>
          <filter
            id="gooey"
            colorInterpolationFilters="sRGB"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div className="relative flex size-[600px] items-center justify-center overflow-hidden bg-black">
        <div
          className="relative flex w-full items-center justify-center"
          style={{ filter: "url(#gooey)", padding: 24 }}
        >
          <AnimatePresence mode="sync">
            {!isExpanded ? (
              <motion.button
                key="default"
                layoutId="core"
                className={`${pillBase} w-[85px] cursor-pointer transition-colors hover:bg-[#eee] focus:outline-none focus:ring-2 focus:ring-white/20`}
                style={{ backgroundColor: DESIGN.pillBg, minHeight: DESIGN.pillHeight }}
                onClick={() => setIsExpanded(true)}
                layout
                transition={t}
                whileTap={{ scale: 0.98 }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-geist-sans), sans-serif",
                    letterSpacing: 0.032,
                    lineHeight: "normal",
                  }}
                >
                  Scores
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="expanded"
                className="flex items-center justify-center"
                style={{ gap: DESIGN.gap }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={t}
              >
                {[
                  {
                    id: "chevron",
                    w: 53,
                    content: <ChevronLeftIcon className="shrink-0 size-[21px]" />,
                    toCenter: TO_CENTER[0],
                  },
                  ...SPORTS.map((sport, i) => ({
                    id: sport,
                    w: 85,
                    content: (
                      <span
                        style={{
                          fontFamily: "var(--font-geist-sans), sans-serif",
                          letterSpacing: 0.032,
                          lineHeight: "normal",
                        }}
                      >
                        {sport}
                      </span>
                    ),
                    toCenter: TO_CENTER[i + 1],
                    isNHL: sport === "NHL",
                  })),
                ].map((item, i) => (
                  <motion.button
                    key={item.id}
                    layoutId={item.isNHL ? "core" : undefined}
                    layout={!!item.isNHL}
                    className={`${pillBase} shrink-0 cursor-pointer transition-colors hover:bg-[#eee] focus:outline-none focus:ring-2 focus:ring-white/20`}
                    style={{
                      backgroundColor: DESIGN.pillBg,
                      minHeight: DESIGN.pillHeight,
                      width: item.w,
                    }}
                    onClick={() => setIsExpanded(false)}
                    initial={{
                      opacity: 0,
                      scale: 0.5,
                      x: item.isNHL ? undefined : item.toCenter,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: item.isNHL ? undefined : 0,
                    }}
                    exit={
                      item.isNHL
                        ? undefined
                        : { opacity: 0, scale: 0.5, x: item.toCenter }
                    }
                    transition={{
                      ...t,
                      delay: item.isNHL ? 0 : i * 0.03,
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {item.content}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
