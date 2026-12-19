import AdminSidebar from "./AdminSidebar";

interface Props {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

function today() {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export default function AdminShell({ title, description, actions, children }: Props) {
  return (
    <div className="min-h-screen bg-bg">
      <AdminSidebar />
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-edge bg-bg/80 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-4 px-6 pl-16 lg:px-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim first-letter:uppercase">
              {today()}
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/5 px-3 py-1 font-mono text-[10px] text-emerald-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              En ligne
            </span>
          </div>
        </header>

        <main className="px-6 py-8 lg:px-10 lg:py-10">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-snow md:text-3xl">
                {title}
              </h1>
              {description && (
                <p className="mt-1 font-sans text-sm text-muted">{description}</p>
              )}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
