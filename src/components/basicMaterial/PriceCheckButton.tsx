import { css } from "@emotion/react";
import { MaterialName } from "@/components/common/MaterialName";
import { groupMaterials } from "@/domain/materialGroup";
import { formatGold } from "@/lib/format";
import { useState } from "react";
import { BasicMaterial } from "@/types/basicMaterial";
import { Button, Modal, Table, TableColumn, Text, TrendingUpIcon } from "@/ui";

type PriceRow = BasicMaterial & { groupLabel: string };

// 재료가 많아 창이 화면보다 길어지지 않도록, 창은 화면 안에 두고 표만 그 안에서 세로로 스크롤한다.
// 열 제목은 스크롤해도 맨 위에 남긴다
const scrollBox = css`
  margin-top: var(--ui-space-3);

  & div:has(> table) {
    max-height: max(240px, calc(100dvh - 260px));
    overflow: auto;
  }

  /* 칸마다 고정하면 소수점 너비 때문에 칸 사이로 흰 바탕이 비쳐서, 제목 줄을 통째로 고정하고 배경을 깐다 */
  & thead {
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--ui-color-bg-hover);
  }

  /* 모바일에서는 시세만 보이도록 맨 뒤의 분류 열을 감추고, 남은 세 열이 가로 스크롤 없이 들어가도록 칸 여백을 줄인다 */
  @media (max-width: 767px) {
    & th:last-child,
    & td:last-child {
      display: none;
    }

    & table > thead > tr > th,
    & table > tbody > tr > td {
      padding-inline: 6px;
    }
  }
`;

const noWrap = (text: string) => (
  <span style={{ whiteSpace: "nowrap" }}>{text}</span>
);

const columns: TableColumn<PriceRow>[] = [
  {
    title: "재료",
    key: "name",
    // 좁은 화면에서 시세 열이 밀려나지 않도록 긴 이름은 낱말 단위로 줄을 바꾼다
    render: ({ name }) => <MaterialName name={name} />,
  },
  {
    title: "의뢰 시세",
    key: "price",
    render: ({ price }) => noWrap(formatGold(price)),
    align: "right",
    sorter: (a, b) => a.price - b.price,
  },
  {
    title: "실제 시세",
    key: "actualPrice",
    // 실제 시세를 모르는 재료는 '-'
    render: ({ actualPrice }) =>
      noWrap(actualPrice == null ? "-" : formatGold(actualPrice)),
    align: "right",
    sorter: (a, b) => (a.actualPrice ?? -1) - (b.actualPrice ?? -1),
  },
  {
    title: "분류",
    key: "group",
    render: ({ groupLabel }) => noWrap(groupLabel),
  },
];

interface PriceCheckButtonProps {
  // 서버의 기초 재료 목록. 아직 없으면 버튼을 누를 수 없다
  basicMaterials?: BasicMaterial[];
}

// 기초 재료의 개당 의뢰 시세·실제 시세를 표로 보여 주는 창을 여는 버튼(홈).
// 얻는 곳(분류) 순서로 나열하고, 시세 열로 정렬할 수 있다
export function PriceCheckButton({ basicMaterials }: PriceCheckButtonProps) {
  const [open, setOpen] = useState(false);
  const rows: PriceRow[] = groupMaterials(basicMaterials ?? []).flatMap(
    ({ label, items }) => items.map((item) => ({ ...item, groupLabel: label }))
  );

  return (
    <>
      <Button
        icon={<TrendingUpIcon />}
        aria-haspopup='dialog'
        disabled={!basicMaterials}
        onClick={() => setOpen(true)}
      >
        시세 확인
      </Button>
      <Modal
        open={open}
        title='기초 재료 시세'
        width={640}
        onClose={() => setOpen(false)}
      >
        <Text tone='secondary'>
          개당 가격입니다. 실제 시세는 유저 거래 참고용입니다.
        </Text>
        <div css={scrollBox}>
          <Table
            size='small'
            columns={columns}
            data={rows}
            rowKey={({ id }) => id}
            pagination={false}
          />
        </div>
      </Modal>
    </>
  );
}
