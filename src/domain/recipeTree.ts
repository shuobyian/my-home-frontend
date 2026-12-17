import { Product } from "@/types/product";

// 레시피 트리의 한 칸. 하위재료 O는 같은 이름의 물품을 가리킨다(서버 계산 규칙).
// product: 펼칠 수 있는 물품, basic: 기초 재료(잎), missing: 이름에 맞는 물품이 없음,
// cycle: 위쪽 경로에 이미 있는 물품이라 더 펼치지 않음
export interface RecipeNode {
  name: string;
  kind: "product" | "basic" | "missing" | "cycle";
  // 부모 물품 1개를 만드는 데 드는 개수
  count: number;
  // 최상위 물품 1개를 만드는 데 드는 개수(위쪽 개수를 모두 곱한 값)
  total: number;
  // 최상위 물품부터 이 칸까지의 물품 이름
  path: readonly string[];
}

export const indexProducts = (products: readonly Product[]) =>
  new Map(products.map((product) => [product.name, product]));

// 다른 물품의 하위재료로 쓰이지 않는 물품(물품 순서 그대로)
export function findRootProducts(products: readonly Product[]) {
  const used = new Set(
    products.flatMap(({ name, materials }) =>
      materials.filter((m) => !m.basic && m.name !== name).map((m) => m.name)
    )
  );
  return products.filter(({ name }) => !used.has(name));
}

export const rootNode = (product: Product): RecipeNode => ({
  name: product.name,
  kind: "product",
  count: 1,
  total: 1,
  path: [product.name],
});

// 펼칠 때 바로 아래 칸만 만든다. 전체를 미리 펼치면 깊은 레시피에서 칸 수가 크게 늘어난다
export function childNodes(
  node: RecipeNode,
  index: ReadonlyMap<string, Product>
): RecipeNode[] {
  if (node.kind !== "product") return [];
  return (index.get(node.name)?.materials ?? []).map(
    ({ name, basic, count }) => ({
      name,
      kind: basic
        ? "basic"
        : node.path.includes(name)
          ? "cycle"
          : index.has(name)
            ? "product"
            : "missing",
      count,
      total: node.total * count,
      path: [...node.path, name],
    })
  );
}
