"use client";

import { useEffect, useState } from "react";

type ReviewPopupProps = { quote: string; author: string };

export default function ReviewPopup({ quote, author }: ReviewPopupProps) {
  const [visible, setVisible] = useState(false);

  // Pop in shortly after the page loads
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <figure
      className={`relative mt-4 w-full max-w-xs origin-bottom-left rounded-2xl rounded-bl-sm bg-white p-4 shadow-xl shadow-ink/10 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none sm:absolute sm:-bottom-12 sm:left-0 sm:mt-0 ${
        visible ? "visible scale-100 opacity-100" : "invisible translate-y-4 scale-75 opacity-0"
      }`}
    >
      <figcaption className="flex items-center gap-2 pr-8">
        <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full bg-brand text-small font-bold text-ink">
          {author.charAt(0)}
        </span>
        <span className="text-small font-semibold">{author}</span>
      </figcaption>
      <blockquote className="mt-2 text-small text-muted">{quote}</blockquote>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Close review"
        className="absolute right-2 top-2 size-8 cursor-pointer rounded-full text-lead text-muted hover:bg-surface"
      >
        ×
      </button>
    </figure>
  );
}