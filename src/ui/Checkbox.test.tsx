import { fireEvent, render, screen } from "@testing-library/react";
import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("글자를 누르면 바뀐 값을 알리고, 글자가 이름이 된다", () => {
    const onChange = vi.fn();
    render(<Checkbox onChange={onChange}>제작 가능만 보기</Checkbox>);

    fireEvent.click(screen.getByText("제작 가능만 보기"));

    expect(onChange).toHaveBeenCalledWith(true);
    expect(
      screen.getByRole("checkbox", { name: "제작 가능만 보기" })
    ).not.toBeChecked();
  });

  it("checked에 따라 켜지고, 켜진 것을 누르면 false를 알린다", () => {
    const onChange = vi.fn();
    render(<Checkbox aria-label='선택' checked onChange={onChange} />);

    const box = screen.getByRole("checkbox", { name: "선택" });
    expect(box).toBeChecked();
    fireEvent.click(box);
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it("indeterminate면 일부 선택 상태가 되고, 풀리면 돌아온다", () => {
    const { rerender } = render(<Checkbox aria-label='전체' indeterminate />);
    expect(
      screen.getByRole<HTMLInputElement>("checkbox", { name: "전체" })
        .indeterminate
    ).toBe(true);

    rerender(<Checkbox aria-label='전체' />);
    expect(
      screen.getByRole<HTMLInputElement>("checkbox", { name: "전체" })
        .indeterminate
    ).toBe(false);
  });

  it("disabled면 누를 수 없다", () => {
    const onChange = vi.fn();
    render(
      <Checkbox disabled onChange={onChange}>
        잠김
      </Checkbox>
    );

    fireEvent.click(screen.getByText("잠김"));

    expect(screen.getByRole("checkbox", { name: "잠김" })).toBeDisabled();
    expect(onChange).not.toHaveBeenCalled();
  });
});
