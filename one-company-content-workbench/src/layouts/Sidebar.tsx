import { ChevronRight, Sprout } from "lucide-react";
import type { PageId, SidebarNavItem } from "../data/mock/navigation";

type SidebarProps = {
  activePage: PageId;
  items: SidebarNavItem[];
  onNavigate: (pageId: PageId) => void;
  profile: {
    name: string;
    status: string;
  };
};

export function Sidebar({ activePage, items, onNavigate, profile }: SidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex w-[236px] flex-col border-r border-archive-line bg-[#fbf8f1]/84 px-4 py-7 shadow-sidebar backdrop-blur-xl">
      <div className="flex items-center gap-3 px-3 pb-10">
        <div className="relative grid h-10 w-10 place-items-center rounded-[15px] border border-[#d9d0bf] bg-paper text-forest shadow-[0_10px_24px_rgba(88,75,55,0.08)]">
          <Sprout size={23} strokeWidth={1.7} />
          <span className="absolute bottom-[7px] h-[11px] w-[18px] rounded-b-full border border-forest/70 border-t-0" />
        </div>
        <div className="min-w-0">
          <div className="text-[17px] font-semibold leading-tight tracking-[-0.01em] text-ink">影响力工作台</div>
          <div className="mt-1 whitespace-nowrap text-[11px] leading-5 text-muted">一人公司的内容经营中枢</div>
        </div>
      </div>

      <nav className="space-y-3">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activePage;

          return (
            <button
              key={item.id}
              className={[
                "group flex h-[54px] w-full items-center gap-3 rounded-[16px] border px-3 text-left text-[14px] font-semibold transition duration-200",
                isActive
                  ? "border-[#e7dfd1] bg-[#f2eee6] text-forest shadow-[0_12px_24px_rgba(92,82,63,0.075)]"
                  : "border-transparent bg-transparent text-[#4f554e] hover:border-[#ebe3d5] hover:bg-paper/76 hover:text-forest",
              ].join(" ")}
              type="button"
              onClick={() => {
                console.log("sidebar.nav", item.label);
                onNavigate(item.id);
              }}
            >
              <span
                className={[
                  "grid h-8 w-8 place-items-center rounded-xl transition",
                  isActive ? "bg-sage/55 text-forest" : "bg-transparent text-[#4f554e] group-hover:text-forest",
                ].join(" ")}
              >
                <Icon size={20} strokeWidth={1.75} />
              </span>
              <span className="flex-1">{item.label}</span>
              {isActive ? <ChevronRight size={15} strokeWidth={1.8} className="text-forest/72" /> : null}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-3 rounded-[22px] border border-archive-line bg-paper/62 p-3 shadow-[0_12px_28px_rgba(88,75,55,0.07)]">
        <div className="h-10 w-10 overflow-hidden rounded-full border border-[#e6d9c6] bg-[#eadfd0]">
          <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_50%_36%,#f7e7d9_0_18%,transparent_19%),radial-gradient(circle_at_50%_72%,#5f7659_0_35%,transparent_36%)] text-[12px] font-semibold text-white">
            沫
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div>
            <div className="text-[14px] font-semibold text-ink">{profile.name}</div>
            <div className="mt-1 text-[12px] text-muted">{profile.status}</div>
          </div>
        </div>
        <ChevronRight className="ml-auto text-muted" size={15} strokeWidth={1.8} />
      </div>
    </aside>
  );
}
