import {
  childNodes,
  findRootProducts,
  indexProducts,
  rootNode,
} from "@/domain/recipeTree";
import { createProduct } from "@/test/fixtures";

// 의자 ← 판자 ×3 ← 원목 ×2, 의자는 없는물품도 쓴다. 고리 ↔ 사슬은 서로를 쓴다
const products = [
  createProduct({
    id: 1,
    name: "의자",
    materials: [
      { name: "판자", basic: false, count: 3 },
      { name: "천", basic: true, count: 1 },
      { name: "없는물품", basic: false, count: 1 },
    ],
  }),
  createProduct({
    id: 2,
    name: "판자",
    materials: [{ name: "원목", basic: true, count: 2 }],
  }),
  createProduct({
    id: 3,
    name: "고리",
    materials: [{ name: "사슬", basic: false, count: 1 }],
  }),
  createProduct({
    id: 4,
    name: "사슬",
    materials: [{ name: "고리", basic: false, count: 1 }],
  }),
];
const index = indexProducts(products);

describe("findRootProducts", () => {
  it("다른 물품의 하위재료로 쓰이지 않는 물품만 고른다(서로 쓰는 물품은 빠진다)", () => {
    expect(findRootProducts(products).map(({ name }) => name)).toEqual([
      "의자",
    ]);
  });
});

describe("childNodes", () => {
  it("직속 재료를 종류와 누적 개수로 만든다", () => {
    const [plank, cloth, missing] = childNodes(rootNode(products[0]), index);
    expect(plank).toMatchObject({ kind: "product", count: 3, total: 3 });
    expect(cloth).toMatchObject({ kind: "basic", total: 1 });
    expect(missing).toMatchObject({ kind: "missing" });
    expect(childNodes(plank, index)).toEqual([
      {
        name: "원목",
        kind: "basic",
        count: 2,
        total: 6,
        path: ["의자", "판자", "원목"],
      },
    ]);
  });

  it("위쪽 경로에 있는 물품이 다시 나오면 순환으로 멈춘다", () => {
    const [chain] = childNodes(rootNode(products[2]), index);
    const [ring] = childNodes(chain, index);
    expect(ring.kind).toBe("cycle");
    expect(childNodes(ring, index)).toEqual([]);
  });
});
