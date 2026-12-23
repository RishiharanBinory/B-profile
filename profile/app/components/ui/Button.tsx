type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
};

const variants = {
  primary: "bg-brand text-white hover:bg-brand-hover",
  outline: "border border-ink/20 text-ink hover:border-ink",
};

export default function Button({ href, children, variant = "primary" }: ButtonProps) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex h-14 items-center justify-center rounded-full px-8 text-body font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${variants[variant]}`}
    >
      {children}
    </a>
  );
}