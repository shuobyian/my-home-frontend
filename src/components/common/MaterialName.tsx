import { ReactNode, useState } from "react";
import { getMaterialImageUrl } from "@/lib/image";
import { PictureIcon } from "@/ui";

const SIZE = 28;

// 기초 재료의 작은 그림. 이름이 바로 옆에 있어 alt는 비운다.
// 그림이 없는 재료는 같은 크기의 기본 그림(PictureIcon)을 보여 이름 줄이 맞도록 한다.
// 이름이 바뀌면(예: 이름 입력 칸) 새 이름의 그림을 다시 불러온다
export function MaterialImage({ name }: { name: string }) {
  const src = getMaterialImageUrl(name);
  // 실패한 주소를 기억해, 다른 이름으로 바뀌면 다시 불러온다(ItemImage와 같은 방식)
  const [failedSrc, setFailedSrc] = useState<string>();

  if (failedSrc === src) {
    return (
      <span
        aria-hidden='true'
        data-testid='material-image-fallback'
        style={{
          flex: "none",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: SIZE,
          height: SIZE,
          fontSize: 16,
          color: "var(--ui-color-primary)",
          background: "var(--ui-color-primary-bg)",
          borderRadius: "var(--ui-radius-sm)",
        }}
      >
        <PictureIcon />
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=''
      width={SIZE}
      height={SIZE}
      loading='lazy'
      style={{ flex: "none" }}
      onError={() => setFailedSrc(src)}
    />
  );
}

interface MaterialNameProps {
  name: string;
  // 이름 대신 보여 줄 내용(예: 굵은 글씨). 없으면 이름을 그대로 쓴다
  children?: ReactNode;
}

// 기초 재료 이름과 그 왼쪽의 작은 그림. 한 줄로 두려면 children을 nowrap으로 감싼다
export function MaterialName({ name, children = name }: MaterialNameProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        // 그림이 글자보다 커서 기준선에 놓이면 위로 뜬다. 표의 다른 칸 글자와 같은 높이에 오도록 줄 가운데에 둔다
        verticalAlign: "middle",
        // 긴 이름(예: 애니멀 포포레스 멤버십 입장권)은 좁은 카드에서 낱말 단위로 줄을 바꾼다
        wordBreak: "keep-all",
      }}
    >
      <MaterialImage name={name} />
      {children}
    </span>
  );
}
