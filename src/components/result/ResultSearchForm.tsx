import { DebounceInput } from "@/components/common/DebounceInput";
import { Panel } from "@/components/common/Panel";
import { CATEGORY_OPTIONS, TOOL_OPTIONS } from "@/domain/labels";
import { ResultSearchState, SERIES_OPTIONS } from "@/domain/resultSearch";
import { styles } from "./ResultSearchForm.styles";
import { useState } from "react";
import { breakpoints, Field, Select, useMediaQuery } from "@/ui";

const ALL = "ALL";
// 이보다 좁은 화면은 라벨을 숨기고 여백을 줄여 필터 높이를 낮춘다.
// 고르는 칸은 "시리즈-전체"처럼 값에 이름이 드러나고, 숨긴 라벨은 스크린 리더가 읽는다
const COMPACT_QUERY = `(max-width: ${parseInt(breakpoints.tablet) - 1}px)`;

interface ResultSearchFormProps {
  // 현재 검색 조건. 뒤로 가기 등으로 바뀌면 입력창도 맞춘다.
  filter: ResultSearchState;
  onSearch: (filter: ResultSearchState) => void;
  // 검색 결과를 받는 중(물품명 입력창에 로딩 표시)
  loading?: boolean;
}

// 홈 결과 검색 입력(물품명·시리즈·도구·카테고리). 시리즈·도구·카테고리는 고르면 바로, 물품명은 입력을 멈추면 검색한다.
export function ResultSearchForm({
  filter,
  onSearch,
  loading,
}: ResultSearchFormProps) {
  // 주소는 이름의 앞뒤 공백을 지우므로, 공백만 다르면 입력한 글자를 그대로 보인다(입력 중 친 공백이 사라지지 않게)
  const [typed, setTyped] = useState(filter.name);
  const name = typed.trim() === filter.name ? typed : filter.name;
  const compact = useMediaQuery(COMPACT_QUERY);

  return (
    <Panel style={compact ? { padding: "var(--ui-space-3)" } : undefined}>
      <div role='search' css={styles.search}>
        <div css={styles.name}>
          <Field label='물품명' hideLabel={compact}>
            <DebounceInput
              aria-label='물품명'
              placeholder='물품명 입력'
              allowClear
              loading={loading}
              value={name}
              onChange={(value) => {
                setTyped(value);
                onSearch({ ...filter, name: value });
              }}
            />
          </Field>
        </div>
        <Field label='시리즈' hideLabel={compact}>
          <Select
            aria-label='시리즈'
            value={filter.series ?? ALL}
            onChange={(value) =>
              onSearch({ ...filter, series: value === ALL ? undefined : value })
            }
            options={[{ value: ALL, label: "시리즈-전체" }, ...SERIES_OPTIONS]}
          />
        </Field>
        <Field label='도구' hideLabel={compact}>
          <Select
            aria-label='도구'
            value={filter.tool ?? ALL}
            onChange={(value) =>
              onSearch({ ...filter, tool: value === ALL ? undefined : value })
            }
            options={[{ value: ALL, label: "도구-전체" }, ...TOOL_OPTIONS]}
          />
        </Field>
        <Field label='카테고리' hideLabel={compact}>
          <Select
            aria-label='카테고리'
            value={filter.category ?? ALL}
            onChange={(value) =>
              onSearch({
                ...filter,
                category: value === ALL ? undefined : value,
              })
            }
            options={[
              { value: ALL, label: "카테고리-전체" },
              ...CATEGORY_OPTIONS,
            ]}
          />
        </Field>
      </div>
    </Panel>
  );
}
