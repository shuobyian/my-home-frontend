import { InputHTMLAttributes, ReactNode, Ref, useEffect, useRef } from "react";
import { styles } from "./Checkbox.styles";
import { CheckIcon, MinusIcon } from "./icons";

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "checked" | "onChange" | "children"
> & {
  checked?: boolean;
  // 일부만 고른 상태(예: 표의 전체 선택). 켜져 있으면 checked보다 먼저 '−'로 보인다
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  // 상자 오른쪽 글자. 없으면 aria-label로 이름을 붙인다
  children?: ReactNode;
  ref?: Ref<HTMLInputElement>;
};

// 체크박스. 진짜 input은 숨기고 디자인 시스템 상자를 그린다. className·style은 바깥 label에 붙는다
export function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  children,
  disabled,
  className,
  style,
  ref,
  ...rest
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  // indeterminate는 HTML 속성이 없어 DOM에 직접 넣는다
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const on = checked || indeterminate;

  return (
    <label
      className={className}
      style={style}
      css={[styles.label, disabled && styles.disabled]}
    >
      <input
        {...rest}
        ref={(element) => {
          inputRef.current = element;
          if (typeof ref === "function") ref(element);
          else if (ref) ref.current = element;
        }}
        type='checkbox'
        css={styles.input}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span
        aria-hidden='true'
        css={[styles.box, on && styles.on, disabled && styles.boxDisabled]}
      >
        {indeterminate ? <MinusIcon /> : checked ? <CheckIcon /> : null}
      </span>
      {children !== undefined && <span>{children}</span>}
    </label>
  );
}
