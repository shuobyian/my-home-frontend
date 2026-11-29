import { Verification } from "@/types/enums";

// 회원 정보. 관리자만 물품·시세·결과를 바꿀 수 있다.
export interface User {
  id: number;
  username: string;
  // 게임 안의 닉네임. 관리자는 '관리자'다.
  nickname: string;
  isAdmin: boolean;
  // 닉네임 인증 상태. 승인된 회원과 관리자만 회원 기능을 쓴다(domain/auth의 isVerified).
  verification: Verification;
  // 반려 사유(반려됐을 때만 있다)
  rejectReason: string;
}

// 로그인·회원가입 응답. token은 이후 요청의 Authorization: Bearer 헤더에 넣는다.
export interface AuthSession {
  token: string;
  // ISO 8601 시각
  expiresAt: string;
  user: User;
}

export interface Credentials {
  username: string;
  password: string;
}

// 회원가입 입력. 로그인 정보에 게임 닉네임과 그 닉네임이 보이는 인증 사진(data URL)을 더 받는다.
export interface SignupInput extends Credentials {
  nickname: string;
  photo: string;
}

// 프로필 수정 입력. 아이디는 바꿀 수 없다. 사진을 내면 다시 인증 대기가 된다.
// 관리자가 아니면 닉네임을 바꿀 때 사진도 함께 내야 한다.
export interface ProfileInput {
  nickname?: string;
  photo?: string;
}

// 관리자가 보는 회원(관리자 제외)과 닉네임 인증 상태
export interface Member {
  id: number;
  username: string;
  nickname: string;
  verification: Verification;
  rejectReason: string;
  // 심사할 사진을 올린 시각(ISO 8601). 사진이 없으면(심사가 끝났거나 올리지 않음) null
  photoUploadedAt: string | null;
}

export interface MemberSearchParams {
  page: number;
  size: number;
  verification?: Verification;
}

// 승인·반려. nickname은 관리자가 확인한 닉네임이다(그사이 회원이 바꿨으면 서버가 거절한다).
export interface MemberReviewInput {
  verification: Extract<Verification, "APPROVED" | "REJECTED">;
  nickname: string;
  rejectReason?: string;
}
