import { ReactNode, useId } from "react";
import { CloseButton, Overlay } from "./Overlay";
import { styles } from "./Overlay.styles";

// 닫힐 때 열릴 때처럼 오른쪽으로 빠진다
const DRAWER_EXIT: Keyframe[] = [
  { transform: "none" },
  { transform: "translateX(100%)" },
];

interface DrawerProps {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  children?: ReactNode;
  // 머리 오른쪽에 놓는 동작(예: 전체 삭제 버튼)
  extra?: ReactNode;
  // 아래에 고정되는 영역(예: 합산 버튼). 본문이 길어 스크롤해도 늘 보인다
  footer?: ReactNode;
  width?: number;
}

// 오른쪽에서 나오는 서랍. 항상 Esc·바깥 클릭·닫기 버튼으로 닫힌다.
export function Drawer({
  open,
  title,
  onClose,
  children,
  extra,
  footer,
  width = 378,
}: DrawerProps) {
  const titleId = useId();

  return (
    <Overlay
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      width={width}
      panelCss={styles.drawer}
      panelExit={DRAWER_EXIT}
    >
      <div css={styles.drawerHeader}>
        <CloseButton onClick={onClose} />
        <h2 id={titleId} css={styles.title}>
          {title}
        </h2>
        {extra}
      </div>
      <div css={styles.drawerBody}>{children}</div>
      {footer && <div css={styles.drawerFooter}>{footer}</div>}
    </Overlay>
  );
}
