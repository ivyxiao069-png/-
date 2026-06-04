import "../src/styles/index.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "一人公司内容经营工作台",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
