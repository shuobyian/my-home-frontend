// 기본 값 → 의미 → 컴포넌트 순으로 연결한다. 화면에서는 의미·컴포넌트 토큰을 쓴다.
// 색·글꼴처럼 테마마다 다른 의미 토큰은 themes에, 모든 테마가 함께 쓰는 값은 나머지에 둔다.
export const primitiveTokens = {
  "--ui-palette-white": "#ffffff",
  "--ui-palette-plum-50": "#f9f2ff",
  "--ui-palette-plum-100": "#f0e3ff",
  "--ui-palette-plum-200": "#dbc3f5",
  "--ui-palette-plum-500": "#a06ad9",
  "--ui-palette-plum-600": "#8446c0",
  "--ui-palette-plum-700": "#6e35a8",
  "--ui-palette-plum-800": "#552586",
  "--ui-palette-plum-900": "#421a6a",
  "--ui-palette-neutral-25": "#fcfaff",
  "--ui-palette-neutral-50": "#f6f1fb",
  "--ui-palette-neutral-100": "#efe8f6",
  "--ui-palette-neutral-200": "#e6dbf1",
  "--ui-palette-neutral-300": "#cbbade",
  "--ui-palette-neutral-400": "#a595b6",
  "--ui-palette-neutral-500": "#736384",
  "--ui-palette-neutral-600": "#62537a",
  "--ui-palette-neutral-900": "#37264c",
  // 배경 풍경(하늘·풀밭)과 강조(금화 노랑), 메뉴 아이콘 칸에 쓰는 색
  "--ui-palette-sky-100": "#dcf4ff",
  "--ui-palette-sky-200": "#b4e5fd",
  "--ui-palette-sky-400": "#69c7f4",
  "--ui-palette-sky-600": "#2f83d0",
  "--ui-palette-leaf-50": "#e5f5d1",
  "--ui-palette-leaf-100": "#d3edb5",
  "--ui-palette-leaf-300": "#aadb80",
  "--ui-palette-leaf-400": "#8bcb62",
  "--ui-palette-leaf-600": "#3c9447",
  "--ui-palette-sun-50": "#fff8dc",
  "--ui-palette-sun-200": "#ffe68f",
  "--ui-palette-sun-400": "#ffd23f",
  "--ui-palette-sun-500": "#ffc21f",
  "--ui-palette-sun-600": "#cf8409",
  "--ui-palette-sun-900": "#533300",
  "--ui-palette-coral-500": "#e5536f",
  "--ui-palette-coral-700": "#ad2f4b",
  "--ui-palette-pink-500": "#d9539f",
  "--ui-palette-wood-100": "#fff3d9",
  "--ui-palette-wood-500": "#a56638",
  "--ui-palette-wood-700": "#7d4a26",
  "--ui-palette-wood-900": "#4e2b14",
  "--ui-palette-slate-500": "#736a96",
  // 놀러와 마이홈 테마: 나무 틀(cocoa), 숲(forest), 벽지(powder), 리본·딸기(rose), 종이(paper)
  "--ui-palette-cocoa-50": "#fbf3e7",
  "--ui-palette-cocoa-100": "#f3e6d4",
  "--ui-palette-cocoa-200": "#e6d1b6",
  "--ui-palette-cocoa-300": "#cdae8c",
  "--ui-palette-cocoa-400": "#a98a70",
  "--ui-palette-cocoa-500": "#87624d",
  "--ui-palette-cocoa-600": "#6c4a39",
  "--ui-palette-cocoa-700": "#593a2c",
  "--ui-palette-cocoa-900": "#3d261c",
  "--ui-palette-forest-50": "#f0f6e6",
  "--ui-palette-forest-200": "#c8dcae",
  "--ui-palette-forest-400": "#7ba860",
  "--ui-palette-forest-600": "#4a7a45",
  "--ui-palette-forest-700": "#396638",
  "--ui-palette-forest-800": "#2c522f",
  "--ui-palette-forest-900": "#213f25",
  "--ui-palette-powder-100": "#e2eef1",
  "--ui-palette-powder-400": "#86b3c6",
  "--ui-palette-powder-600": "#44809b",
  "--ui-palette-rose-50": "#fff2ef",
  "--ui-palette-rose-200": "#ffd3d3",
  "--ui-palette-rose-300": "#ffb7bc",
  "--ui-palette-rose-400": "#fba2ab",
  "--ui-palette-rose-600": "#cf5f76",
  "--ui-palette-rose-900": "#65202f",
  "--ui-palette-lavender-500": "#8a6cb0",
  "--ui-palette-honey-600": "#b9781f",
  "--ui-palette-paper": "#fffdf7",
  "--ui-palette-green-50": "#edf7ef",
  "--ui-palette-green-700": "#28713d",
  "--ui-palette-amber-50": "#fff7e5",
  "--ui-palette-amber-200": "#efd79f",
  "--ui-palette-amber-800": "#925f08",
  "--ui-palette-red-50": "#fff1f1",
  "--ui-palette-red-200": "#f0c3c7",
  "--ui-palette-red-700": "#bd3045",
  "--ui-palette-red-800": "#a32338",
  "--ui-palette-red-900": "#7c1526",
  "--ui-palette-blue-50": "#eef4ff",
  "--ui-palette-blue-200": "#c9d9f4",
  "--ui-palette-blue-700": "#315da8",

  "--ui-space-0-5": "2px",
  "--ui-space-1": "4px",
  "--ui-space-1-5": "6px",
  "--ui-space-2": "8px",
  "--ui-space-3": "12px",
  "--ui-space-4": "16px",
  "--ui-space-5": "24px",
  "--ui-space-6": "32px",
  "--ui-space-7": "40px",
  "--ui-space-8": "48px",
  "--ui-space-9": "64px",

  "--ui-font-family":
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Helvetica Neue", Arial, sans-serif',
  "--ui-font-family-code":
    'source-code-pro, Menlo, Monaco, Consolas, "Courier New", monospace',
  "--ui-font-size-xs": "11px",
  "--ui-font-size-sm": "12px",
  "--ui-font-size": "14px",
  "--ui-font-size-md": "16px",
  "--ui-font-size-lg": "18px",
  "--ui-font-size-xl": "20px",
  "--ui-font-size-2xl": "24px",
  "--ui-font-size-3xl": "28px",
  "--ui-font-size-4xl": "36px",
  "--ui-font-weight-medium": "500",
  "--ui-font-weight-semibold": "600",
  "--ui-font-weight-bold": "700",
  "--ui-line-height": "1.6",
  "--ui-line-height-tight": "1.25",
  "--ui-line-height-heading": "1.4",

  "--ui-radius-sm": "8px",
  "--ui-radius": "14px",
  "--ui-radius-lg": "20px",
  "--ui-radius-xl": "28px",
  "--ui-radius-full": "999px",
  "--ui-border-width": "2px",
  // 표의 칸 선처럼 촘촘히 반복되는 선
  "--ui-line-width": "1px",
  "--ui-focus-width": "2px",
  "--ui-opacity-busy": "0.65",
  "--ui-duration-fast": "140ms",
  "--ui-duration-normal": "200ms",
  "--ui-duration-pop": "360ms",
  "--ui-ease": "cubic-bezier(0.2, 0, 0, 1)",
  // 살짝 넘쳤다 돌아온다. 버튼·카드·창이 튀어나올 때 쓴다
  "--ui-ease-pop": "cubic-bezier(0.34, 1.56, 0.64, 1)",
} as const;

