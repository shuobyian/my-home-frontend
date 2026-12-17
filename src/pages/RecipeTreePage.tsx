import { RecipeTree } from "@/components/recipeTree/RecipeTree";
import { ResultSearchForm } from "@/components/result/ResultSearchForm";
import { indexProducts, rootNode } from "@/domain/recipeTree";
import {
  matchesResultSearch,
  parseResultSearch,
  ResultSearchState,
  toResultSearchParams,
} from "@/domain/resultSearch";
import { useActualPrices } from "@/pages/useActualPrices";
import { useOwnedCounts } from "@/pages/useOwnedCounts";
import { useAllProductsQuery } from "@/queries/product";
import { useResultsQuery } from "@/queries/result";
import { Alert, Empty, Spin, Stack, Text, Title } from "@/ui";
import { useMemo } from "react";
import { useSearchParams } from "react-router";

// 검색 조건은 홈과 같은 필터(ResultSearchForm)·같은 URL 쿼리를 쓴다(뒤로 가기·새로고침에도 유지)
export function RecipeTreePage() {
  const { data: products = [], isLoading, error } = useAllProductsQuery();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryString = searchParams.toString();
  const search = useMemo(
    () => parseResultSearch(new URLSearchParams(queryString)),
    [queryString]
  );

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
        .filter((product) => matchesResultSearch(product, search))
        .map(rootNode),
    [products, search]
  );

  // 같은 주소로의 이동은 히스토리에 쌓지 않는다(홈과 같은 규칙)
  const navigateTo = (next: ResultSearchState) => {
    const params = toResultSearchParams(next);
    setSearchParams(params, { replace: params.toString() === queryString });
  };

  return (
    <Stack vertical gap='var(--ui-space-3)'>
      <Title level={5}>물품 레시피 트리</Title>
      <Text tone='secondary'>
        물품 칸을 눌러 하위 물품과 기초 재료를 펼칩니다. 맵은 드래그나 휠로
        옮기고, Ctrl+휠·핀치·버튼으로 확대합니다. 개수는 바로 위 물품 1개를,
        괄호 안 총 개수는 맨 위 물품 1개를 만드는 데 드는 양입니다.
      </Text>
      <ResultSearchForm filter={search} onSearch={navigateTo} />
      {error ? (
        <Alert title='물품을 불러오지 못했습니다' />
      ) : isLoading ? (
        <Spin />
      ) : roots.length === 0 ? (
        <Empty />
      ) : (
        // 검색 조건을 바꾸면 펼친 칸과 위치를 처음으로 되돌린다
        <RecipeTree
          key={queryString}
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
