import { fireEvent, render, screen } from "@testing-library/react";
import { ItemImage } from "@/components/common/ItemImage";

describe("ItemImage", () => {
  it("상세 사진을 불러오지 못하면 목록과 같은 기본 그림을 보여 준다(사이트 대표 그림이 아니다)", () => {
    render(<ItemImage name='없는 물품' variant='detail' />);

    // 처음 실패하면 캐시를 피해 한 번 더 받아 오고, 또 실패해야 기본 그림으로 바꾼다
    fireEvent.error(screen.getByRole("img", { name: "없는 물품 사진" }));
    fireEvent.error(screen.getByRole("img", { name: "없는 물품 사진" }));

    // 사이트 대표 그림(<img>)으로 바꾸지 않고, 기본 그림을 담은 칸(<span role="img">)을 보인다
    expect(screen.getByRole("img", { name: "없는 물품 사진" }).tagName).toBe(
      "SPAN"
    );
  });
});
