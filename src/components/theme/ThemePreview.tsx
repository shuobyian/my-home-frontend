import { Scenery } from "@/components/theme/Scenery";
import { Guide } from "@/components/common/Guide";
import { Button, CartIcon, ThemeName, ThemeScope } from "@/ui";
import { styles } from "./ThemePreview.styles";

// 그 테마로 그린 작은 화면. 실제 배경 그림과 컴포넌트를 쓰므로 테마를 고치면 미리보기도 따라 바뀐다.
// 누를 수 없는 그림이라 스크린 리더와 키보드에서는 감춘다.
export function ThemePreview({ theme }: { theme: ThemeName }) {
  return (
    <ThemeScope theme={theme}>
      <div css={styles.screen} aria-hidden='true'>
        <Scenery />
        <div css={styles.body}>
          <Guide title='필요한 재료를 알려 드릴게요.'>
            <span css={styles.buttons}>
              <Button tabIndex={-1}>상세</Button>
              <Button tabIndex={-1} variant='accent' icon={<CartIcon />}>
                담기
              </Button>
              <Button tabIndex={-1} variant='primary'>
                저장
              </Button>
            </span>
          </Guide>
        </div>
      </div>
    </ThemeScope>
  );
}
