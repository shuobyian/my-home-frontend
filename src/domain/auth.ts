import { User } from "@/types/auth";
import { VerificationType } from "@/types/enums";

// 회원 기능(보유 재료·제보 게시판)을 쓸 수 있는지. 관리자는 닉네임 인증 없이 쓴다.
// 서버(apps/common/permissions.py IsVerifiedMember)와 같은 기준이다.
export const isVerified = (user: User | null) =>
  user !== null &&
  (user.isAdmin || user.verification === VerificationType.APPROVED);

// 인증 전 회원에게 보여 줄 안내(프로필, 회원 기능 화면)
export function verificationNotice({ verification, rejectReason }: User) {
  if (verification === VerificationType.PENDING) {
    return "관리자가 닉네임 인증 사진을 확인하고 있습니다. 승인되면 보유 재료·제보 게시판을 쓸 수 있습니다.";
  }
  if (verification === VerificationType.REJECTED) {
    const reason = rejectReason ? ` (사유: ${rejectReason})` : "";
    return `닉네임 인증이 반려됐습니다${reason}. 인게임 닉네임이 보이는 사진을 다시 올려주세요.`;
  }
  return "인게임 닉네임이 보이는 사진을 올리고 관리자 승인을 받으면 보유 재료·제보 게시판을 쓸 수 있습니다.";
}
