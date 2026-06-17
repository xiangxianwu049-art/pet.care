import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "企银管家｜助贷方案匹配",
  description: "企银管家为个人与小微经营者匹配更清晰的资金方案。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
