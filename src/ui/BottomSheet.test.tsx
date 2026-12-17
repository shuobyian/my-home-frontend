import { fireEvent, render, screen } from "@testing-library/react";
import { BottomSheet } from "./BottomSheet";

describe("BottomSheet", () => {
  test("제목으로 이름 붙은 대화상자이고 Esc·바깥 누르기·닫기 버튼으로 닫힌다", () => {
    const onClose = vi.fn();
    render(
      <BottomSheet open title='물품 상세' onClose={onClose}>
        내용
      </BottomSheet>
    );
    const dialog = screen.getByRole("dialog", { name: "물품 상세" });
    expect(dialog).toHaveTextContent("내용");

    fireEvent.keyDown(dialog, { key: "Escape" });
    // 마스크는 접근성 트리에 없어 대화상자의 부모로 찾는다
    // eslint-disable-next-line testing-library/no-node-access
    const mask = dialog.parentElement;
    if (!mask) throw new Error("마스크가 없습니다");
    fireEvent.mouseDown(mask);
    fireEvent.click(mask);
    fireEvent.click(screen.getByRole("button", { name: "닫기" }));

    expect(onClose).toHaveBeenCalledTimes(3);
  });

  test("닫혀 있으면 그리지 않는다", () => {
    render(
      <BottomSheet open={false} title='물품 상세' onClose={() => {}}>
        내용
      </BottomSheet>
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
