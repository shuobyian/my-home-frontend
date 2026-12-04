import { render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { ADSENSE_CLIENT, AdBanner } from "@/app/AdBanner";

describe("AdBanner", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    delete window.adsbygoogle;
  });

  it("운영 빌드에 광고 단위 ID가 있으면 광고 칸을 그리고 한 번만 요청한다", () => {
    vi.stubEnv("PROD", true);
    vi.stubEnv("VITE_ADSENSE_SLOT", "1234567890");

    render(
      <StrictMode>
        <AdBanner />
      </StrictMode>
    );

    expect(
      screen.getByRole("complementary", { name: "광고" })
    ).toBeInTheDocument();
    const ins = screen.getByTestId("adsense-unit");
    expect(ins).toHaveClass("adsbygoogle");
    expect(ins).toHaveAttribute("data-ad-client", ADSENSE_CLIENT);
    expect(ins).toHaveAttribute("data-ad-slot", "1234567890");
    expect(window.adsbygoogle).toHaveLength(1);
  });

  it("광고 단위 ID가 없으면 아무것도 그리지 않는다", () => {
    vi.stubEnv("PROD", true);
    vi.stubEnv("VITE_ADSENSE_SLOT", "");

    const { container } = render(<AdBanner />);

    expect(container).toBeEmptyDOMElement();
    expect(window.adsbygoogle).toBeUndefined();
  });

  it("개발 환경에서는 그리지 않는다", () => {
    vi.stubEnv("PROD", false);
    vi.stubEnv("VITE_ADSENSE_SLOT", "1234567890");

    const { container } = render(<AdBanner />);

    expect(container).toBeEmptyDOMElement();
  });
});
