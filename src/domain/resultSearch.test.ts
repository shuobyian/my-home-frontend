import {
  matchesResultSearch,
  parseResultSearch,
  toResultSearchParams,
} from "@/domain/resultSearch";

describe("parseResultSearch", () => {
  it("URL 쿼리를 검색 조건으로 바꾼다", () => {
    expect(
      parseResultSearch(
        new URLSearchParams("name=%EB%82%98%EB%AC%B4&tool=WOOD&category=EVENT")
      )
    ).toEqual({ name: "나무", tool: "WOOD", category: "EVENT" });
  });

  it("쿼리가 없으면 기본값", () => {
    expect(parseResultSearch(new URLSearchParams())).toEqual({
      name: "",
      tool: undefined,
      category: undefined,
    });
  });

  it.each(["tool=HAMMER", "category=SALE"])(
    "잘못된 값(%s)은 무시한다",
    (query) => {
      const search = parseResultSearch(new URLSearchParams(query));
      expect(search.tool).toBeUndefined();
      expect(search.category).toBeUndefined();
    }
  );
});

describe("parseResultSearch - 일부만 잘못된 경우", () => {
  it("잘못된 값만 버리고 나머지 조건은 살린다", () => {
    expect(
      parseResultSearch(new URLSearchParams("tool=HAMMER&category=EVENT"))
    ).toEqual({
      name: "",
      tool: undefined,
      category: "EVENT",
    });
  });

  it("이름의 제어 문자를 지운다", () => {
    expect(
      parseResultSearch(new URLSearchParams("name=%EB%82%98%00%EB%AC%B4")).name
    ).toBe("나무");
  });
});

describe("toResultSearchParams", () => {
  it("기본값이 아닌 조건만 쓴다", () => {
    expect(
      toResultSearchParams({ name: " 나무 ", tool: "WOOD" }).toString()
    ).toBe(new URLSearchParams("name=나무&tool=WOOD").toString());
    expect(toResultSearchParams({ name: "" }).toString()).toBe("");
  });

  it("왕복 변환하면 같은 조건이 된다", () => {
    const search = {
      name: "의자",
      tool: "MIMI",
      category: "NORMAL",
    } as const;
    expect(parseResultSearch(toResultSearchParams(search))).toEqual(search);
  });
});

describe("시리즈 필터", () => {
  it("목록에 있는 시리즈만 받고 URL과 서로 변환한다", () => {
    const search = parseResultSearch(
      new URLSearchParams({ series: "꿈속의 유니콘" })
    );
    expect(search.series).toBe("꿈속의 유니콘");
    expect(parseResultSearch(toResultSearchParams(search))).toEqual(search);
    expect(
      parseResultSearch(new URLSearchParams("series=없는시리즈")).series
    ).toBeUndefined();
  });
});

describe("matchesResultSearch", () => {
  const product = {
    name: "노블레스 테슬 스툴",
    tool: "WOOD",
    category: "NORMAL",
  } as const;

  it.each([
    [{ name: "" }, true],
    [{ name: "ㄴㅂ" }, true],
    [{ name: "의자" }, false],
    [{ name: "", series: "노블레스" }, true],
    [{ name: "", series: "앰플" }, false],
    [{ name: "", tool: "WOOD" }, true],
    [{ name: "", tool: "LEATHER" }, false],
    [{ name: "", category: "EVENT" }, false],
    [
      { name: "스툴", series: "노블레스", tool: "WOOD", category: "NORMAL" },
      true,
    ],
  ] as const)("%o → %s", (search, expected) => {
    expect(matchesResultSearch(product, search)).toBe(expected);
  });
});
