import { getErrorMessage } from "@/apis/errors";
import { ROUTES } from "@/app/routes";
import {
  NicknamePhotoField,
  PHOTO_HELP,
} from "@/components/auth/NicknamePhotoField";
import { Avatar } from "@/components/common/Avatar";
import { Guide } from "@/components/common/Guide";
import { Panel } from "@/components/common/Panel";
import { isVerified, verificationNotice } from "@/domain/auth";
import { VERIFICATION_LABEL } from "@/domain/labels";
import { useUpdateProfileMutation } from "@/queries/auth";
import { useCurrentUser } from "@/state/auth";
import { User } from "@/types/auth";
import { createPath, Navigate, useLocation } from "react-router";
import {
  Alert,
  Button,
  Field,
  Form,
  Input,
  Stack,
  Text,
  Title,
  useForm,
  useToast,
} from "@/ui";

// 프로필: 로그인한 회원의 정보와 닉네임 인증 상태를 보여 주고, 닉네임을 바꾸거나 인증 사진을 낸다.
// 아이디는 바꿀 수 없다.
export function ProfilePage() {
  const user = useCurrentUser();
  const location = useLocation();

  // 로그인하면 이 화면으로 돌아온다
  if (!user) {
    return (
      <Navigate
        to={ROUTES.LOGIN}
        state={{ from: createPath(location) }}
        replace
      />
    );
  }

  return (
    <Stack vertical>
      <Title level={4}>프로필</Title>
      {!isVerified(user) && (
        <Guide title={`닉네임 인증: ${VERIFICATION_LABEL[user.verification]}`}>
          <Text>{verificationNotice(user)}</Text>
        </Guide>
      )}
      {/* 다른 계정으로 바꿔 로그인하면 입력하던 값을 지운다 */}
      <ProfileForm key={user.id} user={user} />
    </Stack>
  );
}

// 서버 검증 메시지 앞의 필드 이름("nickname: ...")은 화면에서 뺀다
const withoutFieldNames = (message: string) =>
  message.replace(/(^|, )(nickname|photo): /g, "$1");

function ProfileForm({ user }: { user: User }) {
  const toast = useToast();
  const save = useUpdateProfileMutation();
  // 관리자는 닉네임 인증을 받지 않는다
  const needsPhoto = !user.isAdmin;
  const form = useForm(
    { nickname: user.nickname, photo: "" },
    ({ nickname, photo }) => ({
      nickname: nickname.trim() ? undefined : "닉네임을 입력해주세요.",
      // 서버도 같은 규칙으로 거절한다
      photo:
        needsPhoto && !photo && nickname.trim() !== user.nickname
          ? "닉네임을 바꾸려면 새 닉네임이 보이는 인증 사진도 올려주세요."
          : undefined,
    })
  );
  // 서버는 앞뒤 공백을 빼고 저장하므로 같은 기준으로 비교한다
  const unchanged =
    form.values.nickname.trim() === user.nickname && !form.values.photo;

  return (
    <Panel style={{ maxWidth: 480, padding: "var(--ui-space-5)" }}>
      <Stack
        gap='var(--ui-space-4)'
        style={{ marginBottom: "var(--ui-space-5)" }}
      >
        <Avatar name={user.nickname} size={56} />
        <Stack vertical gap={0} style={{ minWidth: 0 }}>
          <Text strong style={{ fontSize: "var(--ui-font-size-lg)" }}>
            {user.nickname}
          </Text>
          <Text tone='secondary'>
            아이디 {user.username}
            {user.isAdmin
              ? " · 관리자"
              : ` · 닉네임 인증: ${VERIFICATION_LABEL[user.verification]}`}
          </Text>
        </Stack>
      </Stack>
      <Form
        onSubmit={form.handleSubmit(({ nickname, photo }) =>
          save.mutate(
            { nickname, ...(photo && { photo }) },
            {
              onSuccess: (saved) => {
                form.setValues({ nickname: saved.nickname, photo: "" });
                toast.success(
                  photo
                    ? "인증 사진을 냈습니다. 관리자가 확인하면 보유 재료·제보 게시판을 쓸 수 있습니다."
                    : "프로필을 저장했습니다."
                );
              },
            }
          )
        )}
      >
        <Field
          label='닉네임'
          required
          help={
            needsPhoto
              ? "게임에서 쓰는 닉네임. 20자까지 쓸 수 있습니다. 바꾸면 새 닉네임이 보이는 사진으로 다시 인증받아야 합니다."
              : "게임에서 쓰는 닉네임. 20자까지 쓸 수 있습니다."
          }
          error={form.errors.nickname}
        >
          <Input
            value={form.values.nickname}
            onChange={(value) => form.set("nickname", value)}
            maxLength={20}
            autoComplete='nickname'
          />
        </Field>
        {needsPhoto && (
          <NicknamePhotoField
            value={form.values.photo}
            onChange={(photo) => form.set("photo", photo)}
            error={form.errors.photo}
            help={
              user.verification === "APPROVED"
                ? `${PHOTO_HELP} 이미 인증을 받았다면 닉네임을 바꿀 때만 올립니다.`
                : PHOTO_HELP
            }
          />
        )}
        {save.error != null && (
          <Alert title={withoutFieldNames(getErrorMessage(save.error))} />
        )}
        <Button
          type='submit'
          variant='primary'
          loading={save.isPending}
          disabled={unchanged}
        >
          저장하기
        </Button>
      </Form>
    </Panel>
  );
}
