import { fireEvent, render, screen, within } from "@testing-library/react";
import { PriceCheckButton } from "@/components/basicMaterial/PriceCheckButton";
import { BasicMaterialGroupType } from "@/types/enums";

const cellsOf = (dialog: HTMLElement, name: string) =>
  within(within(dialog).getByRole("row", { name: new RegExp(name) }))
    .getAllByRole("cell")
    .map((cell) => cell.textContent);

describe("PriceCheckButton", () => {
  it("기초 재료가 오기 전에는 누를 수 없다", () => {
    render(<PriceCheckButton />);

    expect(screen.getByRole("button", { name: "시세 확인" })).toBeDisabled();
  });

  it("누르면 분류 순서로 개당 의뢰 시세와 실제 시세를 보여 주고, 실제 시세가 없으면 '-'", () => {
    render(
      <PriceCheckButton
        basicMaterials={[
          {
            id: 1,
            name: "자수정",
            price: 8604,
            actualPrice: null,
            group: BasicMaterialGroupType.GEM,
          },
          {
            id: 2,
            name: "밀",
            price: 16,
            actualPrice: 1000,
            group: BasicMaterialGroupType.CROP,
          },
        ]}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "시세 확인" }));
    const dialog = screen.getByRole("dialog", { name: "기초 재료 시세" });

    // 작물이 보석보다 앞이다
    const rows = within(dialog).getAllByRole("row").slice(1);
    expect(rows.map((row) => row.textContent)).toEqual([
      expect.stringContaining("밀"),
      expect.stringContaining("자수정"),
    ]);
    expect(cellsOf(dialog, "밀")).toEqual([
      "밀",
      "작물",
      "16골드",
      "1,000골드",
    ]);
    expect(cellsOf(dialog, "자수정")).toEqual([
      "자수정",
      "보석",
      "8,604골드",
      "-",
    ]);
  });
});
