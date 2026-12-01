import type { Meta, StoryObj } from "@storybook/react-vite";
import glass from "../../../tokens/glass.json";
import t3d from "../../../tokens/t3d.json";

// Strona tokenów czyta nazwy z plików motywów (suma glass i t3d), a wartości z aktywnych zmiennych CSS,
// więc zawsze pokazuje to, co widzą komponenty (także po przełączeniu motywu i trybu). Ruch jest wspólny.
const names = (group: object, other: object = {}) =>
  [...new Set([...Object.keys(group), ...Object.keys(other)])].filter((k) => !k.startsWith("$"));

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Tokens() {
  return (
    <div className="w-full max-w-4xl p-6">
      <Section title="Kolory">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {names(glass.color, t3d.color).map((n) => (
            <div key={n}>
              <div
                className="h-14 rounded-md border border-border"
                style={{ background: `var(--color-${n})` }}
              />
              <p className="mt-1 text-xs text-fg-muted">{n}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Cienie">
        <div className="grid grid-cols-3 gap-6 rounded-lg bg-surface-page p-6">
          {names(glass.shadow, t3d.shadow).map((n) => (
            <div key={n}>
              <div
                className="h-20 rounded-lg bg-surface-card"
                style={{ boxShadow: `var(--shadow-${n})` }}
              />
              <p className="mt-2 text-xs text-fg-muted">shadow-{n}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Promienie">
        <div className="flex gap-4">
          {names(glass.radius, t3d.radius).map((n) => (
            <div key={n}>
              <div
                className="size-16 border border-border-strong bg-surface-sunken"
                style={{ borderRadius: `var(--radius-${n})` }}
              />
              <p className="mt-1 text-xs text-fg-muted">radius-{n}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Gradient">
        <div className="flex gap-4">
          {names(glass.gradient, t3d.gradient).map((n) => (
            <div key={n}>
              <div className="h-16 w-48 rounded-control-lg" style={{ background: `var(--gradient-${n})` }} />
              <p className="mt-1 text-xs text-fg-muted">gradient-{n}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Rozmycie tła (szkło)">
        <div className="relative h-40 overflow-hidden rounded-lg">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--color-brand),var(--color-brand-ink))]" />
          <div className="absolute inset-0 flex items-center justify-around">
            {names(glass.blur, t3d.blur).map((n) => (
              <div
                key={n}
                className="rounded-lg border border-border px-4 py-6 text-sm text-fg shadow-md"
                style={{ background: "var(--color-overlay)", backdropFilter: `blur(var(--blur-${n}))` }}
              >
                blur-{n}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Krój pisma">
        <p className="font-sans text-2xl">Szybki brązowy lis przeskakuje nad leniwym psem.</p>
        <p className="mt-2 font-display text-xl">font-display: Wyraźny nagłówek (tylko motywy z krojem display)</p>
        <p className="mt-2 font-mono text-sm text-fg-muted">font-mono: 0123456789 {"{ }"} =&gt;</p>
      </Section>

      <Section title="Ruch">
        <ul className="space-y-1 text-sm">
          {Object.entries({ fast: glass.duration.fast, base: glass.duration.base, slow: glass.duration.slow }).map(([n, t]) => (
            <li key={n}>
              duration-{n}: <code className="text-fg-muted">{t.$value.value} ms</code>
            </li>
          ))}
          <li>
            ease-standard: <code className="text-fg-muted">cubic-bezier({glass.ease.standard.$value.join(", ")})</code>
          </li>
          <li>
            sprężyna: <code className="text-fg-muted">sztywność {glass.spring.stiffness.$value}, tłumienie {glass.spring.damping.$value}, masa {glass.spring.mass.$value}</code>
          </li>
        </ul>
      </Section>
    </div>
  );
}

const meta = { title: "Tokeny/Motyw", component: Tokens, parameters: { layout: "padded" } } satisfies Meta<typeof Tokens>;
export default meta;
export const Overview: StoryObj<typeof meta> = { name: "Przegląd" };
