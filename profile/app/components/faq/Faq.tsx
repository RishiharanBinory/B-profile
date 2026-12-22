"use client";

import { useState } from "react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import { faq } from "../content/faq";
import { hero } from "../content/hero";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  // two separate columns, so opening one side never stretches the other
  const columns = [faq.items.slice(0, 3), faq.items.slice(3)];

  return (
    <section id="faq" className="bg-white py-8 lg:py-18">
      <Container>
        <p className="inline-block rounded-full border border-brand/40 bg-brand-soft px-4 py-2 text-small font-medium">{faq.label}</p>

        <div className="mt-8 flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-md text-title font-medium text-balance">{faq.title}</h2>
          <Button href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Button>
        </div>

        <div className="mt-16 grid items-start gap-4 lg:grid-cols-2">
          {columns.map((items, column) => (
            <div key={column} className="flex flex-col gap-4">
              {items.map((item, row) => {
                const i = column * 3 + row;
                const isOpen = open === i;
                return (
                  <div key={item.question} className={`rounded-2xl transition-colors ${isOpen ? "bg-brand-soft/60" : "bg-surface"}`}>
                    <h3>
                      <button
                        type="button"
                        id={`faq-question-${i}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${i}`}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex w-full cursor-pointer items-center gap-4 rounded-2xl p-6 text-left text-body font-semibold"
                      >
                        <span className="text-small text-brand">0{i + 1}</span>
                        <span className="grow">{item.question}</span>
                        {/* plus that turns into a minus */}
                        <span aria-hidden="true" className="relative size-4 shrink-0">
                          <span className="absolute inset-x-0 top-[7px] h-0.5 bg-ink" />
                          <span className={`absolute inset-y-0 left-[7px] w-0.5 bg-ink transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-question-${i}`}
                      className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <div className="flex flex-col gap-2 px-6 pb-6 text-body text-muted">
                          {item.answer.map((text) => (
                            <p key={text}>{text}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}