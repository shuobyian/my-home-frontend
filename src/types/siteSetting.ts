import { SiteTheme } from "@/types/enums";

// 모든 방문자에게 똑같이 적용되는 사이트 설정(GET·PUT /site-setting)
export interface SiteSetting {
  theme: SiteTheme;
}
