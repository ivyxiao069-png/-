import type { ReactNode } from "react";
import { sidebarNavItems, workspaceProfile } from "../data/mock/navigation";
import type { PageId } from "../data/mock/navigation";
import { Sidebar } from "./Sidebar";

type AppLayoutProps = {
  activePage: PageId;
  children: ReactNode;
  onNavigate: (pageId: PageId) => void;
};

export function AppLayout({ activePage, children, onNavigate }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-oat text-ink">
      <Sidebar activePage={activePage} items={sidebarNavItems} onNavigate={onNavigate} profile={workspaceProfile} />

      <main className="ml-[236px] min-h-screen px-4 py-4">
        <div className="relative mx-auto min-h-[calc(100vh-32px)] max-w-[1320px] overflow-hidden rounded-[28px] border border-archive-line bg-paper/92 shadow-archive">
          <div className="archive-paper-texture absolute inset-0" aria-hidden="true" />
          <div className="relative min-h-[calc(100vh-32px)] px-9 py-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