// 모든 테마가 함께 쓰는 의미 토큰(상태 색, 움직임, 쌓이는 순서)
export const semanticTokens = {
  "--ui-color-text-inverse": "var(--ui-palette-white)",
  "--ui-color-success": "var(--ui-palette-green-700)",
  "--ui-color-success-bg": "var(--ui-palette-green-50)",
  "--ui-color-warning": "var(--ui-palette-amber-800)",
  "--ui-color-warning-bg": "var(--ui-palette-amber-50)",
  "--ui-color-warning-border": "var(--ui-palette-amber-200)",
  "--ui-color-danger": "var(--ui-palette-red-700)",
  "--ui-color-danger-hover": "var(--ui-palette-red-800)",
  "--ui-color-danger-edge": "var(--ui-palette-red-900)",
  "--ui-color-error-bg": "var(--ui-palette-red-50)",
  "--ui-color-error-border": "var(--ui-palette-red-200)",
  "--ui-color-info": "var(--ui-palette-blue-700)",
  "--ui-color-info-bg": "var(--ui-palette-blue-50)",
  "--ui-color-info-border": "var(--ui-palette-blue-200)",
  "--ui-motion": "var(--ui-duration-normal) var(--ui-ease)",
  "--ui-z-nav": "10",
  "--ui-z-nav-admin": "11",
  "--ui-z-overlay": "1000",
  "--ui-z-toast": "1100",
} as const;

