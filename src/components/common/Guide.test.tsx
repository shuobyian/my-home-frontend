import { Guide } from "@/components/common/Guide";
import { STORAGE_KEY } from "@/lib/storage";
import { fireEvent, render, screen } from "@testing-library/react";

// 접기 버튼은 768px 미만에서만 보인다. jsdom은 미디어 쿼리를 적용하지 않아 숨은 요소까지 찾는다
// (숨은 요소는 접근 이름을 계산하지 않아 aria-label 속성으로 확인한다)
const toggle = () => screen.getByRole("button", { hidden: true });
const saved = () =>
  JSON.parse(localStorage.getItem(STORAGE_KEY.GUIDE_COLLAPSED) ?? "[]");

const renderGuide = (collapseId?: string) =>
  render(
    <Guide title='안내' collapseId={collapseId} steps={<li>첫 단계</li>} />
  );

describe("Guide", () => {
  beforeEach(() => localStorage.clear());

  test("collapseId가 없으면 접기 버튼이 없다", () => {
    renderGuide();
    expect(
      screen.queryByRole("button", { hidden: true })
    ).not.toBeInTheDocument();
  });

  test("접기 버튼으로 접고 펴며, 접은 상태를 기억한다", () => {
    const { unmount } = renderGuide("home");
    expect(toggle()).toHaveAttribute("aria-expanded", "true");
    expect(toggle()).toHaveAttribute("aria-label", "안내 접기");

    fireEvent.click(toggle());
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    expect(toggle()).toHaveAttribute("aria-label", "안내 펼치기");
    expect(saved()).toEqual(["home"]);

    // 다시 열어도 접혀 있고, 펴면 기억을 지운다
    unmount();
    renderGuide("home");
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle());
    expect(saved()).toEqual([]);
  });
});
