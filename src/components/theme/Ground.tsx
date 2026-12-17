import { useTheme } from "@/ui";
import { MyHomeFloor } from "./MyHomeFloor";
import { Terrain } from "./Terrain";

// 화면 맨 아래 바닥 그림(장식). 자리와 높이는 부모가 정한다
export function Ground() {
  if (useTheme() === "MYHOME") return <MyHomeFloor />;
  return (
    <svg width='100%' height='100%' aria-hidden='true' focusable='false'>
      <Terrain />
    </svg>
  );
}
