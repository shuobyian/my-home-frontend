import { ROUTES } from "@/app/routes";
import { CartButton } from "@/components/cart/CartButton";
import { Guide } from "@/components/common/Guide";
import { BasicMaterialPriceForm } from "@/components/basicMaterial/BasicMaterialPriceForm";
import { parseBasicMaterialList } from "@/domain/basicMaterial";
import { trackEvent } from "@/lib/analytics";
import { readJSON, removeItem, STORAGE_KEY, writeJSON } from "@/lib/storage";
import { useBasicMaterialsQuery } from "@/queries/basicMaterial";
import { useState } from "react";
import { useNavigate } from "react-router";
import { BasicMaterial } from "@/types/basicMaterial";
import { Stack, Text, useToast } from "@/ui";

export function FreePage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { data, isFetchedAfterMount } = useBasicMaterialsQuery();
  const serverBasicMaterials = isFetchedAfterMount ? data : undefined;

  // 마지막으로 입력해 둔 시세가 있으면 그 값으로 시작한다(마운트 시 한 번 읽기).
  // 새 키에 없으면 이전 키(my-home-market)에 저장해 둔 값을 쓴다
  const [savedBasicMaterials] = useState(() =>
    parseBasicMaterialList(
      readJSON(STORAGE_KEY.BASIC_MATERIAL) ??
        readJSON(STORAGE_KEY.LEGACY_BASIC_MATERIAL)
    )
  );

  const onSubmit = (basicMaterials: BasicMaterial[]) => {
    // 새 키에 저장했을 때만 이전 키를 지운다(실패하면 다음에도 이전 값을 읽는다)
    if (writeJSON(STORAGE_KEY.BASIC_MATERIAL, basicMaterials)) {
      removeItem(STORAGE_KEY.LEGACY_BASIC_MATERIAL);
    }
    trackEvent("calculate_free");
    navigate(ROUTES.FREE_RESULT, { state: { basicMaterials } });
  };

  return (
    <Stack vertical gap='var(--ui-page-gap)'>
      <Guide
        npc='cat'
        title='시세 조작 모드는 직접 재료의 시세를 입력할 수 있는 모드입니다.'
        action={<CartButton scope='free' />}
        steps={
          <>
            <li>
              <Text strong>의뢰 시세 불러오기</Text>를 누르면 의뢰 시세를,{" "}
              <Text strong>실제 시세 불러오기</Text>를 누르면 유저 거래 실제
              시세를 불러옵니다(실제 시세가 없는 재료는 의뢰 시세).
            </li>
            <li>
              시세를 입력하고 <Text strong>결과 만들기</Text>를 누르면 계산된
              결과를 확인할 수 있습니다.
            </li>
          </>
        }
      />
      <BasicMaterialPriceForm
        serverBasicMaterials={serverBasicMaterials}
        loading={!isFetchedAfterMount}
        initialBasicMaterials={savedBasicMaterials}
        onBasicMaterialsAdded={(added) =>
          toast.success(`새 재료 ${added.length}개를 시세에 추가했습니다.`)
        }
        submitText='결과 만들기'
        onSubmit={onSubmit}
      />
    </Stack>
  );
}
