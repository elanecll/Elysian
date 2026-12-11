import React from "react";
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
      className="home-christmas"
    >
      <div className="home-christmas-card">
        <div className="home-christmas-copy">
          <p className="home-christmas-eyebrow">Christmas at Elysian</p>
          <h2 id="christmas-promotion-title" className="font-serif-luxury">
            A little glow.
            <br />
            <em>A lovely surprise.</em>
          </h2>
          <p className="home-christmas-offer">
            Book a facial &amp; receive a <strong>free mystery gift.</strong>
          </p>
          <p className="home-christmas-description">
            A little something, just for you. Every client who attends a facial
            treatment during the promotion period receives a free mystery gift.
          </p>
          <p className="home-christmas-dates">
            <time dateTime="2026-12-01">1 December 2026</time>
            <span aria-hidden="true"> — </span>
            <span className="sr-only"> to </span>
            <time dateTime="2027-01-03">3 January 2027</time>
          </p>
          <button
            type="button"
            onClick={onChooseFacial}
            className="home-primary-button home-christmas-button"
          >
            Choose your facial
          </button>
          <p className="home-christmas-signoff font-serif-luxury">
            Come for the glow, leave with a surprise.
          </p>
        </div>
        <div className="home-christmas-photo">
          <img
            src="/images/promotions/elysian-christmas-tree-2026.jpg"
            alt="A warmly lit Elysian Beauty Spa Christmas scene with an illuminated sign, decorated tree and gifts"
            width={1087}
            height={1447}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
