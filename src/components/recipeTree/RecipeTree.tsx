import { childNodes, RecipeNode } from "@/domain/recipeTree";
import { getItemIconUrl, getMaterialImageUrl } from "@/lib/image";
import { formatNumber } from "@/lib/format";
import { Product } from "@/types/product";
import { Text } from "@/ui";
import { useState } from "react";
import { styles } from "./RecipeTree.styles";

interface RecipeTreeProps {
  roots: readonly RecipeNode[];
  index: ReadonlyMap<string, Product>;
}

// 물품 → 하위 물품 → 기초 재료로 접고 펴는 트리. 네이티브 details라 키보드로도 연다.
export function RecipeTree({ roots, index }: RecipeTreeProps) {
  return (
    <ul css={styles.list}>
      {roots.map((node) => (
        <TreeItem key={node.name} node={node} index={index} />
      ))}
    </ul>
  );
}

function TreeItem({
  node,
  index,
}: {
  node: RecipeNode;
  index: ReadonlyMap<string, Product>;
}) {
  // 연 칸의 자식만 그린다
  const [open, setOpen] = useState(false);

  if (node.kind !== "product") {
    return (
      <li css={styles.leaf}>
        <Row node={node} />
      </li>
    );
  }
  return (
    <li>
      <details onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary css={styles.summary}>
          <Row node={node} />
        </summary>
        {open && (
          <ul css={styles.children}>
            {childNodes(node, index).map((child) => (
              <TreeItem key={child.name} node={child} index={index} />
            ))}
          </ul>
        )}
      </details>
    </li>
  );
}

const NOTES: Partial<Record<RecipeNode["kind"], string>> = {
  missing: "물품 없음",
  cycle: "순환 — 위쪽에 같은 물품이 있어 펼치지 않습니다",
};

function Row({ node }: { node: RecipeNode }) {
  const note = NOTES[node.kind];
  return (
    <span css={styles.row}>
      <img
        src={
          node.kind === "basic"
            ? getMaterialImageUrl(node.name)
            : getItemIconUrl(node.name)
        }
        alt=''
        width={20}
        height={20}
        loading='lazy'
        css={styles.icon}
        // 그림이 없는 물품·재료도 있어, 자리는 두고 감춘다
        onError={(e) => (e.currentTarget.style.visibility = "hidden")}
      />
      <span>{node.name}</span>
      {node.path.length > 1 && (
        <Text tone='secondary'>
          ×{formatNumber(node.count)}
          {node.total !== node.count && ` (총 ${formatNumber(node.total)})`}
        </Text>
      )}
      {note && <Text tone='danger'>{note}</Text>}
    </span>
  );
}
