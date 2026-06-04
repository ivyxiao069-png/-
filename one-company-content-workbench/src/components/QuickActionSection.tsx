import { MainProductCard } from "./MainProductCard";
import { TodayContentPackCard } from "./TodayContentPackCard";
import { TodoCard } from "./TodoCard";

type QuickActionSectionProps = {
  todayContentPack: Parameters<typeof TodayContentPackCard>[0]["data"];
  mainProduct: Parameters<typeof MainProductCard>[0]["data"];
  todos: Parameters<typeof TodoCard>[0]["data"];
  onAction: (actionKey: string) => void;
};

export function QuickActionSection({
  todayContentPack,
  mainProduct,
  todos,
  onAction,
}: QuickActionSectionProps) {
  return (
    <section>
      <div className="mb-4">
        <h2 className="text-[21px] font-semibold text-ink">快捷工作区</h2>
        <p className="mt-1 text-[13px] text-muted">把今天的经营建议，直接接到可执行动作。</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <TodayContentPackCard data={todayContentPack} onAction={onAction} />
        <MainProductCard data={mainProduct} onAction={onAction} />
        <TodoCard data={todos} onAction={onAction} />
      </div>
    </section>
  );
}
