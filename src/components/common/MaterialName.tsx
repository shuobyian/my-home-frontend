import { ReactNode } from "react";
import { getMaterialImageUrl } from "@/lib/image";

// 기초 재료의 작은 그림. 이름이 바로 옆에 있어 alt는 비운다.
// 그림이 없는 재료는 자리만 남기고 감춰 이름 줄이 맞도록 한다.
// 이름이 바뀌어(예: 이름 입력 칸) 그림을 다시 불러오면 다시 보이게 한다
export function MaterialImage({ name }: { name: string }) {
  return (
    <img
      src={getMaterialImageUrl(name)}
      alt=''
      width={28}
      height={28}
      loading='lazy'
      style={{ flex: "none" }}
      onLoad={(event) => {
        event.currentTarget.style.visibility = "visible";
      }}
      onError={(event) => {
        event.currentTarget.style.visibility = "hidden";
      }}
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
        // 긴 이름(예: 애니멀 포포레스 멤버십 입장권)은 좁은 카드에서 낱말 단위로 줄을 바꾼다
        wordBreak: "keep-all",
      }}
    >
      <MaterialImage name={name} />
      {children}
    </span>
  );
}
