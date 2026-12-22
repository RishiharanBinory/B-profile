import Button from "../ui/Button";
import Container from "../ui/Container";
import { hero } from "../content/hero";
import HeroVisual from "./HeroVisual";
import ReviewPopup from "./ReviewPopup";

export default function Hero() {
  return (
    <section className="py-8 lg:py-18">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
          <div className="flex flex-col items-start gap-8">
            <h1 className="text-display font-semibold text-balance">
              {hero.title} <span className="block text-brand">{hero.titleAccent}</span>
            </h1>

            <p className="max-w-xl text-lead text-pretty text-muted">{hero.description}</p>

            <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              <Button href={hero.secondaryCta.href} variant="outline">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-3xl">
            <HeroVisual images={hero.images} badgeHref={hero.secondaryCta.href} />
            <ReviewPopup {...hero.testimonial} />
          </div>
        </div>

        <ul className="mt-16 flex flex-col gap-4 border-t border-ink/10 pt-8 text-small font-medium text-muted md:flex-row md:justify-between">
          {hero.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand" />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}