import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "京医通：一个数字基础设施的生命周期",
  description: "从医院里还在运行的机器出发，理解京医通背后的技术、商业与治理。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
