import { fireEvent, render, screen } from "@testing-library/react";
import { ResultDetail } from "@/components/result/ResultDetail";
import { createProduct, createResult } from "@/test/fixtures";

const result = createResult({
  materials: [
    { name: "원목", count: 200, price: 1000 },
    { name: "못", count: 10, price: 50 },
  ],
  totalPrice: 1050,
});

describe("ResultDetail", () => {
  it("보유 재료가 있으면 필요 금액 아래에 부족한 만큼의 재료비를 보여 준다", () => {
    render(<ResultDetail result={result} owned={new Map([["원목", 50]])} />);

    // 원목 150개 부족(750골드) + 못 10개 부족(50골드)
    expect(screen.getByText("부족 재료비")).toBeInTheDocument();
    expect(screen.getByText("800골드")).toBeInTheDocument();
  });

  it("보유 재료가 없으면(로그아웃) 부족 재료비를 보여 주지 않는다", () => {
    render(<ResultDetail result={result} />);

    expect(screen.getByText("필요 금액")).toBeInTheDocument();
    expect(screen.queryByText("부족 재료비")).not.toBeInTheDocument();
  });

  it("필요 재료 태그 왼쪽에 그림을 붙이고(기초 재료는 재료 그림, 물품은 물품 아이콘), 그림이 없으면 기본 그림을 보여 준다", () => {
    const { container } = render(
      <ResultDetail
        result={createResult({
          product: createProduct({
            materials: [
              { name: "원목", basic: true, count: 2 },
              { name: "나무 판자", basic: false, count: 3 },
            ],
          }),
        })}
      />
    );

    // 이름이 옆에 있어 alt를 비운 그림이라 presentation 역할로 찾는다
    const sources = () =>
      screen.getAllByRole("presentation").map((img) => img.getAttribute("src"));
    const itemIcon = `/item-icons/${encodeURIComponent("나무 판자")}.webp`;
    // 아래 기초 재료 표의 재료 그림도 같은 역할이라 포함 여부로 본다
    expect(sources()).toEqual(
      expect.arrayContaining([
        `/materials/${encodeURIComponent("원목")}.webp`,
        itemIcon,
      ])
    );

    const icon = screen
      .getAllByRole("presentation")
      .find((img) => img.getAttribute("src") === itemIcon);
    fireEvent.error(icon!);
    // 처음 실패하면 캐시를 피해 한 번 더 받아 오고, 또 실패해야 기본 그림으로 바꾼다
    const retried = screen
      .getAllByRole("presentation")
      .find((img) => img.getAttribute("src")?.startsWith(`${itemIcon}?retry=`));
    fireEvent.error(retried!);
    // 그림이 없으면 기초 재료 표와 같은 기본 그림을 보여 준다
    expect(sources()).not.toContain(itemIcon);
    expect(screen.getByTestId("tag-icon-fallback")).toBeInTheDocument();
    expect(container).toHaveTextContent("나무 판자 3개");
  });
});
