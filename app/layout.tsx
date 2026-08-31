import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jingyitong-lifecycle.chinamjk06278456.chatgpt.site"),
  title: "我为什么还能在医院看到已经停运的京医通？",
  description: "从一台仍在工作的京医通机器出发，追问一张卡、两套系统、一笔长期费用，以及马骏撑了七年的创业故事。",
  openGraph: {
    title: "我为什么还能在医院看到已经停运的京医通？",
    description: "从一台仍在工作的京医通机器出发，追问一张卡、两套系统、一笔长期费用，以及马骏撑了七年的创业故事。",
    type: "website",
    images: [{ url: "/og.png", width: 1792, height: 1024, alt: "京医通" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "我为什么还能在医院看到已经停运的京医通？",
    description: "从一台仍在工作的京医通机器出发，追问一张卡、两套系统、一笔长期费用，以及马骏撑了七年的创业故事。",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
