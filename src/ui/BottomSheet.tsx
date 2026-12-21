import { ReactNode, useId } from "react";
import { MarqueeText } from "./MarqueeText";
import { CloseButton, Overlay } from "./Overlay";
import { styles } from "./Overlay.styles";

// 닫힐 때 열릴 때처럼 아래로 내려간다
const SHEET_EXIT: Keyframe[] = [
  { transform: "none" },
  { transform: "translateY(100%)" },
];

interface BottomSheetProps {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  children?: ReactNode;
}

// 화면 아래에서 올라오는 시트(좁은 화면용). 항상 Esc·바깥 누르기·닫기 버튼으로 닫힌다.
// 제목은 한 줄로 두고, 길면 글자가 옆으로 흘러간다(좁은 화면에서 제목이 시트 위를 차지하지 않게)
export function BottomSheet({
  open,
  title,
  onClose,
  children,
}: BottomSheetProps) {
  const titleId = useId();

  return (
    <Overlay
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      panelCss={styles.sheet}
      panelExit={SHEET_EXIT}
    >
      <div aria-hidden='true' css={styles.sheetHandle} />
      <div css={styles.sheetHeader}>
        <h2 id={titleId} css={styles.title}>
          <MarqueeText>{title}</MarqueeText>
        </h2>
        <CloseButton onClick={onClose} />
      </div>
      <div css={styles.sheetBody}>{children}</div>
    </Overlay>
  );
}
