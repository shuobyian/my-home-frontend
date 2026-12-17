import { SiteTheme, SiteThemeType } from "@/types/enums";

// 서버나 저장소에서 온 값이 이 화면이 아는 테마인지 본다(서버가 먼저 새 테마를 더한 경우 등)
export const isSiteTheme = (value: unknown): value is SiteTheme =>
  Object.values<unknown>(SiteThemeType).includes(value);