const mapleTheme = {
  // 제목·버튼·메뉴에 쓰는 글꼴(index.html의 @font-face). 표와 본문은 어느 테마나 읽기 쉬운 시스템 글꼴을 쓴다
  "--ui-font-family-display": "Maplestory, var(--ui-font-family)",
  // 누를 수 있는 것(버튼 등)의 아래 두께. 누르면 이만큼 내려앉는다
  "--ui-lip": "4px",
  // 버튼 위쪽의 윤기(안쪽 그림자)
  "--ui-button-gloss": "inset 0 2px 0 rgba(255, 255, 255, 0.4)",
  // 헤더와 본문 사이. 배경 그림(components/theme)이 보이는 자리다
  "--ui-header-gap-compact": "var(--ui-space-5)",
  "--ui-header-gap": "var(--ui-space-7)",

  "--ui-color-primary": "var(--ui-palette-plum-700)",
  "--ui-color-primary-hover": "var(--ui-palette-plum-600)",
  "--ui-color-primary-active": "var(--ui-palette-plum-800)",
  "--ui-color-primary-bg": "var(--ui-palette-plum-50)",
  "--ui-color-primary-border": "var(--ui-palette-plum-200)",
  "--ui-color-primary-edge": "var(--ui-palette-plum-900)",
  // 마우스를 올린 테두리·스크롤바·빈 상태 그림처럼 글자가 아닌 주 색
  "--ui-color-primary-line": "var(--ui-palette-plum-500)",
  // 담기처럼 가장 자주 누르는 동작과 금액
  "--ui-color-accent": "var(--ui-palette-sun-400)",
  "--ui-color-accent-hover": "var(--ui-palette-sun-500)",
  "--ui-color-accent-bg": "var(--ui-palette-sun-50)",
  "--ui-color-accent-soft": "var(--ui-palette-sun-200)",
  "--ui-color-accent-edge": "var(--ui-palette-sun-600)",
  "--ui-color-accent-text": "var(--ui-palette-sun-900)",
  "--ui-color-text": "var(--ui-palette-neutral-900)",
  "--ui-color-text-secondary": "var(--ui-palette-neutral-600)",
  "--ui-color-text-placeholder": "var(--ui-palette-neutral-500)",
  "--ui-color-text-disabled": "var(--ui-palette-neutral-400)",
  "--ui-color-bg-container": "var(--ui-palette-white)",
  "--ui-color-bg-layout": "var(--ui-palette-leaf-50)",
  // 바탕색 위에 깔리는 무늬(background-image)
  "--ui-wallpaper": "none",
  "--ui-color-bg-disabled": "var(--ui-palette-neutral-100)",
  "--ui-color-bg-hover": "var(--ui-palette-plum-50)",
  "--ui-color-fill-alter": "var(--ui-palette-neutral-25)",
  "--ui-color-border": "var(--ui-palette-neutral-300)",
  "--ui-color-border-secondary": "var(--ui-palette-neutral-200)",
  // 안내 카드·알림의 틀, 메뉴 막대의 틀
  "--ui-color-frame": "var(--ui-palette-plum-200)",
  "--ui-color-nav-frame": "var(--ui-palette-neutral-200)",
  // 창(Modal·Drawer·BottomSheet) 이름표
  "--ui-color-plate": "var(--ui-palette-plum-700)",
  "--ui-color-plate-edge": "var(--ui-palette-plum-800)",
  // 헤더의 사이트 이름: 글자, 윗줄(게임 이름), 둘레 테
  "--ui-color-logo": "var(--ui-palette-plum-700)",
  "--ui-color-logo-game": "var(--ui-palette-neutral-900)",
  "--ui-color-logo-line": "var(--ui-palette-white)",
  // 담을 때 떠오르는 '+1': 글자, 안쪽 테, 바깥 테
  "--ui-color-pop": "var(--ui-palette-coral-500)",
  "--ui-color-pop-line": "var(--ui-palette-white)",
  "--ui-color-pop-edge": "var(--ui-palette-coral-700)",
  // 메뉴 아이콘 칸의 바탕색(흰 아이콘을 올린다)
  "--ui-color-menu-home": "var(--ui-palette-coral-500)",
  "--ui-color-menu-walnut": "var(--ui-palette-wood-500)",
  "--ui-color-menu-free": "var(--ui-palette-sun-600)",
  "--ui-color-menu-tree": "var(--ui-palette-leaf-600)",
  "--ui-color-menu-inventory": "var(--ui-palette-sky-600)",
  "--ui-color-menu-report": "var(--ui-palette-pink-500)",
  "--ui-color-menu-admin": "var(--ui-palette-slate-500)",
  "--ui-color-mask": "rgba(47, 24, 74, 0.5)",
  "--ui-focus-ring": "0 0 0 4px rgba(160, 106, 217, 0.28)",
  // 풀밭에 놓인 판처럼 아래 두께(번짐 없는 그림자)와 부드러운 그림자를 함께 둔다
  "--ui-shadow-sm":
    "0 3px 0 rgba(58, 84, 52, 0.16), 0 6px 14px rgba(58, 84, 52, 0.08)",
  "--ui-shadow-md":
    "0 4px 0 rgba(58, 84, 52, 0.2), 0 10px 24px rgba(58, 84, 52, 0.16)",
  "--ui-shadow-lg":
    "0 6px 0 rgba(47, 24, 74, 0.24), 0 24px 56px rgba(47, 24, 74, 0.3)",
  "--ui-shadow-segmented": "0 2px 0 rgba(47, 24, 74, 0.16)",
} as const;

