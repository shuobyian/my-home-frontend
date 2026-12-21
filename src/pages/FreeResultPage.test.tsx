import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { ROUTES } from "@/app/routes";
import { FreeResultPage } from "@/pages/FreeResultPage";
import { MemoryRouter, Route, Routes } from "react-router";
import { CartProvider } from "@/state/cart";
import { createProduct, createResult } from "@/test/fixtures";
import { UIProvider } from "@/ui";

// 계산 API는 부르지 않아야 한다(시세가 올바를 때만 계산)
const mockedCalculate = vi.hoisted(() => vi.fn());
vi.mock("@/apis/result", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  calculateResults: (body: unknown) => mockedCalculate(body),
}));

// 실제 시세(useActualPrices)는 서버를 부르지 않고 빈 목록으로 둔다
vi.mock("@/apis/basicMaterial", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  fetchBasicMaterials: () => Promise.resolve([]),
}));

function renderWithState(state: unknown) {
  return render(
    <QueryClientProvider
      client={new QueryClient({ defaultOptions: { queries: { retry: 0 } } })}
    >
      <UIProvider>
        <CartProvider>
          <MemoryRouter
            initialEntries={[{ pathname: ROUTES.FREE_RESULT, state }]}
          >
            <Routes>
              <Route path={ROUTES.FREE} element={<div>시세 입력 화면</div>} />
              <Route path={ROUTES.FREE_RESULT} element={<FreeResultPage />} />
            </Routes>
          </MemoryRouter>
        </CartProvider>
      </UIProvider>
    </QueryClientProvider>
  );
}

describe("FreeResultPage", () => {
  it.each([
    ["state 없이 직접 들어온 경우", null],
    ["시세 형식이 맞지 않는 경우", { basicMaterials: [{ name: "원목" }] }],
    ["시세가 배열이 아닌 경우", { basicMaterials: "원목" }],
  ])("%s 시세 입력 화면으로 돌려보낸다", async (_, state) => {
    renderWithState(state);

    expect(await screen.findByText("시세 입력 화면")).toBeInTheDocument();
    expect(mockedCalculate).not.toHaveBeenCalled();
  });

  it("올바른 시세면 그 시세로 계산한다", async () => {
    mockedCalculate.mockResolvedValue({ results: [] });
    renderWithState({ basicMaterials: [{ id: 1, name: "원목", price: 500 }] });

    expect(
      await screen.findByText("입력한 시세로 계산한 결과")
    ).toBeInTheDocument();
    expect(mockedCalculate).toHaveBeenCalledWith({
      basicMaterials: [{ id: 1, name: "원목", price: 500 }],
    });
  });

  it("담은 물품을 확인할 수 있게 장바구니 버튼을 둔다", async () => {
    mockedCalculate.mockResolvedValue({ results: [] });
    renderWithState({ basicMaterials: [{ id: 1, name: "원목", price: 500 }] });

    expect(
      await screen.findByRole("button", { name: "장바구니" })
    ).toBeInTheDocument();
  });

  it("결과를 3줄씩 나누고, 검색어가 바뀌면 첫 쪽부터 보인다", async () => {
    mockedCalculate.mockResolvedValue({
      // 재료가 같으면 카드 하나로 묶이므로 물품마다 재료를 다르게 둔다
      results: Array.from({ length: 7 }, (_, index) =>
        createResult({
          id: index + 1,
          name: `물품 ${index + 1}`,
          product: createProduct({
            id: index + 1,
            name: `물품 ${index + 1}`,
            materials: [{ name: `재료 ${index + 1}`, basic: true, count: 1 }],
          }),
        })
      ),
    });
    renderWithState({ basicMaterials: [{ id: 1, name: "원목", price: 500 }] });

    // jsdom은 그리드 열을 잴 수 없어 1열로 본다 → 3개씩
    const cardNames = () =>
      within(screen.getByRole("list", { name: "결과 목록" }))
        .getAllByRole("heading")
        .map((heading) => heading.textContent);
    await screen.findByRole("heading", { name: "물품 1" });
    expect(cardNames()).toEqual(["물품 1", "물품 2", "물품 3"]);

    fireEvent.click(screen.getByRole("button", { name: "3 페이지" }));
    expect(cardNames()).toEqual(["물품 7"]);

    fireEvent.change(screen.getByRole("textbox", { name: "물품명 입력" }), {
      target: { value: "물품" },
    });
    await waitFor(() =>
      expect(cardNames()).toEqual(["물품 1", "물품 2", "물품 3"])
    );
  });
});
