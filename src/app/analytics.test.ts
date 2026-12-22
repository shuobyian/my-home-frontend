import { queryClient } from "@/app/queryClient";
import { initAnalytics } from "@/lib/analytics";
import { clearAuthSession, saveAuthSession } from "@/lib/authSession";
import { AuthSession } from "@/types/auth";
import { MutationObserver } from "@tanstack/react-query";

const session: AuthSession = {
  token: "token",
  expiresAt: "2999-01-01T00:00:00Z",
  user: {
    id: 7,
    username: "tester",
    nickname: "테스터",
    isAdmin: false,
    verification: "APPROVED",
    rejectReason: "",
  },
};

const gtag = vi.fn();
let stop: () => void;

beforeEach(() => {
  window.gtag = gtag;
});

afterEach(() => {
  stop();
  clearAuthSession();
  delete window.gtag;
  gtag.mockReset();
});

it("로그인해 있으면 첫 화면 조회보다 먼저 회원 번호를 정하고, 로그아웃하면 지운다", () => {
  saveAuthSession(session);
  stop = initAnalytics();
  clearAuthSession();

  expect(gtag.mock.calls).toEqual([
    ["set", "user_id", "7"],
    ["config", expect.any(String)],
    ["set", "user_id", null],
  ]);
});

it("로그인 이벤트는 회원 번호를 정한 뒤에 보내고, 실패한 작업은 보내지 않는다", async () => {
  stop = initAnalytics();
  gtag.mockClear();

  await new MutationObserver(queryClient, {
    meta: { event: "login" },
    mutationFn: async () => session,
    onSuccess: (data: AuthSession) => saveAuthSession(data),
  }).mutate();
  await new MutationObserver(queryClient, {
    meta: { event: "failed" },
    mutationFn: () => Promise.reject(new Error("실패")),
  })
    .mutate()
    .catch(() => {});

  expect(gtag.mock.calls).toEqual([
    ["set", "user_id", "7"],
    ["event", "login", undefined],
  ]);
});
