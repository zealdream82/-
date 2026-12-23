"use server";

import { runAppAction, type AppAction, type AppResult } from "@/lib/app-state";

export async function appAction(action: AppAction): Promise<AppResult> {
  try {
    return await runAppAction(action);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    return { error: "저장하지 못했어요. 잠시 후 다시 시도해주세요" };
  }
}
