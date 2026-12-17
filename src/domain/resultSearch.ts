import { matchesSearch } from "@/domain/hangul";
import { Category, CategoryType, Tool, ToolType } from "@/types/enums";
import { Product } from "@/types/product";

// 시리즈 필터. value는 물품명에 들어 있는 말이고(서버가 이 말이 들어간 물품을 거른다), label은 화면에 보이는 이름이다
export const SERIES_OPTIONS = [
  { value: "가드닝", label: "가드닝" },
  { value: "노블레스", label: "노블레스 (Lv.45~)" },
  { value: "화이트엔젤", label: "화이트엔젤 (Lv.66~)" },
  { value: "별빛 숲속", label: "별빛 숲속 (Lv.78~)" },
  { value: "꿈속의 유니콘", label: "꿈속의 유니콘 (Lv.86~)" },
  { value: "힐링 스파", label: "힐링 스파 (Lv.91~)" },
  { value: "포포레스랜드", label: "포포레스랜드 (Lv.100~)" },
  { value: "앰플", label: "앰플" },
  { value: "미미", label: "미미" },
] as const;

const SERIES: string[] = SERIES_OPTIONS.map(({ value }) => value);

// 홈 결과 검색 조건. URL 쿼리(?name=&series=&tool=&category=)와 서로 변환한다.
export interface ResultSearchState {
  name: string;
  series?: string;
  tool?: Tool;
  category?: Category;
}

const TOOLS: string[] = Object.values(ToolType);
const CATEGORIES: string[] = Object.values(CategoryType);

const isTool = (value: string | null): value is Tool =>
  value !== null && TOOLS.includes(value);
const isCategory = (value: string | null): value is Category =>
  value !== null && CATEGORIES.includes(value);

// 주소에 섞인 제어 문자를 지운다
// eslint-disable-next-line no-control-regex -- 제어 문자를 찾기 위한 정규식
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/g;
const stripControlChars = (value: string) => value.replace(CONTROL_CHARS, "");

// 잘못된 값(없는 도구, 제어 문자 등)은 무시한다
export function parseResultSearch(params: URLSearchParams): ResultSearchState {
  const tool = params.get("tool");
  const category = params.get("category");
  const series = params.get("series");

  return {
    name: stripControlChars(params.get("name") ?? "").trim(),
    series: series !== null && SERIES.includes(series) ? series : undefined,
    tool: isTool(tool) ? tool : undefined,
    category: isCategory(category) ? category : undefined,
  };
}

// 기본값(빈 이름, 전체)은 URL에 쓰지 않는다
export function toResultSearchParams(
  search: ResultSearchState
): URLSearchParams {
  const params = new URLSearchParams();
  const name = search.name.trim();
  if (name) params.set("name", name);
  if (search.series) params.set("series", search.series);
  if (search.tool) params.set("tool", search.tool);
  if (search.category) params.set("category", search.category);
  return params;
}

// 서버의 결과 검색(GET /result)과 같은 규칙으로 물품을 거른다(레시피 트리처럼 전체 물품을 이미 받은 화면용).
// 이름은 부분·초성 검색, 시리즈는 이름에 그 말이 들어 있는지, 도구·카테고리는 같은지 본다
export function matchesResultSearch(
  { name, tool, category }: Pick<Product, "name" | "tool" | "category">,
  search: ResultSearchState
) {
  return (
    matchesSearch(name, search.name) &&
    (!search.series || name.includes(search.series)) &&
    (!search.tool || tool === search.tool) &&
    (!search.category || category === search.category)
  );
}
