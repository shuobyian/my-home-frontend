import { ROUTES } from "@/app/routes";
import { DebounceInput } from "@/components/common/DebounceInput";
import {
  ACTIVITY_ACTION_LABEL,
  ACTIVITY_ACTION_OPTIONS,
} from "@/domain/labels";
import { describeActivity } from "@/domain/report";
import { formatDateTime } from "@/lib/format";
import { useActivityLogsQuery } from "@/queries/report";
import { ActivityAction } from "@/types/enums";
import { ActivityLog, ActivityLogSearchParams } from "@/types/report";
import { useState } from "react";
import { generatePath, Link } from "react-router";
import {
  Field,
  FieldRow,
  Select,
  Stack,
  Table,
  TableColumn,
  Text,
  Title,
} from "@/ui";

// 펼친 행(openIds)의 IP·기기는 전부, 나머지는 한 줄로 줄여 보인다
const buildColumns = (
  openIds: ReadonlySet<number>
): TableColumn<ActivityLog>[] => [
  {
    key: "createdAt",
    title: "시각",
    // '26. 12. 17. 오후 11:57'이 두 줄로 꺾이지 않는 폭
    width: 200,
    render: (log) => formatDateTime(log.createdAt),
  },
  {
    key: "action",
    title: "활동",
    width: 110,
    render: (log) => (
      <Text tone={log.action === "LOGIN_FAILED" ? "danger" : undefined}>
        {ACTIVITY_ACTION_LABEL[log.action] ?? log.action}
      </Text>
    ),
  },
  {
    key: "username",
    title: "아이디",
    width: 110,
    render: (log) => (
      <>
        {log.username}
        {/* 탈퇴한 회원(로그인 실패는 원래 회원이 없다) */}
        {log.userId === null && log.action !== "LOGIN_FAILED" && (
          <Text tone='secondary'> (탈퇴)</Text>
        )}
      </>
    ),
  },
  {
    key: "detail",
    title: "내용",
    width: 300,
    render: (log) => {
      const text = describeActivity(log);
      // 지워진 제보는 링크를 걸지 않는다
      return log.reportId !== null && log.action !== "REPORT_DELETE" ? (
        <Link
          to={generatePath(ROUTES.REPORT_DETAIL, { id: String(log.reportId) })}
        >
          {text}
        </Link>
      ) : (
        text
      );
    },
  },
  {
    key: "ip",
    title: "IP",
    // 프록시를 거친 주소까지 쉼표로 이어진다(예: 클라이언트,Cloudflare,Render 내부). 펼치면 주소마다 한 줄.
    // IP·기기 칸은 너비를 정하지 않아 남는 폭을 나눠 쓴다. 모든 칸에 너비가 있으면 표가 그 합만큼 넓어져
    // 가로 스크롤이 생기므로, 두 칸은 접힌 채 한 줄 말줄임으로 남는 폭에 맞춘다
    render: (log) => (
      <CollapsibleText text={log.ip} open={openIds.has(log.id)} splitBy=',' />
    ),
  },
  {
    key: "userAgent",
    title: "기기",
    render: (log) => (
      <CollapsibleText text={log.userAgent} open={openIds.has(log.id)} />
    ),
  },
];

// 긴 값(IP·User-Agent). 접으면 한 줄 말줄임, 펼치면 전부 보인다.
// splitBy를 주면 펼쳤을 때 그 구분자마다 줄을 바꾼다.
function CollapsibleText({
  text,
  open,
  splitBy,
}: {
  text: string;
  open: boolean;
  splitBy?: string;
}) {
  return (
    <span
      style={{
        display: "block",
        // 표가 auto 레이아웃이라, 접힌 긴 글자가 칸을 넓히지 않도록 너비 0에서 칸 폭까지만 채운다
        width: 0,
        minWidth: "100%",
        ...(open
          ? { overflowWrap: "anywhere", whiteSpace: "pre-line" }
          : {
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }),
      }}
    >
      {open && splitBy ? text.split(splitBy).join("\n") : text}
    </span>
  );
}

const ALL = "";

// 활동 로그(관리자): 로그인 이력과 회원 정보·제보 이력을 최근 것부터 본다
export function ActivityLogPage() {
  const [params, setParams] = useState<ActivityLogSearchParams>({
    page: 0,
    size: 50,
  });
  const logs = useActivityLogsQuery(params);
  // 행을 누르면(Enter도) 그 행의 IP·기기를 함께 펼치고, 다시 누르면 접는다
  const [openIds, setOpenIds] = useState<ReadonlySet<number>>(() => new Set());
  const toggleOpen = (id: number) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <Stack vertical>
      <Stack vertical gap={0}>
        <Title level={4}>활동 로그</Title>
        <Text>
          로그인(실패 포함)·로그아웃·회원 정보 변경과 제보 작성·수정·삭제·처리
          이력입니다. IP는 프록시 헤더 기준이라 참고용입니다.
        </Text>
      </Stack>
      <FieldRow style={{ maxWidth: 560 }}>
        <Field label='활동'>
          <Select<ActivityAction | typeof ALL>
            value={params.action ?? ALL}
            options={[
              { value: ALL, label: "모든 활동" },
              ...ACTIVITY_ACTION_OPTIONS,
            ]}
            onChange={(action) =>
              setParams((prev) => ({
                ...prev,
                page: 0,
                action: action || undefined,
              }))
            }
          />
        </Field>
        <Field label='아이디'>
          <DebounceInput
            value={params.username ?? ""}
            placeholder='일부만 입력해도 됩니다'
            loading={logs.isFetching}
            onChange={(username) =>
              setParams((prev) => ({
                ...prev,
                page: 0,
                username: username.trim() || undefined,
              }))
            }
          />
        </Field>
      </FieldRow>
      <Table
        size='small'
        columns={buildColumns(openIds)}
        data={logs.data?.content ?? []}
        rowKey={(log) => log.id}
        onRowClick={(log) => toggleOpen(log.id)}
        loading={logs.isFetching}
        emptyText='로그가 없습니다.'
        pagination={{
          page: params.page + 1,
          pageSize: params.size,
          total: logs.data?.totalElements ?? 0,
          onChange: (page, size) =>
            setParams((prev) => ({ ...prev, page: page - 1, size })),
        }}
      />
    </Stack>
  );
}
