import { client } from "@/apis/client";
import { ENDPOINTS } from "@/apis/endpoints";
import {
  AuthSession,
  Credentials,
  Member,
  MemberReviewInput,
  MemberSearchParams,
  ProfileInput,
  SignupInput,
  User,
} from "@/types/auth";
import { Page } from "@/types/page";

export async function login(body: Credentials) {
  const { data } = await client.post<AuthSession>(ENDPOINTS.AUTH_LOGIN, body);
  return data;
}

// 가입하면 바로 로그인된 세션을 돌려준다
export async function signup(body: SignupInput) {
  const { data } = await client.post<AuthSession>(ENDPOINTS.AUTH_SIGNUP, body);
  return data;
}

// 지금 내 정보(관리자가 닉네임 인증을 처리하면 바뀐다)
export async function fetchMe() {
  const { data } = await client.get<User>(ENDPOINTS.AUTH_ME);
  return data;
}

// 바뀐 회원 정보를 돌려준다(토큰은 그대로 쓴다)
export async function updateProfile(body: ProfileInput) {
  const { data } = await client.patch<User>(ENDPOINTS.AUTH_ME, body);
  return data;
}

// 회원(관리자 제외) 목록, 최근 가입 순(관리자)
export async function fetchMembers(params: MemberSearchParams) {
  const { data } = await client.get<Page<Member>>(ENDPOINTS.AUTH_USERS, {
    params,
  });
  return data;
}

// 심사할 인증 사진(data URL, 관리자). 심사가 끝났거나 올리지 않았으면 404
export async function fetchMemberPhoto(id: number) {
  const { data } = await client.get<{ photo: string }>(
    `${ENDPOINTS.AUTH_USERS}/${id}/photo`
  );
  return data.photo;
}

// 닉네임 인증 승인·반려(관리자). 처리한 회원을 돌려준다(사진은 지워진다)
export async function reviewMember(id: number, body: MemberReviewInput) {
  const { data } = await client.patch<Member>(
    `${ENDPOINTS.AUTH_USERS}/${id}`,
    body
  );
  return data;
}

// 이 기기의 토큰을 서버에서 지운다
export async function logout() {
  await client.post(ENDPOINTS.AUTH_LOGOUT);
}
