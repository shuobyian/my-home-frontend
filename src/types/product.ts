import { Category, CraftingCurrency, Tool } from "@/types/enums";

// 물품의 직속 재료
export interface ProductMaterial {
  // 서버가 준 재료에만 있다(엑셀·입력 폼에서 만든 재료에는 없다). 물품을 수정하면 바뀐다
  id?: number;
  name: string;
  // true: 최하위재료, false: 하위재료가 있는 재료
  basic: boolean;
  count: number;
}

// 제작 물품(레시피)
export interface Product {
  id: number;
  name: string;
  level: number;
  craftingPrice: number;
  // 제작비 단위. 없으면 골드(이전에 저장한 장바구니·엑셀 데이터)
  craftingCurrency?: CraftingCurrency;
  tool: Tool;
  category: Category;
  // 지금 게임에서 만들 수 있는지. 관리자가 기간이 끝난 이벤트 물품을 '제작 불가'로 바꾼다.
  // 없으면(이전 서버 응답·장바구니·엑셀 데이터) 제작 가능으로 본다
  craftable?: boolean;
  materials: ProductMaterial[];
}

// PATCH /product/craftable 본문. 제작 가능 여부만 바꾼다
export interface ProductCraftableRequest {
  id: number;
  craftable: boolean;
}

export interface ProductSearchParams {
  page: number;
  size: number;
  name?: string;
}

export type ProductCreateRequest = Omit<Product, "id">;

export type ProductUpdateRequest = Product;

// 서버는 id를 무시하고, 이미 있는 이름의 물품은 건너뛴다(추가만 한다)
export interface ProductBulkCreateRequest {
  products: ProductCreateRequest[];
}

export interface ProductDeleteRequest {
  ids: number[];
}
