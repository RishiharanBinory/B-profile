import Image from "next/image";
import { LuArrowUp, LuArrowUpRight } from "react-icons/lu";
import Container from "../ui/Container";
import { footer } from "../content/contact";

const explore = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Founders", href: "#founders" },
  { label: "FAQs", href: "#faq" },
];

const heading = "text-small font-medium text-white/50";
const link = "transition-colors hover:text-brand";

// caching the year lets Next.js pre-build the page
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getYear();

  return (
    <footer id="footer" className="relative isolate overflow-hidden bg-[#2a140d] pt-16 text-white">
      {/* brand accent line and a soft warm glow */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-brand to-transparent" />
      <div aria-hidden="true" className="absolute -top-48 left-1/2 -z-10 size-96 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />

      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.5fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            {/* white backing keeps the logo visible on the dark footer */}
            <a href="/" aria-label="Binory home" className="self-start rounded-2xl bg-white px-4 py-2">
              <Image src="/logo.svg" alt="Binory" width={160} height={40} className="h-10 w-auto" />
            </a>
            <p className="max-w-xs text-body text-white/70">{footer.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className={heading}>Explore</h2>
            <ul className="mt-4 flex flex-col gap-2 text-body">
              {explore.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={heading}>Get in touch</h2>
            <dl className="mt-4 flex flex-col gap-4 text-body">
              {footer.contact.map((item) => (
                <div key={item.label}>
                  <dt className="text-small text-white/50">{item.label}</dt>
                  <dd className="mt-1 text-balance wrap-break-word">
                    {item.href ? <a href={item.href} className={link}>{item.value}</a> : item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className={heading}>Connect with us</h2>
            <ul className="mt-4 flex flex-col gap-2 text-body">
              {footer.social.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${link}`}>
                    {item.label}
                    <LuArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* bottom padding keeps the tail of the y; the margin opens the gap between r and y */}
        <p aria-hidden="true" className="mt-16 select-none bg-linear-to-b from-white/15 to-white/5 bg-clip-text pb-[0.2em] text-center text-[18vw] font-bold leading-[0.8] tracking-tighter text-transparent xl:text-[16rem]">
          {footer.brand.slice(0, -2)}
          <span className="mr-[0.04em]">{footer.brand.slice(-2, -1)}</span>
          {footer.brand.slice(-1)}
        </p>

        <div className="flex flex-col items-start gap-4 border-t border-white/10 py-8 md:flex-row md:items-center md:justify-between text-small text-white/60">
          <p>
            © {year} {footer.legal.join(" · ")}
          </p>
          <a href="#" className={`inline-flex items-center gap-2 ${link}`}>
            Back to top
            <LuArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}