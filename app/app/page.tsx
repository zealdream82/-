import type { Metadata, Viewport } from "next";
import SvgDefs from "@/components/SvgDefs";
import MealJeopApp from "@/components/app/MealJeopApp";

export const metadata: Metadata = {
  title: "밀접 앱 체험 | 맞춤 영양 루틴",
  description: "출시 전 밀접 앱을 미리 체험해보세요. 오늘의 루틴, 주변 자판기 찾기, 친구 응원까지.",
};

export const viewport: Viewport = { themeColor: "#FFFFFF", viewportFit: "cover" };

export default function AppPage() {
  return (
    <>
      <SvgDefs />
      <MealJeopApp />
    </>
  );
}
