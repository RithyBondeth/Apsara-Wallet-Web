"use client";

import { useLocale } from "next-intl";
import Image from "next/image";

import type { ILandingPhoneMockupProps } from "@/components/landing/landing-phone-mockup/props";
import { cn } from "@/lib/utils";
import { resolveLanguage } from "@/utils/types/app/language.type";

export default function LandingPhoneMockup({
  className,
  priority = false,
  tab = "home",
}: ILandingPhoneMockupProps) {
  const language = resolveLanguage(useLocale());

  return (
    <div
      aria-hidden
      data-preview-tab={tab}
      className={cn(
        "relative h-[calc(898px*var(--phone-scale))] w-[calc(426px*var(--phone-scale))] [--phone-scale:0.68]",
        className,
      )}
    >
      <div className="absolute left-0 top-0 h-[898px] w-[426px] origin-top-left rounded-[68px] bg-foreground p-3 shadow-[0_70px_140px_-40px_hsl(var(--brand-emerald-deep)/0.6)] ring-1 ring-foreground/10 [transform:scale(var(--phone-scale))]">
        <span className="absolute -left-1 top-44 h-12 w-1 rounded-l bg-foreground" />
        <span className="absolute -left-1 top-60 h-20 w-1 rounded-l bg-foreground" />
        <span className="absolute -right-1 top-52 h-24 w-1 rounded-r bg-foreground" />

        <div className="relative h-[874px] w-[402px] overflow-hidden rounded-[56px] bg-background">
          <Image
            src={`/app/${tab === "home" ? "dashboard" : tab}-${language}.webp`}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 640px) 274px, 255px"
          />
          {/* The simulator captures the screen pixels. The camera cutout is part of the frame. */}
          <span className="absolute left-1/2 top-[14px] h-[37px] w-[126px] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
}
