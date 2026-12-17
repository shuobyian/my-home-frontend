import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { MyHomeError } from "@/apis/errors";
import { ThemeManagePage } from "@/pages/manage/ThemeManagePage";
import { UIProvider } from "@/ui";

const api = vi.hoisted(() => ({
  fetchSiteSetting: vi.fn(),
  updateSiteSetting: vi.fn(),
}));
vi.mock("@/apis/siteSetting", () => ({
  fetchSiteSetting: () => api.fetchSiteSetting(),
  updateSiteSetting: (body: unknown) => api.updateSiteSetting(body),
}));

const renderPage = () =>
  render(
    <QueryClientProvider
      client={
        new QueryClient({
          defaultOptions: { queries: { retry: 0 }, mutations: { retry: 0 } },
        })
      }
    >
      <UIProvider>
        <ThemeManagePage />
      </UIProvider>
    </QueryClientProvider>
  );

const activeCard = () => {
  const [card, ...others] = screen
    .getAllByRole("listitem")
    .filter((item) => within(item).queryByText("적용 중"));
  expect(others).toHaveLength(0);
  return card;
};

beforeEach(() => {
  localStorage.clear();
  api.fetchSiteSetting.mockReset();
  api.updateSiteSetting.mockReset();
  api.fetchSiteSetting.mockResolvedValue({ theme: "MYHOME" });
});

describe("ThemeManagePage", () => {
  it("지금 적용된 테마를 표시하고, 다른 테마를 적용하면 표시가 옮겨 간다", async () => {
    api.updateSiteSetting.mockResolvedValue({ theme: "MAPLESTORY" });
    renderPage();

    const apply = await screen.findByRole("button", {
      name: "메이플스토리 테마 적용",
    });
    expect(
      within(activeCard()).getByRole("heading", { name: "놀러와 마이홈" })
    ).toBeInTheDocument();

    fireEvent.click(apply);
    expect(
      await screen.findByText(
        "모든 방문자에게 메이플스토리 테마를 적용했습니다."
      )
    ).toBeInTheDocument();
    expect(api.updateSiteSetting).toHaveBeenCalledWith({ theme: "MAPLESTORY" });
    expect(
      within(activeCard()).getByRole("heading", { name: "메이플스토리" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "놀러와 마이홈 테마 적용" })
    ).toBeEnabled();
  });

  it("적용하지 못하면 이유를 보여 주고 표시를 그대로 둔다", async () => {
    api.updateSiteSetting.mockRejectedValue(
      new MyHomeError({ message: "관리자만 쓸 수 있습니다.", status: 403 })
    );
    renderPage();

    fireEvent.click(
      await screen.findByRole("button", { name: "메이플스토리 테마 적용" })
    );
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "관리자만 쓸 수 있습니다."
    );
    expect(
      within(activeCard()).getByRole("heading", { name: "놀러와 마이홈" })
    ).toBeInTheDocument();
  });

  it("설정을 불러오지 못하면 다시 불러올 수 있다", async () => {
    api.fetchSiteSetting.mockRejectedValueOnce(
      new MyHomeError({ message: "서버 오류", status: 500 })
    );
    renderPage();

    fireEvent.click(
      await screen.findByRole("button", { name: "다시 불러오기" })
    );
    await waitFor(() => expect(activeCard()).toBeInTheDocument());
  });
});
