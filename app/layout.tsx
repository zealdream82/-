import type { Metadata, Viewport } from "next";
import ServiceWorker from "@/components/ServiceWorker";
import "./globals.css";

export const metadata: Metadata = {
  title: "밀접 (MealJeop) | 식사 후, 나에게 맞는 한 포",
  description:
    "식당·편의점·구내식당에 설치된 밀접 키오스크에서 식사 후 나에게 맞는 맞춤형 영양제를 1포 단위로 즉석 조제해 받아가세요.",
  appleWebApp: { capable: true, title: "밀접", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
          precedence="default"
        />
      </head>
      <body>
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
