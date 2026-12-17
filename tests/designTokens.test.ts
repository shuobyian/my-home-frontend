import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { SiteThemeType } from "@/types/enums";
import {
  BROWSER_COLORS,
  componentTokens,
  DEFAULT_THEME,
  designTokens,
  primitiveTokens,
  semanticTokens,
  ThemeName,
  themes,
} from "@/ui/tokens";

type Tokens = Readonly<Record<string, string>>;

const themeNames = Object.keys(themes) as ThemeName[];
// 그 테마일 때 화면에 적용되는 모든 값
const tokensOf = (theme: ThemeName): Tokens => ({
  ...designTokens,
  ...themes[theme],
});

function references(value: string): string[] {
  return Array.from(
    value.matchAll(/var\(\s*(--ui-[\w-]+)/g),
    ([, name]) => name
  );
}

function resolveToken(
  tokens: Tokens,
  name: string,
  path: string[] = []
): string {
  if (path.includes(name)) {
    throw new Error(`토큰 순환 참조: ${[...path, name].join(" → ")}`);
  }
  const value = tokens[name];
  if (value === undefined) throw new Error(`선언되지 않은 토큰: ${name}`);
  return value.replace(/var\(\s*(--ui-[\w-]+)\s*\)/g, (_, reference: string) =>
    resolveToken(tokens, reference, [...path, name])
  );
}

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) ? [path] : [];
  });
}

