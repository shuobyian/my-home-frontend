import { createContext, ReactNode, use } from "react";
import { DEFAULT_THEME, ThemeName } from "./tokens";

// 지금 테마. 색·글꼴은 CSS 변수가 알아서 바꾸므로, 그림처럼 모양이 다른 곳에서만 읽는다.
// UIProvider가 앱 전체의 테마를 넣는다(없으면 기본 테마).
export const ThemeContext = createContext<ThemeName>(DEFAULT_THEME);

export const useTheme = () => use(ThemeContext);

interface ThemeScopeProps {
  theme: ThemeName;
  className?: string;
  children: ReactNode;
}

// 화면의 일부만 다른 테마로 그린다(테마 미리보기).
export function ThemeScope({ theme, className, children }: ThemeScopeProps) {
  return (
    <ThemeContext value={theme}>
      <div data-theme={theme} className={className}>
        {children}
      </div>
    </ThemeContext>
  );
}
