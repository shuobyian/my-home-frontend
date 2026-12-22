import { useEffectEvent, useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

// 다른 화면으로 옮기면 그리기 전에 맨 위로 올린다. 그대로 두면 이전 화면에서 내려 둔 위치가 남아,
// 불러오는 동안 짧아진 화면에 맞춰 올라갔다가 내용이 채워지면 다시 내려가며 덜컹거린다.
// 뒤로·앞으로 가기(POP)는 브라우저가 이전 위치를 되살리고, 검색 조건만 바뀔 때는 보던 위치를 지킨다
export function useScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const scrollToTop = useEffectEvent(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  });
  useLayoutEffect(() => scrollToTop(), [pathname]);
}
