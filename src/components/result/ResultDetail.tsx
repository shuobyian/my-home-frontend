import { ItemImage } from "@/components/common/ItemImage";
import { ActualPrices } from "@/domain/basicMaterial";
import { OwnedCounts, sumShortagePrice } from "@/domain/inventory";
import {
  formatCraftingPrice,
  getTotalCost,
  isGemCrafting,
  requiresAffinity,
} from "@/domain/result";
import { Result } from "@/types/result";
import { formatGold, formatNumber } from "@/lib/format";
import { getItemIconUrl, getMaterialImageUrl } from "@/lib/image";
import { useState } from "react";
import { MaterialTable } from "@/components/result/MaterialTable";
import { styles } from "@/components/result/ResultDetail.styles";
import { Stack, Text } from "@/ui";

interface ResultDetailProps {
  result: Result;
  // 로그인한 회원의 보유 재료. 있으면 필요 금액 아래에 부족 재료비를, 기초 재료 표에 부족 개수를 함께 보여 준다
  owned?: OwnedCounts;
  // 재료 이름별 실제 시세. 있으면 기초 재료 표에 실제 시세 열을 더한다
  actualPrices?: ActualPrices;
  // 기초 재료 표의 재료 값 열 제목(MaterialTable). 없으면 '의뢰 시세'
  priceTitle?: string;
  // 필요 재료 중 물품(하위재료 O)의 결과를 이름으로 찾는다. 찾으면 그 태그를 눌러 그 물품 상세로 넘어간다
  findResult?: (name: string) => Result | undefined;
  onOpenResult?: (result: Result) => void;
}

// 왼쪽에 사진·물품 정보·필요 재료 태그, 오른쪽에 기초 재료 표를 1:1 폭으로 둔다.
// 물품명은 창 제목에 있어 따로 적지 않는다.
// 두 칸이 320px씩 들어가지 않으면 표가 아래로 내려간다
export function ResultDetail({
  result,
  owned,
  actualPrices,
  priceTitle,
  findResult,
  onOpenResult,
}: ResultDetailProps) {
  const lacking = owned ? sumShortagePrice(result.materials, owned) : 0;

  return (
    <Stack gap='var(--ui-space-5)' align='flex-start' wrap>
      <Stack vertical gap='var(--ui-space-4)' style={{ flex: "1 1 320px" }}>
        <ItemImage name={result.name} variant='detail' />
        <dl css={styles.info}>
          <dt>{requiresAffinity(result) ? "필요 미미 호감도" : "필요 레벨"}</dt>
          <dd>Lv.{result.level} 이상</dd>
          <dt>필요 금액</dt>
          <dd>
            <Text strong>
              {formatGold(getTotalCost(result))}
              {isGemCrafting(result) && ` + ${formatCraftingPrice(result)}`}
            </Text>
            <div css={styles.breakdown}>
              재료비 {formatGold(result.totalPrice)} + 제작비{" "}
              {formatCraftingPrice(result)}
            </div>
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
        <div css={styles.section}>
          <Text strong>필요 재료</Text>
          <div css={styles.materials}>
            {result.product.materials.map((material) => {
              const label = `${material.name} ${formatNumber(material.count)}개`;
              const icon = (
                <TagIcon
                  src={
                    material.basic
                      ? getMaterialImageUrl(material.name)
                      : getItemIconUrl(material.name)
                  }
                />
              );
              // 기초 재료(시세)는 상세가 없다
              const target = material.basic
                ? undefined
                : findResult?.(material.name);
              return target && onOpenResult ? (
                <button
                  key={material.name}
                  type='button'
                  css={[styles.material, styles.materialLink]}
                  aria-label={`${material.name} 상세로 이동`}
                  onClick={() => onOpenResult(target)}
                >
                  {icon}
                  {label}
                </button>
              ) : (
                <span key={material.name} css={styles.material}>
                  {icon}
                  {label}
                </span>
              );
            })}
          </div>
        </div>
      </Stack>
      {/* 표가 넓으면 칸을 넓히지 않고 표 안에서 가로로 스크롤한다 */}
      <Stack vertical style={{ flex: "1 1 320px", minWidth: 0 }}>
        <Text strong>기초 재료</Text>
        <MaterialTable
          materials={result.materials}
          owned={owned}
          actualPrices={actualPrices}
          priceTitle={priceTitle}
        />
      </Stack>
    </Stack>
  );
}

// 필요 재료 태그 왼쪽의 작은 그림(기초 재료는 재료 그림, 물품은 물품 아이콘).
// 이름이 바로 옆에 있어 alt는 비운다. 그림이 없으면(사진이 없는 물품 등) 상세 사진과 같은
// 기본 그림(myhome.png)을 동그랗게 보여 주고, 그것마저 없으면 자리를 차지하지 않게 감춘다
const DEFAULT_TAG_ICON = `${import.meta.env.BASE_URL}myhome.png`;

function TagIcon({ src }: { src: string }) {
  // 실패한 주소를 기억해, 다른 그림으로 바뀌면 다시 불러온다
  const [failed, setFailed] = useState<string[]>([]);
  const current = failed.includes(src)
    ? failed.includes(DEFAULT_TAG_ICON)
      ? undefined
      : DEFAULT_TAG_ICON
    : src;
  if (!current) return null;
  return (
    <img
      key={current}
      src={current}
      alt=''
      width={20}
      height={20}
      loading='lazy'
      css={[
        styles.tagIcon,
        current === DEFAULT_TAG_ICON && styles.tagIconDefault,
      ]}
      onError={() => setFailed((list) => [...list, current])}
    />
  );
}
