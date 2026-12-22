import { SearchBar } from "@/components/common/SearchBar";
import { productColumns } from "@/components/product/productColumns";
import { ProductModal } from "@/components/product/ProductModal";
import { ProductNameList } from "@/components/product/ProductNameList";
import { CatalogNames } from "@/domain/catalog";
import { canToggleCraftable, isCraftable } from "@/domain/product";
import { formatNumber } from "@/lib/format";
import { ReactNode, useState } from "react";
import { NewBasicMaterial } from "@/types/basicMaterial";
import { Product, ProductCreateRequest } from "@/types/product";
import {
  breakpoints,
  Button,
  Stack,
  Table,
  TableColumn,
  Text,
  useDialogs,
  useMediaQuery,
} from "@/ui";

// 한 줄로 자르고 전체 글자는 title 속성으로 보여 준다
const columns: TableColumn<Product>[] = productColumns.map((column) => ({
  ...column,
  ellipsis: true,
}));

// 표에 가로 스크롤이 생기지 않도록 좁은 화면에서 빼는 열. 뺀 값은 행을 누르면 열리는 창에서 본다
const TABLET_HIDDEN = ["level", "craftingPrice", "tool"];
const MOBILE_HIDDEN = [...TABLET_HIDDEN, "materials"];
const below = (width: string) => `(max-width: ${parseInt(width) - 1}px)`;

interface ProductTableViewProps {
  products: Product[];
  total: number;
  loading?: boolean;
  // 서버 페이지네이션. 없으면 표가 클라이언트에서 나눈다.
  pagination?: {
    current: number;
    pageSize: number;
    onChange: (page: number, pageSize: number) => void;
  };
  // 이름 검색. 있으면 검색창을 보여 준다.
  onSearch?: (name: string) => void;
  // 물품 모달로 넘긴다(ProductModal 참고)
  catalogNames?: CatalogNames;
  requireNewBasicMaterialPrices?: boolean;
  // 있으면 물품명 다음에 상태 열을 둔다
  renderStatus?: (product: Product) => ReactNode;
  // 아래 콜백은 실패하면 reject한다(모달·선택 상태를 유지).
  // newBasicMaterials는 물품보다 먼저 시세에 추가할 새 재료다(requireNewBasicMaterialPrices가 아니면 []).
  onAdd: (
    product: ProductCreateRequest,
    newBasicMaterials: NewBasicMaterial[]
  ) => Promise<void>;
  onEdit: (
    product: Product,
    newBasicMaterials: NewBasicMaterial[]
  ) => Promise<void>;
  onRemove: (products: Product[]) => Promise<void>;
  // 있으면 이벤트 물품의 제작 열에 제작 가능·불가를 바꾸는 버튼을 둔다. 실패하면 reject한다
  onToggleCraftable?: (product: Product) => Promise<void>;
  toolbarExtra?: ReactNode;
}

