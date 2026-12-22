import { flyToCart } from "@/components/common/flyToCart";
import { ItemImage } from "@/components/common/ItemImage";
import { ResultDetail } from "@/components/result/ResultDetail";
import { styles } from "@/components/result/ResultCards.styles";
import { ActualPrices } from "@/domain/basicMaterial";
import { OwnedCounts, sumShortagePrice } from "@/domain/inventory";
import { getToolLabel } from "@/domain/labels";
import { canToggleCraftable, isCraftable } from "@/domain/product";
import {
  formatCraftingPrice,
  getTotalCost,
  isGemCrafting,
  requiresAffinity,
} from "@/domain/result";
import { formatGold } from "@/lib/format";
import { useCallback, useRef, useState } from "react";
import { Result } from "@/types/result";
import {
  BottomSheet,
  breakpoints,
  Button,
  CartIcon,
  CoinIcon,
  Empty,
  Modal,
  Pagination,
  Spin,
  Text,
  Title,
  useMediaQuery,
} from "@/ui";

// 이 너비보다 좁으면(모바일) 상세를 가운데 창 대신 아래에서 올라오는 시트로 연다
const SHEET_QUERY = `(max-width: ${parseInt(breakpoints.tablet) - 1}px)`;

interface ResultCardsProps {
  loading: boolean;
  contents: Result[];
  // 담기 버튼을 누르면 호출된다(장바구니에 담기). 없으면 담기 버튼을 두지 않는다
  onAdd?: (result: Result) => void;
  // 로그인한 회원의 보유 재료. 카드에 부족 재료비를, 상세에 부족 개수를 함께 보여 준다
  owned?: OwnedCounts;
  // 재료 이름별 실제 시세. 상세의 기초 재료 표에 실제 시세 열을 더한다
  actualPrices?: ActualPrices;
  // 상세의 기초 재료 표에서 재료 값 열의 제목. 없으면 '의뢰 시세'
  priceTitle?: string;
  // 상세의 필요 재료(물품)를 찾을 결과 전체. 검색으로 걸러진 contents에 없는 물품도 찾도록 따로 받는다(없으면 contents)
  allResults?: Result[];
  // 한 쪽에 보일 줄 수. 있으면 (한 줄의 카드 수 × 줄 수)개씩 쪽을 나눈다. 없으면 모두 보인다
  rows?: number;
}

// 결과를 카드로 보여 준다(rows가 있으면 쪽을 나눈다). 상세(기초 재료 표)는 상세 버튼으로 여는 창에서 본다.
// 검색 조건이 바뀌면 첫 쪽부터 보이도록 부모가 key를 바꿔 다시 그린다
export function ResultCards({
  loading,
  contents,
  onAdd,
  owned,
  actualPrices,
  priceTitle,
  allResults = contents,
  rows,
}: ResultCardsProps) {
  const [detail, setDetail] = useState<Result>();
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const [columns, gridRef] = useGridColumns();

  const pageSize = rows ? rows * columns : contents.length;
  const pageCount = Math.max(1, Math.ceil(contents.length / pageSize));
  // 화면이 넓어져 쪽 수가 줄면 마지막 쪽을 보인다
  const current = Math.min(page, pageCount);
  const visible = rows
    ? contents.slice((current - 1) * pageSize, current * pageSize)
    : contents;

  const changePage = (next: number) => {
    setPage(next);
    // 아래쪽 쪽 이동 버튼을 눌렀으니 목록 처음으로 올린다
    sectionRef.current?.scrollIntoView?.({ block: "start" });
  };
  const findResult = (name: string) =>
    allResults.find((result) => result.name === name);
  const sheetMode = useMediaQuery(SHEET_QUERY);
  const closeDetail = () => setDetail(undefined);
  // 상세 창(모달·시트) 내용과 담기 버튼. 창 모양만 화면 너비에 따라 다르다
  const detailContent = detail && (
    <ResultDetail
      // 다른 물품으로 넘어가면 창 안의 상태(표 정렬·쪽)를 처음부터 다시 그린다
      key={detail.id}
      result={detail}
      owned={owned}
      actualPrices={actualPrices}
      priceTitle={priceTitle}
      findResult={findResult}
      onOpenResult={setDetail}
    />
  );
  const addButton = detail && onAdd && (
    <Button
      variant='accent'
      icon={<CartIcon />}
      onClick={(event) => {
        flyToCart(detail.name, event.currentTarget);
        onAdd(detail);
        closeDetail();
      }}
    >
      장바구니에 담기
    </Button>
  );

  return (
    <section aria-label='제작 물품' ref={sectionRef} css={styles.section}>
      <div css={styles.heading}>
        <Title level={2}>제작 물품</Title>
        <span css={styles.count}>
          {loading ? "조회 중" : `${contents.length}개`}
        </span>
      </div>
      <Spin spinning={loading}>
        {contents.length === 0 ? (
          // 불러오는 동안에는 '데이터 없음'을 숨기고 회전 표시가 놓일 자리만 남긴다
          <div style={loading ? { visibility: "hidden" } : undefined}>
            <Empty description='조건에 맞는 물품이 없습니다. 검색어와 필터를 확인해 주세요.' />
          </div>
        ) : (
          <ul aria-label='결과 목록' css={styles.grid} ref={gridRef}>
            {visible.map((result, index) => (
              <li
                key={result.id}
                css={styles.card}
                // 앞 카드부터 차례로 튀어나온다
                style={{ animationDelay: `${Math.min(index, 12) * 35}ms` }}
              >
                <ResultCard
                  result={result}
                  owned={owned}
                  onAdd={onAdd}
                  onDetail={setDetail}
                />
              </li>
            ))}
          </ul>
        )}
        {rows && pageCount > 1 && (
          <Pagination
            css={styles.pagination}
            page={current}
            pageCount={pageCount}
            pageSize={pageSize}
            onChange={changePage}
          />
        )}
        {sheetMode ? (
          <BottomSheet
            open={!!detail}
            title={detail?.name}
            onClose={closeDetail}
          >
            {detailContent}
            {addButton && <div css={styles.sheetFooter}>{addButton}</div>}
          </BottomSheet>
        ) : (
          <Modal
            open={!!detail}
            title={detail?.name}
            width={1040}
            onClose={closeDetail}
            footer={addButton}
          >
            {detailContent}
          </Modal>
        )}
      </Spin>
    </section>
  );
}

