import { isVerified, verificationNotice } from "@/domain/auth";
import { createSession } from "@/test/fixtures";
import { User } from "@/types/auth";

const user = (overrides: Partial<User>) => createSession({}, overrides).user;

describe("isVerified", () => {
  it("승인된 회원과 관리자만 회원 기능을 쓴다", () => {
    expect(isVerified(null)).toBe(false);
    expect(isVerified(user({ isAdmin: false, verification: "APPROVED" }))).toBe(
      true
    );
    for (const verification of ["NONE", "PENDING", "REJECTED"] as const) {
      expect(isVerified(user({ isAdmin: false, verification }))).toBe(false);
      // 관리자는 인증 상태와 상관없다
      expect(isVerified(user({ isAdmin: true, verification }))).toBe(true);
    }
  });
});

describe("verificationNotice", () => {
  it("상태마다 다음에 할 일을 안내하고, 반려 사유가 있으면 함께 보여 준다", () => {
    expect(verificationNotice(user({ verification: "PENDING" }))).toMatch(
      /확인하고 있습니다/
    );
    expect(
      verificationNotice(
        user({
          verification: "REJECTED",
          rejectReason: "닉네임이 안 보입니다.",
        })
      )
    ).toBe(
      "닉네임 인증이 반려됐습니다 (사유: 닉네임이 안 보입니다.). 인게임 닉네임이 보이는 사진을 다시 올려주세요."
    );
    expect(
      verificationNotice(user({ verification: "REJECTED", rejectReason: "" }))
    ).toBe(
      "닉네임 인증이 반려됐습니다. 인게임 닉네임이 보이는 사진을 다시 올려주세요."
    );
    expect(verificationNotice(user({ verification: "NONE" }))).toMatch(
      /^인게임 닉네임이 보이는 사진을 올리고/
    );
  });
});
