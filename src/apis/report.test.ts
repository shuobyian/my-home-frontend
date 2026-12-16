import { client } from "@/apis/client";
import { fetchReport } from "@/apis/report";
import { Report } from "@/types/report";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("report API", () => {
  it("서버가 예전 이름(MARKET)으로 저장한 바꿀 값 대상을 BASIC_MATERIAL로 바꿔 받는다", async () => {
    const change = { targetId: 1, label: "밀", field: "price", before: 1 };
    vi.spyOn(client, "get").mockResolvedValue({
      data: {
        id: 1,
        changes: [
          { ...change, target: "MARKET", after: 2 },
          { ...change, target: "PRODUCT", after: 3 },
        ],
      } as unknown as Report,
    });

    const report = await fetchReport(1);

    expect(report.changes.map(({ target }) => target)).toEqual([
      "BASIC_MATERIAL",
      "PRODUCT",
    ]);
  });
});
