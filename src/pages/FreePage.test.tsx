import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ROUTES } from "@/app/routes";
import { FreePage } from "@/pages/FreePage";
import { readJSON, STORAGE_KEY, writeJSON } from "@/lib/storage";
import { MemoryRouter, Route, Routes } from "react-router";
import { CartProvider } from "@/state/cart";
import { BasicMaterial } from "@/types/basicMaterial";
import { UIProvider } from "@/ui";

// 화면 코드는 apis/를 직접 가져오지 않으므로(레이어 규칙) 모듈 경로로만 모킹한다
const mockedFetchBasicMaterials = vi.hoisted(() => vi.fn());
vi.mock("@/apis/basicMaterial", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  fetchBasicMaterials: () => mockedFetchBasicMaterials(),
}));

const wood: BasicMaterial = { id: 1, name: "원목", price: 500 };
const egg: BasicMaterial = { id: 84, name: "이스터 에그", price: 0 };

function renderFree() {
  return render(
    <QueryClientProvider
      client={new QueryClient({ defaultOptions: { queries: { retry: 0 } } })}
    >
      <UIProvider>
        <CartProvider>
          <MemoryRouter initialEntries={[ROUTES.FREE]}>
            <Routes>
              <Route path={ROUTES.FREE} element={<FreePage />} />
              <Route path={ROUTES.FREE_RESULT} element={<div>결과 화면</div>} />
            </Routes>
          </MemoryRouter>
        </CartProvider>
      </UIProvider>
    </QueryClientProvider>
  );
}

beforeEach(() => {
  localStorage.clear();
  mockedFetchBasicMaterials.mockResolvedValue([]);
});

describe("FreePage", () => {
  it("시세 입력 안내와 함께 장바구니 버튼을 보여 주고, 누르면 서랍을 연다", async () => {
    renderFree();

    expect(
      screen.getByText(
        "시세 조작 모드는 직접 재료의 시세를 입력할 수 있는 모드입니다."
      )
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "장바구니" }));

    expect(
      await screen.findByRole("dialog", { name: "시세 조작 모드 장바구니" })
    ).toBeInTheDocument();
  });

  it("저장본에 없는 서버 재료를 표에 덧붙이고, 저장해 둔 입력값은 지킨다", async () => {
    writeJSON(STORAGE_KEY.BASIC_MATERIAL, [{ ...wood, price: 700 }]);
    mockedFetchBasicMaterials.mockResolvedValue([wood, egg]);
    renderFree();

    expect(await screen.findByLabelText("이스터 에그 시세")).toHaveValue("0");
    expect(screen.getByLabelText("원목 시세")).toHaveValue("700");
    expect(
      screen.getByText("새 재료 1개를 시세에 추가했습니다.")
    ).toBeInTheDocument();

    // 덧붙은 재료도 결과를 만들 때 저장본에 포함된다
    fireEvent.click(screen.getByRole("button", { name: "결과 만들기" }));
    expect(await screen.findByText("결과 화면")).toBeInTheDocument();
    expect(readJSON(STORAGE_KEY.BASIC_MATERIAL)).toEqual([
      { ...wood, price: 700 },
      egg,
    ]);
  });

  it("덧붙일 재료가 없으면 저장본 그대로 두고 알리지 않는다", async () => {
    writeJSON(STORAGE_KEY.BASIC_MATERIAL, [{ ...wood, price: 700 }]);
    mockedFetchBasicMaterials.mockResolvedValue([wood]);
    renderFree();

    // 서버 시세가 도착하면 '서버 시세 불러오기'가 켜진다
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "서버 시세 불러오기" })
      ).toBeEnabled()
    );
    expect(screen.getByLabelText("원목 시세")).toHaveValue("700");
    expect(screen.queryByText(/새 재료/)).not.toBeInTheDocument();
  });

  it("새 키에 저장본이 없으면 이전 키(my-home-market)의 값을 쓰고, 새 키에 저장하면 이전 키를 지운다", async () => {
    writeJSON(STORAGE_KEY.LEGACY_BASIC_MATERIAL, [{ ...wood, price: 700 }]);
    mockedFetchBasicMaterials.mockResolvedValue([wood]);
    renderFree();

    expect(await screen.findByLabelText("원목 시세")).toHaveValue("700");
    fireEvent.click(screen.getByRole("button", { name: "결과 만들기" }));
    expect(await screen.findByText("결과 화면")).toBeInTheDocument();

    expect(readJSON(STORAGE_KEY.BASIC_MATERIAL)).toEqual([
      { ...wood, price: 700 },
    ]);
    expect(readJSON(STORAGE_KEY.LEGACY_BASIC_MATERIAL)).toBeUndefined();
  });

  it("저장본이 없으면 서버 시세로 채운다", async () => {
    mockedFetchBasicMaterials.mockResolvedValue([wood, egg]);
    renderFree();

    expect(await screen.findByLabelText("원목 시세")).toHaveValue("500");
    expect(screen.getByLabelText("이스터 에그 시세")).toHaveValue("0");
    expect(screen.queryByText(/새 재료/)).not.toBeInTheDocument();
  });
});
