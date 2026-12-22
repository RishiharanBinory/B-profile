import { useId } from "react";

// Coordinates are traced from the reference design
const shapes = [
  // tall left tile with a curved right edge
  { x: 1462, y: 537, w: 383, h: 505, d: "M1500 537H1782Q1815 537 1821 570C1851 720 1851 860 1821 1010Q1815 1042 1782 1042H1500Q1462 1042 1462 1004V575Q1462 537 1500 537Z" },
  // top right, leaning out
  { x: 1798, y: 342, w: 526, h: 286, d: "M1836 342H2205Q2233 342 2242 367L2317 592Q2329 628 2291 628H1884Q1851 628 1844 596L1801 383Q1793 342 1836 342Z" },
  // middle right, slightly curved side
  { x: 1862, y: 646, w: 488, h: 287, d: "M1898 646H2308Q2340 646 2344 678Q2356 790 2344 901Q2340 933 2308 933H1898Q1862 933 1862 897V682Q1862 646 1898 646Z" },
  // bottom right, leaning in (mirrors the top)
  { x: 1798, y: 952, w: 526, h: 286, d: "M1884 952H2291Q2329 952 2317 988L2242 1213Q2233 1238 2205 1238H1836Q1793 1238 1801 1197L1844 984Q1851 952 1884 952Z" },
];

const sparkle = "M12 0C13.2 7 17 10.8 24 12C17 13.2 13.2 17 12 24C10.8 17 7 13.2 0 12C7 10.8 10.8 7 12 0Z";

type HeroVisualProps = { images: string[]; badgeHref: string };

export default function HeroVisual({ images, badgeHref }: HeroVisualProps) {
  const id = useId();

  return (
    <svg
      viewBox="1350 342 1010 896"
      role="group"
      aria-label="Selected work by Binory"
      className="h-auto w-full overflow-visible"
    >
      {/* soft shadow that follows each shape's outline */}
      <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#1f1a19" floodOpacity="0.2" />
      </filter>

      {shapes.map((shape, i) => (
        <g key={shape.d}>
          <clipPath id={`${id}-${i}`}>
            <path d={shape.d} />
          </clipPath>
          {/* soft colour behind transparent images */}
          <path d={shape.d} className="fill-brand-soft" filter={`url(#${id}-shadow)`} />
          <image
            href={images[i]}
            x={shape.x}
            y={shape.y}
            width={shape.w}
            height={shape.h}
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#${id}-${i})`}
          />
        </g>
      ))}
      <path d={sparkle} className="fill-brand" transform="translate(2240 1050) scale(5)" />
      <path d={sparkle} className="fill-brand" transform="translate(2148 1022) scale(2.2)" />
      {/* round "Hire us" badge */}
      <a href={badgeHref} target="_blank" rel="noopener noreferrer" aria-label="Hire us on WhatsApp" className="group">
        <circle cx="1462" cy="1012" r="111" className="fill-surface group-focus-visible:fill-brand" />
        <circle cx="1462" cy="1012" r="94" className="fill-ink stroke-ink" strokeWidth="14" strokeLinecap="round" strokeDasharray="0 18.457" />
        <g className="motion-safe:animate-[spin_20s_linear_infinite]" style={{ transformOrigin: "1462px 1012px" }}>
          <path id={`${id}-ring`} d="M1462 946a66 66 0 1 1 0 132a66 66 0 1 1 0-132" fill="none" />
          <text className="fill-white font-bold" fontSize="21">
            <textPath href={`#${id}-ring`} textLength="414" lengthAdjust="spacing">
              HIRE US • HIRE US • HIRE US •
            </textPath>
          </text>
        </g>
        <circle cx="1462" cy="1012" r="38" className="fill-brand transition-colors group-hover:fill-brand-hover" />
        <path d="M1445 1012h32m-13-13l13 13l-13 13" fill="none" className="stroke-ink" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </a>
    </svg>
  );
}