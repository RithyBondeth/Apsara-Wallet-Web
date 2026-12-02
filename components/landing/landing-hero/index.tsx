"use client";

import { LucideArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useEffect, useRef } from "react";

import LandingPhoneMockup from "@/components/landing/landing-phone-mockup";
import { PREVIEW_TABS } from "@/components/landing/landing-phone-mockup/props";
import { Button } from "@/components/ui/button";
import BrandWaves from "@/components/utils/brand-waves";
import { TypographyH1 } from "@/components/utils/typography/typography-h1";
import { ROUTES } from "@/utils/constants/site.constant";

/* --------------------------------- Constants -------------------------------- */
const HERO_STATS = [
  { labelKey: "statWalletsLabel", valueKey: "statWalletsValue" },
  { labelKey: "statCurrencyLabel", valueKey: "statCurrencyValue" },
  { labelKey: "statOfflineLabel", valueKey: "statOfflineValue" },
] as const;

export default function LandingHero() {
  /* ---------------------------------- Utils --------------------------------- */
  const t = useTranslations("hero");
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const deck = deckRef.current;
    if (!track || !stage || !deck) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phones = Array.from(deck.querySelectorAll<HTMLElement>("[data-phone-layer]"));
    let frame = 0;
    let target = 0;
    let position: number | undefined;
    let previousTime = 0;
    let needsMeasure = true;
    const paint = (time: number) => {
      frame = 0;
      if (needsMeasure) {
        needsMeasure = false;
        const trackRect = track.getBoundingClientRect();
        const stageRect = stage.getBoundingClientRect();
        const distance = trackRect.height - stageRect.height;
        const progress = distance > 0 ? (stageRect.top - trackRect.top) / distance : 0;
        // Leave a pause on Home and Profile at the ends of the pinned section.
        target = reducedMotion.matches ? 0 : Math.max(
          0,
          Math.min(PREVIEW_TABS.length - 1, progress * PREVIEW_TABS.length - 0.5),
        );
      }
      const elapsed = previousTime ? Math.min(time - previousTime, 32) : 16;
      previousTime = time;
      position ??= target;
      position += (target - position) * (1 - Math.exp(-elapsed / 55));
      if (Math.abs(target - position) < 0.002 || reducedMotion.matches) {
        position = target;
      }
      const step = Math.floor(position);
      const fraction = position - step;
      const easedPosition = step + fraction * fraction * (3 - 2 * fraction);
      for (const [index, phone] of phones.entries()) {
        const offset = Math.max(-1, Math.min(1, index - easedPosition));
        const distance = Math.abs(offset);
        phone.style.opacity = String(Math.min(1, (1 - distance) * 2.4));
        phone.style.transform = `translate3d(${offset * 43}%, ${distance * 24}px, 0) rotateY(${offset * -16}deg) rotateZ(${offset * 5}deg) scale(${1 - distance * 0.14})`;
      }
      if (position !== target) frame = window.requestAnimationFrame(paint);
      else previousTime = 0;
    };
    const scheduleUpdate = () => {
      needsMeasure = true;
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(track);
    observer.observe(stage);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    reducedMotion.addEventListener("change", scheduleUpdate);
    scheduleUpdate();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  /* -------------------------------- Render UI ------------------------------- */
  return (
    <section className="relative overflow-clip pt-[72px]">
      {/* Background Section */}
      <div className="brand-aurora pointer-events-none absolute inset-0" />
      <BrandWaves className="absolute inset-x-0 bottom-0 h-[26rem] w-full" />

      <div className="relative mx-auto grid max-w-7xl items-start gap-14 px-6 pb-20 pt-12 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-14 lg:pb-28 lg:pt-16">
        {/* Hero Content Section */}
        {/* The copy is deliberately not animated in: the heading is the page's
            largest paint, and fading it would only delay it. */}
        <div className="flex flex-col items-start motion-safe:lg:sticky motion-safe:lg:top-24">
          {/* Badge Section */}
          <span className="inline-flex items-center gap-2.5 rounded-full border border-primary/15 bg-card/70 py-1.5 pl-2 pr-4 text-xs font-semibold text-primary shadow-sm backdrop-blur">
            <span className="size-2 rounded-full bg-gold-core" />
            {t("badge")}
          </span>

          {/* Heading Section */}
          {/* Khmer sets wider than Latin, so on phones it starts a size down —
              otherwise the tagline's second phrase breaks across two lines. */}
          <TypographyH1 className="mt-7 max-w-2xl text-balance text-5xl font-bold tracking-[-0.035em] text-emerald-deep !leading-[1.02] sm:text-6xl lg:text-7xl [&:lang(km)]:!leading-[1.3] [&:lang(km)]:text-[2.35rem] sm:[&:lang(km)]:text-6xl lg:[&:lang(km)]:text-7xl">
            {t("headingLine1")}
            <br />
            <span className="relative inline-block">
              {/* Gradient text is painted from the span's background, so glyphs
                  that rise or drop past the tight line box — Khmer vowels and
                  subscripts especially — would be cut off. Inline padding
                  grows the painted area without moving the line. */}
              <span className="brand-emerald-text py-[0.25em]">{t("headingLine2")}</span>
              {/* Hand-drawn gold swash under the second line */}
              <svg
                aria-hidden
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-gold-core sm:-bottom-3 sm:h-4"
              >
                <path
                  d="M3 12C60 4 140 2 297 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </TypographyH1>

          {/* Description Section */}
          <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("description")}
          </p>

          {/* CTA Buttons Section */}
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="group h-14 w-full px-8 sm:w-auto">
              <Link href={ROUTES.download}>
                {t("primaryCta")}
                <LucideArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 w-full bg-card/60 px-8 backdrop-blur sm:w-auto"
            >
              <Link href={ROUTES.features}>{t("secondaryCta")}</Link>
            </Button>
          </div>

          {/* Statistics Section */}
          <dl className="mt-12 grid w-full max-w-xl grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card/70 py-4 shadow-sm backdrop-blur">
            {HERO_STATS.map((stat) => (
              <div key={stat.labelKey} className="flex flex-col-reverse px-4 sm:px-5">
                <dt className="mt-1 text-[11px] text-muted-foreground sm:text-xs">
                  {t(stat.labelKey)}
                </dt>
                <dd className="text-sm font-bold text-emerald-deep sm:text-base">
                  {t(stat.valueKey)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div ref={trackRef} aria-hidden className="relative mx-auto w-full max-w-[540px]">
          <div ref={stageRef} className="relative flex justify-center py-3 motion-safe:sticky motion-safe:top-[max(4.75rem,calc((100svh-640px)/2))]">
            {/* Emerald disc, echoing the coin in the logo */}
            <div className="absolute left-1/2 top-1/2 size-[330px] -translate-x-1/2 -translate-y-1/2 sm:size-[460px]">
              <div className="brand-glow-gold absolute -inset-16" />
              <div className="brand-emerald-surface relative size-full overflow-hidden rounded-full shadow-2xl shadow-emerald-deep/30">
                <div className="absolute inset-8 rounded-full border border-white/10" />
                <div className="absolute inset-20 rounded-full border border-white/10" />
              </div>
            </div>

            {/* Device Mockup Section */}
            <div ref={deckRef} className="relative z-10 grid [perspective:900px]">
              {PREVIEW_TABS.map((tab) => (
                <div
                  key={tab}
                  data-phone-layer
                  className="col-start-1 row-start-1 first:opacity-100 [&:not(:first-child)]:opacity-0 [&:not(:first-child)]:motion-reduce:hidden"
                >
                  <LandingPhoneMockup
                    priority={tab === "home"}
                    tab={tab}
                    className="[--phone-scale:0.634] sm:[--phone-scale:0.68] [@media(max-height:710px)]:[--phone-scale:0.52] [@media(max-height:580px)]:[--phone-scale:0.42]"
                  />
                </div>
              ))}
            </div>
          </div>
          {/* Reserve the scroll distance for the four tab states in the pinned preview. */}
          <div className="hidden motion-safe:block motion-safe:h-[clamp(36rem,115svh,56rem)]" />
        </div>
      </div>
    </section>
  );
}
