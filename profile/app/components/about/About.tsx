import Image from "next/image";
import Container from "../ui/Container";
import { about } from "../content/about";

export default function About() {
  return (
    <section id="about" className="py-8 lg:py-18">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-brand p-6 text-white md:p-10 lg:p-16">
          <Image src="/about.png" alt="" fill sizes="100vw" className="-z-20 object-cover" />
          {/* warm shade so the white text stays readable */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#7a1c00]/25" />

          <div className="flex items-center justify-between gap-4">
            <p className="rounded-full bg-white px-4 py-2 text-small font-medium text-ink">{about.label}</p>
            <p className="text-small font-medium">{about.brand}</p>
          </div>

          {/* one two-column grid, so every block shares the same left edges */}
          <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:gap-16">
            <h2 className="max-w-md text-title font-medium text-balance">
              {about.title.before}{" "}
              <span className="relative mx-[0.12em] inline-block">
                {about.title.circled}
                {/* hand-drawn circle */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -left-[8%] -top-[10%] h-[125%] w-[116%] fill-none stroke-brand-soft"
                  >
                    <path
                      d="M262 20C215 2 90 4 34 28C-8 48 8 82 82 92C170 103 286 82 294 50C300 24 225 8 130 10"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
              </span>{" "}
              {about.title.after}
            </h2>

            <div className="flex max-w-md flex-col gap-4 text-body text-white/90">
              {about.intro.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-8 border-t border-white/25 pt-16 lg:grid-cols-2 lg:gap-16">
            <p className="max-w-sm text-body text-white/90">{about.approach}</p>
            <p className="max-w-md text-title font-medium text-balance">{about.closing.join(" ")}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}