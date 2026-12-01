import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card } from "../components/card";
import { BottomNav, Eyebrow, Hex, IconCheck, PhoneFrame, PlanRing, ThemeButton } from "./parts";

function Task({ title, children, tag }: { title: string; children: string; tag?: string }) {
  return (
    <div className="flex min-h-[76px] items-center gap-3.5 py-1">
      <span role="img" aria-label={`Do zrobienia: ${title}. Zalicza się samo po ćwiczeniu`} className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-fg-faint bg-fg/10 text-fg-faint opacity-50">
        <IconCheck />
      </span>
      <div className="min-w-0">
        <div className="text-[17px] leading-tight font-[650] tracking-tight">{title}</div>
        <div className="mt-1.5 flex items-center text-sm text-fg-muted">
          {tag && <Badge variant="warning" className="mr-2.5 px-2.5 py-[3px] text-[12.5px] font-bold">{tag}</Badge>}
          <span>{children}</span>
        </div>
      </div>
    </div>
  );
}

function Dzis() {
  return (
    <PhoneFrame>
      <header className="flex items-center justify-between px-5 pt-3.5">
        <Badge variant="outline" className="h-[46px] bg-fg/5 px-[18px] font-mono text-[13px] font-semibold tracking-[0.12em] text-fg uppercase">
          Wtorek · 24 lis
        </Badge>
        <ThemeButton />
      </header>

      <div className="mt-4">
        <PlanRing active={1}>
          <span className="pl-0.5 font-mono text-xs font-semibold tracking-[0.16em] text-fg-muted uppercase">Godzina planu</span>
          <span className="mt-0.5 font-display text-[46px] leading-[0.95] font-light tracking-tight">60:00</span>
          <span className="mt-1 text-[13.5px] text-fg-muted">51 min grania · 6 przerw</span>
        </PlanRing>
      </div>

      <p className="mx-5 mt-4 mb-[22px] text-center text-[15px] text-fg-muted">
        <b className="font-bold text-fg">1 Rozgrzewka</b> · 4 min &nbsp;→&nbsp; 2 Skale · 12 min
      </p>

      <div className="px-5">
        <Button variant="contrast" size="xl" className="w-full text-[15.5px]">
          Zaczynam godzinę
        </Button>
      </div>

      <section className="px-5 pt-7">
        <Card variant="accent" className="gap-0 rounded-[26px] px-[18px] pt-4 pb-1.5">
          <div className="flex items-baseline justify-between">
            <Eyebrow>Szkoła</Eyebrow>
            <span className="font-display text-sm font-medium tracking-wide text-fg-muted">tydzień od 23.11</span>
          </div>
          <Task title="Akord Fmaj7" tag="powtórka · 1 tyg.">5 min · barre</Task>
          <hr className="border-border" />
          <Task title="Skala A-moll pentatonika">10 min · metronom 70 BPM</Task>
        </Card>
      </section>

      <section className="px-5 pt-6">
        <Card className="gap-0 rounded-[26px] bg-fg/5 px-[18px] pt-4 pb-1 shadow-none">
          <Eyebrow>Dalej</Eyebrow>
          <div className="flex min-h-[66px] items-center gap-3.5">
            <Hex size={44}>
              <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-6" style={{ color: "var(--color-accent, var(--color-brand))" }}>
                <rect x="4" y="3" width="16" height="11" rx="3.5" fill="currentColor" fillOpacity=".24" stroke="none" />
                <g stroke="currentColor" strokeWidth="1.5">
                  <path d="M7.5 5v7M10.5 5v7M13.5 5v7M16.5 5v7" />
                  <path d="M4.5 18.5h12.5" strokeWidth="1.9" />
                  <path d="M14 15.5l3.2 3-3.2 3" strokeWidth="1.9" />
                </g>
              </svg>
            </Hex>
            <div className="min-w-0 flex-1">
              <div className="text-[19px] leading-tight font-[650]">Bicie</div>
              <div className="text-base text-fg-muted">lekcja 3 z 8 · ręka nie staje</div>
            </div>
            <span className="text-base font-medium text-fg-muted">8 min</span>
          </div>
        </Card>
      </section>

      <BottomNav active="dzis" />
    </PhoneFrame>
  );
}

const meta = { title: "Ekrany/Dziś", component: Dzis, parameters: { layout: "centered" } } satisfies Meta<typeof Dzis>;
export default meta;
export const Default: StoryObj<typeof meta> = { name: "Dziś" };
