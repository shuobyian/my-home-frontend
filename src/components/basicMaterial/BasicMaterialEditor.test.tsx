import { fireEvent, render, screen } from "@testing-library/react";
import { BasicMaterialEditor } from "@/components/basicMaterial/BasicMaterialEditor";
import { BasicMaterialGroupType } from "@/types/enums";
import { BasicMaterial } from "@/types/basicMaterial";
import { ComponentProps } from "react";

const wood: BasicMaterial = { id: 1, name: "원목", price: 500 };
const cloth: BasicMaterial = { id: 2, name: "천", price: 300 };
const gold: BasicMaterial = { id: 3, name: "금", price: 1000 };
const basicMaterials = [wood, cloth, gold];
const usage = new Map([
  ["원목", ["의자", "식탁"]],
  ["천", ["방석"]],
  ["금", []],
]);

function renderEditor(
  props: Partial<ComponentProps<typeof BasicMaterialEditor>> = {}
) {
  const handlers = { onSubmit: vi.fn(), onDelete: vi.fn(), onAdd: vi.fn() };
  const view = render(
    <BasicMaterialEditor
      basicMaterials={basicMaterials}
      usage={usage}
      {...handlers}
      {...props}
    />
  );
  return { ...handlers, ...view };
}

const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const save = () =>
  fireEvent.click(screen.getByRole("button", { name: "저장" }));

