import { css, SerializedStyles } from "@emotion/react";
import { useState } from "react";
import { Modal } from "@/ui";

const styles = {
  button: css`
    display: block;
    max-width: 100%;
    padding: 0;
    cursor: zoom-in;
    background: none;
    border: 0;
  `,

  // 작은 사진도 창 폭까지 키우되, 세로로 긴 사진은 창이 화면을 넘지 않는 높이에 맞춘다
  large: css`
    display: block;
    width: 100%;
    max-height: max(240px, calc(100dvh - 200px));
    object-fit: contain;
  `,
};

interface ZoomablePhotoProps {
  src: string;
  alt: string;
  // 크게 보는 창의 제목
  title: string;
  // 누르기 전 작은 사진의 모양
  photoCss: SerializedStyles;
}

// 누르면 창을 열어 크게 보여 주는 사진
export function ZoomablePhoto({
  src,
  alt,
  title,
  photoCss,
}: ZoomablePhotoProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type='button'
        css={styles.button}
        title='크게 보기'
        aria-haspopup='dialog'
        onClick={() => setOpen(true)}
      >
        <img src={src} alt={alt} css={photoCss} />
      </button>
      <Modal
        open={open}
        title={title}
        width={1080}
        onClose={() => setOpen(false)}
      >
        <img src={src} alt={alt} css={styles.large} />
      </Modal>
    </>
  );
}
