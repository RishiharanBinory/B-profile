import { SiDocker, SiFigma, SiFirebase, SiGit, SiJavascript, SiMongodb, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";
import css from "./marquee.module.css";

// remove any tool Binory doesn't use
const tools = [
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "React", Icon: SiReact },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Figma", Icon: SiFigma },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Docker", Icon: SiDocker },
  { name: "Git", Icon: SiGit },
  { name: "Firebase", Icon: SiFirebase },
];

function Row({ items, reverse }: { items: typeof tools; reverse?: boolean }) {
  return (
    <div className={`flex w-max py-2 ${css.track} ${reverse ? css.reverse : ""}`}>
      {/* the list appears twice so the loop has no gap */}
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1} className={`flex gap-4 pr-4 ${copy === 1 ? css.copy : css.list}`}>
          {items.map(({ name, Icon }) => (
            <li key={name} className="group flex items-center gap-4 whitespace-nowrap rounded-2xl border border-ink/10 bg-white px-8 py-4 text-body font-semibold">
              <Icon aria-hidden="true" className="size-8 text-ink/50 transition-colors group-hover:text-brand" />
              {name}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className={`mt-16 overflow-hidden ${css.marquee}`}>
      <Row items={tools} />
      <Row items={[...tools].reverse()} reverse />
    </div>
  );
}