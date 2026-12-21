import { fireEvent, render, screen, within } from "@testing-library/react";
import { ResultCards } from "@/components/result/ResultCards";
import { createProduct, createResult } from "@/test/fixtures";
import { CategoryType } from "@/types/enums";

const results = Array.from({ length: 13 }, (_, index) =>
  createResult({ id: index + 1, name: `물품 ${index + 1}` })
);

const cardNames = () =>
  within(screen.getByRole("list", { name: "결과 목록" }))
    .getAllByRole("heading")
    .map((heading) => heading.textContent);

describe("ResultCards", () => {
  it("쪽을 나누지 않고 결과를 모두 보여 준다", () => {
    render(<ResultCards loading={false} contents={results} />);

    expect(cardNames()).toHaveLength(13);
    expect(
      screen.queryByRole("navigation", { name: "페이지 이동" })
    ).not.toBeInTheDocument();
  });

  it("rows가 있으면 (열 수 × 줄 수)개씩 쪽을 나누고, 쪽 이동으로 다음 카드를 보여 준다", () => {
    // jsdom은 그리드 열을 잴 수 없어 1열로 본다 → 3줄이면 3개씩
    render(<ResultCards loading={false} contents={results} rows={3} />);

    expect(cardNames()).toEqual(["물품 1", "물품 2", "물품 3"]);
    // 개수는 쪽과 상관없이 전체를 보인다
    expect(screen.getByText("13개")).toBeInTheDocument();

    const pager = screen.getByRole("navigation", { name: "페이지 이동" });
    fireEvent.click(within(pager).getByRole("button", { name: "5 페이지" }));

    expect(cardNames()).toEqual(["물품 13"]);
    expect(
      within(pager).getByRole("button", { name: "다음 페이지" })
    ).toBeDisabled();
  });

  it("rows가 있어도 한 쪽에 다 들어가면 쪽 이동을 두지 않는다", () => {
    render(
      <ResultCards loading={false} contents={results.slice(0, 3)} rows={3} />
    );

    expect(cardNames()).toHaveLength(3);
    expect(
      screen.queryByRole("navigation", { name: "페이지 이동" })
    ).not.toBeInTheDocument();
  });

  it("상세 창에서 담으면 onAdd로 알리고 창을 닫는다", () => {
    const onAdd = vi.fn();
    render(
      <ResultCards loading={false} contents={[results[0]]} onAdd={onAdd} />
    );

    fireEvent.click(screen.getByRole("button", { name: "물품 1 상세" }));
    const dialog = screen.getByRole("dialog", { name: "물품 1" });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "장바구니에 담기" })
    );

    expect(onAdd).toHaveBeenCalledWith(results[0]);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("상세의 필요 재료 중 물품을 누르면 그 물품 상세로 넘어간다(기초 재료는 누를 수 없다)", () => {
    const plank = createResult({ id: 20, name: "나무 판자" });
    const table = createResult({
      id: 21,
      name: "나무 식탁",
      product: createProduct({
        name: "나무 식탁",
        materials: [
          { name: "나무 판자", basic: false, count: 2 },
          { name: "원목", basic: true, count: 1 },
        ],
      }),
    });
    // 검색으로 걸러져 목록에는 식탁만 있어도 전체 결과에서 판자를 찾는다
    render(
      <ResultCards
        loading={false}
        contents={[table]}
        allResults={[table, plank]}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "나무 식탁 상세" }));
    expect(
      screen.queryByRole("button", { name: "원목 상세로 이동" })
    ).not.toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: "나무 판자 상세로 이동" })
    );

    expect(
      screen.getByRole("dialog", { name: "나무 판자" })
    ).toBeInTheDocument();
  });

  it("이벤트 물품에만 제작 가능·불가를 표시한다(값이 없으면 가능)", () => {
    const open = createResult({
      id: 31,
      name: "이벤트 열림",
      category: CategoryType.EVENT,
    });
    const closed = createResult({
      id: 32,
      name: "이벤트 닫힘",
      category: CategoryType.EVENT,
      craftable: false,
    });
    render(
      <ResultCards loading={false} contents={[results[0], open, closed]} />
    );

    // 카드는 넘긴 순서대로 놓인다
    const [normal, opened, closedCard] = within(
      screen.getByRole("list", { name: "결과 목록" })
    ).getAllByRole("listitem");
    expect(within(normal).queryByText(/제작 (가능|불가)/)).toBeNull();
    expect(within(opened).getByText("제작 가능")).toBeInTheDocument();
    expect(within(closedCard).getByText("제작 불가")).toBeInTheDocument();
  });
});
