import { render, screen } from "@testing-library/react";
import { MarqueeText } from "./MarqueeText";

// jsdom은 배치를 하지 않아 폭이 0이므로, 글자 폭과 칸 폭을 정해 둔다
function mockWidths(text: number, frame: number) {
  const scrollWidth = vi
    .spyOn(HTMLElement.prototype, "scrollWidth", "get")
    .mockReturnValue(text);
  const clientWidth = vi
    .spyOn(HTMLElement.prototype, "clientWidth", "get")
    .mockReturnValue(frame);
  return () => {
    scrollWidth.mockRestore();
    clientWidth.mockRestore();
  };
}

describe("MarqueeText", () => {
  it("칸보다 길면 넘친 만큼 흘러가도록 거리와 시간을 정한다", () => {
    const restore = mockWidths(400, 240);
    render(<MarqueeText>아주 긴 물품 이름</MarqueeText>);

    const text = screen.getByText("아주 긴 물품 이름");
    expect(text.style.getPropertyValue("--marquee-shift")).toBe("-160px");
    expect(text.style.getPropertyValue("--marquee-duration")).toBe("4s");
    restore();
  });

  it("칸에 들어가면 흘리지 않는다", () => {
    const restore = mockWidths(200, 240);
    render(<MarqueeText>짧은 이름</MarqueeText>);

    expect(
      screen.getByText("짧은 이름").style.getPropertyValue("--marquee-shift")
    ).toBe("");
    restore();
  });
});
