import React from "react";

export function MeetElaine() {
  return (
    <section
      id="meet-elaine"
      aria-labelledby="meet-elaine-title"
      className="home-journey border-y border-[#D6C3A3]/30 bg-[#F4EFE5]/50 px-4 py-14 sm:px-6 lg:px-12 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-9 sm:gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <figure className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="home-portrait overflow-hidden rounded-[1.5rem] border border-[#D6C3A3]/60 bg-[#FAF7F1] shadow-sm">
            <img
              src="/images/about/elaine-elysian-beauty-spa-soft.jpg"
              alt="Elaine of Elysian Beauty Spa"
              width={1086}
              height={1448}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full object-contain"
            />
          </div>
          <figcaption className="mt-4 text-center text-xs uppercase tracking-[0.18em] text-[#806035]">
            Elaine · Elysian Beauty Spa
          </figcaption>
        </figure>

        <div className="home-journey-copy max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#806035]">
            The heart behind Elysian
          </p>
          <h2
            id="meet-elaine-title"
            className="font-display text-3xl leading-tight text-[#493A2D] sm:text-4xl"
          >
            Meet Elaine — My Journey
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#71604E]">
            <p>
              Becoming a beauty professional has brought me more than a new way
              to care for my appearance. It has helped me rediscover my
              self-confidence.
            </p>
            <p>
              Now in my 50s, I never imagined I could rediscover my youthful
              glow, but I did — because I never gave up on myself.
            </p>
            <p>
              I believe every mature woman deserves to feel beautiful, confident
              and radiant. Confidence can be captivating and elegant at any age.
            </p>
            <p>
              For me, caring for my skin is also about caring for myself: making
              time to rest, treating myself with kindness and remembering my own
              worth.
            </p>
            <p>
              Ageing is a natural part of life. Treat yourself with kindness,
              invest in your wellbeing and never stop loving the woman you are
              becoming.
            </p>
          </div>
          <blockquote className="mt-7 border-l-2 border-[#B69A66] pl-5 font-display text-xl italic leading-relaxed text-[#72512F] sm:text-2xl">
            “Beauty has no age limit. It’s never too late to shine again.”
          </blockquote>
          <p className="mt-5 font-display text-2xl italic text-[#806035]">
            Elaine
          </p>
        </div>
      </div>
    </section>
  );
}
