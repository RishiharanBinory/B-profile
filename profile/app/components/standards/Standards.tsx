import Button from "../ui/Button";
import Container from "../ui/Container";
import { standards } from "../content/standards";

export default function Standards() {
  return (
    <section id="why-us" className="bg-white py-8 lg:py-18">
      <Container>
        <div className="flex justify-between text-small text-muted">
          <p>{standards.brand}</p>
          <p>{standards.label}</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* the heading takes the bottom-left space on large screens */}
          <div className="flex flex-col items-start justify-center gap-8 py-4 md:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-2">
            <h2 className="text-title font-medium text-balance">
  <span className="block text-brand">{standards.titleAccent}</span>
  {standards.title}
</h2>
            <Button href={standards.cta.href}>{standards.cta.label}</Button>
          </div>

          {standards.items.map((item, i) => (
            <article
              key={item.title}
              className={`flex min-h-56 flex-col justify-center gap-4 rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 lg:p-12 ${
                i === 2 ? "bg-brand" : "bg-surface"
              }`}
            >
              <h3 className="text-lead font-semibold">{item.title}</h3>
              <p className={`text-body ${i === 2 ? "" : "text-muted"}`}>{item.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}