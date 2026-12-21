import {
  formatCraftingPrice,
  getTotalCost,
  groupBySameMaterials,
  isResult,
  MUNG_UNIT,
  mungRemainder,
  parseResultList,
  requiresAffinity,
  toMung,
} from "@/domain/result";
import { CraftingCurrencyType, ToolType } from "@/types/enums";
import { createProduct, createResult } from "@/test/fixtures";

describe("isResult", () => {
  it("합산에 필요한 필드를 갖춘 결과면 true", () => {
    expect(isResult(createResult())).toBe(true);
  });

  it.each([
    null,
    [],
    { id: "1", name: "x", materials: [] },
    { id: 1, name: "x", materials: [{ name: "원목", count: "1", price: 1 }] },
  ])("형태가 맞지 않으면(%p) false", (value) => {
    expect(isResult(value)).toBe(false);
  });
});

describe("parseResultList", () => {
  it("결과 배열이면 그대로 반환한다", () => {
    const list = [createResult({ id: 1 }), createResult({ id: 2 })];
    expect(parseResultList(list)).toBe(list);
  });

  it("배열이 아니거나 하나라도 형태가 맞지 않으면 undefined", () => {
    expect(parseResultList(undefined)).toBeUndefined();
    expect(parseResultList({})).toBeUndefined();
    expect(parseResultList([createResult(), { id: 2 }])).toBeUndefined();
  });
});

describe("toMung", () => {
  it.each([
    [0, 0],
    [98, 0],
    [MUNG_UNIT, 1],
    [250, 2],
  ])("%p개 → %p뭉", (count, mung) => {
    expect(toMung(count)).toBe(mung);
  });
});

describe("mungRemainder", () => {
  it.each([
    [0, 0],
    [98, 98],
    [MUNG_UNIT, 0],
    [MUNG_UNIT * 2, 0],
    [145, 46],
    [315.5, 18.5],
  ])("%p개 → 낱개 %p개", (count, expected) => {
    expect(mungRemainder(count)).toBe(expected);
  });
});

describe("getTotalCost", () => {
  it("재료비와 제작비를 더한다", () => {
    expect(
      getTotalCost(createResult({ totalPrice: 5300, craftingPrice: 100 }))
    ).toBe(5400);
  });

  it("젬 제작비는 골드 합계에 더하지 않는다", () => {
    expect(
      getTotalCost(
        createResult({
          totalPrice: 5300,
          craftingPrice: 1,
          craftingCurrency: CraftingCurrencyType.GEM,
        })
      )
    ).toBe(5300);
  });
});

describe("formatCraftingPrice", () => {
  it("단위를 붙인다(없으면 골드)", () => {
    expect(formatCraftingPrice({ craftingPrice: 1200 })).toBe("1,200골드");
    expect(
      formatCraftingPrice({
        craftingPrice: 2,
        craftingCurrency: CraftingCurrencyType.GEM,
      })
    ).toBe("2젬");
  });
});

describe("requiresAffinity", () => {
  it("미미 화덕 물품이면 true", () => {
    expect(requiresAffinity(createResult({ tool: ToolType.MIMI }))).toBe(true);
    expect(requiresAffinity(createResult({ tool: ToolType.WOOD }))).toBe(false);
  });

  it("이름에 '미미'가 있어도 도구가 다르면 false(이전에는 이름으로 판정)", () => {
    expect(
      requiresAffinity(
        createResult({ name: "미미 인형", tool: ToolType.SEWING_MACHINE })
      )
    ).toBe(false);
  });
});

describe("groupBySameMaterials", () => {
  const withMaterials = (
    id: number,
    materials: { name: string; basic: boolean; count: number }[],
    name = `토피어리 ${id}`
  ) =>
    createResult({
      id,
      name,
      product: createProduct({ id, name, materials }),
    });

  it("직속 재료 구성이 같으면 순서와 상관없이 처음 나온 자리에 묶는다", () => {
    const a = withMaterials(1, [
      { name: "양가죽", basic: true, count: 3 },
      { name: "묘목", basic: true, count: 3 },
    ]);
    const b = withMaterials(2, [{ name: "버터", basic: false, count: 7 }]);
    const c = withMaterials(3, [
      { name: "묘목", basic: true, count: 3 },
      { name: "양가죽", basic: true, count: 3 },
    ]);

    expect(groupBySameMaterials([a, b, c])).toEqual([[a, c], [b]]);
  });

  it("개수나 기초 여부가 하나라도 다르면 따로 둔다", () => {
    const a = withMaterials(1, [{ name: "꿀", basic: true, count: 7 }]);
    const b = withMaterials(2, [{ name: "꿀", basic: true, count: 5 }]);
    const c = withMaterials(3, [{ name: "꿀", basic: false, count: 7 }]);

    expect(groupBySameMaterials([a, b, c])).toEqual([[a], [b], [c]]);
  });

  it("재료가 없는 물품끼리는 묶지 않는다", () => {
    const a = withMaterials(1, []);
    const b = withMaterials(2, []);

    expect(groupBySameMaterials([a, b])).toEqual([[a], [b]]);
  });

  it("이름에 '토피어리'가 없으면 재료가 같아도 묶지 않는다", () => {
    const wheat = [{ name: "밀", basic: true, count: 1 }];
    const straw = withMaterials(1, wheat, "밀짚끈");
    const bread = withMaterials(2, wheat, "빵");

    expect(groupBySameMaterials([straw, bread])).toEqual([[straw], [bread]]);
  });
});
