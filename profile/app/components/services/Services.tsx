import Container from "../ui/Container";
import { services } from "../content/services";
import ServiceArt from "./ServiceArt";

export default function Services() {
  return (
    <section id="services" className="bg-white py-8 lg:py-18">
      <Container>
        <p className="inline-block rounded-full bg-brand-soft px-4 py-2 text-small font-medium text-ink">{services.label}</p>
        <h2 className="mt-8 max-w-xl text-title font-medium text-balance">{services.title}</h2>

        <ol className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.items.map((item, i) => (
            <li key={item.title} className="flex flex-col rounded-3xl border border-ink/10 bg-white p-2 transition-shadow duration-500 hover:shadow-2xl hover:shadow-ink/10">
              <div className="rounded-2xl bg-surface">
                <ServiceArt name={item.art} />
              </div>

              <div className="flex grow flex-col gap-4 p-4 pt-8">
                <div className="flex items-baseline gap-4">
                  <span className="text-small font-semibold text-brand">0{i + 1}</span>
                  <h3 className="text-lead font-semibold">{item.title}</h3>
                </div>
                <p className="text-body text-muted">{item.text}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-4">
                  {item.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-surface px-4 py-1 text-small text-muted">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}