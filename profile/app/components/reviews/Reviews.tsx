"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Container from "../ui/Container";
import { reviews } from "../content/reviews";

export default function Reviews() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const count = reviews.items.length;

  // auto slide; restarts after every change and stops for reduced motion
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((active + 1) % count), 9000);
    return () => clearTimeout(timer);
  }, [active, paused, count]);

  // swipe with a finger or drag with a mouse
  const endDrag = (x: number) => {
    if (startX.current === null) return;
    const distance = x - startX.current;
    startX.current = null;
    if (Math.abs(distance) > 50) setActive((active + (distance < 0 ? 1 : -1) + count) % count);
  };

  return (
    <section id="reviews" className="bg-white py-8 lg:py-18">
      <Container>
        <p className="inline-block rounded-full bg-brand-soft px-4 py-2 text-small font-medium">{reviews.label}</p>
        <h2 className="mt-8 text-title font-medium">{reviews.title}</h2>

        <div
          aria-roledescription="carousel"
          aria-label={reviews.label}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="mt-8"
        >
          <div
            className="cursor-grab touch-pan-y select-none overflow-hidden rounded-3xl active:cursor-grabbing"
            onPointerDown={(e) => {
              startX.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerUp={(e) => endDrag(e.clientX)}
            onPointerCancel={() => (startX.current = null)}
          >
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {reviews.items.map((person, i) => (
                <article key={person.name} inert={i !== active} className="grid w-full shrink-0 gap-4 lg:grid-cols-[1fr_2fr]">
                  {/* photo area: stays empty until an image path is added */}
                  <div className="relative min-h-[24rem] overflow-hidden rounded-3xl bg-ink/10">
                    {person.image && (
                      <Image src={person.image} alt={person.name} fill draggable={false} sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    )}
                    <div className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl bg-white p-4">
                      <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-lead font-semibold">
                        {person.name.charAt(0)}
                      </span>
                      <div>
                        <p className="text-body font-semibold">{person.name}</p>
                        <p className="text-small text-muted">{person.role}</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative isolate flex flex-col justify-center gap-8 overflow-hidden rounded-3xl bg-[#9a2f00] p-8 text-white lg:p-12">
                    <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-80 rounded-full border-[3rem] border-white/5" />
                    <span aria-hidden="true" className="h-12 text-[6rem] font-bold leading-none">“</span>
                    <blockquote className="max-w-3xl text-lead">{person.quote}</blockquote>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* slim position indicators */}
          <div className="mt-4 flex justify-center gap-2">
            {reviews.items.map((person, i) => (
              <button
                key={person.name}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show review from ${person.name}`}
                aria-current={i === active}
                className="cursor-pointer py-2"
              >
                <span className={`block h-1 rounded-full transition-all duration-500 ${i === active ? "w-12 bg-brand" : "w-4 bg-ink/20"}`} />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}