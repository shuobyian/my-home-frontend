import { ReactNode, useId } from "react";
import { CloseButton, Overlay } from "./Overlay";
import { styles } from "./Overlay.styles";

// 닫힐 때 열릴 때의 반대로 살짝 내려가며 작아진다
const MODAL_EXIT: Keyframe[] = [
  { opacity: 1, transform: "none" },
  { opacity: 0, transform: "translateY(8px) scale(0.96)" },
];

interface ModalProps {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  children?: ReactNode;
  // 오른쪽 정렬로 놓는 버튼들
  footer?: ReactNode;
  width?: number;
  // false면 Esc·바깥 클릭·닫기 버튼으로 닫히지 않는다(저장 중 등)
  dismissible?: boolean;
}

export function Modal({
  open,
  title,
  onClose,
  children,
  footer,
  width = 520,
  dismissible = true,
}: ModalProps) {
  const titleId = useId();

  return (
    <Overlay
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      dismissible={dismissible}
      width={width}
      maskCss={styles.modalMask}
      panelCss={styles.modal}
      panelExit={MODAL_EXIT}
    >
      <div css={styles.modalHeader}>
        <h2 id={titleId} css={styles.title}>
          {title}
        </h2>
        <CloseButton onClick={onClose} disabled={!dismissible} />
      </div>
      {children}
      {footer != null && <div css={styles.modalFooter}>{footer}</div>}
    </Overlay>
  );
}
