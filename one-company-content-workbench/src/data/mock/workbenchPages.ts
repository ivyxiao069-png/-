import {
  Archive,
  Bell,
  BookOpen,
  BookText,
  Boxes,
  CalendarDays,
  ClipboardCheck,
  DatabaseZap,
  FileText,
  FolderArchive,
  Heart,
  Image,
  KeyRound,
  Lightbulb,
  Link,
  MessageCircle,
  NotebookPen,
  Palette,
  PenLine,
  PieChart,
  Quote,
  ScrollText,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Sprout,
  Target,
  Upload,
  Users,
  WalletCards,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type StatData = {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
  progress?: number;
};

export type SimpleCardData = {
  title: string;
  description: string;
  meta?: string;
  icon: LucideIcon;
};

export const assetPage = {
  actions: [
    { label: "上传素材", icon: Upload, key: "assets.upload" },
    { label: "新建笔记", icon: PenLine, key: "assets.note" },
    { label: "连接知识库", icon: Link, key: "assets.connect" },
  ],
  aiUnderstanding: [
    { label: "已学会主题", value: "128 个" },
    { label: "已理解内容", value: "2,134 条" },
    { label: "待学习内容", value: "1,021 条" },
  ],
  sources: [
    { title: "Obsidian", description: "已连接", meta: "最后同步：今天 14:30", icon: DatabaseZap },
    { title: "ima", description: "已连接", meta: "最后同步：今天 10:15", icon: BookOpen },
    { title: "Notion", description: "已连接", meta: "最后同步：昨天 21:40", icon: NotebookPen },
    { title: "飞书文档", description: "已连接", meta: "最后同步：今天 08:55", icon: FileText },
  ],
  categories: [
    { title: "人设库", description: "定位 / 经历 / 标签 / 价值观", meta: "128 条", icon: Users },
    { title: "金句库", description: "高价值金句 / 短句 / 摘录", meta: "268 条", icon: Quote },
    { title: "观点库", description: "核心观点 / 观点图谱", meta: "186 条", icon: Lightbulb },
    { title: "案例库", description: "客户案例 / 实操案例", meta: "93 条", icon: ClipboardCheck },
    { title: "产品资料库", description: "产品介绍 / 功能 / 定价", meta: "156 条", icon: Boxes },
    { title: "用户反馈库", description: "评论 / 私信 / 问题 / 建议", meta: "312 条", icon: MessageCircle },
    { title: "活动复盘库", description: "活动记录 / 复盘 / 数据", meta: "74 条", icon: CalendarDays },
    { title: "选题库", description: "选题灵感 / 栏目 / 角度", meta: "215 条", icon: PenLine },
  ],
  syncedRows: [
    { id: "s1", title: "如何用内容建立个人品牌的信任闭环", source: "Notion", type: "笔记", time: "今天 14:30", status: "已同步" },
    { id: "s2", title: "用户问答精选：关于定位的 5 个高频问题", source: "飞书文档", type: "文档", time: "今天 08:55", status: "已同步" },
    { id: "s3", title: "私域直播复盘：1.5 万销售额从哪里来", source: "ima", type: "复盘", time: "昨天 21:40", status: "已同步" },
    { id: "s4", title: "客户案例：从 0 到 1 搭建内容体系", source: "Obsidian", type: "笔记", time: "昨天 19:12", status: "已同步" },
    { id: "s5", title: "评论区高频问题整理（5月）", source: "飞书文档", type: "表格", time: "昨天 17:05", status: "已同步" },
  ],
  learned: [
    { label: "个人品牌定位方法论", value: 92 },
    { label: "内容创作方法与框架", value: 78 },
    { label: "产品与服务介绍", value: 71 },
    { label: "用户痛点与需求洞察", value: 67 },
    { label: "运营复盘与数据分析", value: 52 },
  ],
  collections: ["最近收藏", "高价值资产", "可复用素材"].map((group, index) => ({
    title: group,
    items: [
      { title: ["内容定位四象限模型", "关于信任的 12 条金句", "把内容变成产品的 3 个胜场"][index], meta: "收藏于 05/24" },
      { title: ["教育行业客户案例复盘", "直播复盘模板", "朋友圈种草表达库"][index], meta: "收藏于 05/22" },
    ],
  })),
  allRows: [
    { id: "a1", title: "3 个方法，帮你持续输出优质内容", category: "观点库", type: "笔记", source: "Notion", score: "82%" },
    { id: "a2", title: "用户调研问题清单（可直接用）", category: "用户反馈库", type: "文档", source: "飞书文档", score: "74%" },
    { id: "a3", title: "从 0 到 1 搭建个人品牌的路线图", category: "产品资料库", type: "笔记", source: "Obsidian", score: "89%" },
    { id: "a4", title: "5 月社群活动复盘与数据分析", category: "活动复盘库", type: "表格", source: "飞书文档", score: "61%" },
  ],
};

export const productionPage = {
  fields: ["主题", "目标产品", "面向人群", "发布渠道", "补充素材"],
  channels: [
    { title: "朋友圈", description: "轻松触达私域好友", meta: "已选", icon: Sprout },
    { title: "社群", description: "促进互动讨论", meta: "已选", icon: Users },
    { title: "公众号", description: "沉淀深度内容", meta: "已选", icon: FileText },
    { title: "小红书", description: "种草笔记扩大曝光", meta: "已选", icon: Heart },
    { title: "视频号", description: "短视频带动传播", meta: "未选", icon: Image },
    { title: "直播", description: "实时互动提升转化", meta: "未选", icon: CalendarDays },
  ],
  topics: [
    "如何用个人品牌穿越职业不确定性？",
    "普通人如何从 0 打造有影响力的个人品牌？",
    "一人公司如何通过内容获得持续客户？",
    "时间管理的底层逻辑：少做事，做对事",
    "从自由职业到个人品牌：我的 3 年复盘",
  ],
  previews: [
    { title: "朋友圈版", description: "3 段文案 + 配图建议，适合私域表达" },
    { title: "小红书图文版", description: "标题 + 封面钩子 + 8 页图文结构" },
    { title: "社群讨论版", description: "引导提问 + 讨论话题 + 互动话术" },
    { title: "公众号大纲", description: "文章结构 + 小标题建议 + 案例位置" },
    { title: "视频号口播版", description: "开场钩子 + 60 秒口播提纲" },
  ],
  advice: [
    { title: "热点结合", description: "建议结合「毕业季」热点，产出相关内容", icon: Sparkles },
    { title: "内容复用", description: "你的旧文《时间管理》可拆解为 5 条短内容", icon: Archive },
    { title: "风格优化", description: "建议在小红书内容中加入更多个人故事", icon: PenLine },
    { title: "互动提升", description: "社群发言前后增加提问式引导", icon: MessageCircle },
  ],
};

export const productsPage = {
  stats: [
    { label: "当前产品数", value: "12 个", note: "较上周 +2", icon: Boxes },
    { label: "本周咨询线索", value: "128 条", note: "较上周 +32", icon: MessageCircle },
    { label: "待跟进", value: "36 条", note: "较上周 -4", icon: Bell },
    { label: "主推产品", value: "1 个", note: "超级影响力进阶俱乐部", icon: WalletCards },
  ],
  products: [
    { id: "p1", name: "超级影响力进阶俱乐部", price: "¥3,682", status: "主推中", sales: "销量 28" },
    { id: "p2", name: "个人品牌定位工作坊", price: "¥1,680", status: "上新", sales: "销量 16" },
    { id: "p3", name: "内容力训练营（7天）", price: "¥699", status: "热销中", sales: "销量 42" },
    { id: "p4", name: "一对一咨询服务", price: "¥2,980", status: "咨询中", sales: "销量 11" },
    { id: "p5", name: "品牌表达力工作坊", price: "¥1,280", status: "筹备中", sales: "销量 8" },
  ],
  detail: {
    title: "超级影响力进阶俱乐部",
    price: "¥3,682",
    audience: "想建立个人品牌、放大影响力、实现知识变现的内容创业者 / 自由职业者",
    value: "系统化提升你的定位、内容、表达与影响力，构建可持续的个人品牌与商业闭环。",
    sellingPoints: ["系统框架：定位-内容-转化闭环方法论", "实操陪伴：社群陪伴 + 作业点评 + 直播答疑", "案例拆解：拆解 30+ 真实个人品牌案例"],
    concerns: ["没时间学习", "怕学不会", "担心没效果", "价格是否值得"],
    angles: ["从「影响力」到「影响力变现」的系统路径", "不是课程，是陪跑 + 实践 + 结果导向", "少走弯路，用确定的方法做确定的事"],
  },
  materials: ["产品介绍", "朋友圈种草", "小红书选题", "私聊成交话术", "FAQ"],
  leads: [
    { id: "l1", user: "微信用户-小鹿", source: "公众号", product: "超级影响力进阶俱乐部", status: "待跟进", owner: "小沫" },
    { id: "l2", user: "Lily", source: "小红书", product: "个人品牌定位工作坊", status: "已跟进", owner: "小沫" },
    { id: "l3", user: "Tony", source: "朋友圈", product: "内容力训练营（7天）", status: "待跟进", owner: "小沫" },
    { id: "l4", user: "祝你闪生", source: "社群", product: "超级影响力进阶俱乐部", status: "已成交", owner: "小沫" },
  ],
  funnel: [
    { label: "曝光人数", value: "23,782", width: 100 },
    { label: "内容互动", value: "4,982", width: 82 },
    { label: "咨询线索", value: "1,128", width: 62 },
    { label: "有效沟通", value: "386", width: 42 },
    { label: "成交客户", value: "128", width: 25 },
  ],
};

export const operationsPage = {
  stats: [
    { label: "当前节点", value: "作品展筹备期", note: "距离开展 23 天", icon: CalendarDays },
    { label: "活动阶段", value: "筹备中", note: "进度 40%", icon: Target, progress: 40 },
    { label: "待完成任务", value: "16 个", note: "高优先级 5 个", icon: ClipboardCheck },
    { label: "预计参与人数", value: "1,872 人", note: "较上期 +32.4%", icon: Users },
  ],
  activity: {
    title: "2026 半年度作品展",
    time: "2026.06.15 09:30 - 2026.06.21 18:00",
    location: "线上直播 + 星球专属展厅",
    goals: ["提升个人品牌影响力", "扩大作品曝光", "沉淀高价值内容资产与案例", "促进核心产品转化"],
    timeline: ["策划启动", "方案确定", "预热传播", "正式开展", "复盘沉淀"],
  },
  plan: [
    { title: "活动定位", description: "品牌作品集中展示 + 价值理念传播" },
    { title: "目标人群", description: "潜在客户、合作伙伴、行业同路人、老客户" },
    { title: "活动流程", description: "预热造势 → 直播开幕 → 作品分享 → 互动答疑 → 产品推荐 → 结营复盘" },
    { title: "转化产品", description: "《个人品牌影响力系统课》主课程" },
    { title: "传播重点", description: "作品价值、方法论输出、真实案例、口碑见证" },
  ],
  tasks: ["发布活动预热海报", "社群预热话术推送", "合作渠道触达", "直播预约提醒推送", "作品亮点预告短视频发布"],
  materials: ["招募文案", "社群话术", "海报文案", "结营复盘"],
  data: [
    { label: "浏览人数", value: "3,241" },
    { label: "报名人数", value: "1,872" },
    { label: "直播预约", value: "1,326" },
    { label: "互动次数", value: "4,318" },
    { label: "新增粉丝", value: "685" },
    { label: "销售额", value: "¥36,820" },
  ],
  reviews: ["五一内容创作挑战赛复盘", "个人品牌答疑直播间复盘", "新年影响力计划启动会复盘"],
};

export const settingsPage = {
  costs: { value: "¥24.68", budgetRate: 24.7, budget: "¥100 / 月" },
  modelFields: [
    { label: "API Key", value: "••••••••••••••••••••••••" },
    { label: "默认模型", value: "GPT-4o" },
    { label: "图像模型", value: "DALL·E 3" },
    { label: "备用模型", value: "Claude 3.5 Sonnet" },
  ],
  ipProfile: [
    { label: "身份定位", value: "个人品牌经营教练｜帮助知识型女性打造可持续影响力" },
    { label: "服务人群", value: "25-45 岁知识型女性创业者 / 自由职业者 / 内容创作者" },
    { label: "帮助解决的问题", value: "不稳定、缺乏影响力、内容难持续、变现路径不清晰" },
    { label: "表达风格", value: "温暖陪伴、真诚干货、结构清晰、行动导向" },
    { label: "核心观点", value: "影响力不是天赋，而是可以经营的系统" },
    { label: "记忆点金句", value: "你比想象中，更有影响力" },
  ],
  colors: ["#4F6F54", "#D8AD61", "#7B8A69", "#C8945B", "#C9B08A", "#9FA892", "#B9C0CA", "#DDB8A8"],
  preferences: {
    platforms: ["小红书", "公众号", "视频号", "抖音", "B站"],
    tones: ["温暖陪伴", "专业干练", "轻松幽默", "知性优雅"],
    lengths: ["简短精炼", "中等适中", "长文深度"],
  },
  goals: [
    { label: "本月核心目标", value: "成交 10 位 1v1 咨询客户" },
    { label: "关键指标", value: "咨询递增数、成交数、客单价" },
    { label: "主要产品 / 服务", value: "1v1 咨询、陪跑课程、企业内训" },
    { label: "目标月收入", value: "¥50,000" },
  ],
  other: [
    { title: "通知设置", description: "管理系统通知、消息提醒方式", icon: Bell },
    { title: "数据与隐私", description: "管理数据权限、导出与清除", icon: ShieldCheck },
    { title: "团队与协作", description: "邀请成员、分配角色与权限", icon: Users },
  ],
};
