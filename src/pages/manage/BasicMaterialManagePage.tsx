import { getErrorMessage } from "@/apis/errors";
import { CatalogStatusBanner } from "@/components/catalog/CatalogStatusBanner";
import { AddBasicMaterialModal } from "@/components/basicMaterial/AddBasicMaterialModal";
import { BasicMaterialEditor } from "@/components/basicMaterial/BasicMaterialEditor";
import { BasicMaterialRowDiff } from "@/domain/basicMaterial";
import { formatNumber } from "@/lib/format";
import { useCatalogCheckQuery } from "@/queries/catalog";
import {
  useDeleteBasicMaterialsMutation,
  useBasicMaterialsQuery,
  useUpdateBasicMaterialsMutation,
} from "@/queries/basicMaterial";
import { useMemo, useState } from "react";
import { BasicMaterial, BasicMaterialUpdateItem } from "@/types/basicMaterial";
import { Paragraph, Stack, Text, Title, useDialogs, useToast } from "@/ui";

export function BasicMaterialManagePage() {
  const toast = useToast();
  const dialogs = useDialogs();

  // 캐시에 남은 오래된 시세로 채우면 저장 시 최신 시세를 덮어쓰므로 새로 받은 값만 쓴다
  const basicMaterialsQuery = useBasicMaterialsQuery();
  const basicMaterials = basicMaterialsQuery.isFetchedAfterMount
    ? basicMaterialsQuery.data
    : undefined;
  // 시세마다 쓰는 물품(사용처를 알아야 삭제·이름 변경 안내를 할 수 있다)
  const checkQuery = useCatalogCheckQuery();
  const { data: check } = checkQuery;
  const usage = useMemo(
    () => check && new Map(check.basicMaterials.map((m) => [m.name, m.usedBy])),
    [check]
  );
  const updateBasicMaterials = useUpdateBasicMaterialsMutation();
  const deleteBasicMaterials = useDeleteBasicMaterialsMutation();

  // 저장이 끝나면 편집기를 다시 마운트해 서버 값으로 채운다
  const [editorKey, setEditorKey] = useState(0);
  const [saving, setSaving] = useState(false);
  const [adding, setAdding] = useState(false);

  const save = async (changes: BasicMaterialUpdateItem[]) => {
    setSaving(true);
    try {
      await updateBasicMaterials.mutateAsync(changes);
      // 새 시세의 id와 서버가 다듬은 이름을 받은 뒤 다시 채운다
      await basicMaterialsQuery.refetch();
      setEditorKey((key) => key + 1);
      toast.success("저장했습니다. 결과도 다시 계산했습니다.");
    } catch (error) {
      dialogs.alert({
        status: "error",
        title: "저장하지 못했습니다",
        content: getErrorMessage(error),
      });
    } finally {
      setSaving(false);
    }
  };

  // 이름을 바꾸면 그 재료를 쓰는 물품 레시피도 바뀌므로 사용처가 있으면 확인을 받는다
  const submit = (
    changes: BasicMaterialUpdateItem[],
    renames: BasicMaterialRowDiff["renames"]
  ) => {
    const affected = renames.filter(
      ({ from }) => !usage || (usage.get(from)?.length ?? 0) > 0
    );
    if (affected.length === 0) {
      void save(changes);
      return;
    }
    dialogs.confirm({
      title: "이름을 바꾸시겠습니까?",
      width: 520,
      content: (
        <Stack vertical>
          {affected.map(({ from, to }) => {
            const products = usage?.get(from);
            return (
              <Text key={from}>
                {products
                  ? `'${from}' → '${to}': 이 재료를 쓰는 물품 ${formatNumber(products.length)}개(${products.join(", ")})의 레시피도 함께 바뀝니다.`
                  : `'${from}' → '${to}': 이 재료를 쓰는 물품 레시피도 함께 바뀝니다.`}
              </Text>
            );
          })}
        </Stack>
      ),
      okText: "저장",
      cancelText: "취소",
      onOk: () => save(changes),
    });
  };

  // 새 시세는 모달에서 바로 저장한다. 편집 중인 입력값은 그대로 두고 편집기가 새 시세를 덧붙인다
  const addBasicMaterial = async (basicMaterial: BasicMaterialUpdateItem) => {
    try {
      await updateBasicMaterials.mutateAsync([basicMaterial]);
      toast.success("시세를 추가했습니다.");
    } catch (error) {
      dialogs.alert({
        status: "error",
        title: "시세를 추가하지 못했습니다",
        content: getErrorMessage(error),
      });
      // 모달이 입력을 유지한 채 열려 있게 한다
      throw error;
    }
  };

  const confirmDelete = (basicMaterial: BasicMaterial) => {
    dialogs.confirm({
      title: `'${basicMaterial.name}' 시세를 삭제하시겠습니까?`,
      okText: "삭제",
      cancelText: "취소",
      onOk: async () => {
        try {
          await deleteBasicMaterials.mutateAsync({ ids: [basicMaterial.id] });
          toast.success("삭제되었습니다.");
        } catch (error) {
          dialogs.alert({
            status: "error",
            title: "삭제하지 못했습니다",
            content: getErrorMessage(error),
          });
        }
      },
    });
  };

  return (
    <div>
      <Title level={4}>기초 재료 관리</Title>
      <div style={{ marginBottom: 8 }}>
        <CatalogStatusBanner
          check={check}
          loading={checkQuery.isPending}
          error={checkQuery.isError}
        />
      </div>
      <Paragraph tone='secondary'>
        저장하면 모든 물품의 결과가 새 시세로 바로 다시 계산되고, 새 시세로
        계산할 수 있게 된 물품의 결과도 만들어집니다. 이름을 바꾸면 그 재료를
        쓰는 물품 레시피도 함께 바뀝니다. 쓰는 물품이 없는 시세만 삭제할 수
        있습니다.
      </Paragraph>
      <BasicMaterialEditor
        key={editorKey}
        basicMaterials={basicMaterials}
        usage={usage}
        submitting={saving}
        onSubmit={submit}
        onDelete={confirmDelete}
        onAdd={() => setAdding(true)}
      />
      {adding && basicMaterials && (
        <AddBasicMaterialModal
          existingNames={new Set(basicMaterials.map(({ name }) => name))}
          onSubmit={addBasicMaterial}
          onClose={() => setAdding(false)}
        />
      )}
    </div>
  );
}
