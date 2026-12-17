import { Guide } from "@/components/common/Guide";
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
import { Alert, Empty, Spin, Stack, Text } from "@/ui";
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
    <Stack vertical gap='var(--ui-page-gap)'>
      <Guide
        npc='애니멀 포포레스 토끼'
        title='물품에서 하위 물품, 기초 재료로 이어지는 레시피를 볼 수 있습니다.'
        collapseId='recipe-tree'
        steps={
          <>
            <li>
              물품 칸을 누르면 하위 물품과 기초 재료가 한 단계씩 펼쳐지고, 다시
              누르면 접힙니다.{" "}
              <Text tone='secondary'>
                열거나 닫아도 누른 물품은 제자리에 있습니다.
              </Text>
            </li>
            <li>
              맨 왼쪽 물품을 <Text strong>더블클릭</Text>하면 아래가 끝까지 모두
              펼쳐집니다.
            </li>
            <li>
              물품 그림에 마우스를 올리면 홈 상세와 같은 사진·필요 재료·기초
              재료 표가 옆에 뜹니다.{" "}
              <Text tone='secondary'>
                모바일에서는 그림을 누르면 화면 아래에서 올라옵니다.
              </Text>
            </li>
            <li>
              맵은 드래그나 휠로 옮기고, Ctrl+휠·핀치·<Text strong>+</Text>{" "}
              <Text strong>−</Text> 버튼으로 확대·축소합니다.{" "}
              <Text strong>처음 위치</Text>를 누르면 처음 자리로 돌아갑니다.
            </li>
            <li>
              <Text strong>×개수</Text>는 바로 위 물품 1개, 괄호 안{" "}
              <Text strong>총 개수</Text>는 맨 왼쪽 물품 1개를 만드는 데 드는
              양입니다.
            </li>
          </>
        }
      />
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