interface ResultCardProps {
  result: Result;
  owned?: OwnedCounts;
  onAdd?: (result: Result) => void;
  onDetail: (result: Result) => void;
}

// 카드 한 장
function ResultCard({ result, owned, onAdd, onDetail }: ResultCardProps) {
  return (
    <>
      <div css={styles.photo}>
        {/* 사진 전체를 덮는 버튼. 키보드 이동은 카드의 상세 버튼이 맡아 탭 순서에서는 뺀다 */}
        <button
          type='button'
          tabIndex={-1}
          css={styles.photoButton}
          aria-label={`${result.name} 상세 보기`}
          onClick={() => onDetail(result)}
        >
          <ItemImage name={result.name} variant='cover' />
        </button>
      </div>
      <div css={styles.body}>
        <ResultCardBody result={result} owned={owned} />
        <div css={styles.actions}>
          <Button
            aria-label={`${result.name} 상세`}
            aria-haspopup='dialog'
            onClick={() => onDetail(result)}
          >
            상세
          </Button>
          {onAdd && (
            <Button
              variant='accent'
              icon={<CartIcon />}
              aria-label={`${result.name} 담기`}
              onClick={(event) => {
                flyToCart(result.name, event.currentTarget);
                onAdd(result);
              }}
            >
              담기
            </Button>
          )}
        </div>
      </div>
    </>
  );
}

interface ResultCardBodyProps {
  result: Result;
  owned?: OwnedCounts;
}

// 사진 아래 카드 내용: 물품명·도구와 레벨, 필요 금액(로그인하면 부족 재료비). 필요 재료는 상세에서 본다
function ResultCardBody({ result, owned }: ResultCardBodyProps) {
  const lacking = owned ? sumShortagePrice(result.materials, owned) : 0;

  return (
    <>
      <div>
        <Title level={3} css={styles.name}>
          {result.name}
        </Title>
        <Text tone='secondary'>
          {getToolLabel(result.tool)} ·{" "}
          {requiresAffinity(result) ? "호감도 " : ""}Lv.{result.level}
        </Text>
        {/* 기간이 있는 이벤트 물품만 지금 만들 수 있는지 알린다(일반 물품은 늘 만들 수 있다) */}
        {canToggleCraftable(result) && (
          <span
            css={[
              styles.craftable,
              !isCraftable(result) && styles.notCraftable,
            ]}
          >
            {isCraftable(result) ? "제작 가능" : "제작 불가"}
          </span>
        )}
      </div>
      <dl css={styles.costs}>
        <dt>필요 금액</dt>
        <dd css={styles.price}>
          <CoinIcon />
          <Text>
            {formatGold(getTotalCost(result))}
            {isGemCrafting(result) && ` + ${formatCraftingPrice(result)}`}
          </Text>
        </dd>
        {owned && (
          <>
            <dt>부족 재료비</dt>
            <dd>
              {lacking > 0 ? (
                <Text tone='danger'>{formatGold(lacking)}</Text>
              ) : (
                <Text tone='success'>재료 충분</Text>
              )}
            </dd>
          </>
        )}
      </dl>
    </>
  );
}

// 카드 그리드의 현재 열 수. 그리드 크기가 바뀌면(창 너비 등) 다시 잰다.
// 잴 수 없는 환경(테스트의 jsdom 등)에서는 1열로 본다
function useGridColumns() {
  const [columns, setColumns] = useState(1);

  const ref = useCallback((grid: HTMLElement | null) => {
    if (!grid) return;
    const measure = () => {
      const tracks = getComputedStyle(grid).gridTemplateColumns;
      // 계산된 값은 '300px 300px'처럼 열마다 길이 하나. 계산 전 값(repeat 등)은 쓰지 않는다
      const count = /^[\d.]+px( [\d.]+px)*$/.test(tracks)
        ? tracks.split(" ").length
        : 1;
      setColumns(count);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return [columns, ref] as const;
}
