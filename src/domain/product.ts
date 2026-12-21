import { CategoryType } from "@/types/enums";
import { Product } from "@/types/product";

// 제작 가능 여부. 값이 없으면(이전 데이터) 제작 가능으로 본다
export function isCraftable({ craftable }: Pick<Product, "craftable">) {
  return craftable ?? true;
}

// 관리자가 제작 가능 여부를 바꿀 수 있는 물품. 기간이 끝나는 이벤트 물품만 바꾼다
export function canToggleCraftable({ category }: Pick<Product, "category">) {
  return category === CategoryType.EVENT;
}
