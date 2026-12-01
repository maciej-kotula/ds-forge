import { useId, type CSSProperties, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { Button } from "../components/button";
import { ToggleGroup, ToggleGroupItem } from "../components/toggle-group";

// Elementy składowe ekranów z canvasa (Theme 3 D). Kolory wyłącznie z tokenów motywu (zmienne --color-*, --gradient-*).
// Rysowane elementy (pierścień planu, gryf, miernik, sześciokąty) zostają w aplikacji; tu są odrysowane do podglądu.

/** Kolor akcentu: w motywach bez własnego akcentu spada na kolor marki. */
export const ACCENT = "var(--color-accent, var(--color-brand))";
const FROM = "var(--color-focus)";
const mix = (a: string, pct: number, b = "transparent") => `color-mix(in srgb, ${a} ${pct}%, ${b})`;

/** Ramka telefonu 390 × 844: pionowy gradient tła i fioletowa poświata u góry. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("relative flex h-[844px] w-[390px] flex-col overflow-hidden bg-surface-page font-sans text-fg", className)}
      style={{
        background: `radial-gradient(90% 34% at 50% -4%, ${mix(ACCENT, 30)} 0%, transparent 70%), linear-gradient(180deg, ${mix("var(--color-fg)", 9, "var(--color-surface-page)")} 0%, ${mix("var(--color-fg)", 4, "var(--color-surface-page)")} 42%, var(--color-surface-page) 100%)`,
      }}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("font-mono text-[13.5px] font-bold tracking-[0.13em] text-fg-muted uppercase", className)}>{children}</span>;
}

/** Gradient marki do wypełnień SVG (od koloru fokusu do akcentu). */
function Grad({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" style={{ stopColor: FROM }} />
      <stop offset="1" style={{ stopColor: ACCENT }} />
    </linearGradient>
  );
}

// ---------- ikony ----------
type IconProps = { className?: string };
const svgBase = { viewBox: "0 0 24 24", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const IconCheck = ({ className, w = 3 }: IconProps & { w?: number }) => (
  <svg {...svgBase} stroke="currentColor" strokeWidth={w} strokeLinecap="square" className={cn("size-4", className)}>
    <path d="M4.5 12.5l5 5 10-11" />
  </svg>
);
export const IconPlay = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-4", className)}>
    <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
  </svg>
);
export const IconPause = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-4", className)}>
    <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
  </svg>
);
export const IconArrow = ({ className }: IconProps) => (
  <svg {...svgBase} stroke="currentColor" strokeWidth="2.4" className={cn("size-6", className)}>
    <path d="M4.5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const IconClose = ({ className }: IconProps) => (
  <svg {...svgBase} stroke="currentColor" strokeWidth="2.4" className={cn("size-5", className)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const IconTheme = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5", className)}>
    <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor" />
  </svg>
);

const NAV_ICONS = {
  dzis: (
    <svg {...svgBase} stroke="currentColor" strokeWidth="2" className="size-[25px]">
      <circle cx="12" cy="12" r="8.5" opacity=".32" />
      <path d="M12 3.5A8.5 8.5 0 0 1 20.4 13.6" strokeWidth="2.4" />
      <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  ),
  skale: (
    <svg {...svgBase} stroke="currentColor" strokeWidth="2" className="size-[25px]">
      <rect x="3.5" y="5.5" width="17" height="13" rx="3.2" />
      <path d="M9.2 5.5v13M14.8 5.5v13" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  lekcje: (
    <svg {...svgBase} stroke="currentColor" strokeWidth="2" className="size-[25px]">
      <path d="M12 6.8C10 5.2 7 4.8 4 5.2v12.6c3-.4 6 0 8 1.6 2-1.6 5-2 8-1.6V5.2c-3-.4-6 0-8 1.6z" />
      <path d="M12 6.8v12.6" strokeWidth="1.6" />
    </svg>
  ),
  sluch: (
    <svg {...svgBase} stroke="currentColor" strokeWidth="2.2" className="size-[25px]">
      <path d="M4.5 10.2v3.6M8.25 7v10M12 4v16M15.75 8.2v7.6M19.5 10.2v3.6" />
    </svg>
  ),
};

const NAV = [
  { value: "dzis", label: "Dziś" },
  { value: "skale", label: "Skale" },
  { value: "lekcje", label: "Lekcje" },
  { value: "sluch", label: "Słuch" },
] as const;

const glassBar = "border border-border bg-overlay shadow-lg backdrop-blur-surface";

export function ThemeButton() {
  return (
    <Button variant="secondary" aria-label="Motyw: automatyczny, jasny lub ciemny" className="size-[46px] rounded-full bg-fg/5 px-0 shadow-none">
      <IconTheme />
    </Button>
  );
}

export function TunerButton() {
  const id = useId();
  return (
    <Button variant="secondary" aria-label="Stroik" className={cn("size-[70px] shrink-0 rounded-[28px] px-0", glassBar)}>
      <svg viewBox="0 0 38 38" aria-hidden="true" className="size-[38px]">
        <defs>
          <Grad id={id} />
        </defs>
        <circle cx="19" cy="19" r="15" fill="none" stroke={`url(#${id})`} strokeWidth="3" />
        <path d="M15.6 9v8.6a3.4 3.4 0 0 0 6.8 0V9M19 21v6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.3 12.2q-1.6 2.6 0 5.2M26.7 12.2q1.6 2.6 0 5.2" fill="none" strokeWidth="1.7" strokeLinecap="round" style={{ stroke: ACCENT }} />
      </svg>
    </Button>
  );
}

/** Dolne menu: szklany pasek z ikonami nad podpisami plus osobny przycisk stroika. */
export function BottomNav({ active }: { active: (typeof NAV)[number]["value"] }) {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] bg-gradient-to-b from-transparent to-surface-page" style={{ backgroundImage: "linear-gradient(180deg, transparent 0%, var(--color-surface-page) 78%)" }} />
      <div className="absolute inset-x-3.5 bottom-[22px] flex gap-2.5">
        <ToggleGroup type="single" defaultValue={active} aria-label="Główne menu" size="lg" className={cn("h-[70px] min-w-0 flex-1 gap-0 rounded-[35px] p-1.5 shadow-lg", glassBar)}>
          {NAV.map((n) => (
            <ToggleGroupItem key={n.value} value={n.value} aria-label={n.label} className="h-[58px] flex-1 flex-col gap-[5px] rounded-[28px] px-0 text-[13px] leading-none font-semibold data-[state=on]:font-bold data-[state=on]:text-fg">
              {NAV_ICONS[n.value]}
              {n.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <TunerButton />
      </div>
    </>
  );
}

// ---------- sześciokąt ----------
type HexState = "todo" | "current" | "done";

/** Sześciokątny znacznik kroku. `current` ma gradient i poświatę, `done` zielony znaczek. */
export function Hex({ state = "todo", size = 46, children }: { state?: HexState; size?: number; children: ReactNode }) {
  const id = useId();
  const current = state === "current";
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size * 1.1 }}>
      <svg viewBox="0 0 44 46" className="absolute inset-0 size-full overflow-visible" aria-hidden="true" style={current ? { filter: `drop-shadow(0 3px 9px ${mix(ACCENT, 60)})` } : undefined}>
        <defs>
          <Grad id={id} />
        </defs>
        <polygon
          points="22,3 39,12.5 39,33.5 22,43 5,33.5 5,12.5"
          strokeLinejoin="round"
          strokeWidth={current ? 2 : 1.5}
          fill={current ? `url(#${id})` : "var(--color-surface-card)"}
          style={{ stroke: current ? mix(ACCENT, 40, "var(--color-surface-page)") : "var(--color-fg-faint)" }}
        />
      </svg>
      <span className={cn("absolute inset-0 flex items-center justify-center font-bold", current ? "text-on-brand" : "text-fg-muted")} style={{ fontSize: size * 0.48 }}>
        {children}
      </span>
      {state === "done" && (
        <span className="absolute -right-1.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-brand text-on-brand" style={{ boxShadow: "0 0 0 2.5px var(--color-surface-page)" }}>
          <IconCheck className="size-3" w={3.8} />
        </span>
      )}
    </span>
  );
}

/** Sześciokąt z ikoną w środku (grupy ćwiczeń). */
export function HexIcon({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex h-[52px] w-[48px] shrink-0 items-center justify-center" style={{ color: FROM }}>
      <svg viewBox="0 0 44 46" className="absolute inset-0 size-full" aria-hidden="true">
        <polygon points="22,3 39,12.5 39,33.5 22,43 5,33.5 5,12.5" strokeLinejoin="round" strokeWidth="1.5" fill="var(--color-surface-page)" style={{ stroke: "var(--color-fg-faint)" }} />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

// ---------- paski postępu ----------
const hatched: CSSProperties = {
  background: `repeating-linear-gradient(135deg, ${mix("var(--color-fg)", 15)} 0 2px, transparent 2px 5px), ${mix("var(--color-fg)", 10)}`,
};

/** Pasek z segmentów; wypełnione mają gradient marki, puste są kreskowane. */
export function SegBar({ total, done, label, height = 7, gap = 3, plain = false, className }: { total: number; done: number; label: string; height?: number; gap?: number; plain?: boolean; className?: string }) {
  return (
    <div role="img" aria-label={label} className={cn("flex", className)} style={{ gap }}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className="flex-1 rounded-full" style={{ height, ...(i < done ? { background: "var(--gradient-accent)" } : plain ? { background: mix("var(--color-fg)", 10) } : hatched) }} />
      ))}
    </div>
  );
}

