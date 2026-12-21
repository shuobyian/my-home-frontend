import { formatGem, formatGold } from "@/lib/format";
import { CraftingCurrencyType, ToolType } from "@/types/enums";
import { MaterialCost, Result } from "@/types/result";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isMaterialCost(value: unknown): value is MaterialCost {
  return (
    isRecord(value) &&
    typeof value.name === "string" &&
    typeof value.count === "number" &&
    typeof value.price === "number"
  );
}

// 저장된 결과가 화면과 합산에 필요한 필드를 갖췄는지 검사한다
export function isResult(value: unknown): value is Result {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    Array.isArray(value.materials) &&
    value.materials.every(isMaterialCost)
  );
}

// 저장된 결과 목록을 복원한다. 형태가 맞지 않으면 undefined.
export function parseResultList(value: unknown): Result[] | undefined {
  return Array.isArray(value) && value.every(isResult) ? value : undefined;
}

// 기초 재료 99개를 1뭉으로 센다(게임 내 묶음 단위, 프론트 전용 규칙)
export const MUNG_UNIT = 99;

// 뭉 단위 개수. 1뭉 미만이면 0
export function toMung(count: number) {
  return Math.floor(count / MUNG_UNIT);
}

// 뭉으로 묶고 남는 낱개 수(0 이상 MUNG_UNIT 미만)
export function mungRemainder(count: number) {
  return count % MUNG_UNIT;
}

// 제작비를 젬으로 내는 물품
export function isGemCrafting({
  craftingCurrency,
}: Pick<Result, "craftingCurrency">) {
  return craftingCurrency === CraftingCurrencyType.GEM;
}

// 제작에 드는 골드(재료비 + 골드 제작비). 젬 제작비는 더하지 않는다
export function getTotalCost(result: Result) {
  return result.totalPrice + (isGemCrafting(result) ? 0 : result.craftingPrice);
}

// 제작비를 단위와 함께 쓴다(예: 1젬, 1,200골드)
export function formatCraftingPrice({
  craftingPrice,
  craftingCurrency,
}: Pick<Result, "craftingPrice" | "craftingCurrency">) {
  return isGemCrafting({ craftingCurrency })
    ? formatGem(craftingPrice)
    : formatGold(craftingPrice);
}

// 미미 화덕으로 만드는 물품은 레벨 대신 미미 호감도가 필요하다
export function requiresAffinity(result: Result) {
  return result.tool === ToolType.MIMI;
}

// 물품의 직속 재료 구성을 비교하는 열쇠. 재료 순서는 따지지 않고 이름·기초 여부·개수가 모두 같아야 같다
function materialKey({ product }: Result) {
  return product.materials
    .map(({ name, basic, count }) =>
      JSON.stringify([name.trim(), basic, count])
    )
    .sort()
    .join("|");
}

// 같은 재료끼리 묶는 물품 이름에 들어 있는 말. 알파벳·숫자 토피어리처럼 글자만 다른 물품만 묶고,
// 그 밖의 물품은 재료가 우연히 같아도(밀짚끈·빵 등) 따로 둔다
const GROUPED_NAME_KEYWORD = "토피어리";

// 이름에 '토피어리'가 들어 있고 직속 재료 구성이 같은 결과끼리 묶는다(카드 하나에 사진을 넘겨 보여 주려고).
// 묶음 순서와 묶음 안 순서는 처음 나온 순서를 따른다. 재료가 없는 물품은 묶지 않는다
export function groupBySameMaterials(results: readonly Result[]): Result[][] {
  const groups: Result[][] = [];
  const groupByKey = new Map<string, Result[]>();

  results.forEach((result) => {
    const groupable =
      result.name.includes(GROUPED_NAME_KEYWORD) &&
      result.product.materials.length > 0;
    const key = groupable ? materialKey(result) : "";
    const group = key ? groupByKey.get(key) : undefined;
    if (group) {
      group.push(result);
      return;
    }
    const created = [result];
    groups.push(created);
    if (key) groupByKey.set(key, created);
  });

  return groups;
}
