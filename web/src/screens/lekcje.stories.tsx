import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../components/button";
import { Card } from "../components/card";
import { ACCENT, BottomNav, Eyebrow, Hex, IconPlay, PhoneFrame, SegBar, ThemeButton } from "./parts";

type Step = { n: number; title: string; sub: string; min: string; state: "done" | "current" | "todo" };
const GROUPS: { name: string; steps: Step[] }[] = [
  { name: "Podstawy", steps: [
    { n: 1, title: "Alfabet", sub: "nazwy nut", min: "5 min", state: "done" },
    { n: 2, title: "Akordy", sub: "osiem kształtów", min: "5 min", state: "done" },
  ] },
  { name: "Prawa ręka", steps: [
    { n: 3, title: "Bicie", sub: "8 min · ręka nie staje", min: "8 min", state: "current" },
    { n: 4, title: "Arpeggio", sub: "struna po strunie", min: "7 min", state: "todo" },
    { n: 5, title: "Kostka", sub: "piłowanie na pustych strunach", min: "5 min", state: "todo" },
  ] },
  { name: "Granie", steps: [
    { n: 6, title: "Riffy", sub: "ósemki i power chordy", min: "5 min", state: "todo" },
    { n: 7, title: "Hey Joe", sub: "cały rytm z wiązaniem", min: "10 min", state: "todo" },
  ] },
  { name: "Ciało", steps: [{ n: 8, title: "Luz", sub: "ciało i oddech", min: "5 min", state: "todo" }] },
];

const railDone = "absolute top-0 bottom-0 left-[22px] w-0.5";

function Rail({ passed }: { passed: boolean }) {
  return <i aria-hidden="true" className={railDone} style={passed ? { background: ACCENT } : { background: "color-mix(in srgb, var(--color-fg) 10%, transparent)" }} />;
}

function Lekcje() {
  return (
    <PhoneFrame>
      <header className="flex items-end justify-between px-5 pt-3.5">
        <div>
          <span className="mb-1 block font-mono text-[13px] font-semibold tracking-[0.14em] text-fg-muted uppercase">8 kroków · 50 min</span>
          <h1 className="font-display text-[38px] leading-tight font-semibold tracking-tight">Lekcje</h1>
        </div>
        <ThemeButton />
      </header>

      <div className="px-5 pt-4">
        <SegBar total={8} done={2} label="Postęp: 2 z 8" />
      </div>

      <div className="mt-1 min-h-0 flex-1 overflow-hidden pb-36">
        {GROUPS.map((g, gi) => (
          <section key={g.name}>
            <div className="flex gap-3.5 px-5">
              <span className="relative w-[46px] shrink-0 self-stretch">
                <Rail passed={gi === 0 || g.steps[0]?.state !== "todo"} />
              </span>
              <Eyebrow className="py-[18px] pb-1.5">{g.name}</Eyebrow>
            </div>
            {g.steps.map((s) =>
              s.state === "current" ? (
                <div key={s.n} className="flex items-center gap-3.5 px-5 py-3">
                  <span className="relative flex w-[46px] shrink-0 items-center justify-center self-stretch">
                    <Rail passed />
                    <i aria-hidden="true" className="absolute top-1/2 -bottom-4 left-[22px] w-0.5 bg-fg/10" />
                    <Hex state="current">{s.n}</Hex>
                  </span>
                  <Card variant="accent" className="flex-1 flex-row items-center gap-2.5 rounded-[26px] p-4">
                    <div className="min-w-0 flex-1">
                      <div className="text-[22px] leading-tight font-bold">{s.title}</div>
                      <div className="mt-1 text-sm text-fg-muted">{s.sub}</div>
                    </div>
                    <Button variant="contrast" size="lg" className="shrink-0 px-5 text-[15px]">
                      <IconPlay />
                      Start
                    </Button>
                  </Card>
                </div>
              ) : (
                <div key={s.n} className="flex min-h-[70px] items-center gap-3.5 px-5">
                  <span className="relative flex w-[46px] shrink-0 items-center justify-center self-stretch">
                    <Rail passed={s.state === "done"} />
                    <Hex state={s.state}>{s.n}</Hex>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg leading-tight font-[650] tracking-tight">{s.title}</span>
                    <span className="block text-sm text-fg-muted">{s.sub}</span>
                  </span>
                  <span className="shrink-0 text-base font-medium text-fg-muted">{s.min}</span>
                </div>
              ),
            )}
          </section>
        ))}
      </div>

      <BottomNav active="lekcje" />
    </PhoneFrame>
  );
}

const meta = { title: "Ekrany/Lekcje", component: Lekcje, parameters: { layout: "centered" } } satisfies Meta<typeof Lekcje>;
export default meta;
export const Default: StoryObj<typeof meta> = { name: "Lekcje" };
