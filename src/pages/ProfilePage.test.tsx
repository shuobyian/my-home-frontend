import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { MyHomeError } from "@/apis/errors";
import { ROUTES } from "@/app/routes";
import {
  clearAuthSession,
  getAuthSession,
  saveAuthSession,
} from "@/lib/authSession";
import { ProfilePage } from "@/pages/ProfilePage";
import { createSession } from "@/test/fixtures";
import { UIProvider } from "@/ui";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";

// 화면 코드는 apis/를 직접 가져오지 않으므로(레이어 규칙) 모듈 경로로만 모킹한다
const api = vi.hoisted(() => ({ updateProfile: vi.fn() }));
vi.mock("@/apis/auth", () => ({
  updateProfile: (body: unknown) => api.updateProfile(body),
}));
// jsdom에는 이미지 디코딩(createImageBitmap)이 없으므로 줄이기는 모킹한다
const PHOTO = "data:image/jpeg;base64,AAAA";
vi.mock("@/lib/photo", () => ({ toPhotoDataUrl: async () => PHOTO }));

// 로그인 화면 대신 돌아올 주소를 보여 준다
function LoginProbe() {
  const { state } = useLocation();
  return <div data-testid='login-from'>{state?.from}</div>;
}

function renderPage() {
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <UIProvider>
        <MemoryRouter initialEntries={[ROUTES.PROFILE]}>
          <Routes>
            <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
            <Route path={ROUTES.LOGIN} element={<LoginProbe />} />
          </Routes>
        </MemoryRouter>
      </UIProvider>
    </QueryClientProvider>
  );
}

const member = {
  id: 7,
  username: "member",
  nickname: "늘흰",
  isAdmin: false,
  verification: "APPROVED",
  rejectReason: "",
} as const;
const admin = { ...member, id: 1, username: "admin", isAdmin: true };
const nicknameInput = () => screen.getByLabelText("닉네임");
const photoInput = () => screen.getByLabelText("닉네임 인증 사진");
const saveButton = () => screen.getByRole("button", { name: "저장하기" });
const choosePhoto = () =>
  fireEvent.change(photoInput(), {
    target: { files: [new File(["x"], "nickname.png", { type: "image/png" })] },
  });

beforeEach(() => {
  clearAuthSession();
  api.updateProfile.mockReset();
});

