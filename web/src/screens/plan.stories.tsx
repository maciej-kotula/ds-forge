import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../components/button";
import { Card } from "../components/card";
import { Eyebrow, IconArrow, IconClose, IconPause, PhoneFrame, PlanRing, SegBar } from "./parts";

function Plan() {
  return (
    <PhoneFrame>
      <header className="flex items-center gap-4 px-5 pt-3.5">
        <Button variant="secondary" aria-label="Zakończ plan" className="size-[46px] rounded-full bg-fg/5 px-0 shadow-none">
          <IconClose />
        </Button>
        <Eyebrow className="text-[13px] tracking-[0.18em]">Plan godziny · 23:10 min</Eyebrow>
      </header>

      <div className="mt-4">
        <PlanRing active={2} disc>
          <span className="font-mono text-lg font-bold tracking-[0.16em] text-focus uppercase">2 · Skale</span>
          <span className="mt-1 font-display text-[54px] leading-none font-light tracking-tight">07:42</span>
          <span className="mt-1.5 text-sm text-fg-muted">zostało z 12 min</span>
        </PlanRing>
      </div>

      <section className="px-5 pt-5">
        <Card variant="accent" className="gap-1.5 rounded-[26px] px-[18px] py-3.5">
          <Eyebrow>Teraz</Eyebrow>
          <div className="text-xl leading-tight font-bold">A-moll pentatonika · pozycja 1</div>
          <div className="text-sm text-fg-muted">metronom 70 BPM · następnie 3 Rytm, 8 min</div>
          <SegBar total={12} done={5} label="Postęp: 5 z 12" height={8} gap={5} className="mt-1.5" />
        </Card>
      </section>

      <section className="px-5 pt-3">
        <Card className="gap-0 rounded-[26px] bg-fg/5 px-[18px] py-3 shadow-none">
          <Eyebrow>Potem</Eyebrow>
          {[
            ["3", "Rytm"],
            ["4", "Technika"],
          ].map(([n, name], i) => (
            <div key={n} className={i ? "flex min-h-14 items-center gap-3.5 border-t border-border" : "flex min-h-14 items-center gap-3.5"}>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-fg-faint text-sm font-bold text-fg-muted">{n}</span>
              <span className="flex-1 text-[17px] font-[650]">{name}</span>
              <span className="text-base font-medium text-fg-muted">8 min</span>
            </div>
          ))}
        </Card>
      </section>

      <div className="absolute inset-x-5 bottom-6 flex items-center gap-3">
        <Button variant="secondary" size="xl" className="h-[70px] flex-1 border-border bg-fg/5 font-extrabold tracking-[0.14em] uppercase shadow-none">
          <IconPause />
          Pauza
        </Button>
        <Button variant="contrast" aria-label="Następny blok" className="size-[68px] shrink-0 rounded-full px-0 tracking-normal">
          <IconArrow />
        </Button>
      </div>
    </PhoneFrame>
  );
}

const meta = { title: "Ekrany/Plan w trakcie", component: Plan, parameters: { layout: "centered" } } satisfies Meta<typeof Plan>;
export default meta;
export const Default: StoryObj<typeof meta> = { name: "Plan w trakcie" };
