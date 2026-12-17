import { SITE_THEME_LABEL } from "@/domain/labels";
import { SiteTheme } from "@/types/enums";
import { Button, Paragraph, SuccessIcon, Title } from "@/ui";
import { styles } from "./ThemeCard.styles";
import { ThemePreview } from "./ThemePreview";

const DESCRIPTION: Record<SiteTheme, string> = {
  MYHOME: "햇살 드는 숲속 공방. 지붕 아래 벽지를 바른 방과 나무 마루입니다.",
  MAPLESTORY: "맑은 하늘 아래 풀밭과 흙 발판. 메이플스토리 서체를 씁니다.",
};

interface ThemeCardProps {
  theme: SiteTheme;
  // 지금 모든 방문자에게 보이는 테마인지
  active: boolean;
  loading: boolean;
  disabled: boolean;
  onApply: () => void;
}

// 테마 하나의 미리보기와 적용 버튼
export function ThemeCard({
  theme,
  active,
  loading,
  disabled,
  onApply,
}: ThemeCardProps) {
  const name = SITE_THEME_LABEL[theme];
  return (
    <li css={[styles.card, active && styles.active]}>
      <ThemePreview theme={theme} />
      <div css={styles.footer}>
        <div css={styles.text}>
          <Title level={3} css={styles.name}>
            {name}
          </Title>
          <Paragraph css={styles.description}>{DESCRIPTION[theme]}</Paragraph>
        </div>
        {active ? (
          <span css={styles.badge}>
            <SuccessIcon />
            적용 중
          </span>
        ) : (
          <Button
            variant='primary'
            loading={loading}
            disabled={disabled}
            aria-label={`${name} 테마 적용`}
            onClick={onApply}
          >
            적용
          </Button>
        )}
      </div>
    </li>
  );
}
