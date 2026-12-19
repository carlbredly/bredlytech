import { CalendarClock, Inbox, Tag, TrendingUp } from "lucide-react";
import type { ContactSubmissionRow } from "@/lib/contacts";

const DAY = 24 * 60 * 60 * 1000;

function dayKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

export default function StatsCards({ rows }: { rows: ContactSubmissionRow[] }) {
  const now = Date.now();
  const times = rows.map((r) => new Date(r.created_at).getTime());
  const last7 = times.filter((t) => now - t < 7 * DAY).length;
  const prev7 = times.filter((t) => now - t >= 7 * DAY && now - t < 14 * DAY).length;
  const last30 = times.filter((t) => now - t < 30 * DAY).length;

  const typeCounts = new Map<string, number>();
  for (const r of rows) {
    const k = r.project_type?.trim();
    if (k) typeCounts.set(k, (typeCounts.get(k) ?? 0) + 1);
  }
  const topType = Array.from(typeCounts.entries()).sort((a, b) => b[1] - a[1])[0];

  // 30 jours, du plus ancien au plus récent
  const perDay = new Map<string, number>();
  for (const t of times) {
    if (now - t < 30 * DAY) {
      const k = dayKey(new Date(t));
      perDay.set(k, (perDay.get(k) ?? 0) + 1);
    }
  }
  const days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(now - (29 - i) * DAY);
    return { key: dayKey(d), date: d, count: perDay.get(dayKey(d)) ?? 0 };
  });
  const max = Math.max(1, ...days.map((d) => d.count));

  const trend =
    prev7 === 0 ? (last7 > 0 ? "+100 %" : "—") : `${last7 >= prev7 ? "+" : ""}${Math.round(((last7 - prev7) / prev7) * 100)} %`;
  const trendUp = last7 >= prev7;

  const cards = [
    { label: "Total messages", value: rows.length, icon: Inbox, hint: "Depuis le lancement" },
    {
      label: "7 derniers jours",
      value: last7,
      icon: TrendingUp,
      hint: `${trend} vs semaine précédente`,
      hintClass: trend === "—" ? "text-dim" : trendUp ? "text-emerald-400" : "text-red-400",
    },
    { label: "30 derniers jours", value: last30, icon: CalendarClock, hint: "Fenêtre glissante" },
    {
      label: "Service le plus demandé",
      value: topType ? topType[0] : "—",
      icon: Tag,
      hint: topType ? `${topType[1]} demande${topType[1] > 1 ? "s" : ""}` : "Aucune donnée",
      small: true,
    },
  ];

  const fmt = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" });

  return (
    <section className="mb-8 space-y-4" aria-label="Statistiques">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, hint, hintClass, small }) => (
          <div
            key={label}
            className="rounded-xl border border-edge bg-surface p-5 shadow-card"
          >
            <div className="flex items-center justify-between">
              <p className="font-sans text-xs text-muted">{label}</p>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Icon size={15} />
              </span>
            </div>
            <p
              className={`mt-3 font-display font-bold tracking-tight text-snow ${
                small ? "truncate text-lg" : "text-3xl"
              }`}
              title={typeof value === "string" ? value : undefined}
            >
              {value}
            </p>
            <p className={`mt-1 font-mono text-[10px] ${hintClass ?? "text-dim"}`}>{hint}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-edge bg-surface p-5 shadow-card">
        <div className="mb-4 flex items-baseline justify-between">
          <p className="font-sans text-sm font-medium text-snow">Activité — 30 jours</p>
          <p className="font-mono text-[10px] text-dim">messages / jour</p>
        </div>
        <div className="flex h-28 items-end gap-[3px]" role="img" aria-label={`${last30} messages sur 30 jours`}>
          {days.map((d) => (
            <div key={d.key} className="group relative flex h-full flex-1 items-end">
              <div
                className={`w-full rounded-sm transition-colors ${
                  d.count > 0 ? "bg-accent/70 group-hover:bg-accent-glow" : "bg-edge/60"
                }`}
                style={{ height: d.count > 0 ? `${Math.max(8, (d.count / max) * 100)}%` : "3px" }}
              />
              <span className="pointer-events-none absolute -top-7 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded border border-edge bg-bg px-1.5 py-0.5 font-mono text-[9px] text-snow group-hover:block">
                {fmt.format(d.date)} · {d.count}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[9px] text-dim">
          <span>{fmt.format(days[0].date)}</span>
          <span>Aujourd’hui</span>
        </div>
      </div>
    </section>
  );
}
