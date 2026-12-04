import { render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { ADSENSE_CLIENT, AdUnit } from "@/app/AdUnit";

describe("AdUnit", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    delete window.adsbygoogle;
  });

  it("운영 빌드에 광고 단위 ID가 있으면 반응형 배너를 그리고 한 번만 요청한다", () => {
    vi.stubEnv("PROD", true);

    render(
      <StrictMode>
        <AdUnit slot='1234567890' variant='banner' />
      </StrictMode>
    );

    expect(
      screen.getByRole("complementary", { name: "광고" })
    ).toBeInTheDocument();
    const ins = screen.getByTestId("adsense-unit");
    expect(ins).toHaveClass("adsbygoogle");
    expect(ins).toHaveAttribute("data-ad-client", ADSENSE_CLIENT);
    expect(ins).toHaveAttribute("data-ad-slot", "1234567890");
    expect(ins).toHaveAttribute("data-ad-format", "auto");
    expect(window.adsbygoogle).toHaveLength(1);
  });

  it("세로 광고는 크기가 정해진 광고라 반응형 속성을 넣지 않는다", () => {
    vi.stubEnv("PROD", true);

    render(<AdUnit slot='9876543210' variant='side' />);

    const ins = screen.getByTestId("adsense-unit");
    expect(ins).toHaveAttribute("data-ad-slot", "9876543210");
    expect(ins).not.toHaveAttribute("data-ad-format");
    expect(ins).not.toHaveAttribute("data-full-width-responsive");
  });

  it("광고 단위 ID가 없으면 아무것도 그리지 않는다", () => {
    vi.stubEnv("PROD", true);

    const { container } = render(<AdUnit slot='' variant='banner' />);

    expect(container).toBeEmptyDOMElement();
    expect(window.adsbygoogle).toBeUndefined();
  });

  it("개발 환경에서는 그리지 않는다", () => {
    vi.stubEnv("PROD", false);

    const { container } = render(<AdUnit slot='1234567890' variant='side' />);

    expect(container).toBeEmptyDOMElement();
  });
});
