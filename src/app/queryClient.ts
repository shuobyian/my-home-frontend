import { trackEvent } from "@/lib/analytics";
import { MutationCache, QueryClient } from "@tanstack/react-query";

declare module "@tanstack/react-query" {
  interface Register {
    // event: 성공했을 때 GA로 보낼 이벤트 이름
    mutationMeta: { event?: string };
  }
}

export const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    // onSuccess는 훅의 onSuccess보다 먼저 불려 로그인 이벤트에 회원 번호가 빠진다. 그 뒤에 불리는 onSettled를 쓴다
    onSettled: (_data, error, _variables, _context, { meta }) => {
      if (!error && meta?.event) trackEvent(meta.event);
    },
  }),
  defaultOptions: {
    queries: {
      retry: 0,
      refetchOnWindowFocus: false,
      // 쿼리 에러는 라우트 ErrorBoundary(app/RouteErrorBoundary)가 받는다
      throwOnError: true,
      // 오프라인이어도 요청을 보내 바로 실패시킨다. v5 기본값('online')은 연결될 때까지
      // 요청을 멈춰 두어 스피너도 오류 안내도 없는 빈 화면이 된다(v3 동작 유지).
      networkMode: "always",
    },
    mutations: {
      // 저장 버튼이 계속 로딩하다가 연결되면 뒤늦게 저장되는 일을 막는다
      networkMode: "always",
    },
  },
});
