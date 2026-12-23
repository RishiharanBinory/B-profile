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
                  {/* black-and-white cut-out on a warm studio backdrop */}
                  <div className="relative isolate min-h-[28rem] overflow-hidden rounded-3xl bg-linear-to-b from-[#ff8a3d] via-brand to-[#9a2f00]">
                    <div aria-hidden="true" className="absolute left-1/2 top-16 size-72 -translate-x-1/2 rounded-full bg-white/15" />
                    <div aria-hidden="true" className="absolute left-1/2 top-4 size-96 -translate-x-1/2 rounded-full border border-white/25" />
                    {person.image && (
                      <div className="absolute inset-x-0 bottom-0 top-6">
                        <Image
                          src={person.image}
                          alt={person.name}
                          fill
                          draggable={false}
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          className="object-cover object-top grayscale contrast-110"
                        />
                      </div>
                    )}
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-ink/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 rounded-2xl border border-white/20 bg-ink/40 px-4 py-2 text-white backdrop-blur-md">
                      <p className="text-body font-semibold">{person.name}</p>
                      <p className="text-small text-white/80">{person.role}</p>
                    </div>
                  </div>

                  <div className="relative isolate flex flex-col justify-center gap-8 overflow-hidden rounded-3xl border border-ink/10 bg-surface p-8 lg:p-16">
                    <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-80 rounded-full border-[3rem] border-brand/5" />
                    <span aria-hidden="true" className="h-12 font-serif text-[6rem] leading-none text-brand">“</span>
                    <blockquote className="max-w-2xl text-lead font-medium text-pretty">{person.quote}</blockquote>
                    <span aria-hidden="true" className="h-1 w-12 rounded-full bg-brand" />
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