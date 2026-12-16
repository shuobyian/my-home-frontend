import { client } from "@/apis/client";
import { ENDPOINTS } from "@/apis/endpoints";
import {
  BasicMaterial,
  BasicMaterialDeleteRequest,
  BasicMaterialDeleteResponse,
  BasicMaterialUpdateItem,
} from "@/types/basicMaterial";

export async function fetchBasicMaterials() {
  const { data } = await client.get<BasicMaterial[]>(ENDPOINTS.BASIC_MATERIAL);
  return data;
}

// 시세를 고치고 새 시세를 추가한다 (관리자). 응답은 요청 순서의 저장된 시세다.
// 서버는 이름 변경을 그 재료를 쓰는 물품 레시피에 전파하고 결과를 다시 계산한다.
export async function updateBasicMaterials(body: BasicMaterialUpdateItem[]) {
  const { data } = await client.put<BasicMaterial[]>(
    ENDPOINTS.BASIC_MATERIAL,
    body
  );
  return data;
}

// 쓰는 물품이 없는 시세만 지울 수 있다 (관리자). 하나라도 쓰이면 아무것도 지우지 않고 400이다.
export async function deleteBasicMaterials(body: BasicMaterialDeleteRequest) {
  const { data } = await client.delete<BasicMaterialDeleteResponse>(
    ENDPOINTS.BASIC_MATERIAL,
    {
      data: body,
    }
  );
  return data;
}
