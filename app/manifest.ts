import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "밀접 (MealJeop)",
    short_name: "밀접",
    description: "밥 먹는 자리마다, 나에게 맞는 영양제 한 포",
    lang: "ko",
    // 설치한 앱은 홍보 페이지가 아닌 앱 화면으로 엽니다.
    start_url: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#FFFFFF",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
