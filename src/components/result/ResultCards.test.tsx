import { fireEvent, render, screen, within } from "@testing-library/react";
import { ResultCards } from "@/components/result/ResultCards";
import { createProduct, createResult } from "@/test/fixtures";
import { CategoryType } from "@/types/enums";

// 재료가 같으면 카드 하나로 묶이므로 물품마다 재료를 다르게 둔다
const results = Array.from({ length: 13 }, (_, index) =>
  createResult({
    id: index + 1,
    name: `물품 ${index + 1}`,
    product: createProduct({
      id: index + 1,
      name: `물품 ${index + 1}`,
      materials: [{ name: `재료 ${index + 1}`, basic: true, count: 1 }],
    }),
  })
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

  describe("재료가 같은 물품 묶기", () => {
    const sameMaterials = [
      { name: "양가죽", basic: true, count: 3 },
      { name: "묘목", basic: true, count: 3 },
    ];
    const topiary = (id: number, letter: string, craftingPrice: number) =>
      createResult({
        id,
        name: `토피어리 ${letter}`,
        craftingPrice,
        product: createProduct({
          id,
          name: `토피어리 ${letter}`,
          craftingPrice,
          materials: sameMaterials,
        }),
      });
    const q = topiary(31, "Q", 54);
    const r = topiary(32, "R", 36);
    const s = topiary(33, "S", 32);

    it("재료 구성이 같으면 카드 하나로 묶고 개수도 카드 기준으로 센다", () => {
      render(<ResultCards loading={false} contents={[q, results[0], r, s]} />);

      expect(cardNames()).toEqual(["토피어리 Q", "물품 1"]);
      expect(screen.getByText("2개")).toBeInTheDocument();
      expect(
        screen.getByRole("group", { name: "같은 재료 물품 3개 중 1번째" })
      ).toBeInTheDocument();
      // 묶이지 않은 카드에는 넘김 버튼이 없다
      expect(screen.getAllByRole("button", { name: "다음 사진" })).toHaveLength(
        1
      );
    });

    it("사진을 넘기면 이름·가격·담기가 그 물품으로 바뀌고, 끝에서 처음으로 돈다", () => {
      const onAdd = vi.fn();
      render(
        <ResultCards loading={false} contents={[q, r, s]} onAdd={onAdd} />
      );

      fireEvent.click(screen.getByRole("button", { name: "다음 사진" }));
      expect(cardNames()).toEqual(["토피어리 R"]);
      expect(
        screen.getByRole("img", { name: "토피어리 R 사진" })
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "토피어리 R 담기" }));
      expect(onAdd).toHaveBeenCalledWith(r);

      fireEvent.click(screen.getByRole("button", { name: "이전 사진" }));
      fireEvent.click(screen.getByRole("button", { name: "이전 사진" }));
      expect(cardNames()).toEqual(["토피어리 S"]);

      fireEvent.click(
        screen.getByRole("button", { name: "토피어리 Q 사진 보기" })
      );
      expect(cardNames()).toEqual(["토피어리 Q"]);
    });

    it("손가락으로 밀어도 사진을 넘긴다", () => {
      render(<ResultCards loading={false} contents={[q, r, s]} />);
      const photos = screen.getByRole("group", {
        name: "같은 재료 물품 3개 중 1번째",
      });

      fireEvent.touchStart(photos, { touches: [{ clientX: 200 }] });
      fireEvent.touchEnd(photos, { changedTouches: [{ clientX: 100 }] });

      expect(cardNames()).toEqual(["토피어리 R"]);
    });
  });

  describe("상세 열기", () => {
    it("사진을 눌러도 상세 창이 열린다(넓은 화면은 가운데 창)", () => {
      render(<ResultCards loading={false} contents={[results[0]]} />);

      fireEvent.click(screen.getByRole("button", { name: "물품 1 상세 보기" }));

      expect(screen.getByRole("dialog", { name: "물품 1" }).style.width).toBe(
        "1040px"
      );
    });

    it("넘김 버튼·점을 누르면 상세를 열지 않고, 밀어서 넘긴 직후의 클릭도 무시한다", () => {
      const materials = [{ name: "양가죽", basic: true, count: 3 }];
      const [q, r] = ["Q", "R"].map((letter, index) =>
        createResult({
          id: 40 + index,
          name: `토피어리 ${letter}`,
          product: createProduct({
            id: 40 + index,
            name: `토피어리 ${letter}`,
            materials,
          }),
        })
      );
      render(<ResultCards loading={false} contents={[q, r]} />);

      fireEvent.click(screen.getByRole("button", { name: "다음 사진" }));
      fireEvent.click(
        screen.getByRole("button", { name: "토피어리 Q 사진 보기" })
      );
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

      const photos = screen.getByRole("group", {
        name: "같은 재료 물품 2개 중 1번째",
      });
      fireEvent.touchStart(photos, { touches: [{ clientX: 200 }] });
      fireEvent.touchEnd(photos, { changedTouches: [{ clientX: 100 }] });
      fireEvent.click(
        screen.getByRole("button", { name: "토피어리 R 상세 보기" })
      );
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    describe("768px 미만(모바일)", () => {
      // 이 블록에서만 미디어 쿼리가 맞는 것처럼 한다(jsdom에는 matchMedia가 없다)
      beforeEach(() => {
        window.matchMedia = vi.fn().mockImplementation((query: string) => ({
          matches: query.includes("max-width"),
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }));
      });
      afterEach(() => {
        // @ts-expect-error jsdom 기본 상태(matchMedia 없음)로 되돌린다
        delete window.matchMedia;
      });

      it("상세를 바텀 시트로 열고, 시트의 담기 버튼으로 담으면 닫힌다", () => {
        const onAdd = vi.fn();
        render(
          <ResultCards loading={false} contents={[results[0]]} onAdd={onAdd} />
        );

        fireEvent.click(
          screen.getByRole("button", { name: "물품 1 상세 보기" })
        );
        const sheet = screen.getByRole("dialog", { name: "물품 1" });
        // 가운데 창(Modal)은 폭(1040px)을 정하지만 바텀 시트는 화면 폭을 그대로 쓴다
        expect(sheet.style.width).toBe("");

        fireEvent.click(
          within(sheet).getByRole("button", { name: "장바구니에 담기" })
        );
        expect(onAdd).toHaveBeenCalledWith(results[0]);
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });
  });
});
