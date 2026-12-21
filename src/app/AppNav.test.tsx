import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { fetchMembers, logout } from "@/apis/auth";
import { MyHomeError } from "@/apis/errors";
import { AppNav, HeaderAccountNav } from "@/app/AppNav";
import {
  clearAuthSession,
  getAuthSession,
  saveAuthSession,
} from "@/lib/authSession";
import { createSession } from "@/test/fixtures";
import {
  InitialEntry,
  MemoryRouter,
  Route,
  Routes,
  useLocation,
} from "react-router";

vi.mock("@/apis/auth", () => ({ logout: vi.fn(), fetchMembers: vi.fn() }));
const mockedLogout = vi.mocked(logout);
const mockedFetchMembers = vi.mocked(fetchMembers);

// 로그인 화면 대신, 로그인 뒤 돌아올 주소와 그 화면의 state를 보여 준다
function LoginProbe() {
  const { state } = useLocation();
  return (
    <>
      <div data-testid='login-from'>{state?.from}</div>
      <div data-testid='login-from-state'>
        {JSON.stringify(state?.fromState)}
      </div>
    </>
  );
}

function renderNav(path: InitialEntry = "/walnut") {
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter initialEntries={[path]}>
        <AppNav />
        <Routes>
          <Route path='/login' element={<LoginProbe />} />
          <Route path='*' element={null} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

const ADMIN_LABELS = [
  "Raw 엑셀 데이터",
  "물품 리스트",
  "기초 재료 관리",
  "데이터 점검",
  "회원 인증",
];

// jsdom은 미디어 쿼리를 적용하지 않아 768px 미만처럼 관리자 메뉴가 접혀 있다. 버튼을 눌러 연다
function openAdminMenu() {
  fireEvent.click(screen.getByRole("button", { name: "관리자 메뉴" }));
}

// 인증 대기 회원 수(관리자 메뉴 뱃지). 기본은 0명
function mockPendingCount(totalElements: number) {
  mockedFetchMembers.mockResolvedValue({
    content: [],
    totalElements,
    totalPages: totalElements > 0 ? totalElements : 0,
    page: 0,
    size: 1,
  } as unknown as Awaited<ReturnType<typeof fetchMembers>>);
}

beforeEach(() => {
  clearAuthSession();
  mockedFetchMembers.mockReset();
  mockPendingCount(0);
});

describe("AppNav 메뉴 구분", () => {
  it("로그인하지 않았으면 누구나 쓰는 메뉴만 보여 주고 관리자 메뉴는 감춘다(장바구니는 메뉴에 두지 않는다)", () => {
    renderNav();

    const nav = screen.getByRole("navigation", { name: "주 메뉴" });
    for (const name of ["홈", "호두작", "시세 조작 모드", "레시피 트리"]) {
      expect(within(nav).getByRole("link", { name })).toBeInTheDocument();
    }
    expect(
      within(nav).queryByRole("button", { name: /장바구니/ })
    ).not.toBeInTheDocument();
    for (const name of ADMIN_LABELS) {
      expect(within(nav).queryByRole("link", { name })).not.toBeInTheDocument();
    }
  });

  it("보유 재료 메뉴는 로그인한 회원에게만 보여 준다", () => {
    renderNav();
    expect(
      screen.queryByRole("link", { name: "보유 재료" })
    ).not.toBeInTheDocument();

    act(() => saveAuthSession(createSession({}, { isAdmin: false })));

    expect(screen.getByRole("link", { name: "보유 재료" })).toHaveAttribute(
      "href",
      "/inventory"
    );
  });

  it("닉네임 인증 전 회원에게는 회원 메뉴를 감춘다(비로그인과 같다)", () => {
    for (const verification of ["NONE", "PENDING", "REJECTED"] as const) {
      saveAuthSession(createSession({}, { isAdmin: false, verification }));
      const { unmount } = renderNav();

      for (const name of ["보유 재료", "제보 게시판"]) {
        expect(screen.queryByRole("link", { name })).not.toBeInTheDocument();
      }
      unmount();
    }
  });

  it("관리자가 아닌 회원에게도 관리자 메뉴를 감춘다", () => {
    saveAuthSession(
      createSession(
        {},
        { username: "member", nickname: "늘흰", isAdmin: false }
      )
    );
    renderNav();

    for (const name of ADMIN_LABELS) {
      expect(screen.queryByRole("link", { name })).not.toBeInTheDocument();
    }
    expect(
      screen.queryByRole("navigation", { name: "관리자 메뉴" })
    ).not.toBeInTheDocument();
  });

  it("관리자에게는 관리자 메뉴를 주 메뉴와 따로 보여 준다", () => {
    saveAuthSession(createSession({}, { nickname: "운영자" }));
    renderNav();
    openAdminMenu();

    const adminNav = screen.getByRole("navigation", { name: "관리자 메뉴" });
    const mainNav = screen.getByRole("navigation", { name: "주 메뉴" });
    for (const name of ADMIN_LABELS) {
      expect(within(adminNav).getByRole("link", { name })).toBeInTheDocument();
      expect(
        within(mainNav).queryByRole("link", { name })
      ).not.toBeInTheDocument();
    }
  });

  it("인증 대기 회원이 있으면 관리자 메뉴 버튼과 회원 인증 메뉴에 수를 뱃지로 보인다", async () => {
    mockPendingCount(3);
    saveAuthSession(createSession());
    renderNav();

    const toggle = await screen.findByRole("button", {
      name: /^관리자 메뉴\s*\(인증 대기 3건\)$/,
    });
    expect(mockedFetchMembers).toHaveBeenCalledWith({
      page: 0,
      size: 1,
      verification: "PENDING",
    });
    fireEvent.click(toggle);
    expect(
      screen.getByRole("link", { name: /^회원 인증\s*\(인증 대기 3건\)$/ })
    ).toBeInTheDocument();
  });

  it("인증 대기 회원이 없거나 관리자가 아니면 뱃지를 보이지 않는다", async () => {
    saveAuthSession(createSession());
    renderNav();
    await vi.waitFor(() => expect(mockedFetchMembers).toHaveBeenCalled());
    openAdminMenu();
    expect(screen.getByRole("link", { name: "회원 인증" })).toBeInTheDocument();

    mockedFetchMembers.mockClear();
    act(() => saveAuthSession(createSession({}, { isAdmin: false })));
    expect(mockedFetchMembers).not.toHaveBeenCalled();
  });

  it("관리자의 로그인이 풀리면 관리자 메뉴가 사라진다", async () => {
    saveAuthSession(createSession());
    renderNav();
    openAdminMenu();
    expect(
      screen.getByRole("link", { name: "물품 리스트" })
    ).toBeInTheDocument();

    clearAuthSession();

    expect(
      await screen.findByRole("button", { name: "로그인" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "물품 리스트" })
    ).not.toBeInTheDocument();
  });

  it("관리자 메뉴는 버튼으로 열고, 메뉴를 고르거나 바깥을 누르거나 Esc를 누르면 닫힌다", () => {
    saveAuthSession(createSession());
    renderNav();
    const toggle = screen.getByRole("button", { name: "관리자 메뉴" });

    // 접혀 있으면 관리자 링크가 보이지 않는다
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("link", { name: "물품 리스트" })
    ).not.toBeInTheDocument();

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("link", { name: "물품 리스트" }));
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    fireEvent.pointerDown(document.body);
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });
});

