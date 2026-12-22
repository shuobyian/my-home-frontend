import { getErrorMessage } from "@/apis/errors";
import { ROUTES } from "@/app/routes";
import { ChangeEditor } from "@/components/report/ChangeEditor";
import { REPORT_KIND_OPTIONS } from "@/domain/labels";
import {
  buildChangeCandidates,
  ChangeDraft,
  createChangeDraft,
  toChangeInput,
} from "@/domain/report";
import { useExperienceQuery } from "@/queries/experience";
import { useBasicMaterialsQuery } from "@/queries/basicMaterial";
import { useAllProductsQuery } from "@/queries/product";
import {
  useCreateReportMutation,
  useReportQuery,
  useUpdateReportMutation,
} from "@/queries/report";
import { useCurrentUser } from "@/state/auth";
import { ReportKind, ReportKindType, ReportStatusType } from "@/types/enums";
import { Report, ReportInput } from "@/types/report";
import { useMemo } from "react";
import {
  createPath,
  generatePath,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router";
import {
  Alert,
  Button,
  Field,
  Form,
  Input,
  Result,
  Segmented,
  Spin,
  Stack,
  Text,
  TextArea,
  Title,
  useForm,
  useToast,
} from "@/ui";

// 서버(apps/reports/serializers.py)와 같은 한도
const MAX_CHANGES = 20;
const MAX_TITLE = 100;
const MAX_CONTENT = 5000;

interface ReportFormValues {
  kind: ReportKind;
  title: string;
  content: string;
  changes: ChangeDraft[];
}

// 제보 쓰기(/report/new)와 고치기(/report/:id/edit). 로그인한 회원만 쓴다
export function ReportFormPage() {
  const user = useCurrentUser();
  const location = useLocation();
  const { id } = useParams();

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
  return id === undefined ? (
    <NewReport userId={user.id} />
  ) : (
    <EditReport id={Number(id)} userId={user.id} />
  );
}

function NewReport({ userId }: { userId: number }) {
  const save = useCreateReportMutation(userId);
  return (
    <ReportEditor
      title='제보하기'
      initial={{
        kind: ReportKindType.DATA,
        title: "",
        content: "",
        changes: [createChangeDraft(0)],
      }}
      saving={save.isPending}
      error={save.error}
      onSave={(body, onSaved) => save.mutate(body, { onSuccess: onSaved })}
    />
  );
}

function EditReport({ id, userId }: { id: number; userId: number }) {
  const report = useReportQuery(userId, id);
  const save = useUpdateReportMutation(userId, id);

  if (report.isError) {
    return (
      <Result
        status='error'
        title='제보를 불러오지 못했습니다'
        description={getErrorMessage(report.error)}
      />
    );
  }
  if (!report.data) return <Spin />;
  if (
    report.data.author?.id !== userId ||
    report.data.status !== ReportStatusType.OPEN
  ) {
    return (
      <Result
        status='warning'
        title='고칠 수 없는 제보입니다'
        description='내가 쓴 접수 상태의 제보만 고칠 수 있습니다.'
      />
    );
  }
  return (
    <ReportEditor
      title='제보 고치기'
      initial={toFormValues(report.data)}
      saving={save.isPending}
      error={save.error}
      onSave={(body, onSaved) => save.mutate(body, { onSuccess: onSaved })}
    />
  );
}

function toFormValues(report: Report): ReportFormValues {
  return {
    kind: report.kind,
    title: report.title,
    content: report.content,
    changes: report.changes.map(({ target, targetId, field, after }, key) => ({
      key,
      target,
      targetId,
      field,
      value: String(after),
    })),
  };
}

interface ReportEditorProps {
  title: string;
  initial: ReportFormValues;
  saving: boolean;
  error: unknown;
  onSave: (body: ReportInput, onSaved: (report: Report) => void) => void;
}

function ReportEditor({
  title,
  initial,
  saving,
  error,
  onSave,
}: ReportEditorProps) {
  const navigate = useNavigate();
  const toast = useToast();
  // 바꿀 값으로 고를 데이터와 그 현재 값
  const experiences = useExperienceQuery();
  const basicMaterials = useBasicMaterialsQuery();
  const products = useAllProductsQuery();
  const candidates = useMemo(
    () =>
      experiences.data &&
      basicMaterials.data &&
      products.data &&
      buildChangeCandidates({
        experiences: experiences.data,
        basicMaterials: basicMaterials.data,
        products: products.data,
      }),
    [experiences.data, basicMaterials.data, products.data]
  );

  // 버그 제보에는 바꿀 값을 받지 않는다. 적어 둔 줄은 남겨 두어 종류를 되돌리면 다시 보인다.
  // 전에 바꿀 값과 함께 저장한 버그 제보는 고칠 때 말없이 지워지지 않도록 그대로 보여 준다
  const hasChanges = (kind: ReportKind) =>
    kind !== ReportKindType.BUG ||
    (initial.kind === ReportKindType.BUG && initial.changes.length > 0);

  const form = useForm<ReportFormValues>(initial, (values) => {
    const changes = hasChanges(values.kind) ? values.changes : [];
    const errors: Record<string, string | undefined> = {
      title: values.title.trim() ? undefined : "제목을 입력해주세요.",
      content:
        values.content.trim() || changes.length > 0
          ? undefined
          : hasChanges(values.kind)
            ? "내용이나 바꿀 값을 입력해주세요."
            : "내용을 입력해주세요.",
    };
    if (candidates) {
      changes.forEach((draft, index) => {
        errors[`changes.${index}`] = toChangeInput(draft, candidates).error;
      });
    }
    return errors;
  });

  if (products.isError) {
    return (
      <Result
        status='error'
        title='물품 목록을 불러오지 못했습니다'
        description={getErrorMessage(products.error)}
      />
    );
  }
  if (!candidates) return <Spin />;

  const submit = (values: ReportFormValues) =>
    onSave(
      {
        kind: values.kind,
        title: values.title.trim(),
        content: values.content.trim(),
        changes: hasChanges(values.kind)
          ? values.changes.flatMap(
              (draft) => toChangeInput(draft, candidates).input ?? []
            )
          : [],
      },
      (report) => {
        toast.success("제보를 저장했습니다.");
        navigate(
          generatePath(ROUTES.REPORT_DETAIL, { id: String(report.id) }),
          {
            replace: true,
          }
        );
      }
    );

  const showChanges = hasChanges(form.values.kind);

  return (
    <Stack vertical>
      <Stack vertical gap={0}>
        <Title level={4}>{title}</Title>
        {showChanges && (
          <Text>
            잘못된 값은 아래 "바꿀 값"에 대상과 바른 값을 골라 적어주세요. 예:
            레벨 경험치 · 90레벨 · 필요 경험치 · 10000000
          </Text>
        )}
      </Stack>
      <Form onSubmit={form.handleSubmit(submit)} style={{ maxWidth: 960 }}>
        <Field label='종류'>
          <Segmented
            value={form.values.kind}
            options={REPORT_KIND_OPTIONS}
            onChange={(kind) => form.set("kind", kind)}
          />
        </Field>
        <Field label='제목' required error={form.errors.title}>
          <Input
            value={form.values.title}
            onChange={(value) => form.set("title", value)}
            maxLength={MAX_TITLE}
          />
        </Field>
        <Field
          label='내용'
          required={!showChanges}
          help='버그라면 어떤 화면에서 무엇을 했을 때 생기는지 적어주세요.'
          error={form.errors.content}
        >
          <TextArea
            value={form.values.content}
            onChange={(value) => form.set("content", value)}
            rows={5}
            maxLength={MAX_CONTENT}
          />
        </Field>
        {showChanges && (
          <Stack
            vertical
            gap='var(--ui-space-2)'
            style={{ marginTop: "var(--ui-space-6)" }}
          >
            <Text strong>바꿀 값</Text>
            <ChangeEditor
              drafts={form.values.changes}
              candidates={candidates}
              errors={form.values.changes.map(
                (_, index) => form.errors[`changes.${index}`]
              )}
              max={MAX_CHANGES}
              onChange={(changes) => form.set("changes", changes)}
            />
          </Stack>
        )}
        {error != null && <Alert title={getErrorMessage(error)} />}
        <Stack>
          <Button type='submit' variant='primary' loading={saving}>
            저장하기
          </Button>
          <Button onClick={() => navigate(-1)}>취소</Button>
        </Stack>
      </Form>
    </Stack>
  );
}