// 테마마다 값을 정하는 토큰. 한 테마에 더하면 모든 테마에 더해야 한다(빠지면 타입 오류)
export type ThemeTokenName = keyof typeof mapleTheme;

// 하늘색 벽지: 흰 꽃이 어긋나게 놓인 무늬. 글자가 바로 위에 놓이므로 옅게 둔다
const WALLPAPER = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='72' height='72'><g fill='#fff' fill-opacity='.6'><g><circle cx='18' cy='13.5' r='3.6'/><circle cx='22.3' cy='16.6' r='3.6'/><circle cx='20.6' cy='21.6' r='3.6'/><circle cx='15.4' cy='21.6' r='3.6'/><circle cx='13.7' cy='16.6' r='3.6'/></g><g transform='translate(36 36)'><circle cx='18' cy='13.5' r='3.6'/><circle cx='22.3' cy='16.6' r='3.6'/><circle cx='20.6' cy='21.6' r='3.6'/><circle cx='15.4' cy='21.6' r='3.6'/><circle cx='13.7' cy='16.6' r='3.6'/></g></g><g fill='#f6dfa6' fill-opacity='.75'><circle cx='18' cy='18' r='2.4'/><circle cx='54' cy='54' r='2.4'/></g></svg>"
)}")`;

const myHomeTheme: Record<ThemeTokenName, string> = {
  "--ui-font-family-display": "Cafe24Ssurround, var(--ui-font-family)",
  "--ui-lip": "3px",
  // 종이 위에 덧댄 천처럼 안쪽에 밝은 테를 두른다
  "--ui-button-gloss": "inset 0 0 0 2px rgba(255, 255, 255, 0.38)",
  "--ui-header-gap-compact": "96px",
  "--ui-header-gap": "120px",

  "--ui-color-primary": "var(--ui-palette-forest-700)",
  "--ui-color-primary-hover": "var(--ui-palette-forest-600)",
  "--ui-color-primary-active": "var(--ui-palette-forest-800)",
  "--ui-color-primary-bg": "var(--ui-palette-forest-50)",
  "--ui-color-primary-border": "var(--ui-palette-forest-200)",
  "--ui-color-primary-edge": "var(--ui-palette-forest-900)",
  "--ui-color-primary-line": "var(--ui-palette-forest-400)",
  "--ui-color-accent": "var(--ui-palette-rose-300)",
  "--ui-color-accent-hover": "var(--ui-palette-rose-400)",
  "--ui-color-accent-bg": "var(--ui-palette-rose-50)",
  "--ui-color-accent-soft": "var(--ui-palette-rose-200)",
  "--ui-color-accent-edge": "var(--ui-palette-rose-600)",
  "--ui-color-accent-text": "var(--ui-palette-rose-900)",
  "--ui-color-text": "var(--ui-palette-cocoa-900)",
  "--ui-color-text-secondary": "var(--ui-palette-cocoa-600)",
  "--ui-color-text-placeholder": "var(--ui-palette-cocoa-500)",
  "--ui-color-text-disabled": "var(--ui-palette-cocoa-400)",
  "--ui-color-bg-container": "var(--ui-palette-paper)",
  "--ui-color-bg-layout": "var(--ui-palette-powder-100)",
  "--ui-wallpaper": WALLPAPER,
  "--ui-color-bg-disabled": "var(--ui-palette-cocoa-100)",
  "--ui-color-bg-hover": "var(--ui-palette-cocoa-50)",
  "--ui-color-fill-alter": "var(--ui-palette-cocoa-50)",
  "--ui-color-border": "var(--ui-palette-cocoa-300)",
  "--ui-color-border-secondary": "var(--ui-palette-cocoa-200)",
  "--ui-color-frame": "var(--ui-palette-cocoa-600)",
  "--ui-color-nav-frame": "var(--ui-palette-cocoa-600)",
  "--ui-color-plate": "var(--ui-palette-cocoa-600)",
  "--ui-color-plate-edge": "var(--ui-palette-cocoa-700)",
  "--ui-color-logo": "var(--ui-palette-wood-100)",
  "--ui-color-logo-game": "var(--ui-palette-sun-200)",
  "--ui-color-logo-line": "var(--ui-palette-cocoa-700)",
  "--ui-color-pop": "var(--ui-palette-wood-100)",
  "--ui-color-pop-line": "var(--ui-palette-cocoa-600)",
  "--ui-color-pop-edge": "var(--ui-palette-cocoa-700)",
  "--ui-color-menu-home": "var(--ui-palette-rose-600)",
  "--ui-color-menu-walnut": "var(--ui-palette-cocoa-500)",
  "--ui-color-menu-free": "var(--ui-palette-honey-600)",
  "--ui-color-menu-tree": "var(--ui-palette-forest-600)",
  "--ui-color-menu-inventory": "var(--ui-palette-powder-600)",
  "--ui-color-menu-report": "var(--ui-palette-lavender-500)",
  "--ui-color-menu-admin": "var(--ui-palette-cocoa-600)",
  "--ui-color-mask": "rgba(45, 27, 20, 0.55)",
  "--ui-focus-ring": "0 0 0 4px rgba(123, 168, 96, 0.32)",
  "--ui-shadow-sm":
    "0 2px 0 rgba(89, 58, 44, 0.14), 0 6px 14px rgba(89, 58, 44, 0.08)",
  "--ui-shadow-md":
    "0 3px 0 rgba(89, 58, 44, 0.22), 0 10px 24px rgba(89, 58, 44, 0.16)",
  "--ui-shadow-lg":
    "0 5px 0 rgba(61, 38, 28, 0.3), 0 24px 56px rgba(61, 38, 28, 0.32)",
  "--ui-shadow-segmented": "0 2px 0 rgba(89, 58, 44, 0.18)",
};

