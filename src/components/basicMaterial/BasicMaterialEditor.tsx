import { css } from "@emotion/react";
import {
  diffBasicMaterialRows,
  BasicMaterialRowDiff,
  validateBasicMaterialName,
} from "@/domain/basicMaterial";
import { BASIC_MATERIAL_GROUP_OPTIONS } from "@/domain/labels";
import { formatNumber } from "@/lib/format";
import { useState } from "react";
import { BasicMaterialGroup, BasicMaterialGroupType } from "@/types/enums";
import { BasicMaterial, BasicMaterialUpdateItem } from "@/types/basicMaterial";
import {
  Button,
  DeleteIcon,
  Empty,
  Field,
  FormErrors,
  Input,
  NumberInput,
  Select,
  Stack,
  Text,
  useForm,
} from "@/ui";
import { MaterialGroups } from "@/components/common/MaterialGroups";
import { MaterialImage } from "@/components/common/MaterialName";

const styles = {
  // 라벨을 왼쪽에 두고도 입력 칸이 좁아지지 않도록 묶음(MaterialGroups)의 단 폭을 기본보다 넓힌다
  form: css`
    --ui-material-column-width: 248px;
  `,

  nameLabel: css`
    display: inline-flex;
    gap: var(--ui-space-1-5);
    align-items: center;
    vertical-align: middle;
  `,
};

interface EditorRow {
  // 표의 행 key: id:<id>
  key: string;
  id: number;
  // 칸의 접근 이름에 쓴다(채울 때의 서버 이름). 이름을 고쳐도 바뀌지 않는다
  label: string;
  name: string;
  // 비운 시세 칸은 null
  price: number | null;
  // 비운 실제 시세 칸은 null(비워 둘 수 있다)
  actualPrice: number | null;
  group?: BasicMaterialGroup;
}

const toRows = (basicMaterials: readonly BasicMaterial[]): EditorRow[] =>
  basicMaterials.map(({ id, name, price, actualPrice, group }) => ({
    key: `id:${id}`,
    id,
    label: name,
    name,
    price,
    actualPrice: actualPrice ?? null,
    group,
  }));

function validate({ rows }: { rows: EditorRow[] }): FormErrors {
  const errors: FormErrors = {};
  rows.forEach((row, index) => {
    // 같은 표의 다른 행과 이름이 겹치면 안 된다(서버 이름은 unique)
    const otherNames = new Set(
      rows.filter((_, i) => i !== index).map(({ name }) => name.trim())
    );
    errors[`rows.${index}.name`] = validateBasicMaterialName(
      row.name,
      otherNames
    );
    errors[`rows.${index}.price`] =
      row.price == null ? "의뢰 시세를 입력해주세요" : undefined;
  });
  return errors;
}

// 카드 칸의 라벨. 화면에는 칸 이름만 보이고, 카드마다 겹치지 않도록 접근 이름 앞에는 재료 이름을 붙인다
const cardLabel = (row: EditorRow, name: string) => (
  <>
    <span className='ui-sr-only'>{row.label} </span>
    {name}
  </>
);

interface BasicMaterialEditorProps {
  // 서버 시세. 도착하면 한 번만 표를 채운다(이후 재조회가 입력 중인 값을 덮어쓰지 않도록).
  // 캐시에 남은 오래된 값으로 채우지 않도록 마운트 후 새로 받은 값만 넘긴다(isFetchedAfterMount)
  basicMaterials?: BasicMaterial[];
  // 시세 이름 → 그 시세를 쓰는 물품 이름. 없으면 사용처를 모르는 것으로 보고 삭제를 막는다
  usage?: ReadonlyMap<string, string[]>;
  submitting?: boolean;
  // changes: PUT /basic-material 본문(바뀐 것만), renames: 이름을 바꾼 기존 시세
  onSubmit: (
    changes: BasicMaterialUpdateItem[],
    renames: BasicMaterialRowDiff["renames"]
  ) => void;
  // 저장된 시세의 삭제 요청. 쓰는 물품이 없는 시세만 부른다
  onDelete: (basicMaterial: BasicMaterial) => void;
  // '재료 추가'를 눌렀을 때. 추가 모달은 호출부가 띄우고 바로 저장한다
  onAdd: () => void;
}

