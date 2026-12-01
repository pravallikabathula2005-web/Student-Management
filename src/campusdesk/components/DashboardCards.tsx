import type { ReactElement } from "react";
import type { Stats } from "../types";
import { ArrowUpRight, BookOpenCheck, UsersRound, UserRoundCheck, UserRoundX } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const CARD_META: Array<{
  key: keyof Stats;
  label: string;
  icon: LucideIcon;
  tone: string;
  note: string;
}> = [
  {
    key: "total",
    label: "Total students",
    icon: UsersRound,
    tone: "purple",
    note: "Across all programs",
  },
  {
    key: "active",
    label: "Active students",
    icon: UserRoundCheck,
    tone: "green",
    note: "Currently enrolled",
  },
  {
    key: "inactive",
    label: "Inactive students",
    icon: UserRoundX,
    tone: "amber",
    note: "Not currently active",
  },
  {
    key: "courses",
    label: "Total courses",
    icon: BookOpenCheck,
    tone: "blue",
    note: "In the course catalog",
  },
];

export default function DashboardCards({ stats }: { stats: Stats }): ReactElement {
  return (
    <div className="stats-grid">
      {CARD_META.map(({ key, label, icon: Icon, tone, note }, index) => (
        <article
          className={`stat-card stat-card--${tone}`}
          key={key}
          style={{ animationDelay: `${index * 45}ms` }}
        >
          <div className="stat-card-top">
            <span className="stat-icon">
              <Icon size={20} strokeWidth={1.9} />
            </span>
            <span className="stat-spark">
              <ArrowUpRight size={16} />
            </span>
          </div>
          <p className="stat-label">{label}</p>
          <div className="stat-value-row">
            <strong>{stats[key].toLocaleString()}</strong>
            <span className="stat-note">{note}</span>
          </div>
          <div className="stat-track">
            <span
              style={{
                width: `${stats[key] ? Math.min(100, Math.max(12, (stats[key] / Math.max(stats.total, stats.courses, 1)) * 100)) : 0}%`,
              }}
            />
          </div>
        </article>
      ))}
    </div>
  );
}
