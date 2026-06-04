import {
  Archive,
  CalendarDays,
  Factory,
  Home,
  PackageCheck,
  Settings,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SidebarNavItem = {
  id: PageId;
  label: string;
  icon: LucideIcon;
};

export type PageId = "today" | "assets" | "production" | "products" | "operations" | "settings";

export const sidebarNavItems: SidebarNavItem[] = [
  { id: "today", label: "今日经营", icon: Home },
  { id: "assets", label: "内容资产", icon: Archive },
  { id: "production", label: "内容生产", icon: Factory },
  { id: "products", label: "产品转化", icon: PackageCheck },
  { id: "operations", label: "活动运营", icon: CalendarDays },
  { id: "settings", label: "系统设置", icon: Settings },
];

export const workspaceProfile = {
  name: "小沫",
  status: "个人品牌经营中",
};
