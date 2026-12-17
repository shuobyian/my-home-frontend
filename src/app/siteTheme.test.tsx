import { act, render, screen, waitFor } from "@testing-library/react";
import { AppProviders } from "@/app/providers";
import { STORAGE_KEY } from "@/lib/storage";
import { useTheme } from "@/ui";

const api = vi.hoisted(() => ({ fetchSiteSetting: vi.fn() }));
vi.mock("@/apis/siteSetting", () => ({
  fetchSiteSetting: () => api.fetchSiteSetting(),
  updateSiteSetting: vi.fn(),
}));

function Current() {
  return <div>지금 테마 {useTheme()}</div>;
}

const renderApp = () =>
  render(
    <AppProviders>
      <Current />
    </AppProviders>
  );
const saved = () => localStorage.getItem(STORAGE_KEY.THEME);
// 요청이 성공이든 실패든 끝날 때까지 기다린다
const settled = async () => {
  await waitFor(() => expect(api.fetchSiteSetting).toHaveBeenCalled());
  await Promise.allSettled([api.fetchSiteSetting.mock.results[0].value]);
};

beforeEach(() => {
  localStorage.clear();
  api.fetchSiteSetting.mockReset();
});

describe("사이트 테마", () => {
  it("처음에는 기본 테마로 그리고, 서버가 정한 테마를 받으면 바꾸고 기억한다", async () => {
    let answer: (setting: { theme: string }) => void = () => {};
    api.fetchSiteSetting.mockReturnValue(
      new Promise((resolve) => {
        answer = resolve;
      })
    );
    renderApp();
    expect(screen.getByText("지금 테마 MYHOME")).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe("MYHOME");

    await act(async () => answer({ theme: "MAPLESTORY" }));
    expect(await screen.findByText("지금 테마 MAPLESTORY")).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe("MAPLESTORY");
    // index.html의 스크립트가 비교하는 모양 그대로 적는다
    expect(saved()).toBe('"MAPLESTORY"');
  });

  it("서버에 닿지 못하면 오류 화면 없이 지난번 테마를 쓴다", async () => {
    localStorage.setItem(STORAGE_KEY.THEME, '"MAPLESTORY"');
    api.fetchSiteSetting.mockRejectedValue(new Error("network"));
    renderApp();
    await settled();
    expect(await screen.findByText("지금 테마 MAPLESTORY")).toBeInTheDocument();
  });

  it("모르는 테마를 받으면 기본 테마로 그리고 기억하지 않는다", async () => {
    api.fetchSiteSetting.mockResolvedValue({ theme: "WINTER" });
    renderApp();
    await settled();
    expect(await screen.findByText("지금 테마 MYHOME")).toBeInTheDocument();
    expect(saved()).toBeNull();
  });
});
