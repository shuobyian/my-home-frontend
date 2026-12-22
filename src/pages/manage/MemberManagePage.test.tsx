import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { MyHomeError } from "@/apis/errors";
import { MemberManagePage } from "@/pages/manage/MemberManagePage";
import { Member } from "@/types/auth";
import { UIProvider } from "@/ui";

// 화면 코드는 apis/를 직접 가져오지 않으므로(레이어 규칙) 모듈 경로로만 모킹한다
const api = vi.hoisted(() => ({
  fetchMembers: vi.fn(),
  fetchMemberPhoto: vi.fn(),
  reviewMember: vi.fn(),
}));
vi.mock("@/apis/auth", () => ({
  fetchMembers: (params: unknown) => api.fetchMembers(params),
  fetchMemberPhoto: (id: number) => api.fetchMemberPhoto(id),
  reviewMember: (id: number, body: unknown) => api.reviewMember(id, body),
}));

const PHOTO = "data:image/png;base64,AAAA";
const waiting: Member = {
  id: 3,
  username: "member",
  nickname: "늘흰",
  verification: "PENDING",
  rejectReason: "",
  photoUploadedAt: "2026-11-29T01:00:00Z",
};
const rejected: Member = {
  ...waiting,
  id: 4,
  username: "other",
  nickname: "새벽",
  verification: "REJECTED",
  rejectReason: "닉네임이 안 보입니다.",
  photoUploadedAt: null,
};

function renderPage() {
  return render(
    <QueryClientProvider
      client={
        new QueryClient({
          defaultOptions: { queries: { retry: 0 }, mutations: { retry: 0 } },
        })
      }
    >
      <UIProvider>
        <MemberManagePage />
      </UIProvider>
    </QueryClientProvider>
  );
}

const openReview = async () => {
  fireEvent.click(await screen.findByRole("button", { name: "사진 보기" }));
  return screen.findByRole("dialog", { name: "닉네임 인증 · member" });
};

beforeEach(() => {
  api.fetchMembers.mockReset();
  api.fetchMemberPhoto.mockReset();
  api.reviewMember.mockReset();
  api.fetchMembers.mockResolvedValue({ totalElements: 1, content: [waiting] });
  api.fetchMemberPhoto.mockResolvedValue(PHOTO);
});

describe("MemberManagePage", () => {
  it("처음에는 인증 대기 회원을 보여 주고, 상태를 바꿔 다시 불러온다", async () => {
    renderPage();

    expect(await screen.findByText("늘흰")).toBeInTheDocument();
    expect(api.fetchMembers).toHaveBeenLastCalledWith({
      page: 0,
      size: 50,
      verification: "PENDING",
    });

    api.fetchMembers.mockResolvedValue({
      totalElements: 1,
      content: [rejected],
    });
    fireEvent.click(screen.getByRole("radio", { name: "전체" }));

    expect(await screen.findByText(/닉네임이 안 보입니다/)).toBeInTheDocument();
    expect(api.fetchMembers).toHaveBeenLastCalledWith({
      page: 0,
      size: 50,
      verification: undefined,
    });
    // 사진이 없는(이미 처리한) 회원은 심사하지 않는다
    expect(
      screen.queryByRole("button", { name: "사진 보기" })
    ).not.toBeInTheDocument();
  });

  it("사진을 보고 승인하면 관리자가 본 닉네임과 함께 보내고 창을 닫는다", async () => {
    api.reviewMember.mockResolvedValue({
      ...waiting,
      verification: "APPROVED",
      photoUploadedAt: null,
    });
    renderPage();

    const dialog = await openReview();
    expect(within(dialog).getByText("늘흰")).toBeInTheDocument();
    expect(
      await within(dialog).findByRole("img", {
        name: "늘흰 회원의 닉네임 인증 사진",
      })
    ).toHaveAttribute("src", PHOTO);
    expect(api.fetchMemberPhoto).toHaveBeenCalledWith(3);

    fireEvent.click(within(dialog).getByRole("button", { name: "승인" }));

    expect(
      await screen.findByText("member 회원을 인증됨 처리했습니다.")
    ).toBeInTheDocument();
    expect(api.reviewMember).toHaveBeenCalledWith(3, {
      verification: "APPROVED",
      nickname: "늘흰",
    });
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    );
    // 처리한 뒤 목록을 새로 받는다
    expect(api.fetchMembers).toHaveBeenCalledTimes(2);
  });

  it("사진을 누르면 크게 보여 주고, 닫으면 심사 창으로 돌아온다", async () => {
    renderPage();

    const dialog = await openReview();
    fireEvent.click(
      await within(dialog).findByRole("button", {
        name: "늘흰 회원의 닉네임 인증 사진",
      })
    );
    const zoomed = screen.getByRole("dialog", { name: "인증 사진 · 늘흰" });
    expect(within(zoomed).getByRole("img")).toHaveAttribute("src", PHOTO);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(zoomed).not.toBeInTheDocument();
    expect(dialog).toBeInTheDocument();
  });

  it("반려는 사유를 꼭 받아 함께 보낸다", async () => {
    api.reviewMember.mockResolvedValue({
      ...waiting,
      verification: "REJECTED",
      rejectReason: "닉네임이 안 보입니다.",
    });
    renderPage();

    const dialog = await openReview();
    fireEvent.click(within(dialog).getByRole("button", { name: "반려" }));
    expect(
      within(dialog).getByText("반려 사유를 입력해주세요.")
    ).toBeInTheDocument();
    expect(api.reviewMember).not.toHaveBeenCalled();

    fireEvent.change(within(dialog).getByLabelText("반려 사유"), {
      target: { value: " 닉네임이 안 보입니다. " },
    });
    expect(
      within(dialog).queryByText("반려 사유를 입력해주세요.")
    ).not.toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "반려" }));

    expect(
      await screen.findByText("member 회원을 반려 처리했습니다.")
    ).toBeInTheDocument();
    expect(api.reviewMember).toHaveBeenCalledWith(3, {
      verification: "REJECTED",
      nickname: "늘흰",
      rejectReason: "닉네임이 안 보입니다.",
    });
  });

  it("사진을 못 받으면 승인할 수 없고, 서버가 거절하면 필드 이름을 뺀 메시지를 보여 준다", async () => {
    api.fetchMemberPhoto.mockRejectedValue(
      new MyHomeError({ message: "심사할 인증 사진이 없습니다." })
    );
    api.reviewMember.mockRejectedValue(
      new MyHomeError({
        message:
          "nickname: 그사이 회원이 닉네임을 바꿨습니다. 목록을 새로 불러와 다시 확인해주세요.",
      })
    );
    renderPage();

    const dialog = await openReview();
    expect(
      await within(dialog).findByText("심사할 인증 사진이 없습니다.")
    ).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "승인" })).toBeDisabled();

    // 사진 없이도 반려는 할 수 있다(사진을 지운 경우 등)
    fireEvent.change(within(dialog).getByLabelText("반려 사유"), {
      target: { value: "사진이 없습니다." },
    });
    fireEvent.click(within(dialog).getByRole("button", { name: "반려" }));

    expect(
      await within(dialog).findByText(
        "그사이 회원이 닉네임을 바꿨습니다. 목록을 새로 불러와 다시 확인해주세요."
      )
    ).toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
