import { act, render, screen } from "@testing-library/react";
import { Spin } from "./Spin";

describe("Spin", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  test("불러오는 동안 지난 초를 세고, 다시 나타나면 0초부터 센다", () => {
    vi.useFakeTimers();
    const { rerender } = render(
      <Spin spinning>
        <p>내용</p>
      </Spin>
    );
    expect(screen.getByText("0초 경과")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByText("3초 경과")).toBeInTheDocument();

    rerender(
      <Spin spinning={false}>
        <p>내용</p>
      </Spin>
    );
    expect(screen.queryByText(/초 경과/)).not.toBeInTheDocument();

    rerender(
      <Spin spinning>
        <p>내용</p>
      </Spin>
    );
    expect(screen.getByText("0초 경과")).toBeInTheDocument();
  });
});
