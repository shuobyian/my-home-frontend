import { Category, CraftingCurrency, Tool } from "@/types/enums";
import { BasicMaterial } from "@/types/basicMaterial";
import { Product } from "@/types/product";

// 기초 재료와 그 가격(시세 × 개수)
export interface MaterialCost {
  name: string;
  count: number;
  price: number;
}

// 서버가 기초 재료까지 펼쳐 시세를 적용한 계산 결과
export interface Result {
  id: number;
  createdAt: string;
  product: Product;
  name: string;
  level: number;
  // 물품의 tool·category·craftable을 복사한 값
  tool: Tool;
  category: Category;
  // 지금 게임에서 만들 수 있는지. 없으면(이전 서버 응답·저장된 결과) 제작 가능으로 본다
  craftable?: boolean;
  // 제작 개수만큼의 제작비. 단위는 craftingCurrency(없으면 골드)
  craftingPrice: number;
  craftingCurrency?: CraftingCurrency;
  materials: MaterialCost[];
  totalPrice: number;
}

// 저장된 결과 행 그대로(POST /result 응답). 재료 이름·개수·가격은 쉼표로 이은 문자열이다
export interface ResultRow {
  id: number;
  createdAt: string;
  updatedAt: string | null;
  product_id: number;
  names: string;
  counts: string;
  prices: string;
  totalPrice: number;
}

// page·size를 보내지 않으므로 서버는 조건에 맞는 결과를 모두 돌려준다
export interface ResultSearchParams {
  name?: string;
  // 시리즈 이름(물품명에 들어 있는 말). 물품명 검색과 따로 거른다
  series?: string;
  tool?: Tool;
  category?: Category;
}

export interface CalculatorRequest {
  basicMaterials: BasicMaterial[];
}

export interface CalculatorResponse {
  results: Result[];
}
