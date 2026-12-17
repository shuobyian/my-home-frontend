import { RecipeTree } from "@/components/recipeTree/RecipeTree";
import { SearchBar } from "@/components/common/SearchBar";
import { matchesSearch } from "@/domain/hangul";
import { TOOL_OPTIONS } from "@/domain/labels";
import { indexProducts, rootNode } from "@/domain/recipeTree";
import { useActualPrices } from "@/pages/useActualPrices";
import { useOwnedCounts } from "@/pages/useOwnedCounts";
import { useAllProductsQuery } from "@/queries/product";
import { useResultsQuery } from "@/queries/result";
import { Tool } from "@/types/enums";
import { Alert, Empty, Select, Spin, Stack, Text, Title } from "@/ui";
import { useMemo, useState } from "react";

const ALL = "ALL";

export function RecipeTreePage() {
  const { data: products = [], isLoading, error } = useAllProductsQuery();
  const [keyword, setKeyword] = useState("");
  // 없으면 모든 제작 도구
  const [tool, setTool] = useState<Tool>();

  const index = useMemo(() => indexProducts(products), [products]);
  // 물품 그림 팝오버는 홈 상세와 같은 결과·보유 재료·실제 시세를 쓴다(같은 캐시)
  const { data: resultPage } = useResultsQuery({});
  const resultsByName = useMemo(
    () => new Map(resultPage?.content.map((r) => [r.name, r])),
    [resultPage]
  );
  const owned = useOwnedCounts();
  const actualPrices = useActualPrices();
  const roots = useMemo(
    () =>
      products
        .filter(
          (product) =>
            (!tool || product.tool === tool) &&
            matchesSearch(product.name, keyword)
        )
        .map(rootNode),
    [products, tool, keyword]
  );

  return (
    <Stack vertical gap='var(--ui-space-3)'>
      <Title level={5}>물품 레시피 트리</Title>
      <Text tone='secondary'>
        물품 칸을 눌러 하위 물품과 기초 재료를 펼칩니다. 맵은 드래그나 휠로
        옮기고, Ctrl+휠·핀치·버튼으로 확대합니다. 개수는 바로 위 물품 1개를,
        괄호 안 총 개수는 맨 위 물품 1개를 만드는 데 드는 양입니다.
      </Text>
      <Stack wrap gap='var(--ui-space-2)'>
        <SearchBar onSearch={setKeyword} />
        <Select
          aria-label='제작 도구'
          value={tool ?? ALL}
          onChange={(value) => setTool(value === ALL ? undefined : value)}
          options={[{ value: ALL, label: "도구-전체" }, ...TOOL_OPTIONS]}
        />
      </Stack>
      {error ? (
        <Alert title='물품을 불러오지 못했습니다' />
      ) : isLoading ? (
        <Spin />
      ) : roots.length === 0 ? (
        <Empty />
      ) : (
        // 검색·도구를 바꾸면 펼친 칸과 위치를 처음으로 되돌린다
        <RecipeTree
          key={`${tool}:${keyword}`}
          roots={roots}
          index={index}
          resultsByName={resultsByName}
          owned={owned}
          actualPrices={actualPrices}
        />
      )}
    </Stack>
  );
}