describe("ProfilePage", () => {
  it("로그인하지 않았으면 로그인 화면으로 보내고 돌아올 곳을 넘긴다", () => {
    renderPage();

    expect(screen.getByTestId("login-from")).toHaveTextContent("/profile");
  });

  it("관리자는 사진 없이 닉네임을 바꾸고, 저장한 세션의 회원 정보도 바꾼다", async () => {
    saveAuthSession(createSession({ token: "token-1" }, admin));
    api.updateProfile.mockResolvedValue({ ...admin, nickname: "새 닉네임" });
    renderPage();

    expect(screen.getByText("아이디 admin · 관리자")).toBeInTheDocument();
    // 관리자는 닉네임 인증을 받지 않는다
    expect(screen.queryByLabelText("닉네임 인증 사진")).not.toBeInTheDocument();
    // 바꾸기 전에는 저장할 것이 없다
    expect(saveButton()).toBeDisabled();
    fireEvent.change(nicknameInput(), { target: { value: " 새 닉네임 " } });
    fireEvent.click(saveButton());

    expect(
      await screen.findByText("프로필을 저장했습니다.")
    ).toBeInTheDocument();
    expect(api.updateProfile).toHaveBeenCalledWith({ nickname: " 새 닉네임 " });
    expect(getAuthSession()).toMatchObject({
      token: "token-1",
      user: { id: 1, nickname: "새 닉네임" },
    });
    // 서버가 다듬은 값으로 채워 다시 저장할 것이 없다
    expect(nicknameInput()).toHaveValue("새 닉네임");
    expect(saveButton()).toBeDisabled();
  });

  it("회원이 닉네임을 바꾸려면 새 인증 사진도 내야 하고, 내면 인증 대기가 된다", async () => {
    saveAuthSession(createSession({}, member));
    api.updateProfile.mockResolvedValue({
      ...member,
      nickname: "새벽",
      verification: "PENDING",
    });
    renderPage();

    expect(
      screen.getByText("아이디 member · 닉네임 인증: 인증됨")
    ).toBeInTheDocument();
    expect(photoInput()).toHaveAccessibleDescription(
      /인게임 닉네임이 보이는 사진이어야 합니다.*닉네임을 바꿀 때만 올립니다/
    );
    fireEvent.change(nicknameInput(), { target: { value: "새벽" } });
    fireEvent.click(saveButton());
    expect(
      screen.getByText(
        "닉네임을 바꾸려면 새 닉네임이 보이는 인증 사진도 올려주세요."
      )
    ).toBeInTheDocument();
    expect(api.updateProfile).not.toHaveBeenCalled();

    choosePhoto();
    expect(
      await screen.findByRole("img", { name: "고른 인증 사진 미리보기" })
    ).toHaveAttribute("src", PHOTO);
    fireEvent.click(saveButton());

    expect(await screen.findByText(/인증 사진을 냈습니다/)).toBeInTheDocument();
    expect(api.updateProfile).toHaveBeenCalledWith({
      nickname: "새벽",
      photo: PHOTO,
    });
    // 인증 대기 동안은 회원 기능을 못 쓴다고 안내한다
    expect(getAuthSession()?.user.verification).toBe("PENDING");
    expect(screen.getByText("닉네임 인증: 인증 대기")).toBeInTheDocument();
    // 저장하면 고른 사진을 비운다
    expect(
      screen.queryByRole("img", { name: "고른 인증 사진 미리보기" })
    ).not.toBeInTheDocument();
    expect(saveButton()).toBeDisabled();
  });

  it("반려된 회원에게 사유를 보여 주고, 닉네임 그대로 사진만 다시 낼 수 있다", async () => {
    saveAuthSession(
      createSession(
        {},
        {
          ...member,
          verification: "REJECTED",
          rejectReason: "닉네임이 안 보입니다.",
        }
      )
    );
    api.updateProfile.mockResolvedValue({
      ...member,
      verification: "PENDING",
    });
    renderPage();

    expect(screen.getByText("닉네임 인증: 반려")).toBeInTheDocument();
    expect(screen.getByText(/닉네임이 안 보입니다/)).toBeInTheDocument();
    choosePhoto();
    await screen.findByRole("img", { name: "고른 인증 사진 미리보기" });
    fireEvent.click(saveButton());

    expect(await screen.findByText(/인증 사진을 냈습니다/)).toBeInTheDocument();
    expect(api.updateProfile).toHaveBeenCalledWith({
      nickname: "늘흰",
      photo: PHOTO,
    });
  });

  it("빈 닉네임은 보내지 않고, 서버가 거절하면 필드 이름을 뺀 메시지를 보여 준다", async () => {
    saveAuthSession(createSession({}, admin));
    api.updateProfile.mockRejectedValue(
      new MyHomeError({ message: "nickname: 20자 이하로 입력해주세요." })
    );
    renderPage();

    fireEvent.change(nicknameInput(), { target: { value: "  " } });
    fireEvent.click(saveButton());
    expect(screen.getByText("닉네임을 입력해주세요.")).toBeInTheDocument();
    expect(api.updateProfile).not.toHaveBeenCalled();

    fireEvent.change(nicknameInput(), { target: { value: "다른 닉네임" } });
    fireEvent.click(saveButton());

    expect(
      await screen.findByText("20자 이하로 입력해주세요.")
    ).toBeInTheDocument();
    expect(getAuthSession()?.user.nickname).toBe("늘흰");
  });
});
