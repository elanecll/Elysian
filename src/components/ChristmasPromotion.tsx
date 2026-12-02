import React from "react";
import { ArrowRight, Gift } from "lucide-react";
import { useLondonDate } from "../data/useLondonDate";

export function ChristmasPromotion({
  onChooseFacial,
}: {
  onChooseFacial: () => void;
}) {
  const today = useLondonDate();
  if (today < "2026-12-01" || today > "2027-01-03") return null;

  return (
    <section
      id="christmas-promotion"
      aria-labelledby="christmas-promotion-title"
      className="bg-[#FAF7F1] px-4 py-12 sm:px-6 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#D6C3A3]/60 bg-white shadow-sm">
        <div className="px-6 py-7 text-center sm:px-10 sm:py-9">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B2025]">
            <Gift size={17} aria-hidden="true" /> Christmas promotion
          </p>
          <h2
            id="christmas-promotion-title"
            className="font-display text-3xl leading-tight text-[#493A2D] sm:text-4xl"
          >
            Christmas Surprise Alert
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#71604E] sm:text-lg">
            Book a facial &amp; receive a{" "}
            <strong className="font-semibold text-[#8B2025]">
              free mystery gift
            </strong>
            .
          </p>
        </div>
        <img
          src="/images/promotions/elysian-christmas-mystery-gift-2026.jpg"
          alt="Elysian Beauty Spa Christmas promotion: every client who attends a facial treatment receives a free mystery gift, 1 December to 3 January. Come for the glow, leave with a surprise!"
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full object-contain"
        />
        <div className="flex flex-col items-start gap-6 border-t border-[#D6C3A3]/40 bg-[#F4EFE5]/50 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-semibold text-[#72512F]">
              <time dateTime="2026-12-01">1 December 2026</time> –{" "}
              <time dateTime="2027-01-03">3 January 2027</time>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#71604E]">
              Every client who attends a facial treatment during the promotion
              period receives a free mystery gift.
            </p>
            <p className="mt-2 font-serif-luxury italic text-[#72512F]">
              Come for the glow, leave with a surprise!
            </p>
          </div>
          <button
            type="button"
            onClick={onChooseFacial}
            className="inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-full bg-[#8B2025] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#6E191E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B2025] sm:w-auto"
          >
            Choose your facial <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
