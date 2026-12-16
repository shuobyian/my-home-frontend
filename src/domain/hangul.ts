const CHOSEONG = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";

/** 글자가 같거나, 검색어 글자가 초성이고 대상 음절의 초성과 같으면 맞다고 본다. */
const charMatches = (target: string, q: string) => {
  if (target === q) return true;
  const code = target.charCodeAt(0) - 0xac00;
  return code >= 0 && code < 11172 && CHOSEONG[Math.floor(code / 588)] === q;
};

/** 부분 문자열 검색에 초성 검색을 더한다. 예: "ㄴㅂ", "노ㅂ" 모두 "노블레스"에 맞는다. */
export const matchesSearch = (text: string, query: string) => {
  const t = [...text];
  const q = [...query];
  for (let i = 0; i + q.length <= t.length; i++) {
    if (q.every((c, j) => charMatches(t[i + j], c))) return true;
  }
  return false;
};
