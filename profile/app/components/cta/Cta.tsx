import { LuArrowUpRight } from "react-icons/lu";
import Container from "../ui/Container";
import { cta } from "../content/contact";
import AuditForm from "../cta/AuditForm";
import EnquiryForm from "./EnquiryForm";

const pill = "group inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-body font-semibold transition-colors";
const arrow = "size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

export default function Cta() {
  return (
    <section id="contact" className="bg-white py-8 lg:py-18">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-silk px-6 pb-32 pt-16 text-left text-white md:px-16 md:text-center">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#7a1c00]/25" />
          {/* slow spinning rings */}
          <div aria-hidden="true" className="absolute -left-24 -top-24 -z-10 size-96 rounded-full border border-dashed border-white/30 motion-safe:animate-[spin_40s_linear_infinite]" />
          <div aria-hidden="true" className="absolute -bottom-32 -right-24 -z-10 size-[28rem] rounded-full border border-dashed border-white/30 motion-safe:animate-[spin_50s_linear_infinite_reverse]" />

          <div className="flex flex-col items-start gap-8 md:items-center">
            <h2 className="max-w-3xl text-display font-semibold text-balance">{cta.title}</h2>
            <p className="max-w-xl text-lead font-medium text-balance">
              {cta.text[0]} {cta.text[1]}
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row md:justify-center">
            <a href={cta.primary.href} target="_blank" rel="noopener noreferrer" className={`${pill} bg-white text-[#9a2f00] hover:bg-brand-soft`}>
              {cta.primary.label}
              <LuArrowUpRight aria-hidden="true" className={arrow} />
            </a>
              <EnquiryForm />
            </div>
          </div>
        </div>

        {/* audit card floats over the banner */}
        <div className="relative -mt-16 mx-4 flex flex-col gap-8 rounded-3xl bg-white p-8 shadow-2xl shadow-ink/10 md:mx-16 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="flex flex-wrap gap-2 text-small font-medium">
              {cta.audit.eyebrow.map((line) => (
                <span key={line} className="rounded-full bg-brand-soft px-4 py-1">{line}</span>
              ))}
            </p>
            <h3 className="text-title font-medium">{cta.audit.title}</h3>
            <p className="text-body text-muted">{cta.audit.text}</p>
          </div>
          <AuditForm className="shrink-0 self-start lg:self-center" />
        </div>
      </Container>
    </section>
  );
}