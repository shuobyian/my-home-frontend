import { fireEvent, render, screen } from "@testing-library/react";
import { MaterialImage } from "@/components/common/MaterialName";

describe("MaterialImage", () => {
  it("그림을 불러오지 못하면 기본 그림을 보여 주고, 이름이 바뀌면 새 그림을 다시 불러온다", () => {
    const { rerender } = render(<MaterialImage name='콩' />);

    // 처음 실패하면 캐시를 피해 한 번 더 받아 오고, 또 실패해야 기본 그림으로 바꾼다
    fireEvent.error(screen.getByRole("presentation"));
    expect(screen.getByRole("presentation").getAttribute("src")).toMatch(
      /\?retry=\d+$/
    );
    fireEvent.error(screen.getByRole("presentation"));
    expect(screen.getByTestId("material-image-fallback")).toBeInTheDocument();
    expect(screen.queryByRole("presentation")).not.toBeInTheDocument();

    rerender(<MaterialImage name='밀' />);
    expect(screen.getByRole("presentation")).toHaveAttribute(
      "src",
      `/materials/${encodeURIComponent("밀")}.webp`
    );
  });
});
