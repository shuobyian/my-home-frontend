import { scrollParentToTop } from "@/lib/scroll";

describe("scrollParentToTop", () => {
  it("가장 가까운 스크롤 조상만 맨 위로 올린다", () => {
    const outer = document.createElement("div");
    outer.style.overflowY = "auto";
    const inner = document.createElement("div");
    inner.style.overflowY = "auto";
    const plain = document.createElement("div");
    const target = document.createElement("div");
    outer.append(inner);
    inner.append(plain);
    plain.append(target);
    outer.scrollTop = 30;
    inner.scrollTop = 50;

    scrollParentToTop(target);

    expect(inner.scrollTop).toBe(0);
    expect(outer.scrollTop).toBe(30);
  });

  it("요소가 없거나 스크롤 조상이 없어도 오류 없이 지나간다", () => {
    expect(() => scrollParentToTop(null)).not.toThrow();
    expect(() =>
      scrollParentToTop(document.createElement("div"))
    ).not.toThrow();
  });
});
