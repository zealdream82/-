import type { Metadata, Viewport } from "next";
import SvgDefs from "@/components/SvgDefs";
import MealJeopApp from "@/components/app/MealJeopApp";
import { emptyState, loadAppState } from "@/lib/app-state";

export const metadata: Metadata = {
  title: "밀접 앱 체험 | 맞춤 영양 루틴",
  description: "출시 전 밀접 앱을 미리 체험해보세요. 오늘의 루틴, 주변 자판기 찾기, 친구 응원까지.",
};

export const viewport: Viewport = { themeColor: "#FFFFFF", viewportFit: "cover" };

// 기기별 기록을 읽으므로 미리 만들어 두지 않습니다.
export const dynamic = "force-dynamic";

export default async function AppPage() {
  // DB 에 연결하지 못해도 화면은 열리게 합니다. 이때 기록을 시도하면 저장 실패를 안내합니다.
  const initial = await loadAppState().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    return emptyState();
  });
  return (
    <>
      <SvgDefs />
      <MealJeopApp initial={initial} />
    </>
  );
}
