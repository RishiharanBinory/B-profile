"use client";

import Image from "next/image";
import { useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import Button from "../ui/Button";
import Container from "../ui/Container";
import { hero } from "../content/hero";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Founders", href: "#founders" },
  { label: "FAQs", href: "#faq" },
  { label: "Technology", href: "#technology" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/90 backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <a href="/" aria-label="Binory home">
            <Image src="/logo.svg" alt="Binory" width={160} height={40} priority className="h-10 w-auto" />
          </a>

          <nav aria-label="Main" className="hidden gap-8 lg:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-small font-medium text-muted transition-colors hover:text-brand">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="#contact">Get in touch</Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-ink/15 lg:hidden"
          >
            {open ? <LuX aria-hidden="true" className="size-6" /> : <LuMenu aria-hidden="true" className="size-6" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="flex flex-col gap-4 pb-8 lg:hidden">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-body font-medium">
                {link.label}
              </a>
            ))}
            <Button href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Button>
          </nav>
        )}
      </Container>
    </header>
  );
}