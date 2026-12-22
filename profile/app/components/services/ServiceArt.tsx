import type { ArtName } from "../content/services";
import css from "./services.module.css";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

type BoxProps = { x: number; y: number; w: number; h: number; r?: number; className?: string };
const Box = ({ x, y, w, h, r = 6, className = "fill-white" }: BoxProps) => (
  <rect x={x} y={y} width={w} height={h} rx={r} className={className} />
);

// white surface with a soft offset shadow
const Card = (p: BoxProps) => (
  <>
    <Box {...p} y={p.y + 8} className="fill-ink/5" />
    <Box {...p} />
  </>
);

const art: Record<ArtName, React.ReactNode> = {
  web: (
    <>
      <Card x={60} y={24} w={280} h={172} r={14} />
      {[78, 90, 102].map((x) => (
        <circle key={x} cx={x} cy="40" r="3.5" className="fill-ink/15" />
      ))}
      <g className={css.rise}>
        <Box x={76} y={56} w={248} h={64} r={10} className="fill-brand-soft" />
        <Box x={92} y={70} w={100} h={8} r={4} className="fill-ink/70" />
        <Box x={92} y={84} w={72} h={6} r={3} className="fill-ink/20" />
        <Box x={92} y={98} w={52} h={14} r={7} className="fill-brand" />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} className={css.rise} style={delay(0.25 + i * 0.15)}>
          <Box x={76 + i * 85} y={130} w={78} h={52} r={10} className="fill-surface" />
          <circle cx={96 + i * 85} cy="150" r="9" className="fill-brand/60" />
          <Box x={86 + i * 85} y={167} w={46} h={5} r={2} className="fill-ink/20" />
        </g>
      ))}
      <g className={css.cursor}>
        <path d="M128 104l5 26 7-9 12-2Z" className="fill-ink stroke-white" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </>
  ),
  software: (
    <>
      <Card x={44} y={30} w={250} h={160} r={14} />
      <Box x={56} y={42} w={40} h={136} r={8} className="fill-surface" />
      {[58, 76, 94].map((y) => (
        <Box key={y} x={64} y={y} w={24} h={6} r={3} className="fill-ink/15" />
      ))}
      <path d="M112 96C135 92 142 66 166 74S200 98 222 70S256 52 278 56" pathLength={1} fill="none" className={`stroke-brand ${css.draw}`} strokeWidth="4" strokeLinecap="round" />
      {[34, 52, 42, 66, 56, 74].map((h, i) => (
        <g key={i} className={css.grow} style={delay(i * 0.12)}>
          <Box x={114 + i * 28} y={178 - h} w={16} h={h} r={5} className={i === 5 ? "fill-brand" : "fill-brand-soft"} />
        </g>
      ))}
      <g className={css.float}>
        <Card x={282} y={58} w={74} h={140} r={16} />
        <Box x={306} y={66} w={26} h={6} r={3} className="fill-ink/15" />
        {[0, 1, 2].map((i) => (
          <g key={i} className={css.rise} style={delay(0.6 + i * 0.2)}>
            <Box x={292} y={84 + i * 34} w={54} h={26} r={8} className="fill-surface" />
            <circle cx="305" cy={97 + i * 34} r="6" className="fill-brand" />
            <Box x={317} y={94 + i * 34} w={22} h={5} r={2} className="fill-ink/25" />
          </g>
        ))}
      </g>
    </>
  ),
  hosting: (
    <>
      <circle cx="200" cy="110" r="88" fill="none" className="stroke-brand/30" strokeWidth="1.5" strokeDasharray="3 6" />
      <circle cx="200" cy="110" r="46" className={`fill-brand/30 ${css.ring}`} />
      <g className={css.orbit}>
        <circle cx="200" cy="22" r="8" className="fill-brand" />
        <circle cx="200" cy="198" r="5" className="fill-ink/70" />
      </g>
      <g className={css.float}>
        <path d="M200 58l44 17v33c0 30-20 47-44 56-24-9-44-26-44-56V75Z" className="fill-brand" />
        <path d="M181 110l13 13 26-27" pathLength={1} fill="none" className={`stroke-white ${css.draw}`} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {[[36, 50], [288, 88], [48, 144]].map(([x, y], i) => (
        <g key={y} className={css.float} style={delay(-i * 2)}>
          <Card x={x} y={y} w={76} h={32} r={10} />
          <circle cx={x + 16} cy={y + 16} r="5" className="fill-brand" />
          <Box x={x + 30} y={y + 13} w={32} h={6} r={3} className="fill-ink/20" />
        </g>
      ))}
    </>
  ),
  ai: (
    <>
      {["M92 56C140 56 130 110 170 110", "M92 110H170", "M92 164C140 164 130 110 170 110", "M230 110H276"].map((d, i) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} className="stroke-brand/20" strokeWidth="3" />
          <path d={d} pathLength={1} className={`stroke-brand ${css.travel}`} style={delay(i === 3 ? 1.4 : i * 0.3)} strokeWidth="4" />
        </g>
      ))}
      {[40, 94, 148].map((y) => (
        <g key={y}>
          <Card x={40} y={y} w={52} h={32} r={10} />
          <Box x={50} y={y + 9} w={32} h={5} r={2} className="fill-ink/25" />
          <Box x={50} y={y + 19} w={20} h={5} r={2} className="fill-ink/15" />
        </g>
      ))}
      <circle cx="200" cy="110" r="34" className={`fill-brand/30 ${css.ring}`} />
      <circle cx="200" cy="110" r="32" className="fill-brand" />
      <path d="M200 92c3 12 6 15 18 18-12 3-15 6-18 18-3-12-6-15-18-18 12-3 15-6 18-18Z" className="fill-white" />
      <Card x={276} y={60} w={90} h={100} r={14} />
      {[0, 1, 2].map((i) => (
        <g key={i} className={css.rise} style={delay(1.2 + i * 0.4)}>
          <circle cx="294" cy={84 + i * 26} r="8" className="fill-brand-soft" />
          <path d={`M290 ${84 + i * 26}l3 3 5-6`} fill="none" className="stroke-brand" strokeWidth="2.5" strokeLinecap="round" />
          <Box x={310} y={81 + i * 26} w={40} h={6} r={3} className="fill-ink/20" />
        </g>
      ))}
    </>
  ),
};

export default function ServiceArt({ name }: { name: ArtName }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 220" className={`aspect-[20/11] w-full ${css.scene}`}>
      {art[name]}
    </svg>
  );
}