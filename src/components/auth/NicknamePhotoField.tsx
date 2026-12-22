import { styles } from "@/components/auth/NicknamePhotoField.styles";
import { ZoomablePhoto } from "@/components/common/ZoomablePhoto";
import { toPhotoDataUrl } from "@/lib/photo";
import { Field, useFieldControl } from "@/ui";
import { ReactNode, useEffect, useRef, useState } from "react";

// 닉네임 인증 사진의 기본 안내
export const PHOTO_HELP =
  "인게임 닉네임이 보이는 사진이어야 합니다. 게임 화면을 캡처하거나 찍어서 올려주세요. 관리자가 확인한 뒤 승인합니다.";

interface NicknamePhotoFieldProps {
  // 고른 사진(data URL). 고르지 않았으면 빈 문자열
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  help?: ReactNode;
}

// 닉네임 인증 사진 고르기와 미리보기. 고른 사진은 줄여서(lib/photo) data URL로 넘긴다.
export function NicknamePhotoField({
  value,
  onChange,
  error,
  required,
  help = PHOTO_HELP,
}: NicknamePhotoFieldProps) {
  const [readError, setReadError] = useState<string>();

  const choose = async (file: File | undefined) => {
    setReadError(undefined);
    if (!file) return onChange("");
    try {
      onChange(await toPhotoDataUrl(file));
    } catch {
      onChange("");
      setReadError("사진을 읽을 수 없습니다. JPG나 PNG 사진을 골라주세요.");
    }
  };

  return (
    <Field
      label='닉네임 인증 사진'
      required={required}
      help={help}
      error={readError ?? error}
    >
      <PhotoInput cleared={!value} onChoose={choose} />
      {value && (
        <ZoomablePhoto
          src={value}
          alt='고른 인증 사진 미리보기'
          title='닉네임 인증 사진'
          photoCss={styles.preview}
        />
      )}
    </Field>
  );
}

interface PhotoInputProps {
  // 값이 비면(저장 뒤 등) 파일 입력에 남은 파일 이름도 지운다
  cleared: boolean;
  onChoose: (file: File | undefined) => void;
}

// Field의 라벨·도움말·오류와 이어지는 네이티브 파일 입력
function PhotoInput({ cleared, onChoose }: PhotoInputProps) {
  const ref = useRef<HTMLInputElement>(null);
  const field = useFieldControl({});

  useEffect(() => {
    if (cleared && ref.current) ref.current.value = "";
  }, [cleared]);

  return (
    <input
      ref={ref}
      type='file'
      accept='image/*'
      {...field.props}
      css={styles.input}
      onChange={(event) => onChoose(event.target.files?.[0])}
    />
  );
}
