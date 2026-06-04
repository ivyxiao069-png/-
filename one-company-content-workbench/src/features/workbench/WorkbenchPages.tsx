import {
  CheckCircle2,
  ChevronRight,
  Eye,
  FileUp,
  GalleryHorizontal,
  Image,
  Import,
  KeyRound,
  Link,
  Lock,
  Plus,
  RefreshCw,
  Send,
  Settings,
  Sparkles,
  Upload,
} from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { DataTable } from "../../components/ui/DataTable";
import type { DataTableColumn } from "../../components/ui/DataTable";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { Tag } from "../../components/ui/Tag";
import {
  assetPage,
  operationsPage,
  productionPage,
  productsPage,
  settingsPage,
} from "../../data/mock/workbenchPages";
import type { SimpleCardData, StatData } from "../../data/mock/workbenchPages";

function logAction(actionKey: string) {
  console.log(actionKey);
}

function PageHeader({
  actions,
  children,
  subtitle,
  title,
}: {
  actions?: Array<{ label: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number }>; key: string; primary?: boolean }>;
  children?: React.ReactNode;
  subtitle: string;
  title: string;
}) {
  return (
    <header className="relative overflow-hidden rounded-[26px] border border-archive-line bg-[#f7f1e8]/86 px-10 py-9 shadow-paper">
      <div className="archive-paper-texture absolute inset-0" aria-hidden="true" />
      <div className="botanical-sprig left-8 top-10" aria-hidden="true"><span /><span /><span /><span /></div>
      <div className="relative grid min-h-[176px] grid-cols-[1fr_auto] items-center gap-8 pl-[110px]">
        <div>
          <h1 className="text-[40px] font-semibold leading-tight tracking-[-0.02em] text-ink">{title}</h1>
          <p className="mt-4 max-w-[720px] text-[16px] leading-8 text-muted">{subtitle}</p>
          {actions ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {actions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={action.key}
                    icon={<Icon size={16} strokeWidth={1.8} />}
                    variant={action.primary ?? index === 0 ? "primary" : "secondary"}
                    onClick={() => logAction(action.key)}
                  >
                    {action.label}
                  </Button>
                );
              })}
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </header>
  );
}

function StatGrid({ stats }: { stats: StatData[] }) {
  return (
    <section className="grid gap-5 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label} className="p-5 transition duration-200 hover:shadow-lift">
            <div className="flex items-center justify-between">
              <Icon className="text-forest" size={23} strokeWidth={1.65} />
              <ChevronRight size={15} strokeWidth={1.8} className="text-muted" />
            </div>
            <div className="mt-5 text-[13px] font-semibold text-muted">{stat.label}</div>
            <div className="mt-3 text-[28px] font-semibold leading-none text-ink">{stat.value}</div>
            <div className="mt-4 text-[13px] font-medium text-forest">{stat.note}</div>
            {stat.progress !== undefined ? <div className="mt-4"><ProgressBar value={stat.progress} /></div> : null}
          </Card>
        );
      })}
    </section>
  );
}

