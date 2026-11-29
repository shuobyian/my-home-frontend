import { toPhotoDataUrl } from "@/lib/photo";

// jsdom에는 이미지 디코딩·canvas가 없으므로 크기만 흉내 내고, 그려지는 크기를 본다
function stubImage(width: number, height: number) {
  const close = vi.fn();
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn(async () => ({ width, height, close }))
  );
  const drawImage = vi.fn();
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
  } as unknown as CanvasRenderingContext2D);
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockImplementation(
    function (this: HTMLCanvasElement, type) {
      return `data:${type};${this.width}x${this.height}`;
    }
  );
  return { drawImage, close };
}

const file = new File(["x"], "nickname.png", { type: "image/png" });

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("toPhotoDataUrl", () => {
  it("긴 쪽을 1600px로 줄여 JPEG로 바꾸고 디코딩한 이미지를 닫는다", async () => {
    const { drawImage, close } = stubImage(3200, 1800);

    expect(await toPhotoDataUrl(file)).toBe("data:image/jpeg;1600x900");
    expect(drawImage).toHaveBeenCalledWith(expect.anything(), 0, 0, 1600, 900);
    expect(close).toHaveBeenCalled();
  });

  it("작은 사진은 키우지 않는다", async () => {
    stubImage(800, 1200);

    expect(await toPhotoDataUrl(file)).toBe("data:image/jpeg;800x1200");
  });

  it("이미지가 아니면 거부한다", async () => {
    vi.stubGlobal(
      "createImageBitmap",
      vi.fn(async () => {
        throw new DOMException("decode", "InvalidStateError");
      })
    );

    await expect(toPhotoDataUrl(file)).rejects.toThrow();
  });
});
