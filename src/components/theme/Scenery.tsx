import { useTheme } from "@/ui";
import { MapleScenery } from "./MapleScenery";
import { MyHomeScenery } from "./MyHomeScenery";

// 화면 맨 위 배경 그림. 본문 뒤에 깔리므로 부모가 쌓는 영역(position·z-index)을 만들어야 한다
export function Scenery() {
  return useTheme() === "MAPLESTORY" ? <MapleScenery /> : <MyHomeScenery />;
}