function SmallCardGrid({ items, columns = "lg:grid-cols-4" }: { items: SimpleCardData[]; columns?: string }) {
  return (
    <div className={`grid gap-4 ${columns}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.title}
            className="rounded-[18px] border border-archive-line bg-paper/62 p-5 text-left shadow-[0_10px_24px_rgba(88,75,55,0.045)] transition hover:-translate-y-0.5 hover:bg-white hover:shadow-paper"
            type="button"
            onClick={() => logAction(`card.${item.title}`)}
          >
            <div className="flex items-center gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-[15px] bg-sage/55 text-forest">
                <Icon size={21} strokeWidth={1.6} />
              </div>
              <div>
                <div className="text-[15px] font-semibold text-ink">{item.title}</div>
                <div className="mt-1 text-[12px] text-muted">{item.description}</div>
              </div>
            </div>
            {item.meta ? <div className="mt-4 text-[13px] font-semibold text-forest">{item.meta}</div> : null}
          </button>
        );
      })}
    </div>
  );
}

export function AssetsPage() {
  const syncColumns: DataTableColumn<(typeof assetPage.syncedRows)[number]>[] = [
    { key: "title", header: "内容标题" },
    { key: "source", header: "来源" },
    { key: "type", header: "类型", render: (row) => <Tag tone="paper">{row.type}</Tag> },
    { key: "time", header: "同步时间" },
    { key: "status", header: "状态", render: (row) => <Tag>{row.status}</Tag> },
  ];
  const allColumns: DataTableColumn<(typeof assetPage.allRows)[number]>[] = [
    { key: "title", header: "内容标题" },
    { key: "category", header: "分类" },
    { key: "type", header: "类型", render: (row) => <Tag tone="paper">{row.type}</Tag> },
    { key: "source", header: "来源" },
    { key: "score", header: "AI 理解度", render: (row) => <span className="font-semibold text-forest">{row.score}</span> },
  ];

  return (
    <div className="space-y-7 pb-14">
      <PageHeader actions={assetPage.actions} subtitle="把散落的内容沉淀为可复用的资产，让价值持续被放大。" title="内容资产档案馆">
        <Card className="w-[310px] p-6">
          <div className="flex items-center justify-between">
            <div className="text-[16px] font-semibold text-ink">AI 理解度</div>
            <Button size="sm" onClick={() => logAction("assets.ai.detail")}>查看详情</Button>
          </div>
          <div className="mt-5 flex items-center gap-5">
            <div className="grid h-24 w-24 place-items-center rounded-full border-[8px] border-sage text-[26px] font-semibold text-forest">68%</div>
            <div className="space-y-3">
              {assetPage.aiUnderstanding.map((item) => <div key={item.label} className="text-[13px] text-muted"><span className="text-forest">•</span> {item.label} <span className="ml-2 font-semibold text-ink">{item.value}</span></div>)}
            </div>
          </div>
        </Card>
      </PageHeader>
      <Card title="知识源连接"><SmallCardGrid items={assetPage.sources} /></Card>
      <Card title="内容资产分类"><SmallCardGrid items={assetPage.categories} /></Card>
      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Card title="最近同步内容"><DataTable columns={syncColumns} rows={assetPage.syncedRows} /></Card>
        <Card title="AI 已学会什么">
          <div className="space-y-5">{assetPage.learned.map((item) => <ProgressBar key={item.label} label={item.label} value={item.value} />)}</div>
        </Card>
      </section>
      <Card title="最近收藏 / 高价值资产 / 可复用素材">
        <div className="grid gap-5 lg:grid-cols-3">{assetPage.collections.map((group) => (
          <div key={group.title} className="rounded-[18px] border border-archive-line bg-oat/45 p-4">
            <h3 className="text-[16px] font-semibold text-ink">{group.title}</h3>
            <div className="mt-4 space-y-3">{group.items.map((item) => <div key={item.title} className="rounded-[14px] bg-paper/76 p-4"><div className="font-semibold text-ink">{item.title}</div><div className="mt-2 text-[12px] text-muted">{item.meta}</div></div>)}</div>
          </div>
        ))}</div>
      </Card>
      <Card title="全部内容资产">
        <div className="mb-4 flex justify-end gap-3"><Button size="sm" onClick={() => logAction("assets.filter")}>筛选</Button><Button size="sm" onClick={() => logAction("assets.load-more")}>加载更多</Button></div>
        <DataTable columns={allColumns} rows={assetPage.allRows} />
      </Card>
    </div>
  );
}

export function ProductionPage() {
  return (
    <div className="space-y-7 pb-14">
      <PageHeader subtitle="生成一个母选题，智能拆解多平台内容资产。" title="内容中心" />
      <Card title="母选题生成器">
        <div className="grid gap-4 md:grid-cols-2">
          {productionPage.fields.map((field) => (
            <label key={field} className="rounded-[16px] border border-archive-line bg-paper/66 px-4 py-3">
              <span className="text-[13px] font-semibold text-ink">{field}</span>
              <input className="mt-2 w-full bg-transparent text-[14px] outline-none placeholder:text-muted/70" placeholder={`请输入${field}...`} onFocus={() => logAction(`production.field.${field}`)} />
            </label>
          ))}
        </div>
        <Button className="mt-5 w-full" icon={<Sparkles size={16} strokeWidth={1.8} />} variant="primary" onClick={() => logAction("production.generate-topic")}>生成母选题</Button>
      </Card>
      <Card title="选择投放渠道"><SmallCardGrid items={productionPage.channels} columns="lg:grid-cols-6" /></Card>
      <section className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <Card title="推荐母选题">
          <div className="space-y-3">{productionPage.topics.map((topic, index) => (
            <div key={topic} className="flex items-center gap-3 rounded-[16px] border border-archive-line bg-paper/62 p-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-sage/60 text-forest">{index + 1}</span>
              <div className="flex-1 font-medium text-ink">{topic}</div>
              <Button size="sm" onClick={() => logAction(`production.topic.${index + 1}`)}>继续拆解</Button>
            </div>
          ))}</div>
        </Card>
        <Card title="一题多发">
          <div className="space-y-3">{productionPage.previews.map((item) => <div key={item.title} className="rounded-[16px] border border-archive-line bg-paper/62 p-4"><div className="font-semibold text-ink">{item.title}</div><div className="mt-2 text-[13px] text-muted">{item.description}</div></div>)}</div>
          <Button className="mt-5 w-full" icon={<Send size={16} strokeWidth={1.8} />} variant="primary" onClick={() => logAction("production.generate-all")}>一键生成全部内容</Button>
        </Card>
      </section>
      <Card title="发布日历 / 本周内容节奏"><CalendarStrip /></Card>
      <Card title="AI 内容建议"><SmallCardGrid items={productionPage.advice} /></Card>
    </div>
  );
}

function CalendarStrip() {
  return <div className="grid grid-cols-7 gap-3">{["周一", "周二", "周三", "周四", "周五", "今天", "周日"].map((day, index) => <div key={day} className={`min-h-[120px] rounded-[16px] border p-4 ${day === "今天" ? "border-forest/40 bg-sage/35" : "border-archive-line bg-paper/60"}`}><div className="text-[12px] text-muted">{day}</div><div className="mt-5 text-[14px] font-semibold text-ink">{["旧文复用", "案例拆解", "社群互动", "产品解析", "选题共创", "干货内容", "直播预告"][index]}</div><Tag tone={index < 4 ? "sage" : "paper"}>{index < 4 ? "已安排" : "计划中"}</Tag></div>)}</div>;
}

export function ProductsPage() {
  const columns: DataTableColumn<(typeof productsPage.leads)[number]>[] = [
    { key: "user", header: "用户" }, { key: "source", header: "来源" }, { key: "product", header: "咨询产品" },
    { key: "status", header: "状态", render: (row) => <Tag tone={row.status === "已成交" ? "sage" : "oat"}>{row.status}</Tag> }, { key: "owner", header: "跟进人" },
  ];
  return (
    <div className="space-y-7 pb-14">
      <PageHeader actions={[{ label: "添加产品", icon: Plus, key: "products.add", primary: true }, { label: "导入资料", icon: Import, key: "products.import" }, { label: "生成产品表达", icon: Sparkles, key: "products.expression" }]} subtitle="连接内容、产品与转化，让影响力创造价值。" title="产品中心" />
      <StatGrid stats={productsPage.stats} />
      <section className="grid gap-5 xl:grid-cols-[360px_1fr]">
        <Card title="产品列表"><div className="space-y-3">{productsPage.products.map((product, index) => <button key={product.id} className={`w-full rounded-[16px] border p-4 text-left ${index === 0 ? "border-forest/45 bg-sage/32" : "border-archive-line bg-paper/62"}`} type="button" onClick={() => logAction(`products.select.${product.id}`)}><div className="font-semibold text-ink">{product.name}</div><div className="mt-2 flex items-center justify-between text-[13px]"><span>{product.price}</span><Tag>{product.status}</Tag><span className="text-muted">{product.sales}</span></div></button>)}</div></Card>
        <Card title={productsPage.detail.title}>
          <div className="grid gap-5 lg:grid-cols-[180px_1fr]"><div className="relative rounded-[18px] border border-archive-line bg-[#eee5d5] p-5"><div className="archive-paper-texture absolute inset-0" /><div className="relative text-[22px] font-semibold text-ink">超级影响力<br />进阶俱乐部</div></div>
          <div className="space-y-4 text-[14px] leading-7 text-muted"><p><b className="text-ink">价格：</b>{productsPage.detail.price}</p><p><b className="text-ink">适合人群：</b>{productsPage.detail.audience}</p><p><b className="text-ink">核心价值：</b>{productsPage.detail.value}</p></div></div>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">{[["关键卖点", productsPage.detail.sellingPoints], ["常见顾虑", productsPage.detail.concerns], ["推荐表达角度", productsPage.detail.angles]].map(([title, items]) => <div key={String(title)} className="rounded-[16px] border border-archive-line bg-paper/62 p-4"><div className="font-semibold text-ink">{String(title)}</div><ul className="mt-3 space-y-2 text-[13px] text-muted">{(items as string[]).map((item) => <li key={item}>• {item}</li>)}</ul></div>)}</div>
        </Card>
      </section>
      <Card title="转化素材"><div className="grid gap-4 lg:grid-cols-5">{productsPage.materials.map((item) => <div key={item} className="rounded-[16px] border border-archive-line bg-paper/62 p-4"><FileUp className="text-forest" size={22} /><div className="mt-4 font-semibold text-ink">{item}</div><Button className="mt-4 w-full" size="sm" onClick={() => logAction(`products.material.${item}`)}>查看 / 使用</Button></div>)}</div></Card>
      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]"><Card title="用户与线索"><DataTable columns={columns} rows={productsPage.leads} /></Card><FunnelCard /></section>
    </div>
  );
}

function FunnelCard() {
  return <Card title="转化趋势">{productsPage.funnel.map((item) => <div key={item.label} className="mb-4 grid grid-cols-[90px_1fr_70px] items-center gap-4 text-[13px]"><span className="text-muted">{item.label}</span><div className="mx-auto h-9 rounded-b-[12px] rounded-t-[4px] bg-gradient-to-b from-sage to-forest/70" style={{ width: `${item.width}%` }} /><span className="font-semibold text-ink">{item.value}</span></div>)}</Card>;
}

export function OperationsPage() {
  const rows = operationsPage.tasks.map((task, index) => ({ id: `task-${index}`, task, status: index < 2 ? "已完成" : index === 2 ? "进行中" : "待完成", time: index < 2 ? "今天" : "明天" }));
  return (
    <div className="space-y-7 pb-14">
      <PageHeader actions={[{ label: "新建活动", icon: Plus, key: "operations.new", primary: true }, { label: "生成运营方案", icon: Sparkles, key: "operations.plan" }, { label: "查看复盘", icon: Eye, key: "operations.review" }]} subtitle="让每一个节点，每一次活动，都成为影响力事件。" title="运营中心" />
      <StatGrid stats={operationsPage.stats} />
      <section className="grid gap-5 xl:grid-cols-[1fr_0.9fr]"><Card title="当前活动"><h3 className="text-[28px] font-semibold text-ink">{operationsPage.activity.title}</h3><div className="mt-5 space-y-3 text-[14px] text-muted"><p>活动时间：{operationsPage.activity.time}</p><p>活动地点：{operationsPage.activity.location}</p><p>活动目标：{operationsPage.activity.goals.join("、")}</p></div><div className="mt-8 flex items-center justify-between">{operationsPage.activity.timeline.map((item, index) => <div key={item} className="text-center"><div className={`mx-auto grid h-8 w-8 place-items-center rounded-full ${index < 3 ? "bg-forest text-white" : "bg-oat text-muted"}`}>{index + 1}</div><div className="mt-2 text-[12px] text-muted">{item}</div></div>)}</div></Card><Card title="活动方案"><div className="space-y-3">{operationsPage.plan.map((item) => <div key={item.title} className="rounded-[14px] border border-archive-line bg-paper/62 p-4"><div className="font-semibold text-ink">{item.title}</div><div className="mt-2 text-[13px] text-muted">{item.description}</div></div>)}</div></Card></section>
      <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]"><Card title="每日运营动作"><DataTable columns={[{ key: "task", header: "任务" }, { key: "status", header: "状态", render: (r) => <Tag>{r.status}</Tag> }, { key: "time", header: "时间" }]} rows={rows} /></Card><Card title="运营素材生成"><div className="grid gap-4 lg:grid-cols-4">{operationsPage.materials.map((item) => <div key={item} className="rounded-[16px] border border-archive-line bg-paper/62 p-4"><ScrollIcon /><div className="mt-3 font-semibold text-ink">{item}</div><Button className="mt-4 w-full" size="sm" variant="primary" onClick={() => logAction(`operations.material.${item}`)}>去生成</Button></div>)}</div></Card></section>
      <section className="grid gap-5 xl:grid-cols-[1fr_0.9fr]"><Card title="本周运营日历"><CalendarStrip /></Card><Card title="活动数据"><div className="grid grid-cols-3 gap-3">{operationsPage.data.map((item) => <div key={item.label} className="rounded-[14px] border border-archive-line bg-paper/62 p-4"><div className="text-[12px] text-muted">{item.label}</div><div className="mt-2 text-[24px] font-semibold text-ink">{item.value}</div></div>)}</div></Card></section>
      <section className="grid gap-5 xl:grid-cols-[1fr_0.9fr]"><Card title="全部活动管理"><DataTable columns={[{ key: "name", header: "活动名称" }, { key: "stage", header: "阶段" }, { key: "progress", header: "完成度" }]} rows={[{ id: "op1", name: "2026 半年度作品展", stage: "进行中", progress: "40%" }, { id: "op2", name: "五一内容创作挑战赛", stage: "已完成", progress: "100%" }, { id: "op3", name: "个人品牌答疑直播间", stage: "已完成", progress: "100%" }]} /></Card><Card title="近期复盘记录"><div className="space-y-3">{operationsPage.reviews.map((item) => <div key={item} className="flex items-center justify-between rounded-[14px] bg-paper/62 p-4"><span className="font-semibold text-ink">{item}</span><Button size="sm" onClick={() => logAction(`operations.review.${item}`)}>查看</Button></div>)}</div></Card></section>
    </div>
  );
}

function ScrollIcon() {
  return <GalleryHorizontal className="text-forest" size={24} strokeWidth={1.6} />;
}

export function SettingsPage() {
  return (
    <div className="space-y-7 pb-14">
      <PageHeader subtitle="让 AI 更懂你，输出更像你。" title="设置">
        <Card className="w-[310px] p-6"><div className="flex items-center justify-between"><h3 className="font-semibold text-ink">本月 AI 成本</h3><Button size="sm" onClick={() => logAction("settings.cost.detail")}>查看明细</Button></div><div className="mt-5 text-[30px] font-semibold text-ink">{settingsPage.costs.value}</div><div className="mt-4"><ProgressBar label={`占预算 ${settingsPage.costs.budgetRate}%`} value={settingsPage.costs.budgetRate} /></div><div className="mt-3 text-[13px] text-muted">预算：{settingsPage.costs.budget}</div></Card>
      </PageHeader>
      <Card title="模型配置"><div className="grid gap-4 lg:grid-cols-4">{settingsPage.modelFields.map((field) => <label key={field.label} className="rounded-[16px] border border-archive-line bg-paper/62 p-4"><div className="flex items-center gap-2 text-[13px] font-semibold text-ink">{field.label === "API Key" ? <Lock size={14} /> : null}{field.label}</div><div className="mt-3 text-[14px] text-muted">{field.value}</div></label>)}</div><div className="mt-5 grid gap-4 lg:grid-cols-[1fr_180px]"><ProgressBar label="每日调用上限：200 次｜今日已用：48 次（24%）" value={24} /><Button icon={<KeyRound size={16} />} onClick={() => logAction("settings.test")}>测试连接</Button></div></Card>
      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]"><Card title="个人 IP 档案"><div className="space-y-2">{settingsPage.ipProfile.map((item) => <div key={item.label} className="grid grid-cols-[160px_1fr] rounded-[14px] border border-archive-line bg-paper/62 px-4 py-3 text-[14px]"><span className="font-semibold text-ink">{item.label}</span><span className="text-muted">{item.value}</span></div>)}</div><div className="mt-5 flex gap-3"><Button icon={<Sparkles size={16} />} onClick={() => logAction("settings.ip.generate")}>AI 生成人设</Button><Button icon={<Upload size={16} />} onClick={() => logAction("settings.ip.import")}>从素材导入</Button></div></Card><Card title="金句图预览"><div className="relative min-h-[260px] rounded-[18px] border border-archive-line bg-[#efe5d6] p-8"><div className="archive-paper-texture absolute inset-0" /><div className="relative mt-8 text-[24px] font-semibold leading-[1.8] text-ink">你比想象中，<br />更有影响力。</div><div className="relative mt-8 text-right text-muted">小沫的经营笔记</div></div><div className="mt-4 flex gap-3"><Button size="sm" icon={<Image size={15} />} onClick={() => logAction("settings.image.change")}>更换图片</Button><Button size="sm" icon={<RefreshCw size={15} />} onClick={() => logAction("settings.image.regenerate")}>重新生成</Button></div></Card></section>
      <Card title="品牌视觉配置"><div className="grid gap-6 lg:grid-cols-[1fr_1fr_1fr_180px]"><div><div className="mb-3 text-[13px] font-semibold text-ink">品牌主色</div><div className="flex gap-3">{settingsPage.colors.slice(0, 4).map((color) => <span key={color} className="h-9 w-9 rounded-full border border-archive-line" style={{ background: color }} />)}</div></div><div><div className="mb-3 text-[13px] font-semibold text-ink">辅助色</div><div className="flex gap-3">{settingsPage.colors.slice(4).map((color) => <span key={color} className="h-9 w-9 rounded-full border border-archive-line" style={{ background: color }} />)}</div></div><div><div className="mb-3 text-[13px] font-semibold text-ink">字体偏好</div><Tag tone="paper">思源宋体（标题）</Tag><Tag tone="paper">思源黑体（正文）</Tag></div><div><div className="mb-3 text-[13px] font-semibold text-ink">LOGO</div><Button size="sm" onClick={() => logAction("settings.logo")}>更换 Logo</Button></div></div></Card>
      <section className="grid gap-5 xl:grid-cols-[1fr_0.9fr]"><Card title="内容偏好"><PreferenceBlock title="常用发布平台" items={settingsPage.preferences.platforms} /><PreferenceBlock title="内容语气偏好" items={settingsPage.preferences.tones} /><PreferenceBlock title="内容长度偏好" items={settingsPage.preferences.lengths} /><div className="mt-4 flex items-center justify-between rounded-[16px] border border-archive-line bg-paper/62 p-4"><span className="font-semibold text-ink">去 AI 味</span><button className="h-7 w-12 rounded-full bg-forest p-1" type="button" onClick={() => logAction("settings.humanize")}><span className="block h-5 w-5 translate-x-5 rounded-full bg-white" /></button></div></Card><Card title="商业目标配置"><div className="grid gap-3">{settingsPage.goals.map((item) => <div key={item.label} className="rounded-[14px] border border-archive-line bg-paper/62 p-4"><div className="text-[12px] text-muted">{item.label}</div><div className="mt-2 font-semibold text-ink">{item.value}</div></div>)}</div></Card></section>
      <Card title="其他设置"><SmallCardGrid items={settingsPage.other} columns="lg:grid-cols-3" /></Card>
    </div>
  );
}

function PreferenceBlock({ items, title }: { items: string[]; title: string }) {
  return <div className="mb-5"><div className="mb-3 text-[13px] font-semibold text-ink">{title}</div><div className="flex flex-wrap gap-2">{items.map((item) => <Tag key={item} tone="paper">{item}</Tag>)}</div></div>;
}
