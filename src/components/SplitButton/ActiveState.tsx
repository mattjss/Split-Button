"use client";

import { ChevronLeftIcon } from "@/components/icons";

/**
 * Figma design: Active state
 * https://www.figma.com/design/x5JPHlrurNmEfnhIp8NCoj/P26-Projects?node-id=2628-1097
 */
const SPORTS = ["MLB", "NHL", "NBA", "NFL"] as const;

export function ActiveState() {
  return (
    <div
      className="relative flex size-full items-center justify-center bg-black"
      data-name="active"
      data-node-id="2628:1097"
    >
      <div
        className="flex shrink-0 items-center gap-[12px]"
        data-node-id="2628:1101"
      >
        <div
          className="flex shrink-0 items-center justify-center rounded-[32px] bg-[#f8f8f8] px-[16px] py-[8px]"
          data-node-id="2628:1102"
        >
          <ChevronLeftIcon className="shrink-0 size-[21px]" />
        </div>
        {SPORTS.map((sport, i) => (
          <div
            key={sport}
            className="flex w-[85px] shrink-0 items-center justify-center rounded-[32px] bg-[#f8f8f8] px-[16px] py-[8px]"
            data-node-id={`2628:${1104 + i * 2}`}
          >
            <p
              className="relative shrink-0 whitespace-nowrap font-medium leading-normal text-[16px] tracking-[0.032px] text-[#444]"
              style={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
              data-node-id={`2628:${1105 + i * 2}`}
            >
              {sport}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