function luminance(hex: string): number {
  if (!/^#[\da-f]{6}$/i.test(hex)) {
    throw new Error(`대비 계산에는 6자리 HEX 색상이 필요합니다: ${hex}`);
  }
  const [red, green, blue] = [1, 3, 5].map((offset) => {
    const channel = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(
  tokens: Tokens,
  foreground: string,
  background: string
): number {
  const first = luminance(resolveToken(tokens, foreground));
  const second = luminance(resolveToken(tokens, background));
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

const surfaces = [
  "--ui-color-bg-container",
  "--ui-color-bg-layout",
  "--ui-color-fill-alter",
  "--ui-color-primary-bg",
  "--ui-color-bg-hover",
];

const textContrastPairs = [
  ...["--ui-color-text", "--ui-color-text-secondary"].flatMap((foreground) =>
    surfaces.map((background) => [foreground, background])
  ),
  ["--ui-color-text-placeholder", "--ui-color-bg-container"],
  // 전체 바탕에 바로 놓이는 상태 글자와 링크
  ["--ui-color-danger", "--ui-color-bg-layout"],
  ["--ui-color-primary", "--ui-color-bg-layout"],
  ["--ui-color-success", "--ui-color-bg-layout"],
  // 강조색(담기 버튼, 현재 메뉴, 금액)
  ...[
    "--ui-color-accent",
    "--ui-color-accent-hover",
    "--ui-color-accent-soft",
    "--ui-color-accent-bg",
  ].map((background) => ["--ui-color-accent-text", background]),
  ["--ui-color-text-secondary", "--ui-color-accent-bg"],
  ["--ui-color-danger", "--ui-color-accent-bg"],
  ["--ui-color-success", "--ui-color-accent-bg"],
  ...[
    ["--ui-color-primary", "--ui-color-primary-bg"],
    ["--ui-color-primary-hover", "--ui-color-primary-bg"],
    ["--ui-color-primary-active", "--ui-color-primary-bg"],
    ["--ui-color-success", "--ui-color-success-bg"],
    ["--ui-color-warning", "--ui-color-warning-bg"],
    ["--ui-color-danger", "--ui-color-error-bg"],
    ["--ui-color-info", "--ui-color-info-bg"],
  ].flatMap(([foreground, background]) => [
    [foreground, background],
    [foreground, "--ui-color-bg-container"],
  ]),
  ...[
    "--ui-color-primary",
    "--ui-color-primary-hover",
    "--ui-color-primary-active",
    "--ui-color-danger",
    "--ui-color-danger-hover",
    "--ui-color-plate",
  ].map((background) => ["--ui-color-text-inverse", background]),
  // 테를 두른 제목과 이름은 테와의 대비로 읽힌다
  ["--ui-color-logo", "--ui-color-logo-line"],
  ["--ui-color-logo-game", "--ui-color-logo-line"],
];

// 메뉴 아이콘 칸. 흰 아이콘과의 대비(글자가 아니라 3:1)
const menuColors = Object.keys(themes[DEFAULT_THEME]).filter((name) =>
  name.startsWith("--ui-color-menu-")
);

describe("디자인 토큰", () => {
  test("계층 사이에 같은 이름을 중복 선언하지 않는다", () => {
    const names = [
      ...Object.keys(primitiveTokens),
      ...Object.keys(semanticTokens),
      ...Object.keys(componentTokens),
      ...Object.keys(themes[DEFAULT_THEME]),
    ];
    expect(new Set(names).size).toBe(names.length);
  });

  test("테마는 서버에서 고를 수 있는 값과 같고, 모든 테마가 같은 토큰을 정한다", () => {
    expect(themeNames.sort()).toEqual(Object.values(SiteThemeType).sort());
    const names = Object.keys(themes[DEFAULT_THEME]).sort();
    for (const theme of themeNames) {
      expect(Object.keys(themes[theme]).sort(), `${theme}`).toEqual(names);
    }
  });

  test("화면과 공용 컴포넌트가 선언된 디자인 토큰만 참조한다", () => {
    const files = sourceFiles(resolve("src"));
    for (const file of files) {
      for (const name of references(readFileSync(file, "utf8"))) {
        expect(designTokens, `${file} → ${name}`).toHaveProperty(name);
      }
    }
  });

  // JS보다 먼저 보이는 첫 화면이 테마와 다른 색으로 번쩍이지 않게 한다
  test("index.html과 manifest의 색이 테마와 같다", () => {
    const html = readFileSync(resolve("index.html"), "utf8");
    const background = (theme: ThemeName) =>
      `background: ${resolveToken(tokensOf(theme), "--ui-color-bg-layout")};`;
    const rule = (selector: string) =>
      html.match(new RegExp(`\\n\\s*${selector} \\{([^}]*)\\}`))?.[1];

    expect(rule("body")).toContain(background(DEFAULT_THEME));
    expect(html).toContain(
      `<meta name="theme-color" content="${BROWSER_COLORS[DEFAULT_THEME]}" />`
    );
    for (const theme of themeNames.filter((name) => name !== DEFAULT_THEME)) {
      expect(rule(`\\[data-theme="${theme}"\\] body`), `${theme}`).toContain(
        background(theme)
      );
      expect(html).toContain(`"${BROWSER_COLORS[theme]}"`);
    }

    const manifest = JSON.parse(
      readFileSync(resolve("public/manifest.json"), "utf8")
    );
    expect(manifest.theme_color).toBe(BROWSER_COLORS[DEFAULT_THEME]);
    expect(background(DEFAULT_THEME)).toContain(manifest.background_color);
  });

  describe.each(themeNames)("%s 테마", (theme) => {
    const tokens = tokensOf(theme);

    test("토큰의 참조가 모두 선언되어 있고 순환하지 않는다", () => {
      for (const [name, value] of Object.entries(tokens)) {
        for (const reference of references(value)) {
          expect(tokens, `${name} → ${reference}`).toHaveProperty(reference);
        }
        expect(() => resolveToken(tokens, name)).not.toThrow();
      }
    });

    test.each(textContrastPairs)(
      "%s 글자와 %s 배경은 일반 글자 대비 4.5:1을 충족한다",
      (foreground, background) => {
        expect(contrast(tokens, foreground, background)).toBeGreaterThanOrEqual(
          4.5
        );
      }
    );

    test.each(menuColors)("%s 메뉴 칸은 흰 아이콘과 3:1을 충족한다", (name) => {
      expect(
        contrast(tokens, "--ui-color-text-inverse", name)
      ).toBeGreaterThanOrEqual(3);
    });
  });
});
