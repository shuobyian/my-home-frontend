import { matchesSearch } from "@/domain/hangul";

describe("matchesSearch", () => {
  it("부분 문자열과 초성, 섞인 검색어를 찾는다", () => {
    expect(matchesSearch("노블레스 상자", "블레")).toBe(true);
    expect(matchesSearch("노블레스 상자", "ㄴㅂㄹ")).toBe(true);
    expect(matchesSearch("노블레스 상자", "ㅅㅈ")).toBe(true);
    expect(matchesSearch("노블레스 상자", "노ㅂ")).toBe(true);
    expect(matchesSearch("노블레스 상자", "")).toBe(true);
  });

  it("맞지 않으면 false", () => {
    expect(matchesSearch("노블레스", "ㄴㄹ")).toBe(false);
    expect(matchesSearch("노블레스", "ㅂ노")).toBe(false);
    expect(matchesSearch("앰플", "앰플앰")).toBe(false);
  });
});