describe("AppNav 이름 말풍선", () => {
  it("주 메뉴와 관리자 메뉴는 아이콘만 보일 때 띄울 이름(data-tip)을 갖는다", () => {
    saveAuthSession(createSession({}, { isAdmin: true }));
    renderNav();

    const main = screen.getByRole("navigation", { name: "주 메뉴" });
    expect(within(main).getByRole("link", { name: "호두작" })).toHaveAttribute(
      "data-tip",
      "호두작"
    );
    const admin = screen.getByRole("navigation", { name: "관리자 메뉴" });
    expect(
      within(admin).getByRole("button", { name: "관리자 메뉴" })
    ).toHaveAttribute("data-tip", "관리자 메뉴");
    openAdminMenu();
    for (const name of ADMIN_LABELS) {
      expect(within(admin).getByRole("link", { name })).toHaveAttribute(
        "data-tip",
        name
      );
    }
  });
});

describe("AppNav 현재 화면 표시", () => {
  it("현재 메뉴만 표시하고, 하위 화면(시세 조작 모드 결과)에서도 그 메뉴를 표시한다", () => {
    renderNav("/free/result");

    expect(
      screen.getByRole("link", { name: "시세 조작 모드" })
    ).toHaveAttribute("aria-current", "page");
    // 홈은 끝까지 맞을 때만 표시한다
    expect(screen.getByRole("link", { name: "홈" })).not.toHaveAttribute(
      "aria-current"
    );
    expect(screen.getByRole("link", { name: "호두작" })).not.toHaveAttribute(
      "aria-current"
    );
  });

  it("관리 메뉴는 끝 슬래시가 있어도 정확히 그 화면만 표시한다", () => {
    saveAuthSession(createSession());
    const { unmount } = renderNav("/manage/");
    openAdminMenu();

    expect(
      screen.getByRole("link", { name: "Raw 엑셀 데이터" })
    ).toHaveAttribute("aria-current", "page");
    expect(
      screen.getByRole("link", { name: "물품 리스트" })
    ).not.toHaveAttribute("aria-current");
    unmount();

    renderNav("/manage/product");
    openAdminMenu();

    // /manage/product에서는 상위 /manage 메뉴를 표시하지 않는다
    expect(
      screen.getByRole("link", { name: "Raw 엑셀 데이터" })
    ).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "물품 리스트" })).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  it("링크는 각 화면 주소로 이어진다", () => {
    saveAuthSession(createSession());
    renderNav();
    openAdminMenu();

    expect(screen.getByRole("link", { name: "홈" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByRole("link", { name: "호두작" })).toHaveAttribute(
      "href",
      "/walnut"
    );
    expect(
      screen.getByRole("link", { name: "기초 재료 관리" })
    ).toHaveAttribute("href", "/manage/basic-material");
    expect(screen.getByRole("link", { name: "데이터 점검" })).toHaveAttribute(
      "href",
      "/manage/check"
    );
    expect(screen.getByRole("link", { name: "회원 인증" })).toHaveAttribute(
      "href",
      "/manage/member"
    );
  });
});

describe("AppNav 로그인 상태", () => {
  it("로그인 전에는 로그인 버튼을 보여 주고, 누르면 지금 화면(주소와 state)을 돌아올 곳으로 넘긴다", async () => {
    renderNav({
      pathname: "/free/result",
      search: "?level=3",
      state: { basicMaterials: [1] },
    });

    fireEvent.click(screen.getByRole("button", { name: "로그인" }));

    expect(await screen.findByTestId("login-from")).toHaveTextContent(
      "/free/result?level=3"
    );
    expect(screen.getByTestId("login-from-state")).toHaveTextContent(
      '{"basicMaterials":[1]}'
    );
    // 로그인 화면에서는 버튼을 감춘다
    expect(
      screen.queryByRole("button", { name: "로그인" })
    ).not.toBeInTheDocument();
  });

  it("로그인하면 닉네임과 로그아웃 버튼을 보여 주고, 서버 요청이 실패해도 이 기기에서는 로그아웃한다", async () => {
    mockedLogout.mockRejectedValue(new MyHomeError({ message: "연결 실패" }));
    saveAuthSession(
      createSession({}, { username: "member", nickname: "늘흰" })
    );
    renderNav();

    // 닉네임은 프로필(닉네임 수정)로 가는 링크다
    expect(screen.getByRole("link", { name: "늘흰" })).toHaveAttribute(
      "href",
      "/profile"
    );
    expect(screen.queryByText("member")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "로그아웃" }));

    expect(
      await screen.findByRole("button", { name: "로그인" })
    ).toBeInTheDocument();
    expect(mockedLogout).toHaveBeenCalledTimes(1);
    expect(getAuthSession()).toBeNull();
    expect(screen.queryByText("늘흰")).not.toBeInTheDocument();
  });

  describe("768px 미만(아래 메뉴 막대)", () => {
    // 이 블록에서만 미디어 쿼리가 맞는 것처럼 한다(jsdom에는 matchMedia가 없다)
    beforeEach(() => {
      window.matchMedia = vi.fn().mockImplementation((query: string) => ({
        matches: query.includes("max-width"),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }));
    });
    afterEach(() => {
      // @ts-expect-error jsdom 기본 상태(matchMedia 없음)로 되돌린다
      delete window.matchMedia;
    });

    function renderWithHeader() {
      return render(
        <QueryClientProvider client={new QueryClient()}>
          <MemoryRouter initialEntries={["/walnut"]}>
            <HeaderAccountNav />
            <AppNav />
          </MemoryRouter>
        </QueryClientProvider>
      );
    }

    it("계정 칸은 헤더의 계정 메뉴로 옮겨 아래 막대가 넘치지 않게 한다", () => {
      saveAuthSession(
        createSession({}, { username: "member", nickname: "늘흰" })
      );
      renderWithHeader();

      const mainNav = screen.getByRole("navigation", { name: "주 메뉴" });
      const accountNav = screen.getByRole("navigation", { name: "계정 메뉴" });
      expect(
        within(mainNav).queryByRole("button", { name: "로그아웃" })
      ).not.toBeInTheDocument();
      expect(
        within(accountNav).getByRole("link", { name: "늘흰" })
      ).toHaveAttribute("href", "/profile");
      expect(
        within(accountNav).getByRole("button", { name: "로그아웃" })
      ).toBeInTheDocument();
    });

    it("로그인하지 않았으면 헤더에 로그인 버튼을 둔다", () => {
      renderWithHeader();

      expect(
        within(screen.getByRole("navigation", { name: "계정 메뉴" })).getByRole(
          "button",
          { name: "로그인" }
        )
      ).toBeInTheDocument();
    });
  });

  it("768px 이상에서는 헤더에 계정 메뉴를 두지 않는다", () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter>
          <HeaderAccountNav />
        </MemoryRouter>
      </QueryClientProvider>
    );

    expect(
      screen.queryByRole("navigation", { name: "계정 메뉴" })
    ).not.toBeInTheDocument();
  });
});
