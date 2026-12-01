import type { Meta, StoryObj } from "@storybook/react-vite";
import { ACCENT, Fretboard, IconCheck, PhoneFrame, SegBar, TunerMeter } from "./parts";

const NOTES = [
  { n: "A", state: "done" },
  { n: "C", state: "done" },
  { n: "D", state: "current" },
  { n: "E", state: "todo" },
  { n: "G", state: "todo" },
] as const;

const mix = (a: string, p: number) => `color-mix(in srgb, ${a} ${p}%, transparent)`;

function Skale() {
  return (
    <PhoneFrame>
      <header className="px-5 pt-3.5">
        <div className="text-[22px] font-extrabold tracking-tight">A-moll pentatonika</div>
        <div className="text-[15px] font-semibold tracking-[0.1em] text-fg-muted uppercase">pozycja 1</div>
      </header>

      <div className="relative flex items-center gap-3 px-5 pt-4">
        <i aria-hidden="true" className="pointer-events-none absolute -top-2.5 -left-5 h-[220px] w-[260px]" style={{ background: `radial-gradient(closest-side, ${mix(ACCENT, 25)} 0%, ${mix(ACCENT, 15)} 38%, ${mix(ACCENT, 6)} 68%, transparent 100%)` }} />
        <p className="relative w-[100px] -translate-y-[2.5px] font-display text-[108px] leading-none font-light">D</p>
        <dl className="relative flex-1">
          {[
            ["struna", "5"],
            ["próg", "V"],
            ["palec", "1"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 border-b border-border py-[3px]">
              <dt className="text-[15px] font-bold tracking-[0.1em] text-fg-muted uppercase">{k}</dt>
              <dd className="min-w-14 text-center font-display text-[30px] leading-tight font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto mt-[18px] flex h-[46px] w-fit items-center justify-center gap-3 rounded-full bg-brand px-8 text-on-brand" style={{ boxShadow: `inset 0 1px 0 ${mix("var(--color-on-brand)", 35)}, 0 10px 26px ${mix("var(--color-brand)", 33)}` }}>
        <IconCheck className="size-[26px]" w={3.4} />
        <span className="text-lg font-extrabold tracking-[0.14em]">DOBRZE</span>
      </div>

      <div role="img" aria-label="Kolejne nuty: A, C, D bieżąca, E, G" className="flex items-center justify-between px-7 pt-[22px]">
        {NOTES.map(({ n, state }) =>
          state === "current" ? (
            <span key={n} className="flex size-[58px] items-center justify-center rounded-full text-[23px] font-bold text-surface-page" style={{ background: "var(--gradient-accent)", boxShadow: `0 6px 18px ${mix(ACCENT, 40)}` }}>
              {n}
            </span>
          ) : state === "done" ? (
            <span key={n} className="flex size-12 items-center justify-center rounded-full bg-brand/18 text-xl font-bold text-brand ring-[1.5px] ring-brand/33 ring-inset">
              {n}
            </span>
          ) : (
            <span key={n} className="flex size-12 items-center justify-center rounded-full bg-fg/10 text-xl font-bold text-fg-muted">
              {n}
            </span>
          ),
        )}
      </div>

      <Fretboard />
      <TunerMeter cents={4} />

      <section className="flex items-center gap-3.5 px-5 pt-3.5">
        <SegBar total={4} done={1} label="Metronom: cztery uderzenia, pierwsze zaakcentowane" height={12} gap={5} plain className="flex-1" />
        <span className="font-display text-2xl font-semibold">
          70<span className="ml-1 text-[15px] font-medium tracking-wider text-fg-muted"> BPM</span>
        </span>
      </section>
    </PhoneFrame>
  );
}

const meta = { title: "Ekrany/Skale (granie)", component: Skale, parameters: { layout: "centered" } } satisfies Meta<typeof Skale>;
export default meta;
export const Default: StoryObj<typeof meta> = { name: "Skale (granie)" };
