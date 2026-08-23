import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jingyitong-lifecycle.chinamjk06278456.chatgpt.site"),
  title: "京医通",
  description: "从一次普通就医经历出发，追问京医通为什么关停、机器为什么仍在。",
  openGraph: {
    title: "京医通",
    description: "从一次普通就医经历出发，追问京医通为什么关停、机器为什么仍在。",
    type: "website",
    images: [{ url: "/og.png", width: 1792, height: 1024, alt: "京医通" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "京医通",
    description: "从一次普通就医经历出发，追问京医通为什么关停、机器为什么仍在。",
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
