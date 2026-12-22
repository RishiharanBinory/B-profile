import Image from "next/image";
import Container from "../ui/Container";
import { work } from "../content/work";
import screenshot from "../../../public/prime1.png";

export default function Work() {
  const story = [
    { title: "The challenge", text: work.challenge },
    { title: "Our approach", text: work.approach },
    { title: "The outcome", text: work.outcome },
  ];

  return (
    <section id="work" className="bg-white py-8 lg:py-18">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-8">
            <p className="rounded-full bg-brand-soft px-4 py-2 text-small font-medium">{work.label}</p>
            <h2 className="max-w-md text-title font-medium text-balance">{work.title}</h2>
          </div>
          <div className="flex flex-col gap-4">
            <p className="max-w-md text-body text-muted">{work.intro}</p>
            <ul aria-label="What we did" className="flex flex-wrap gap-2">
              {work.delivered.map((item) => (
                <li key={item} className="rounded-full border border-ink/15 px-4 py-1 text-small">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* showcase: client, headline and the website in the centre */}
        <div className="mt-8 flex flex-col items-center gap-4 rounded-3xl bg-silk px-4 pt-8 pb-24 text-center md:px-8">
          <p className="rounded-full bg-white px-4 py-2 text-small text-muted">
            <span className="font-semibold text-ink">{work.client}</span> / {work.industry}
          </p>
          <h3 className="max-w-3xl text-lead font-semibold text-balance text-white">{work.summary}</h3>
          <Image
            src={screenshot}
            alt={`The ${work.client} website built by Binory`}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="mt-4 h-auto max-h-[24rem] w-auto max-w-full rounded-2xl shadow-2xl shadow-ink/30"
          />
        </div>

        {/* story cards overlap the panel to connect the two */}
        <ol className="relative -mt-16 grid gap-4 px-4 lg:grid-cols-3 lg:px-8">
          {story.map((step, i) => {
            const result = i === story.length - 1;
            return (
              <li key={step.title} className={`flex flex-col gap-2 rounded-3xl p-6 shadow-xl shadow-ink/10 ${result ? "bg-ink text-white" : "bg-white"}`}>
                <h4 className="flex items-center gap-4 text-lead font-semibold">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-small text-ink">
                    {i + 1}
                  </span>
                  {step.title}
                </h4>
                <p className={`text-small ${result ? "text-white/80" : "text-muted"}`}>{step.text}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}