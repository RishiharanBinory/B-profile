import Image from "next/image";
import Container from "../ui/Container";
import { founders } from "../content/founders";

const intro = "text-lead font-medium text-ink";
const mark = "rounded-lg bg-brand px-2 text-ink";

export default function Founders() {
  return (
    <section id="founders" className="bg-white py-8 lg:py-18">
      <Container>
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* photo stays in view while the story scrolls past */}
          <div className="relative aspect-[79/97] overflow-hidden rounded-3xl bg-brand lg:sticky lg:top-24">
            <Image src="/we.jpeg" alt="Kokul and Rishi" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-bottom" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-ink/60 to-transparent" />
            <h2 className="absolute inset-x-0 top-0 max-w-xs p-8 text-title font-medium text-balance text-white">
              {founders.title}
            </h2>
          </div>

          <div className="flex flex-col gap-8 text-body text-muted">
            <h3 className={intro}>
              Hey, I’m <span className={mark}>Kokul</span>.
            </h3>
            {founders.opening.map((text) => (
              <p key={text}>{text}</p>
            ))}

            <div className="flex flex-col gap-4 border-l-4 border-brand pl-8">
              <p className="text-lead font-medium text-balance text-ink">{founders.gap}</p>
              <p>{founders.gapDetail}</p>
            </div>

            <h3 className={intro}>
              Then there’s <span className={mark}>Rishi</span>,
            </h3>
            {founders.rishi.map((text) => (
              <p key={text}>{text}</p>
            ))}

            {/* the two halves coming together */}
            <div className="grid gap-4 sm:grid-cols-2">
              {founders.match.map((text, i) => (
                <div key={text} className="flex flex-col gap-4 rounded-3xl bg-brand-soft p-8">
                  <p className="text-lead font-medium text-brand">
                    {founders.people[i].name}{" "}
                    <span className="text-small text-muted">({founders.people[i].role})</span>
                  </p>
                  <p className="text-lead font-semibold text-ink">{text}</p>
                </div>
              ))}
            </div>

            {founders.today.map((text) => (
              <p key={text}>{text}</p>
            ))}

            <div className="flex flex-col gap-4 rounded-3xl bg-brand p-8 text-ink">
              <p className="text-small font-semibold">{founders.promiseLabel}</p>
              <p className="text-lead font-medium text-balance">{founders.promise}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}