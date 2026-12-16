import { MaterialName } from "@/components/common/MaterialName";
import { groupMaterials } from "@/domain/materialGroup";
import { formatGold } from "@/lib/format";
import { useState } from "react";
import { BasicMaterial } from "@/types/basicMaterial";
import { Button, Modal, Table, TableColumn, Text, TrendingUpIcon } from "@/ui";

type PriceRow = BasicMaterial & { groupLabel: string };

const noWrap = (text: string) => (
  <span style={{ whiteSpace: "nowrap" }}>{text}</span>
);

const columns: TableColumn<PriceRow>[] = [
  {
    title: "재료",
    key: "name",
    render: ({ name }) => (
      <MaterialName name={name}>{noWrap(name)}</MaterialName>
    ),
  },
  {
    title: "분류",
    key: "group",
    render: ({ groupLabel }) => noWrap(groupLabel),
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
        <Table
          size='small'
          columns={columns}
          data={rows}
          rowKey={({ id }) => id}
          pagination={false}
        />
      </Modal>
    </>
  );
}
