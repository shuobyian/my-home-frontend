import { Ref, SelectHTMLAttributes } from "react";
import { useFieldControl } from "./Field";
import { styles } from "./Form.styles";

export type SelectProps<V extends string> = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "value" | "onChange"
> & {
  value?: V;
  onChange?: (value: V) => void;
  options: readonly { value: V; label: string }[];
  // 값이 없을 때 보이는 안내(고를 수 없는 빈 option)
  placeholder?: string;
  ref?: Ref<HTMLSelectElement>;
};

// 펼친 목록을 CSS로 그릴 수 있는 브라우저(appearance: base-select)인지. 한 번만 확인한다.
const supportsBaseSelect =
  typeof CSS !== "undefined" &&
  typeof CSS.supports === "function" &&
  CSS.supports("appearance", "base-select");

// 네이티브 select. 화살표만 CSS로 그린다.
export function Select<V extends string>({
  value,
  onChange,
  options,
  placeholder,
  className,
  ref,
  ...rest
}: SelectProps<V>) {
  const field = useFieldControl(rest);
  const empty = value === undefined || value === "";
  const label = empty
    ? placeholder
    : options.find((option) => option.value === value)?.label;

  return (
    <select
      {...rest}
      {...field.props}
      ref={ref}
      value={value ?? ""}
      css={[
        styles.select,
        empty && placeholder !== undefined && styles.placeholder,
      ]}
      className={className}
      onChange={(event) => onChange?.(event.target.value as V)}
    >
      {/* 닫힌 칸에 보이는 글자. 길면 한 줄에서 말줄임한다(지원 브라우저만, 나머지는 OS 기본 칸) */}
      {supportsBaseSelect && (
        <button type='button' css={styles.selectButton}>
          {label}
        </button>
      )}
      {placeholder !== undefined && (
        <option value='' disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
