import { VerificationType } from "@/types/enums";
import {
  fetchMe,
  fetchMemberPhoto,
  fetchMembers,
  login,
  logout,
  reviewMember,
  signup,
  updateProfile,
} from "@/apis/auth";
import { authKeys, logKeys, memberKeys } from "@/queries/keys";
import {
  clearAuthSession,
  saveAuthSession,
  saveSessionUser,
} from "@/lib/authSession";
import {
  Credentials,
  MemberReviewInput,
  MemberSearchParams,
  ProfileInput,
  SignupInput,
} from "@/types/auth";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

// 성공하면 세션을 저장한다. 화면은 state/auth의 useCurrentUser로 바로 반영된다.
// v5는 두 번째 인자로 뮤테이션 컨텍스트를 넘기므로 API 함수에는 입력값만 전달한다.
export const useLoginMutation = () =>
  useMutation({
    meta: { event: "login" },
    mutationFn: (body: Credentials) => login(body),
    onSuccess: (session) => saveAuthSession(session),
  });

export const useSignupMutation = () =>
  useMutation({
    meta: { event: "sign_up" },
    mutationFn: (body: SignupInput) => signup(body),
    onSuccess: (session) => saveAuthSession(session),
  });

// 로그인한 동안 내 정보를 서버에서 다시 받아 세션에 둔다. 관리자가 닉네임 인증을 처리하면
// 다시 로그인하지 않아도 이 탭으로 돌아올 때(창 포커스) 메뉴·화면 제한이 바뀐다.
// 덧붙이는 확인이라 실패해도 오류 화면을 띄우지 않는다(401이면 apis/client가 로그아웃한다).
export const useSyncMeQuery = (userId: number | undefined) =>
  useQuery({
    queryKey: authKeys.me(userId),
    queryFn: async () => {
      const user = await fetchMe();
      saveSessionUser(user);
      return user;
    },
    enabled: userId !== undefined,
    refetchOnWindowFocus: true,
    throwOnError: false,
  });

// 저장한 세션의 회원 정보도 바꿔 메뉴의 닉네임이 바로 바뀐다
export const useUpdateProfileMutation = () =>
  useMutation({
    meta: { event: "update_profile" },
    mutationFn: (body: ProfileInput) => updateProfile(body),
    onSuccess: (user) => saveSessionUser(user),
  });

// 서버 요청이 실패해도(네트워크 오류 등) 이 기기에서는 로그아웃한다.
// 그때 서버의 토큰은 만료될 때까지 남는다.
export const useLogoutMutation = () =>
  useMutation({
    mutationFn: () => logout().finally(clearAuthSession),
  });

export const useMembersQuery = (params: MemberSearchParams) =>
  useQuery({
    queryKey: memberKeys.list(params),
    queryFn: () => fetchMembers(params),
    placeholderData: keepPreviousData,
  });

// 인증 대기 회원 수(관리자 메뉴 뱃지). 1건만 받아 전체 수(totalElements)만 쓴다.
// 이 화면에서 심사하면 memberKeys.lists 무효화로 함께 바뀌고,
// 새로 들어온 제출이나 다른 관리자의 처리는 1분마다 다시 받아 반영한다.
// 뱃지를 못 받아도 화면을 막지 않는다(throwOnError: false).
export const usePendingMemberCountQuery = () =>
  useQuery({
    queryKey: memberKeys.list({
      page: 0,
      size: 1,
      verification: VerificationType.PENDING,
    }),
    queryFn: () =>
      fetchMembers({
        page: 0,
        size: 1,
        verification: VerificationType.PENDING,
      }),
    select: (page) => page.totalElements,
    refetchInterval: 60_000,
    throwOnError: false,
  });

// 사진은 크고 심사가 끝나면 지워지므로 볼 때(id가 있을 때)만 받는다
export const useMemberPhotoQuery = (id: number | undefined) =>
  useQuery({
    queryKey: memberKeys.photo(id ?? 0),
    queryFn: () => fetchMemberPhoto(id ?? 0),
    enabled: id !== undefined,
    throwOnError: false,
  });

export const useReviewMemberMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    meta: { event: "review_member" },
    mutationFn: ({ id, ...body }: MemberReviewInput & { id: number }) =>
      reviewMember(id, body),
    onSuccess: (member) => {
      queryClient.removeQueries({ queryKey: memberKeys.photo(member.id) });
      queryClient.invalidateQueries({ queryKey: memberKeys.lists });
      queryClient.invalidateQueries({ queryKey: logKeys.all });
    },
  });
};
