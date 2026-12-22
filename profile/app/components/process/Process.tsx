import Image from "next/image";
import Container from "../ui/Container";
import { hero } from "../content/hero";
import { processSteps } from "../content/process";

// small inward curves that blend the white notch into the image
const curve = "absolute size-6 bg-[radial-gradient(circle_at_100%_0,transparent_1.5rem,white_1.5rem)]";

export default function Process() {
  return (
    <section id="process" className="bg-white py-8 lg:py-18">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-8">
            <p className="rounded-full border border-brand/40 px-4 py-2 text-small font-medium text-brand">{processSteps.label}</p>
            <h2 className="text-title font-medium">
              {processSteps.title}
              <span className="block text-brand">{processSteps.titleAccent}</span>
            </h2>
            <p className="max-w-md text-body text-muted">{processSteps.intro}</p>
          </div>

          <div className="relative h-64 lg:h-80">
            <div className="relative size-full overflow-hidden rounded-3xl bg-surface">
              <Image src="/dots.png" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 rounded-tr-3xl bg-white pr-2 pt-2">
              <span aria-hidden="true" className={`${curve} -top-6 left-0`} />
              <span aria-hidden="true" className={`${curve} -right-6 bottom-0`} />
              <a
                href={hero.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Start with a message on WhatsApp"
                className="flex size-16 items-center justify-center rounded-full border border-ink transition-colors hover:border-brand hover:bg-brand"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-ink" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 18 18 6M8 6h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <ol className="mt-16 grid gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-4 border-l border-ink/10 px-6">
              <span className="text-small font-semibold text-muted">0{i + 1}</span>
              <h3 className="text-lead font-medium text-brand">{step.title}</h3>
              {step.text.map((text) => (
                <p key={text} className="text-small">
                  {text}
                </p>
              ))}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}