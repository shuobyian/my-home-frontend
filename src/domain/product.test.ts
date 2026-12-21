import { canToggleCraftable, isCraftable } from "@/domain/product";
import { CategoryType } from "@/types/enums";

describe("isCraftable", () => {
  it("값이 없으면 제작 가능으로 본다", () => {
    expect(isCraftable({})).toBe(true);
    expect(isCraftable({ craftable: true })).toBe(true);
    expect(isCraftable({ craftable: false })).toBe(false);
  });
});

describe("canToggleCraftable", () => {
  it("이벤트 물품만 제작 가능 여부를 바꿀 수 있다", () => {
    expect(canToggleCraftable({ category: CategoryType.EVENT })).toBe(true);
    expect(canToggleCraftable({ category: CategoryType.NORMAL })).toBe(false);
  });
});
