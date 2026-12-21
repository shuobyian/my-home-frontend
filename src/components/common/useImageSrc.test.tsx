import { act, renderHook } from "@testing-library/react";
import { useImageSrc } from "@/components/common/useImageSrc";

describe("useImageSrc", () => {
  it("처음 실패하면 캐시를 피한 주소로 다시 받고, 두 번째 실패에서 실패로 본다", () => {
    const { result } = renderHook(() => useImageSrc("/images/a.webp"));
    expect(result.current).toMatchObject({
      src: "/images/a.webp",
      failed: false,
    });

    act(() => result.current.onError());
    expect(result.current.src).toMatch(/^\/images\/a\.webp\?retry=\d+$/);
    expect(result.current.failed).toBe(false);

    act(() => result.current.onError());
    expect(result.current.failed).toBe(true);
  });

  it("주소가 바뀌면 처음부터 다시 불러온다", () => {
    const { result, rerender } = renderHook(({ src }) => useImageSrc(src), {
      initialProps: { src: "/images/a.webp" },
    });
    act(() => result.current.onError());
    act(() => result.current.onError());

    rerender({ src: "/images/b.webp" });
    expect(result.current).toMatchObject({
      src: "/images/b.webp",
      failed: false,
    });
  });
});
