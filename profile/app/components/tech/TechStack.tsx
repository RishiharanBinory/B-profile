import { LuCodeXml, LuLayers, LuSearch, LuShieldCheck, LuSmartphone, LuX, LuZap } from "react-icons/lu";
import Container from "../ui/Container";
import { tech } from "../content/tech";
import TechMarquee from "../tech/TechMarquee";

// same order as tech.benefits
const icons = [LuZap, LuSmartphone, LuSearch, LuShieldCheck, LuLayers, LuCodeXml];

export default function TechStack() {
  return (
    <section id="technology" className="bg-white py-8 lg:py-18">
      <Container>
        <div className="flex flex-col items-start gap-8 text-left md:items-center md:text-center">
          <p className="rounded-full bg-brand-soft px-4 py-2 text-small font-medium">{tech.label}</p>
          <h2 className="max-w-2xl text-title font-medium text-balance">{tech.title}</h2>
          <p className="max-w-2xl text-lead text-muted">{tech.intro}</p>
          <ul className="flex flex-wrap gap-4 md:justify-center">
            {tech.nots.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-full border border-ink/10 px-4 py-2 text-small font-semibold shadow-lg shadow-ink/5">
                <LuX aria-hidden="true" className="size-4 text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 rounded-3xl bg-surface p-4 md:p-8">
          <h3 className="text-left text-lead font-semibold md:text-center">{tech.benefitsTitle}</h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tech.benefits.map((benefit, i) => {
              const Icon = icons[i];
              return (
                <li key={benefit} className="group flex items-center gap-4 rounded-2xl bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-ink">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="text-body font-semibold">{benefit}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>

      <TechMarquee />
    </section>
  );
}