// 이름은 서버가 주는 값(types/enums.ts SiteThemeType)과 같고, <html data-theme>에 그대로 쓴다
export const themes = {
  MYHOME: myHomeTheme,
  MAPLESTORY: mapleTheme,
} satisfies Record<string, Record<ThemeTokenName, string>>;
export type ThemeName = keyof typeof themes;
export const DEFAULT_THEME: ThemeName = "MYHOME";

// 브라우저 주소창 색(meta theme-color). 배경 그림 맨 위의 하늘색과 맞춘다
export const BROWSER_COLORS: Record<ThemeName, string> = {
  MYHOME: "#b5dcec",
  MAPLESTORY: "#69c7f4",
};

export const componentTokens = {
  "--ui-control-height": "40px",
  "--ui-control-padding-x": "var(--ui-space-3)",
  "--ui-button-padding-x": "var(--ui-space-4)",
  "--ui-icon-size-sm": "16px",
  "--ui-icon-size": "20px",
  "--ui-icon-size-lg": "24px",
  "--ui-content-max-width": "1280px",
  "--ui-page-gutter": "var(--ui-space-4)",
  "--ui-page-gap": "var(--ui-space-5)",
  "--ui-card-min-width": "280px",
  "--ui-filter-min-width": "144px",
  "--ui-material-column-width": "208px",
  "--ui-avatar-size": "40px",
  "--ui-cover-icon-size": "64px",
  "--ui-badge-size": "20px",
  "--ui-nav-item-size": "44px",
  "--ui-nav-padding": "var(--ui-space-1-5)",
  "--ui-nav-height":
    "calc(var(--ui-nav-item-size) + 2 * var(--ui-nav-padding) + 2 * var(--ui-border-width))",
  "--ui-nav-offset": "var(--ui-space-3)",
  "--ui-nav-space": "calc(var(--ui-nav-height) + 2 * var(--ui-nav-offset))",
  "--ui-nav-admin-space": "calc(var(--ui-nav-space) + var(--ui-space-2))",
  // AdSense 앵커 광고가 화면 위·아래를 차지한 높이. 앱(useAnchorAdOffset)이 <html>에 덮어쓴다
  "--ui-ad-anchor-top": "0px",
  "--ui-ad-anchor-bottom": "0px",
} as const;

export const designTokens = {
  ...primitiveTokens,
  ...semanticTokens,
  ...componentTokens,
  ...themes[DEFAULT_THEME],
} as const;

export type DesignTokenName = keyof typeof designTokens;

// CSS 변수는 미디어 쿼리 조건에 쓸 수 없어 같은 파일에서 상수로 제공한다.
export const breakpoints = {
  tablet: "768px",
  desktop: "1024px",
  wide: "1280px",
} as const;

const declare = (tokens: Readonly<Record<string, string>>) =>
  Object.entries(tokens)
    .map(([name, value]) => `${name}: ${value};`)
    .join("\n");

// :root에 모든 토큰(기본 테마 포함)을 두고, data-theme가 붙은 곳에서 그 테마의 값으로 덮어쓴다.
// <html>뿐 아니라 화면의 일부에도 붙일 수 있다(관리자 테마 설정의 미리보기, ThemeScope)
export const tokenRules = [
  `:root { ${declare(designTokens)} }`,
  ...Object.entries(themes).map(
    ([name, tokens]) => `[data-theme="${name}"] { ${declare(tokens)} }`
  ),
].join("\n");
