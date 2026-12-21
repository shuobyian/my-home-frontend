import { useImageSrc } from "@/components/common/useImageSrc";
import { getItemImageUrl } from "@/lib/image";
import { PictureIcon } from "@/ui";
import { styles } from "./ItemImage.styles";

interface ItemImageProps {
  name: string;
  // avatar: 목록용 작은 원형, cover: 카드 위쪽을 꽉 채우는 3:2 사진, detail: 상세 화면용 큰 사진
  variant?: "avatar" | "cover" | "detail";
}

// 물품 사진. 사진을 불러오지 못하면 빈 칸 대신 대체 그림을 보여 준다.
export function ItemImage({ name, variant = "avatar" }: ItemImageProps) {
  // 다른 물품으로 바뀌면 다시 불러온다
  const {
    src,
    failed,
    onError: handleError,
  } = useImageSrc(getItemImageUrl(name));
  const alt = `${name} 사진`;
  const frame = variant === "cover" ? styles.cover : styles.avatar;

  if (variant === "detail") {
    // 사진이 없으면 목록 카드와 같은 기본 그림을 사진 자리(정사각형)에 보여 준다
    if (failed) {
      return (
        <span
          role='img'
          aria-label={alt}
          css={[styles.detailFallback, styles.fallback]}
        >
          <PictureIcon />
        </span>
      );
    }
    return (
      <img
        src={src}
        alt={alt}
        width={300}
        css={styles.detail}
        onError={handleError}
      />
    );
  }

  if (failed) {
    return (
      <span role='img' aria-label={alt} css={[frame, styles.fallback]}>
        <PictureIcon />
      </span>
    );
  }

  return (
    <span css={frame}>
      <img src={src} alt={alt} loading='lazy' onError={handleError} />
    </span>
  );
}