// 물품 표. 선택·모달·검색어 상태는 이 컴포넌트가 갖고, 데이터 변경은 콜백으로 위임한다.
export function ProductTableView({
  products,
  total,
  loading,
  pagination,
  onSearch,
  catalogNames,
  requireNewBasicMaterialPrices,
  renderStatus,
  onAdd,
  onEdit,
  onRemove,
  onToggleCraftable,
  toolbarExtra,
}: ProductTableViewProps) {
  const dialogs = useDialogs();
  const tablet = useMediaQuery(below(breakpoints.desktop));
  const mobile = useMediaQuery(below(breakpoints.tablet));
  // 바꾸는 중인 물품 id. 응답이 오기 전에 다시 누르지 않게 버튼을 막는다
  const [toggling, setToggling] = useState<number>();
  const toggleCraftable = async (product: Product) => {
    if (!onToggleCraftable) return;
    setToggling(product.id);
    try {
      await onToggleCraftable(product);
    } catch {
      // 오류 안내는 onToggleCraftable이 한다
    } finally {
      setToggling(undefined);
    }
  };
  const baseColumns = onToggleCraftable
    ? columns.map((column) =>
        column.key === "craftable"
          ? {
              ...column,
              ellipsis: false,
              render: (product: Product) =>
                canToggleCraftable(product) ? (
                  <Button
                    danger={!isCraftable(product)}
                    aria-label={`${product.name} 제작 ${isCraftable(product) ? "불가로" : "가능으로"} 바꾸기`}
                    aria-pressed={!isCraftable(product)}
                    loading={toggling === product.id}
                    disabled={toggling !== undefined}
                    // 행을 누르면 수정 창이 열리므로 버튼 클릭은 행으로 올리지 않는다
                    onClick={(event) => {
                      event.stopPropagation();
                      void toggleCraftable(product);
                    }}
                  >
                    {isCraftable(product) ? "가능" : "불가"}
                  </Button>
                ) : (
                  column.render(product, 0)
                ),
            }
          : column
      )
    : columns;
  const allColumns = renderStatus
    ? [
        baseColumns[0],
        {
          title: "상태",
          key: "status",
          render: renderStatus,
          width: mobile ? 88 : 120,
          ellipsis: true,
        },
        ...baseColumns.slice(1),
      ]
    : baseColumns;
  const hidden = mobile ? MOBILE_HIDDEN : tablet ? TABLET_HIDDEN : [];
  const tableColumns = allColumns
    .filter(({ key }) => !hidden.includes(key))
    // 재료 열까지 빼면 물품명이 남는 자리를 쓴다
    .map((column) =>
      mobile && column.key === "name" ? { ...column, width: undefined } : column
    );

  // 페이지를 넘겨도 선택을 유지한다(표가 처리). 검색어가 바뀌면 초기화한다.
  const [selection, setSelection] = useState<Product[]>([]);
  const [editing, setEditing] = useState<{ product?: Product } | null>(null);
  const search = (keyword: string) => {
    setSelection([]);
    onSearch?.(keyword);
  };

  const confirmRemove = () => {
    const targets = selection;
    // onOk가 실패(reject)하면 확인창을 열어 둔다
    dialogs.confirm({
      title: `${formatNumber(targets.length)}개 물품을 삭제하시겠습니까?`,
      content: <ProductNameList products={targets} />,
      okText: "삭제",
      cancelText: "취소",
      onOk: async () => {
        await onRemove(targets);
        setSelection([]);
      },
    });
  };

  return (
    <>
      <Stack justify='space-between'>
        <Stack>
          <Button onClick={() => setEditing({})}>추가</Button>
          <Button onClick={confirmRemove} disabled={selection.length < 1}>
            삭제
          </Button>
        </Stack>
        {toolbarExtra}
      </Stack>
      <hr />
      <Stack vertical gap='var(--ui-space-3)'>
        {onSearch && (
          <SearchBar
            placeholder='물품 이름'
            onSearch={search}
            loading={loading}
          />
        )}
        <Stack justify='space-between'>
          <Text strong>선택된 물품 {formatNumber(selection.length)}개</Text>
          <Text strong>총 물품 {formatNumber(total)}개</Text>
        </Stack>
        <Table
          size={mobile ? "small" : "medium"}
          rowKey={({ id }) => id}
          loading={loading}
          columns={tableColumns}
          data={products}
          pagination={{
            ...(pagination && {
              page: pagination.current,
              pageSize: pagination.pageSize,
              onChange: pagination.onChange,
              total,
            }),
            // 50개를 넘으면 쪽당 개수를 고를 수 있게 한다
            showSizeChanger: total > 50,
          }}
          onRowClick={(product) => setEditing({ product })}
          selection={{
            selected: selection,
            onChange: setSelection,
            label: ({ name }) => name,
          }}
        />
      </Stack>
      {editing && (
        <ProductModal
          product={editing.product}
          catalogNames={catalogNames}
          requireNewBasicMaterialPrices={requireNewBasicMaterialPrices}
          onSubmit={(value, newBasicMaterials) =>
            editing.product
              ? onEdit(value as Product, newBasicMaterials)
              : onAdd(value as ProductCreateRequest, newBasicMaterials)
          }
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
