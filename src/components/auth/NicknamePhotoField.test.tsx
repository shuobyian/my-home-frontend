import { fireEvent, render, screen } from "@testing-library/react";
import { NicknamePhotoField } from "@/components/auth/NicknamePhotoField";
import { toPhotoDataUrl } from "@/lib/photo";
import { useState } from "react";

vi.mock("@/lib/photo", () => ({ toPhotoDataUrl: vi.fn() }));
const mockedToPhoto = vi.mocked(toPhotoDataUrl);

function Harness() {
  const [value, setValue] = useState("");
  return <NicknamePhotoField value={value} onChange={setValue} required />;
}

const input = () => screen.getByLabelText<HTMLInputElement>("닉네임 인증 사진");
const choose = (name = "nickname.png") =>
  fireEvent.change(input(), {
    target: { files: [new File(["x"], name, { type: "image/png" })] },
  });

describe("NicknamePhotoField", () => {
  it("고른 사진을 미리 보여 주고, 읽지 못하면 사진을 비우고 오류를 보여 준다", async () => {
    mockedToPhoto.mockResolvedValueOnce("data:image/jpeg;base64,AAAA");
    render(<Harness />);

    expect(input()).toBeRequired();
    expect(input()).toHaveAccessibleDescription(
      /인게임 닉네임이 보이는 사진이어야 합니다/
    );
    choose();
    expect(
      await screen.findByRole("img", { name: "고른 인증 사진 미리보기" })
    ).toHaveAttribute("src", "data:image/jpeg;base64,AAAA");

    mockedToPhoto.mockRejectedValueOnce(new Error("decode"));
    choose("broken.png");
    expect(
      await screen.findByText(
        "사진을 읽을 수 없습니다. JPG나 PNG 사진을 골라주세요."
      )
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("img", { name: "고른 인증 사진 미리보기" })
    ).not.toBeInTheDocument();
    expect(input()).toHaveAttribute("aria-invalid", "true");
  });
});
