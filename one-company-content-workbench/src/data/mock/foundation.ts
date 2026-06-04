export type MockAssetRow = {
  id: string;
  name: string;
  category: string;
  status: string;
  updatedAt: string;
};

export const foundationStats = [
  {
    label: "内容资产",
    value: "128",
    helperText: "已归档的可复用素材",
    trend: "本周新增 12",
    progress: 72,
  },
  {
    label: "生产节奏",
    value: "稳定",
    helperText: "今日经营动作保持轻量",
    trend: "连续 9 天",
    progress: 58,
  },
  {
    label: "转化素材",
    value: "36",
    helperText: "案例、反馈、FAQ 与话术",
    trend: "待整理 5",
    progress: 46,
  },
];

export const mockAssetRows: MockAssetRow[] = [
  {
    id: "A-001",
    name: "半年度时光作品展招募文案",
    category: "活动运营",
    status: "草稿",
    updatedAt: "2026-06-02",
  },
  {
    id: "A-002",
    name: "一人公司内容经营方法论",
    category: "内容资产",
    status: "已归档",
    updatedAt: "2026-05-31",
  },
  {
    id: "A-003",
    name: "超级影响力进阶俱乐部 FAQ",
    category: "产品转化",
    status: "待补充",
    updatedAt: "2026-05-28",
  },
];
