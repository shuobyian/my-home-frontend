import { styles } from "@/components/common/Guide.styles";
import { readJSON, STORAGE_KEY, writeJSON } from "@/lib/storage";
import { ReactNode, useId, useState } from "react";
import { getItemIconUrl } from "@/lib/image";
import { ChevronRightIcon, Title, useTheme } from "@/ui";

// 안내를 말하는 NPC의 이름표와 그림(public/item-icons의 물품 아이콘)
const NPCS = {
  dog: { name: "강아지", icon: "애니멀 포포레스 강아지" },
  cat: { name: "고양이", icon: "애니멀 포포레스 고양이" },
  rabbit: { name: "토끼", icon: "애니멀 포포레스 토끼" },
  bear: { name: "곰 인형", icon: "봉제 곰 인형" },
};

interface GuideProps {
  title: ReactNode;
  // 안내를 말하는 NPC
  npc?: keyof typeof NPCS;
  // 화면의 주 버튼(장바구니 등). 768px 이상은 제목 오른쪽, 미만은 카드 맨 아래 오른쪽에 둔다
  action?: ReactNode;
  // 차례로 번호를 붙여 보여 줄 사용 방법(<li>들)
  steps?: ReactNode;
  // 단계 아래에 둘 화면별 내용
  children?: ReactNode;
  // 주면 768px 미만에서 내용을 접을 수 있고, 접은 상태를 이 이름으로 기억한다(다음 방문에도 접힘).
  // 768px 이상은 늘 펼친다. 주 버튼(action)은 접어도 보인다
  collapseId?: string;
}

const collapsedIds = (): string[] => {
  const saved = readJSON(STORAGE_KEY.GUIDE_COLLAPSED);
  return Array.isArray(saved)
    ? saved.filter((id): id is string => typeof id === "string")
    : [];
};

// 화면 위쪽의 사용 안내. 동물 NPC가 말하는 대화창 모양이다
export function Guide({
  title,
  npc = "dog",
  action,
  steps,
  children,
  collapseId,
}: GuideProps) {
  const bodyId = useId();
  const maple = useTheme() === "MAPLESTORY";
  const hasBody = Boolean(steps || children);
  const collapsible = collapseId !== undefined && hasBody;
  const [collapsed, setCollapsed] = useState(
    () => collapsible && collapsedIds().includes(collapseId)
  );

  const toggle = () => {
    if (collapseId === undefined) return;
    const next = !collapsed;
    setCollapsed(next);
    const others = collapsedIds().filter((id) => id !== collapseId);
    writeJSON(
      STORAGE_KEY.GUIDE_COLLAPSED,
      next ? [...others, collapseId] : others
    );
  };

  return (
    <section css={styles.guide}>
      <div css={styles.header}>
        <span css={styles.npc} aria-hidden='true'>
          <img
            src={getItemIconUrl(NPCS[npc].icon)}
            alt=''
            width={64}
            height={64}
            css={styles.portrait}
          />
          <span
            css={[
              styles.npcName,
              maple ? styles.npcNameTag : styles.npcNameOutlined,
            ]}
          >
            {NPCS[npc].name}
          </span>
        </span>
        <Title level={2} css={styles.title}>
          {title}
        </Title>
        {collapsible && (
          <button
            type='button'
            css={styles.toggle}
            aria-label={collapsed ? "안내 펼치기" : "안내 접기"}
            aria-expanded={!collapsed}
            aria-controls={bodyId}
            onClick={toggle}
          >
            <span css={[styles.chevron, !collapsed && styles.chevronOpen]}>
              <ChevronRightIcon />
            </span>
          </button>
        )}
      </div>
      {action && <div css={styles.action}>{action}</div>}
      {hasBody && (
        <div id={bodyId} css={[styles.body, collapsed && styles.bodyCollapsed]}>
          {steps && <ol css={styles.steps}>{steps}</ol>}
          {children}
        </div>
      )}
    </section>
  );
}