// 관리자 시세 편집 카드 목록: 이름·시세·분류 수정, 재료 추가(onAdd), 쓰지 않는 시세 삭제.
// 저장된 분류(얻는 곳)별 묶음으로 나눠 보여 준다
export function BasicMaterialEditor({
  basicMaterials,
  usage,
  submitting,
  onSubmit,
  onDelete,
  onAdd,
}: BasicMaterialEditorProps) {
  const { values, errors, setValues, handleSubmit } = useForm<{
    rows: EditorRow[];
  }>(() => ({ rows: toRows(basicMaterials ?? []) }), validate);
  const { rows } = values;

  // 서버 시세가 처음 도착하면 한 번만 채운다. 그 뒤로는 입력값을 두고,
  // 서버에서 사라진 시세(삭제)는 빼고 새로 생긴 시세(재료 추가)는 뒤에 덧붙인다
  const [filled, setFilled] = useState(!!basicMaterials);
  const [prevBasicMaterials, setPrevBasicMaterials] = useState(basicMaterials);
  if (basicMaterials !== prevBasicMaterials) {
    setPrevBasicMaterials(basicMaterials);
    if (basicMaterials && !filled) {
      setFilled(true);
      setValues({ rows: toRows(basicMaterials) });
    } else if (basicMaterials) {
      const ids = new Set(basicMaterials.map(({ id }) => id));
      setValues((prev) => {
        const known = new Set(prev.rows.map(({ id }) => id));
        return {
          rows: [
            ...prev.rows.filter(({ id }) => ids.has(id)),
            ...toRows(basicMaterials.filter(({ id }) => !known.has(id))),
          ],
        };
      });
    }
  }

  const byId = new Map(
    basicMaterials?.map((basicMaterial) => [basicMaterial.id, basicMaterial])
  );
  const { changes } = diffBasicMaterialRows(basicMaterials ?? [], rows);

  const setRow = (key: string, patch: Partial<EditorRow>) =>
    setValues((prev) => ({
      rows: prev.rows.map((row) =>
        row.key === key ? { ...row, ...patch } : row
      ),
    }));

  return (
    <form
      css={styles.form}
      onSubmit={handleSubmit(({ rows }) => {
        const diff = diffBasicMaterialRows(basicMaterials ?? [], rows);
        onSubmit(diff.changes, diff.renames);
      })}
    >
      <Stack justify='space-between' wrap style={{ marginBottom: 10 }}>
        <Stack>
          <Button onClick={onAdd} disabled={!basicMaterials}>
            재료 추가
          </Button>
          <Button
            onClick={() => {
              if (basicMaterials) setValues({ rows: toRows(basicMaterials) });
            }}
            disabled={!basicMaterials}
          >
            시세 불러오기
          </Button>
          {/* 카드마다 단위 상자를 붙이면 어수선해서 한 번만 적는다 */}
          <Text tone='secondary'>단위: 골드</Text>
        </Stack>
        <Button
          variant='primary'
          type='submit'
          loading={submitting}
          disabled={!basicMaterials || changes.length === 0}
        >
          저장
        </Button>
      </Stack>
      {rows.length === 0 ? (
        <Empty />
      ) : (
        <MaterialGroups
          // 분류를 고르는 중에 카드가 다른 묶음으로 옮겨 가지 않도록 서버에 저장된 분류로 묶는다(저장하면 다시 묶인다).
          // index는 오류 경로(rows.<index>.*)에 쓴다
          items={rows.map((row, index) => ({
            group: byId.get(row.id)?.group,
            row,
            index,
          }))}
          getKey={({ row }) => row.key}
          renderItem={({ row, index }) => {
            const basicMaterial = byId.get(row.id);
            // 이 시세를 쓰는 물품. 사용처를 모르면 undefined
            const products = basicMaterial && usage?.get(basicMaterial.name);
            return (
              <>
                <Field
                  label={
                    // 입력한 이름의 재료 그림을 라벨 칸의 남는 자리에 두어, 이름 칸도 다른 칸과 폭이 같다
                    <span css={styles.nameLabel}>
                      <span>{cardLabel(row, "이름")}</span>
                      <MaterialImage name={row.name} />
                    </span>
                  }
                  inline
                  required
                  error={errors[`rows.${index}.name`]}
                >
                  <Input
                    value={row.name}
                    onChange={(name) => setRow(row.key, { name })}
                    placeholder='재료 이름'
                  />
                </Field>
                <Field
                  label={cardLabel(row, "의뢰 시세")}
                  inline
                  required
                  error={errors[`rows.${index}.price`]}
                >
                  <NumberInput
                    min={0}
                    precision={0}
                    value={row.price}
                    onChange={(price) => setRow(row.key, { price })}
                  />
                </Field>
                <Field label={cardLabel(row, "실제 시세")} inline>
                  <NumberInput
                    min={0}
                    precision={0}
                    value={row.actualPrice}
                    onChange={(actualPrice) => setRow(row.key, { actualPrice })}
                  />
                </Field>
                <Field label={cardLabel(row, "분류")} inline>
                  <Select
                    value={row.group ?? BasicMaterialGroupType.ETC}
                    onChange={(group) => setRow(row.key, { group })}
                    options={BASIC_MATERIAL_GROUP_OPTIONS}
                  />
                </Field>
                <Stack justify='space-between' wrap>
                  <Text tone='secondary'>
                    사용 물품{" "}
                    <span title={products?.join(", ")}>
                      {products ? `${formatNumber(products.length)}개` : "-"}
                    </span>
                  </Text>
                  {/* 쓰는 물품이 있거나 사용처를 모르면 지울 수 없다(서버도 거절한다) */}
                  <Button
                    danger
                    icon={<DeleteIcon />}
                    aria-label={`${row.label} 삭제`}
                    disabled={!products || products.length > 0}
                    onClick={() => basicMaterial && onDelete(basicMaterial)}
                  />
                </Stack>
              </>
            );
          }}
        />
      )}
    </form>
  );
}
