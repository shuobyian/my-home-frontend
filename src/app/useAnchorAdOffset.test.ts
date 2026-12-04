import { measureAnchorAds } from "@/app/useAnchorAdOffset";

// 앵커 광고 <ins>를 흉내 낸다. jsdom은 배치를 계산하지 않으므로 위치를 직접 준다
function addAnchor(
  status: string,
  rect: { top: number; height: number; width?: number }
) {
  const ad = document.createElement("ins");
  ad.dataset.anchorStatus = status;
  vi.spyOn(ad, "getBoundingClientRect").mockReturnValue({
    top: rect.top,
    bottom: rect.top + rect.height,
    height: rect.height,
    width: rect.width ?? 375,
  } as DOMRect);
  document.body.append(ad);
  return ad;
}

describe("measureAnchorAds", () => {
  beforeEach(() => {
    vi.spyOn(window, "innerHeight", "get").mockReturnValue(800);
  });
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("앵커 광고가 없으면 0이다", () => {
    expect(measureAnchorAds()).toEqual({ top: 0, bottom: 0 });
  });

  it("화면 아래에 붙은 앵커 광고의 높이를 잰다", () => {
    addAnchor("displayed", { top: 700, height: 100 });

    expect(measureAnchorAds()).toEqual({ top: 0, bottom: 100 });
  });

  it("화면 위에 붙은 앵커 광고의 높이를 잰다", () => {
    addAnchor("displayed", { top: 0, height: 60 });

    expect(measureAnchorAds()).toEqual({ top: 60, bottom: 0 });
  });

  it("닫혔거나 아직 보이지 않는 앵커 광고는 세지 않는다", () => {
    addAnchor("dismissed", { top: 700, height: 100 });
    addAnchor("displayed", { top: 800, height: 0, width: 0 });

    expect(measureAnchorAds()).toEqual({ top: 0, bottom: 0 });
  });
});
