import { ChevronRight } from "lucide-react";
import type { NavItem } from "../data/mockDashboard";

type SidebarProps = {
  items: NavItem[];
};

export function Sidebar({ items }: SidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex w-[240px] flex-col border-r border-line bg-paper/86 px-4 py-5 shadow-[8px_0_30px_rgba(80,74,60,0.035)] backdrop-blur-xl">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-forest text-[15px] font-semibold text-white shadow-soft">
          影
        </div>
        <div>
          <div className="text-[17px] font-semibold leading-tight text-ink">影响力工作台</div>
          <div className="mt-1 text-[12px] text-muted">内容经营档案馆</div>
        </div>
      </div>

      <nav className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={[
                "group flex w-full items-center gap-3 rounded-soft px-3 py-3 text-left text-[14px] font-medium transition",
                item.active
                  ? "bg-sage/80 text-forest shadow-[0_10px_26px_rgba(79,111,84,0.10)]"
                  : "text-muted hover:bg-white/78 hover:text-ink",
              ].join(" ")}
              type="button"
              onClick={() => console.log(`nav.${item.label}`)}
            >
              <span
                className={[
                  "grid h-8 w-8 place-items-center rounded-xl transition",
                  item.active ? "bg-paper text-forest" : "bg-oat text-muted group-hover:text-forest",
                ].join(" ")}
              >
                <Icon size={17} strokeWidth={1.8} />
              </span>
              <span className="flex-1">{item.label}</span>
              {item.active ? <ChevronRight size={15} strokeWidth={1.8} /> : null}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-card border border-line bg-white/66 p-4 shadow-soft">
        <div className="flex items-center justify-between text-[12px] text-muted">
          <span>AI 已了解你</span>
          <span className="font-semibold text-forest">72%</span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-oat">
          <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-moss to-forest" />
        </div>
        <p className="mt-3 text-[13px] leading-6 text-ink/78">
          继续补充资料，让内容更像你
        </p>
      </div>
    </aside>
  );
}
