import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "FORME SYSTEMS", template: "%s | FORME SYSTEMS" },
  description: "공간과 업무 방식에 맞춰 구성하는 모듈형 오피스 가구 시스템 브랜드 포트폴리오입니다.",
  openGraph: {
    title: "FORME SYSTEMS",
    description: "Modular workplace system built to adapt.",
    type: "website",
    locale: "ko_KR"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ko"><body><main id="main-content">{children}</main></body></html>;
}