// ---------- pierścień planu ----------
// Geometria z canvasa (okrąg 292 px, siedem bloków): początek i koniec łuku każdego bloku.
const ARCS: [number, number, number, number][] = [
  [169.3, 20.1, 196.4, 28.3],
  [235.1, 54.1, 272.0, 168.5],
  [255.6, 212.0, 199.3, 262.4],
  [154.1, 273.7, 80.7, 256.1],
  [45.6, 225.4, 19.7, 166.9],
  [20.6, 120.4, 56.9, 54.1],
  [95.6, 28.3, 122.7, 20.1],
];
const arcPath = ([x1, y1, x2, y2]: [number, number, number, number]) => `M${x1} ${y1} A128 128 0 0 1 ${x2} ${y2}`;

/** Pierścień planu godziny: siedem bloków; pierwsze `active` mają gradient, poświatę i wypełniony sześciokąt. */
export function PlanRing({ active, disc = false, children }: { active: number; disc?: boolean; children: ReactNode }) {
  const id = useId();
  const gid = `${id}g`;
  return (
    <div role="img" aria-label={`Plan godziny: siedem bloków, aktywne ${active}`} className="relative mx-auto size-[292px]">
      <svg viewBox="0 0 292 292" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="87.6" y1="11.68" x2="280.32" y2="134.32">
            <stop offset="0" style={{ stopColor: FROM }} />
            <stop offset="1" style={{ stopColor: ACCENT }} />
          </linearGradient>
          <Grad id={id} />
        </defs>
        {disc && <circle cx="146" cy="146" r="112" strokeWidth="1.2" style={{ fill: mix("var(--color-fg)", 5.5), stroke: mix("var(--color-fg)", 10) }} />}
        {ARCS.map((a, i) => (
          <path key={i} d={arcPath(a)} fill="none" strokeWidth="20" strokeLinecap="round" style={{ stroke: mix("var(--color-fg)", 10) }} />
        ))}
        {ARCS.slice(0, active).map((a, i) => (
          <g key={i}>
            {[40, 34, 28, 23].map((w, k) => (
              <path key={w} d={arcPath(a)} fill="none" stroke={`url(#${gid})`} strokeWidth={w} opacity={[0.05, 0.08, 0.12, 0.18][k]} strokeLinecap="round" />
            ))}
            <path d={arcPath(a)} fill="none" stroke={`url(#${gid})`} strokeWidth="20" strokeLinecap="round" />
          </g>
        ))}
        {ARCS.map((a, i) => {
          const on = i < active;
          const poly = [[0, -15], [13, -7.5], [13, 7.5], [0, 15], [-13, 7.5], [-13, -7.5]].map((p) => `${a[0] + (p[0] ?? 0)},${a[1] + (p[1] ?? 0)}`).join(" ");
          return (
            <g key={i}>
              <polygon
                points={poly}
                strokeLinejoin="round"
                strokeWidth={on ? 2 : 1.4}
                fill={on ? `url(#${id})` : "var(--color-surface-page)"}
                fillOpacity={on ? 1 : 0.9}
                style={{ stroke: on ? mix(ACCENT, 40, "var(--color-surface-page)") : "var(--color-fg-faint)", filter: on ? `drop-shadow(0 3px 7px ${mix(ACCENT, 60)})` : undefined }}
              />
              <text x={a[0]} y={a[1] + 4.7} textAnchor="middle" fontSize={on ? 13.5 : 13} fontWeight={on ? 800 : 700} style={{ fill: on ? "var(--color-on-brand)" : "var(--color-fg-muted)" }} className="font-sans">
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

// ---------- gryf ----------
const FRET_NAMES = ["V", "VI", "VII", "VIII"];

/** Gryf z czterema progami: sześć strun, punkty pozycji, bieżąca nuta (gradient) i następna (obwódka). */
export function Fretboard() {
  const id = useId();
  const strings = [30, 65, 100, 135, 170, 205];
  const dots: [number, number][] = [[66.5, 30], [309.5, 30], [66.5, 65], [309.5, 65], [66.5, 100], [228.5, 100], [66.5, 135], [228.5, 135]];
  return (
    <div role="img" aria-label="Gryf, progi V do VIII. Bieżąca nuta D na strunie 5, próg V, palec 1" className="px-5 pt-4">
      <svg viewBox="0 0 350 226" className="block h-[226px] w-[350px] overflow-visible">
        <defs>
          <Grad id={id} />
        </defs>
        <rect x="26" y="18" width="324" height="199" rx="10" strokeWidth="1.2" style={{ fill: mix("var(--color-fg)", 5.5), stroke: mix("var(--color-fg)", 10) }} />
        {[26, 107, 188, 269, 350].map((x, i) => (
          <line key={x} x1={x} y1="18" x2={x} y2="217" strokeWidth={i === 0 ? 3 : 2} opacity=".45" className="stroke-fg" />
        ))}
        {FRET_NAMES.map((n, i) => (
          <text key={n} x={66.5 + i * 81} y="10" textAnchor="middle" fontSize="17" fontWeight="600" letterSpacing=".5" className="fill-fg-muted font-mono">
            {n}
          </text>
        ))}
        {strings.map((y, i) => (
          <g key={y}>
            <line x1="26" y1={y} x2="350" y2={y} strokeWidth={1.2 + i * 0.55} strokeLinecap="round" opacity=".7" className="stroke-fg" />
            <text x="12" y={y + 6} textAnchor="middle" fontSize="17" fontWeight="500" className="fill-fg-muted font-mono">
              {i + 1}
            </text>
          </g>
        ))}
        {dots.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6.5" style={{ fill: mix("var(--color-fg)", 38) }} />
        ))}
        <circle cx="66.5" cy="170" r="18" fill={`url(#${id})`} style={{ filter: `drop-shadow(0 0 8px ${mix(ACCENT, 73)})` }} />
        <text x="66.5" y="177" textAnchor="middle" fontSize="22" fontWeight="700" className="fill-surface-page font-sans">D</text>
        <circle cx="228.5" cy="170" r="15" strokeWidth="3" stroke={`url(#${id})`} className="fill-surface-card" />
        <text x="228.5" y="176" textAnchor="middle" fontSize="17" fontWeight="700" className="fill-fg font-sans">E</text>
        {[[66.5, "A"], [309.5, "C"]].map(([x, n]) => (
          <g key={n}>
            <circle cx={x as number} cy="205" r="14" className="fill-brand" />
            <text x={x as number} y="211" textAnchor="middle" fontSize="17" fontWeight="700" className="fill-on-brand font-sans">{n}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ---------- miernik stroju ----------
/** Łukowy miernik: 41 kresek (zielony środek, żółć, korale na brzegach), wskazówka i odczyt w centach. */
export function TunerMeter({ cents = 4 }: { cents?: number }) {
  const R1 = 118;
  const R2 = 140;
  const cy = 160;
  const ticks = Array.from({ length: 41 }, (_, i) => {
    const th = ((i - 20) * 3.2 * Math.PI) / 180;
    const t = Math.abs(i - 20) / 20;
    const color = t < 0.5 ? mix("var(--color-warning)", t * 200, "var(--color-brand)") : mix("var(--color-danger, var(--color-warning))", (t - 0.5) * 200, "var(--color-warning)");
    return { x1: 198 + R1 * Math.sin(th), y1: cy - R1 * Math.cos(th), x2: 198 + R2 * Math.sin(th), y2: cy - R2 * Math.cos(th), color, o: Math.abs(i - 20) <= 4 ? 1 : 0.88 };
  });
  const na = ((cents * 1.28 * Math.PI) / 180) * 1; // wychylenie wskazówki (3,2° na 2,5 centa)
  const nx = (r: number) => 198 + r * Math.sin(na);
  const ny = (r: number) => cy - r * Math.cos(na);
  return (
    <section className="flex justify-center pt-8">
      <svg viewBox="0 0 396 206" role="img" aria-label={`Miernik stroju: ${cents > 0 ? "+" : ""}${cents} centów`} className="block h-[177px] w-[340px] overflow-visible">
        {ticks.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth="5" strokeLinecap="round" opacity={t.o} style={{ stroke: t.color }} />
        ))}
        <line x1={nx(R1 - 2)} y1={ny(R1 - 2)} x2={nx(R2 + 2)} y2={ny(R2 + 2)} strokeWidth="11" strokeLinecap="round" opacity=".9" className="stroke-surface-page" />
        <line x1={nx(R1 - 1)} y1={ny(R1 - 1)} x2={nx(R2 + 1)} y2={ny(R2 + 1)} strokeWidth="4" strokeLinecap="round" className="stroke-fg" />
        <polygon points="193,-3 203,-3 198,5" className="fill-fg-muted" />
        <text x="198" y="134" textAnchor="middle" fontSize="74" fontWeight="600" className="fill-fg font-display">
          {cents > 0 ? "+" : ""}
          {cents}
          <tspan dx="12" fontSize="24" fontWeight="700" letterSpacing="1.6" className="fill-fg-muted font-mono">CT</tspan>
        </text>
        <text x="72" y="134" textAnchor="middle" fontSize="20" fontWeight="700" className="fill-fg-muted font-mono">♭ 50</text>
        <text x="324" y="134" textAnchor="middle" fontSize="20" fontWeight="700" className="fill-fg-muted font-mono">♯ 50</text>
      </svg>
    </section>
  );
}
