import { BasicMaterialGroup } from "@/types/enums";

// 재료 시세
export interface BasicMaterial {
  id: number;
  name: string;
  // 의뢰 게시판 기준 가격(골드). 계산에 쓴다
  price: number;
  // 유저 거래 실제 시세(골드). 참고용이라 계산에 쓰지 않고, 모르면 null이다.
  // 시세 조작 모드에 저장해 둔 시세에는 없다
  actualPrice?: number | null;
  // 서버는 늘 보낸다. 분류가 생기기 전에 브라우저에 저장해 둔 시세(시세 조작 모드)에는 없다
  group?: BasicMaterialGroup;
}

// PUT /basic-material 항목. id가 있으면 그 시세의 바꿀 필드만 보내고, 없으면 새 시세다(name·price 필수, group은 없으면 기타).
// 서버에 없는 id는 400으로 거절된다.
export interface BasicMaterialUpdateItem {
  id?: number;
  name?: string;
  price?: number;
  // null이면 비운다
  actualPrice?: number | null;
  group?: BasicMaterialGroup;
}

// 물품을 저장하기 전에 함께 추가할 새 시세
export interface NewBasicMaterial {
  name: string;
  price: number;
}

export interface BasicMaterialDeleteRequest {
  ids: number[];
}

// 실제로 지운 id(오름차순). 서버에 없는 id는 무시한다
export interface BasicMaterialDeleteResponse {
  deletedIds: number[];
}
