import { NavLink } from "react-router-dom";
import { LayoutDashboard, History, Filter, Star, Settings } from "lucide-react";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n";

export function Sidebar() {
  const t = useT();
  const items = [
    { to: "/", labelKey: "nav.dashboard", icon: LayoutDashboard, end: true },
    { to: "/history", labelKey: "nav.history", icon: History },
    { to: "/screener", labelKey: "nav.screener", icon: Filter },
    { to: "/watchlist", labelKey: "nav.watchlist", icon: Star },
    { to: "/settings", labelKey: "nav.settings", icon: Settings },
  ];

  return (
    <aside className="w-60 shrink-0 border-r border-border bg-surface flex flex-col">
      <div className="px-5 py-5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-primary grid place-items-center">
          <span className="text-base font-black text-white">A</span>
        </div>
        <div>
          <div className="font-semibold tracking-tight">AITRADING</div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">{t("app.tagline")}</div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {items.map(({ to, labelKey, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-white/[0.06] text-zinc-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.03]"
              )
            }
          >
            <Icon className="w-4 h-4" strokeWidth={1.75} />
            <span>{t(labelKey)}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
