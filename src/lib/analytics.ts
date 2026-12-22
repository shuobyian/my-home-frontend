import { getAuthSession, subscribeAuthSession } from "@/lib/authSession";

// Google Analytics(GA4). gtag 함수는 index.html의 스크립트가 만든다(테스트에는 없다).
// 화면 이동(page_view)은 GA의 '향상된 측정'이 주소 변경을 보고 직접 보내므로 여기서 또 보내지 않는다.
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const MEASUREMENT_ID = "G-3VFP4SQKR6";

// 로그인한 회원을 회원 번호로 구분한다. GA 약관상 아이디·닉네임처럼 사람을 알아볼 수 있는 값은 보내지 않는다.
// 첫 page_view에도 회원 번호가 붙도록 config보다 먼저 정한다
export function initAnalytics() {
  let userId = getAuthSession()?.user.id;
  if (userId !== undefined) window.gtag?.("set", "user_id", String(userId));
  window.gtag?.("config", MEASUREMENT_ID);

  return subscribeAuthSession(() => {
    const next = getAuthSession()?.user.id;
    if (next === userId) return;
    userId = next;
    // 로그아웃하면 빈 문자열이 아니라 null을 보내야 한다
    window.gtag?.("set", "user_id", next === undefined ? null : String(next));
  });
}

// 사용자가 한 작업을 이벤트로 보낸다
export function trackEvent(name: string, params?: Record<string, unknown>) {
  window.gtag?.("event", name, params);
}
