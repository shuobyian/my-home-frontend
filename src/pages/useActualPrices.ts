import { toActualPrices } from "@/domain/basicMaterial";
import { useBasicMaterialsQuery } from "@/queries/basicMaterial";
import { useMemo } from "react";

// 재료 이름별 실제 시세(개당 골드). 기초 재료 표의 '실제 시세' 열에 쓴다.
// 받지 못했으면 undefined라 표가 그 열 없이 그대로 보인다.
// 덧붙이는 정보라서 실패해도 화면을 오류 화면으로 바꾸지 않는다.
export function useActualPrices() {
  const { data } = useBasicMaterialsQuery({ throwOnError: false });
  return useMemo(() => (data ? toActualPrices(data) : undefined), [data]);
}
