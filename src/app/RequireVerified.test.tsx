import { act, fireEvent, render, screen } from "@testing-library/react";
import { RequireVerified } from "@/app/RequireVerified";
import { clearAuthSession, saveAuthSession } from "@/lib/authSession";
import { createSession } from "@/test/fixtures";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";

// 로그인 화면 대신, 로그인 뒤 돌아올 주소(state.from)를 보여 준다
function LoginProbe() {
  const { state } = useLocation();
  return <div data-testid='login-from'>{state?.from}</div>;
}

function renderGate() {
  return render(
    <MemoryRouter initialEntries={["/inventory?tab=1"]}>
      <Routes>
        <Route element={<RequireVerified />}>
          <Route path='/inventory' element={<div>보유 재료 화면</div>} />
        </Route>
        <Route path='/login' element={<LoginProbe />} />
        <Route path='/profile' element={<div>프로필 화면</div>} />
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  clearAuthSession();
});

describe("RequireVerified", () => {
  it("로그인하지 않았으면 로그인 화면으로 보내고 돌아올 곳을 넘긴다", () => {
    renderGate();

    expect(screen.getByTestId("login-from")).toHaveTextContent(
      "/inventory?tab=1"
    );
  });

  it("인증 전 회원에게는 화면 대신 안내를 보여 주고 프로필로 보낸다", () => {
    saveAuthSession(
      createSession({}, { isAdmin: false, verification: "PENDING" })
    );
    renderGate();

    expect(screen.queryByText("보유 재료 화면")).not.toBeInTheDocument();
    expect(
      screen.getByText("닉네임 인증을 받은 회원만 쓸 수 있습니다.")
    ).toBeInTheDocument();
    expect(
      screen.getByText(/관리자가 닉네임 인증 사진을 확인하고 있습니다/)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "프로필로" }));
    expect(screen.getByText("프로필 화면")).toBeInTheDocument();
  });

  it("승인되면(세션이 바뀌면) 바로 화면을 보여 주고, 관리자는 인증 없이 본다", () => {
    saveAuthSession(
      createSession({}, { isAdmin: false, verification: "NONE" })
    );
    const { unmount } = renderGate();
    expect(screen.queryByText("보유 재료 화면")).not.toBeInTheDocument();

    act(() =>
      saveAuthSession(
        createSession({}, { isAdmin: false, verification: "APPROVED" })
      )
    );
    expect(screen.getByText("보유 재료 화면")).toBeInTheDocument();
    unmount();

    saveAuthSession(createSession({}, { isAdmin: true, verification: "NONE" }));
    renderGate();
    expect(screen.getByText("보유 재료 화면")).toBeInTheDocument();
  });
});
