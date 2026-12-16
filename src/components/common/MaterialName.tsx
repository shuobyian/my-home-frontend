import { ReactNode } from "react";
import { getMaterialImageUrl } from "@/lib/image";

interface MaterialNameProps {
  name: string;
  // 이름 대신 보여 줄 내용(예: 굵은 글씨). 없으면 이름을 그대로 쓴다
  children?: ReactNode;
}

// 기초 재료 이름과 그 왼쪽의 작은 그림. 이름이 바로 옆에 있어 alt는 비운다.
// 그림이 없는 재료는 자리만 남기고 감춰 이름 줄이 맞도록 한다
export function MaterialName({ name, children = name }: MaterialNameProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        whiteSpace: "nowrap",
      }}
    >
      <img
        src={getMaterialImageUrl(name)}
        alt=''
        width={28}
        height={28}
        loading='lazy'
        style={{ flex: "none" }}
        onError={(event) => {
          event.currentTarget.style.visibility = "hidden";
        }}
      />
      {children}
    </span>
  );
}
