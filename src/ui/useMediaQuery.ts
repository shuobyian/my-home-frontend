import { useCallback, useSyncExternalStore } from "react";

// 미디어 쿼리가 맞는지 돌려주고, 창 크기가 바뀌면 다시 그린다.
// matchMedia가 없는 환경(테스트의 jsdom 등)에서는 맞지 않는 것으로 본다.
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia?.(query);
      list?.addEventListener("change", onChange);
      return () => list?.removeEventListener("change", onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia?.(query).matches ?? false,
    () => false
  );
}
