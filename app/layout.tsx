import type { Metadata, Viewport } from "next";
import ServiceWorker from "@/components/ServiceWorker";
import "./globals.css";

export const metadata: Metadata = {
  title: "밀접 (MealJeop) | 밥 먹는 자리마다, 나에게 맞는 한 포",
  description:
    "아침·점심·저녁, 식사하는 자리의 밀접 디스펜서에서 나에게 맞는 영양제 1회분을 한 포로 받는 서비스를 준비하고 있습니다.",
  appleWebApp: { capable: true, title: "밀접", statusBarStyle: "default" },
  // Next는 표준 태그만 출력하므로 구형 iOS용 태그를 따로 넣습니다.
  other: { "apple-mobile-web-app-capable": "yes" },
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
