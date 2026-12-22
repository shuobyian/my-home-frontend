import { css } from "@emotion/react";
import { ZoomablePhoto } from "@/components/common/ZoomablePhoto";
import { getErrorMessage } from "@/apis/errors";
import { VERIFICATION_LABEL, VERIFICATION_OPTIONS } from "@/domain/labels";
import { formatDateTime } from "@/lib/format";
import {
  useMemberPhotoQuery,
  useMembersQuery,
  useReviewMemberMutation,
} from "@/queries/auth";
import { Member, MemberReviewInput, MemberSearchParams } from "@/types/auth";
import { Verification, VerificationType } from "@/types/enums";
import { useState } from "react";
import {
  Alert,
  Button,
  Field,
  Modal,
  Paragraph,
  Segmented,
  Spin,
  Stack,
  Table,
  TableColumn,
  Text,
  TextArea,
  Title,
  useToast,
} from "@/ui";

const ALL = "";
const FILTERS = [
  ...VERIFICATION_OPTIONS,
  { value: ALL, label: "전체" },
] as const;

// 닉네임 인증(관리자): 회원이 낸 사진을 보고 승인·반려한다. 처음에는 인증 대기 회원만 본다.
export function MemberManagePage() {
  const [params, setParams] = useState<MemberSearchParams>({
    page: 0,
    size: 50,
    verification: VerificationType.PENDING,
  });
  const members = useMembersQuery(params);
  const [reviewing, setReviewing] = useState<Member>();

  const columns: TableColumn<Member>[] = [
    // GA의 User-ID와 맞춰 볼 수 있게 보여 준다(lib/analytics)
    { key: "id", title: "번호", width: 72, render: (m) => m.id },
    { key: "username", title: "아이디", width: 140, render: (m) => m.username },
    {
      key: "nickname",
      title: "닉네임",
      width: 140,
      render: (m) => <Text strong>{m.nickname}</Text>,
    },
    {
      key: "verification",
      title: "인증",
      render: (m) => (
        <>
          <Text tone={TONE[m.verification]}>
            {VERIFICATION_LABEL[m.verification] ?? m.verification}
          </Text>
          {m.rejectReason && <Text tone='secondary'> ({m.rejectReason})</Text>}
        </>
      ),
    },
    {
      key: "photoUploadedAt",
      title: "사진 낸 시각",
      width: 150,
      render: (m) =>
        m.photoUploadedAt ? formatDateTime(m.photoUploadedAt) : "-",
    },
    {
      key: "review",
      title: "",
      width: 110,
      align: "right",
      // 사진이 있을 때(심사 전)만 처리한다
      render: (m) =>
        m.photoUploadedAt && (
          <Button onClick={() => setReviewing(m)}>사진 보기</Button>
        ),
    },
  ];

  return (
    <Stack vertical>
      <Stack vertical gap={0}>
        <Title level={4}>회원 인증</Title>
        <Text>
          회원이 낸 닉네임 인증 사진을 보고 승인하거나 반려합니다. 승인한 회원만
          보유 재료·제보 게시판을 씁니다. 처리하면 사진은 지워집니다.
        </Text>
      </Stack>
      <Segmented<Verification | typeof ALL>
        aria-label='인증 상태'
        value={params.verification ?? ALL}
        options={FILTERS}
        onChange={(value) =>
          setParams((prev) => ({
            ...prev,
            page: 0,
            verification: value === ALL ? undefined : value,
          }))
        }
      />
      <Table
        size='small'
        columns={columns}
        data={members.data?.content ?? []}
        rowKey={(m) => m.id}
        loading={members.isFetching}
        emptyText='회원이 없습니다.'
        pagination={{
          page: params.page + 1,
          pageSize: params.size,
          total: members.data?.totalElements ?? 0,
          onChange: (page, size) =>
            setParams((prev) => ({ ...prev, page: page - 1, size })),
        }}
      />
      {reviewing && (
        // 회원마다 새로 그려 지난 사유·서버 오류를 남기지 않는다
        <ReviewModal
          key={reviewing.id}
          member={reviewing}
          onClose={() => setReviewing(undefined)}
        />
      )}
    </Stack>
  );
}

const TONE: Record<Verification, "success" | "warning" | "danger" | undefined> =
  {
    NONE: undefined,
    PENDING: "warning",
    APPROVED: "success",
    REJECTED: "danger",
  };

// 서버 검증 메시지 앞의 필드 이름("nickname: ...")은 화면에서 뺀다
const withoutFieldNames = (message: string) =>
  message.replace(/(^|, )(verification|nickname|rejectReason): /g, "$1");

const photoCss = css`
  display: block;
  max-width: 100%;
  max-height: 480px;
`;

interface ReviewModalProps {
  member: Member;
  onClose: () => void;
}

// 사진과 회원 닉네임을 나란히 보고 승인·반려한다. 반려하면 사유를 꼭 적는다(회원에게 보인다).
function ReviewModal({ member, onClose }: ReviewModalProps) {
  const toast = useToast();
  const photo = useMemberPhotoQuery(member.id);
  const review = useReviewMemberMutation();
  const [reason, setReason] = useState("");
  const [reasonError, setReasonError] = useState<string>();

  const submit = (verification: MemberReviewInput["verification"]) => {
    const rejectReason = reason.trim();
    if (verification === VerificationType.REJECTED && !rejectReason) {
      setReasonError("반려 사유를 입력해주세요.");
      return;
    }
    review.mutate(
      {
        id: member.id,
        verification,
        // 관리자가 본 닉네임. 그사이 회원이 바꿨으면 서버가 거절한다
        nickname: member.nickname,
        ...(verification === VerificationType.REJECTED && { rejectReason }),
      },
      {
        onSuccess: (saved) => {
          toast.success(
            `${saved.username} 회원을 ${VERIFICATION_LABEL[saved.verification]} 처리했습니다.`
          );
          onClose();
        },
      }
    );
  };

  return (
    <Modal
      open
      title={`닉네임 인증 · ${member.username}`}
      width={560}
      dismissible={!review.isPending}
      onClose={onClose}
      footer={
        <>
          <Button
            danger
            disabled={review.isPending}
            onClick={() => submit(VerificationType.REJECTED)}
          >
            반려
          </Button>
          <Button
            variant='primary'
            loading={review.isPending}
            disabled={!photo.data}
            onClick={() => submit(VerificationType.APPROVED)}
          >
            승인
          </Button>
        </>
      }
    >
      <Stack vertical>
        <Paragraph style={{ margin: 0 }}>
          사진에 보이는 인게임 닉네임이 <Text strong>{member.nickname}</Text>
          인지 확인해주세요.
        </Paragraph>
        {photo.isPending && <Spin />}
        {photo.error != null && <Alert title={getErrorMessage(photo.error)} />}
        {photo.data && (
          <div style={{ margin: "0 auto" }}>
            <ZoomablePhoto
              src={photo.data}
              alt={`${member.nickname} 회원의 닉네임 인증 사진`}
              title={`인증 사진 · ${member.nickname}`}
              photoCss={photoCss}
            />
          </div>
        )}
        <Field
          label='반려 사유'
          help='반려할 때만 적습니다. 회원의 프로필에 보입니다.'
          error={reasonError}
        >
          <TextArea
            value={reason}
            onChange={(value) => {
              setReason(value);
              setReasonError(undefined);
            }}
            maxLength={200}
            rows={2}
          />
        </Field>
        {review.error != null && (
          <Alert title={withoutFieldNames(getErrorMessage(review.error))} />
        )}
      </Stack>
    </Modal>
  );
}
