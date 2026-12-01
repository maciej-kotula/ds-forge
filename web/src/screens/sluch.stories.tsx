import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId } from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card } from "../components/card";
import { ACCENT, BottomNav, Eyebrow, HexIcon, IconPlay, PhoneFrame, SegBar, ThemeButton } from "./parts";

const ico = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, className: "size-6" } as const;
const ICONS = {
  podstawy: <svg {...ico}><path d="M12 3.5l7 2.5v5.5c0 4.2-2.8 7.4-7 9-4.2-1.6-7-4.8-7-9V6z" fill="currentColor" fillOpacity=".22" /></svg>,
  rytm: <svg {...ico}><path d="M9 20h6l-1.6-14h-2.8zM12 15l4.5-8" fill="currentColor" fillOpacity=".22" /></svg>,
  groove: <svg {...ico}><path d="M3 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0" /></svg>,
  teoria: <svg {...ico}><path d="M9 17V6l9-2v11M9 17a2.5 2.5 0 1 1-2.5-2.5A2.5 2.5 0 0 1 9 17zm9-2a2.5 2.5 0 1 1-2.5-2.5A2.5 2.5 0 0 1 18 15z" fill="currentColor" fillOpacity=".22" /></svg>,
};

const GROUPS = [
  { name: "Podstawy", sub: "struny, akordy", done: 2, total: 3, icon: ICONS.podstawy },
  { name: "Rytm", sub: "puls, podział", done: 0, total: 3, icon: ICONS.rytm },
  { name: "Groove", sub: "swing, feeling", done: 0, total: 4, icon: ICONS.groove },
  { name: "Teoria", sub: "interwały, skale", done: 0, total: 4, icon: ICONS.teoria },
];

function PlayRing() {
  const id = useId();
  const c = 2 * Math.PI * 34;
  return (
    <div className="relative size-[84px] shrink-0">
      <svg viewBox="0 0 84 84" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--color-focus)" }} />
            <stop offset="1" style={{ stopColor: ACCENT }} />
          </linearGradient>
        </defs>
        <circle cx="42" cy="42" r="34" fill="none" strokeWidth="7" className="stroke-surface-sunken" />
        <circle cx="42" cy="42" r="34" fill="none" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${c / 3} ${c}`} stroke={`url(#${id})`} />
      </svg>
      <Button variant="contrast" aria-label="Kontynuuj: Nazwy akordów" className="absolute inset-[9px] size-auto rounded-full px-0">
        <IconPlay className="size-[26px]" />
      </Button>
    </div>
  );
}

function Sluch() {
  return (
    <PhoneFrame>
      <header className="flex items-start justify-between px-5 pt-3.5">
        <div>
          <span className="block font-mono text-[13px] font-semibold tracking-[0.14em] text-fg-muted uppercase">Bez gitary · na telefonie</span>
          <h1 className="mt-1 font-display text-[38px] leading-tight font-semibold tracking-tight">Słuch</h1>
        </div>
        <ThemeButton />
      </header>

      <section className="px-5 pt-3">
        <Card variant="accent" className="flex-row items-center gap-3 rounded-[26px] px-[18px] py-[18px]">
          <div className="min-w-0 flex-1">
            <Eyebrow>Kontynuuj</Eyebrow>
            <div className="mt-2 font-display text-[28px] leading-[1.05] font-semibold tracking-tight">Nazwy akordów</div>
            <div className="mt-2 text-sm text-fg-muted">poziom 1 z 3 · runda 10 pytań</div>
          </div>
          <PlayRing />
        </Card>
      </section>

      <section className="px-5 pt-4">
        <Card className="gap-0 rounded-[26px] bg-fg/5 px-[18px] pt-4 pb-1 shadow-none">
          <Eyebrow>Grupy ćwiczeń</Eyebrow>
          {GROUPS.map((g, i) => (
            <div key={g.name} className={i ? "flex min-h-[73px] items-center gap-3.5 border-t border-border" : "flex min-h-[73px] items-center gap-3.5"}>
              <HexIcon>{g.icon}</HexIcon>
              <div className="min-w-0 flex-1">
                <div className="text-[19px] leading-tight font-[650]">{g.name}</div>
                <div className="text-sm text-fg-muted">{g.sub}</div>
              </div>
              <SegBar total={g.total} done={g.done} label={`Postęp: ${g.done} z ${g.total}`} height={7} className="w-[70px]" />
            </div>
          ))}
        </Card>
      </section>

      <section className="px-5 pt-4">
        <Card className="gap-0 rounded-[26px] bg-fg/5 px-[18px] pt-4 pb-1 shadow-none">
          <Eyebrow>Ostatnie rundy</Eyebrow>
          {[
            ["Nazwy akordów", "wczoraj · poziom 1", "8/10", "brand"],
            ["Nazwy strun", "piątek · poziom 2", "6/10", "warning"],
          ].map(([n, s, score, v], i) => (
            <div key={n} className={i ? "flex min-h-[62px] items-center border-t border-border" : "flex min-h-[62px] items-center"}>
              <div className="flex-1">
                <div className="text-[17px] leading-tight font-[650]">{n}</div>
                <div className="text-sm text-fg-muted">{s}</div>
              </div>
              <Badge variant={v as "brand" | "warning"} className="rounded-[14px] px-3.5 py-1.5 text-[17px] font-bold">
                {score}
              </Badge>
            </div>
          ))}
        </Card>
      </section>

      <BottomNav active="sluch" />
    </PhoneFrame>
  );
}

const meta = { title: "Ekrany/Słuch", component: Sluch, parameters: { layout: "centered" } } satisfies Meta<typeof Sluch>;
export default meta;
export const Default: StoryObj<typeof meta> = { name: "Słuch" };
