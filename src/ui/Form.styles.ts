import { css } from "@emotion/react";

export const styles = {
  // Form: 바로 아래 자식(Field·FieldRow·버튼 등) 사이 간격
  form: css`
    & > * + * {
      margin-top: var(--ui-space-4);
    }
  `,

  // FieldRow: Field를 같은 폭으로 한 줄에 놓고, 좁으면 다음 줄로 넘긴다
  fieldRow: css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: var(--ui-space-3);
    align-items: start;
  `,

  // Field: 라벨은 위, 컨트롤은 아래. 바깥 여백은 두지 않는다(간격은 Form·FieldRow·Stack이 정한다)
  field: css`
    min-width: 0;
  `,

  // inline: 라벨은 왼쪽, 컨트롤·오류·도움말은 오른쪽 칸(좁은 카드용)
  inlineField: css`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: var(--ui-space-2);
    align-items: center;
  `,

  // inlineField의 오류·도움말을 컨트롤 아래(오른쪽 칸)에 둔다
  inlineMessage: css`
    grid-column: 2;
  `,

  label: css`
    padding-bottom: var(--ui-space-1-5);
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-md);
    font-weight: var(--ui-font-weight-medium);
  `,

  // inlineField 안에서 label 뒤에 둔다. 짧은 라벨(별표 포함 두세 글자)끼리는 컨트롤 왼쪽 끝이 맞도록 최소 폭을 준다
  inlineLabel: css`
    min-width: 3em;
    padding-bottom: 0;
    white-space: nowrap;
  `,

  required: css`
    margin-right: var(--ui-space-1);
    color: var(--ui-color-danger);
  `,

  error: css`
    margin-top: var(--ui-space-1);
    font-size: var(--ui-font-size-sm);
    color: var(--ui-color-danger);
  `,

  help: css`
    margin-top: var(--ui-space-1);
    font-size: var(--ui-font-size-sm);
    color: var(--ui-color-text-secondary);
  `,

  // Input·NumberInput의 테두리 상자. invalid·disabled·numberControl·hasSuffixControl은 이 뒤에 둔다
  control: css`
    display: flex;
    align-items: center;
    width: 100%;
    height: var(--ui-control-height);
    padding: 0 var(--ui-control-padding-x);
    color: var(--ui-color-text);
    background: var(--ui-color-bg-container);
    border: var(--ui-border-width) solid var(--ui-color-border);
    border-radius: var(--ui-radius);
    transition:
      border-color var(--ui-motion),
      box-shadow var(--ui-motion);

    &:hover {
      border-color: var(--ui-color-primary-hover);
    }

    &:focus-within {
      border-color: var(--ui-color-primary);
      box-shadow: var(--ui-focus-ring);
    }
  `,

  // 포커스는 테두리 상자가 보여 준다
  input: css`
    flex: 1;
    width: 100%;
    min-width: 0;
    height: 100%;
    padding: 0;
    background: transparent;
    border: 0;

    &:focus {
      outline: 0;
    }

    &::placeholder {
      color: var(--ui-color-text-placeholder);
      opacity: 1;
    }

    &:disabled {
      cursor: not-allowed;
    }
  `,

  center: css`
    text-align: center;
  `,

  end: css`
    text-align: end;
  `,

  // TextArea: 테두리·포커스는 control과 같고 높이는 줄 수(rows)를 따른다. control 뒤에 둔다
  textArea: css`
    display: block;
    height: auto;
    padding: var(--ui-space-2) var(--ui-control-padding-x);
    resize: vertical;

    &:focus {
      outline: 0;
    }

    &::placeholder {
      color: var(--ui-color-text-placeholder);
      opacity: 1;
    }
  `,

  // 입력창 오른쪽 끝 로딩 표시
  spinner: css`
    margin-left: var(--ui-space-1);
    color: var(--ui-color-text-secondary);
  `,

  // 지우기·비밀번호 보기 버튼
  affix: css`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: var(--ui-space-6);
    height: var(--ui-space-6);
    padding: 0;
    margin-left: var(--ui-space-1);
    color: var(--ui-color-text-secondary);
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: var(--ui-radius-sm);

    &:hover {
      color: var(--ui-color-text);
      background: var(--ui-color-bg-hover);
    }

    &:disabled {
      color: var(--ui-color-text-disabled);
      cursor: not-allowed;
    }
  `,

  invalid: css`
    &,
    &:hover,
    &:focus-within {
      border-color: var(--ui-color-danger);
    }
  `,

  // invalid 뒤에 둔다
  disabled: css`
    &,
    &:hover {
      color: var(--ui-color-text-disabled);
      cursor: not-allowed;
      background: var(--ui-color-bg-disabled);
      border-color: var(--ui-color-border);
    }
  `,

  // NumberInput: Input·Select처럼 부모 폭을 채운다(좁게 쓰려면 style로 width를 준다) + 단위
  number: css`
    display: flex;
    width: 100%;
  `,

  // NumberInput 안의 테두리 상자
  numberControl: css`
    flex: 1 1 auto;
    min-width: 0;
  `,

  // 단위가 붙을 때 테두리 상자의 오른쪽 모서리
  hasSuffixControl: css`
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  `,

  addon: css`
    display: flex;
    flex: none;
    align-items: center;
    padding: 0 var(--ui-control-padding-x);
    white-space: nowrap;
    background: var(--ui-color-fill-alter);
    border: var(--ui-border-width) solid var(--ui-color-border);
    border-left: 0;
    border-radius: 0 var(--ui-radius) var(--ui-radius) 0;
  `,

  // Select: 높이·테두리·포커스는 테두리 상자와 같다. 펼친 목록의 항목(option)은 안내 글자색을 물려받지 않는다
  select: css`
    display: block;
    width: 100%;
    height: var(--ui-control-height);
    padding: 0 calc(var(--ui-control-padding-x) * 2 + var(--ui-icon-size-sm)) 0
      var(--ui-control-padding-x);
    color: var(--ui-color-text);
    cursor: pointer;
    background: var(--ui-color-bg-container)
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-opacity='.45' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")
      no-repeat right var(--ui-control-padding-x) center /
      var(--ui-icon-size-sm) var(--ui-icon-size-sm);
    border: var(--ui-border-width) solid var(--ui-color-border);
    border-radius: var(--ui-radius);
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    transition:
      border-color var(--ui-motion),
      box-shadow var(--ui-motion);

    &:hover:not(:disabled) {
      border-color: var(--ui-color-primary-hover);
    }

    &:focus {
      border-color: var(--ui-color-primary);
      outline: 0;
      box-shadow: var(--ui-focus-ring);
    }

    &[aria-invalid="true"],
    &[aria-invalid="true"]:hover {
      border-color: var(--ui-color-danger);
    }

    &:disabled {
      color: var(--ui-color-text-disabled);
      cursor: not-allowed;
      background-color: var(--ui-color-bg-disabled);
    }

    & option {
      color: var(--ui-color-text);
    }

    /* 펼친 목록(팝오버)을 디자인 토큰으로 그린다. 지원하지 않는 브라우저는 OS 기본 목록을 그대로 쓴다. */
    /* 네이티브 select라 키보드 조작·접근성 동작은 그대로 유지된다. */
    @supports (appearance: base-select) {
      &,
      &::picker(select) {
        appearance: base-select;
      }

      display: flex;
      gap: var(--ui-space-2);
      align-items: center;
      padding: 0 var(--ui-control-padding-x);
      background-image: none;

      /* 화살표: 열리면 위로 돈다 */
      &::picker-icon {
        flex: none;
        width: var(--ui-icon-size-sm);
        height: var(--ui-icon-size-sm);
        margin-left: auto;
        content: "";
        background: var(--ui-color-text-placeholder);
        mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")
          center / contain no-repeat;
        transition: rotate var(--ui-motion);
      }

      &:open::picker-icon {
        rotate: 180deg;
      }

      &:open {
        border-color: var(--ui-color-primary);
        box-shadow: var(--ui-focus-ring);
      }

      &::picker(select) {
        box-sizing: border-box;
        max-height: min(320px, 50vh);
        padding: var(--ui-space-1);
        margin: var(--ui-space-1) 0;
        overflow-y: auto;
        color: var(--ui-color-text);
        background: var(--ui-color-bg-container);
        border: var(--ui-border-width) solid var(--ui-color-border-secondary);
        border-radius: var(--ui-radius);
        box-shadow: var(--ui-shadow-md);
        opacity: 0;
        translate: 0 calc(var(--ui-space-1) * -1);
        transition:
          opacity var(--ui-duration-fast) var(--ui-ease),
          translate var(--ui-duration-fast) var(--ui-ease),
          display var(--ui-duration-fast) allow-discrete,
          overlay var(--ui-duration-fast) allow-discrete;
      }

      &:open::picker(select) {
        opacity: 1;
        translate: 0 0;

        @starting-style {
          opacity: 0;
          translate: 0 calc(var(--ui-space-1) * -1);
        }
      }

      & option {
        display: flex;
        gap: var(--ui-space-2);
        align-items: center;
        min-height: 36px;
        padding: var(--ui-space-1-5) var(--ui-space-2);
        line-height: var(--ui-line-height-tight);
        cursor: pointer;
        border-radius: var(--ui-radius-sm);
        transition: background-color var(--ui-duration-fast) var(--ui-ease);
      }

      & option + option {
        margin-top: var(--ui-space-0-5);
      }

      & option:hover,
      & option:focus-visible {
        outline: 0;
        background: var(--ui-color-fill-alter);
      }

      & option:focus-visible {
        box-shadow: inset 0 0 0 var(--ui-focus-width)
          var(--ui-color-primary-border);
      }

      & option:checked {
        font-weight: var(--ui-font-weight-medium);
        color: var(--ui-color-primary);
        background: var(--ui-color-primary-bg);
      }

      /* 고른 항목 표시는 오른쪽 끝 체크 */
      & option::checkmark {
        order: 1;
        margin-left: auto;
        font-weight: var(--ui-font-weight-bold);
        color: var(--ui-color-primary);
      }

      /* 안내(placeholder) 항목은 목록에서 빼고 닫힌 칸에만 보인다 */
      & option[value=""]:disabled {
        display: none;
      }

      & option:disabled {
        color: var(--ui-color-text-disabled);
        cursor: not-allowed;
        background: none;
      }

      @media (prefers-reduced-motion: reduce) {
        &::picker-icon,
        &::picker(select),
        & option {
          transition-duration: 0.01ms;
        }
      }
    }
  `,

  // base-select에서 닫힌 칸의 글자: 한 줄로 두고 넘치면 말줄임
  selectButton: css`
    all: unset;
    display: block;
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,

  // select 뒤에 둔다
  placeholder: css`
    color: var(--ui-color-text-placeholder);
  `,

  // Segmented: 연한 바탕에 고른 칸만 보라로 튀어나온다
  segmented: css`
    display: inline-flex;
    max-width: 100%;
    padding: var(--ui-space-0-5);
    vertical-align: top;
    background: var(--ui-color-bg-disabled);
    border-radius: var(--ui-radius);
  `,

  // invalid와 함께 붙는다
  segmentedInvalid: css`
    box-shadow: inset 0 0 0 var(--ui-border-width) var(--ui-color-danger);
  `,

  // selected·segmentDisabled는 이 뒤에 둔다.
  // 숨긴 라디오의 포커스를 바로 뒤 글자 칸(segmentLabel)에 그린다. 마우스로 고를 때는 그리지 않는다
  // (:focus-visible을 모르는 브라우저는 둘째 규칙을 버려 늘 그린다)
  segment: css`
    position: relative;
    display: flex;
    color: var(--ui-color-text-secondary);
    white-space: nowrap;
    cursor: pointer;
    border-radius: calc(var(--ui-radius) - var(--ui-space-0-5));
    transition:
      color var(--ui-motion),
      background-color var(--ui-motion);

    &:hover {
      color: var(--ui-color-text);
    }

    & > input:focus + span {
      outline: var(--ui-focus-width) solid var(--ui-color-primary);
      outline-offset: var(--ui-border-width);
    }

    & > input:focus:not(:focus-visible) + span {
      outline: none;
    }
  `,

  segmentLabel: css`
    display: flex;
    align-items: center;
    min-height: calc(var(--ui-control-height) - var(--ui-space-0-5) * 2);
    padding: 0 var(--ui-control-padding-x);
    font-family: var(--ui-font-family-display);
    font-weight: var(--ui-font-weight-medium);
    border-radius: inherit;
  `,

  selected: css`
    &,
    &:hover {
      color: var(--ui-color-text-inverse);
      background: var(--ui-color-primary);
      box-shadow: var(--ui-shadow-segmented);
    }
  `,

  segmentDisabled: css`
    &,
    &:hover {
      cursor: not-allowed;
      opacity: 0.5;
    }
  `,
};