describe("BasicMaterialEditor", () => {
  it("이름 입력 칸 왼쪽에 입력한 이름의 재료 그림을 보여 준다", () => {
    renderEditor();
    const imageSources = () =>
      screen.getAllByRole("presentation").map((img) => img.getAttribute("src"));
    expect(imageSources()).toContain(
      `/materials/${encodeURIComponent("원목")}.png`
    );

    change("원목 이름", "참나무");

    expect(imageSources()).toContain(
      `/materials/${encodeURIComponent("참나무")}.png`
    );
  });

  it("바뀐 것이 없으면 저장할 수 없고, 바뀐 행만 바뀐 필드로 제출한다", () => {
    const { onSubmit } = renderEditor();
    expect(screen.getByRole("button", { name: "저장" })).toBeDisabled();

    change("원목 의뢰 게시판 가격", "700");
    save();

    expect(onSubmit).toHaveBeenCalledWith([{ id: 1, price: 700 }], []);
  });

  it("실제 시세는 비워 둘 수 있고, 입력하거나 비우면 그 값만 제출한다", () => {
    const { onSubmit } = renderEditor({
      basicMaterials: [{ ...wood, actualPrice: 7000 }, cloth, gold],
    });
    expect(screen.getByLabelText("원목 실제 시세")).toHaveValue("7000");
    expect(screen.getByLabelText("천 실제 시세")).toHaveValue("");

    change("원목 실제 시세", "");
    change("천 실제 시세", "3000");
    save();

    expect(onSubmit).toHaveBeenCalledWith(
      [
        { id: 1, actualPrice: null },
        { id: 2, actualPrice: 3000 },
      ],
      []
    );
  });

  it("'재료 추가'는 표에 행을 넣지 않고 onAdd를 부른다", () => {
    const { onAdd } = renderEditor();

    fireEvent.click(screen.getByRole("button", { name: "재료 추가" }));

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(screen.getAllByRole("button", { name: /삭제$/ })).toHaveLength(3);
  });

  it("분류를 바꾸면 분류만 제출하고, 카드는 저장할 때까지 저장된 분류의 묶음에 남는다", () => {
    const { onSubmit } = renderEditor({
      basicMaterials: [
        { ...wood, group: BasicMaterialGroupType.TIMBER },
        cloth,
        gold,
      ],
    });
    const group = (name: string) => screen.getByRole("region", { name });
    expect(screen.getByLabelText("원목 분류")).toHaveValue("TIMBER");
    expect(group("목재")).toContainElement(screen.getByLabelText("원목 분류"));
    // 분류가 없는 시세는 기타로 보인다
    expect(screen.getByLabelText("천 분류")).toHaveValue("ETC");

    change("천 분류", BasicMaterialGroupType.CROP);
    expect(group("기타")).toContainElement(screen.getByLabelText("천 분류"));
    save();

    expect(onSubmit).toHaveBeenCalledWith(
      [{ id: 2, group: BasicMaterialGroupType.CROP }],
      []
    );
  });

  it("이름을 바꾸면 renames를 함께 넘긴다", () => {
    const { onSubmit } = renderEditor();

    change("원목 이름", "참나무");
    save();

    expect(onSubmit).toHaveBeenCalledWith(
      [{ id: 1, name: "참나무" }],
      [{ from: "원목", to: "참나무" }]
    );
  });

  it("빈 이름·쉼표·중복·시세 누락을 알리고 제출하지 않는다", () => {
    const { onSubmit } = renderEditor();

    change("원목 이름", " ");
    change("천 이름", "금,은");
    change("금 의뢰 게시판 가격", "");
    save();

    expect(screen.getByLabelText("원목 이름")).toHaveAccessibleDescription(
      "이름을 입력해주세요"
    );
    expect(screen.getByLabelText("천 이름")).toHaveAccessibleDescription(
      "이름에 쉼표(,)는 쓸 수 없습니다"
    );
    expect(
      screen.getByLabelText("금 의뢰 게시판 가격")
    ).toHaveAccessibleDescription("의뢰 게시판 가격을 입력해주세요");
    expect(onSubmit).not.toHaveBeenCalled();

    // 다른 행과 겹치는 이름(앞뒤 공백은 지우고 비교)은 두 행 모두 알린다
    change("천 이름", " 금 ");
    expect(screen.getByLabelText("천 이름")).toHaveAccessibleDescription(
      "이미 있는 시세 이름입니다"
    );
    expect(screen.getByLabelText("금 이름")).toHaveAccessibleDescription(
      "이미 있는 시세 이름입니다"
    );
  });

  it("쓰는 물품 수를 보여 주고, 쓰는 물품이 없는 저장된 시세만 지울 수 있다", () => {
    const { onDelete } = renderEditor();

    expect(screen.getByTitle("의자, 식탁")).toHaveTextContent("2개");
    expect(screen.getByRole("button", { name: "원목 삭제" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "천 삭제" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "금 삭제" }));
    expect(onDelete).toHaveBeenCalledWith(gold);
  });

  it("사용처를 모르면 '-'로 보여 주고 삭제를 막는다", () => {
    renderEditor({ usage: undefined });

    expect(screen.getAllByText("-")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "금 삭제" })).toBeDisabled();
  });

  it("도착한 시세로 한 번만 채우고, 이후 재조회는 입력값을 두되 지워진 시세는 빼고 새 시세는 덧붙인다", () => {
    const props = {
      usage,
      onSubmit: vi.fn(),
      onDelete: vi.fn(),
      onAdd: vi.fn(),
    };
    const { rerender } = render(<BasicMaterialEditor {...props} />);
    expect(screen.getByRole("button", { name: "저장" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "재료 추가" })).toBeDisabled();

    rerender(
      <BasicMaterialEditor {...props} basicMaterials={basicMaterials} />
    );
    change("원목 의뢰 게시판 가격", "700");
    rerender(
      <BasicMaterialEditor
        {...props}
        basicMaterials={[
          { ...wood, price: 600 },
          cloth,
          { id: 4, name: "은", price: 50 },
        ]}
      />
    );

    expect(screen.getByLabelText("원목 의뢰 게시판 가격")).toHaveValue("700");
    expect(
      screen.queryByLabelText("금 의뢰 게시판 가격")
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText("은 의뢰 게시판 가격")).toHaveValue("50");
  });

  it("'시세 불러오기'는 서버 값으로 되돌린다", () => {
    renderEditor();
    change("원목 의뢰 게시판 가격", "700");

    fireEvent.click(screen.getByRole("button", { name: "시세 불러오기" }));

    expect(screen.getByLabelText("원목 의뢰 게시판 가격")).toHaveValue("500");
    expect(screen.getByRole("button", { name: "저장" })).toBeDisabled();
  });
});
