import { getToolLabel } from "@/domain/labels";
import { isCraftable } from "@/domain/product";
import { formatCraftingPrice } from "@/domain/result";
import { Product } from "@/types/product";
import { Stack, TableColumn } from "@/ui";

export const productColumns: TableColumn<Product>[] = [
  {
    title: "물품명",
    key: "name",
    render: ({ name }) => name,
    width: 140,
    fixed: true,
  },
  {
    title: "레벨",
    key: "level",
    render: ({ level }) => level,
    width: 72,
  },
  {
    title: "크래프팅 가격",
    key: "craftingPrice",
    render: formatCraftingPrice,
    width: 120,
  },
  {
    title: "도구",
    key: "tool",
    render: ({ tool }) => getToolLabel(tool),
    width: 120,
  },
  {
    // 폭을 정하지 않아 남는 자리를 모두 쓴다. 폭을 정하면 화면이 좁을 때 표에 가로 스크롤이 생긴다
    title: "재료",
    key: "materials",
    render: ({ materials }) => (
      <Stack vertical>
        {materials
          .filter((m) => m.name)
          .map((m) => (
            <div key={m.name}>
              {m.name} / {m.basic ? "최하위재료" : "하위재료 O"} / {m.count}개
            </div>
          ))}
      </Stack>
    ),
  },
  // 이벤트 물품은 이 칸에 전환 버튼이 들어가, 누르기 쉽도록 맨 오른쪽에 둔다
  {
    title: "제작",
    key: "craftable",
    render: (product) => (isCraftable(product) ? "가능" : "불가"),
    width: 100,
  },
];
