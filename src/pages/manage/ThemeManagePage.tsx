import { getErrorMessage } from "@/apis/errors";
import { ThemeCard } from "@/components/theme/ThemeCard";
import { isSiteTheme } from "@/domain/siteTheme";
import { SITE_THEME_LABEL } from "@/domain/labels";
import {
  useSiteSettingQuery,
  useUpdateSiteSettingMutation,
} from "@/queries/siteSetting";
import { SiteTheme, SiteThemeType } from "@/types/enums";
import { Alert, Button, Spin, Stack, Text, Title, useToast } from "@/ui";
import { styles } from "./ThemeManagePage.styles";

// 사이트 전체 테마(관리자). 적용하면 모든 방문자의 화면이 바뀐다.
// 이미 열어 둔 화면은 그 탭으로 돌아오거나 새로 고칠 때 바뀐다.
export function ThemeManagePage() {
  const toast = useToast();
  const setting = useSiteSettingQuery();
  const update = useUpdateSiteSettingMutation();

  const apply = (theme: SiteTheme) =>
    update.mutate(
      { theme },
      {
        onSuccess: (saved) =>
          toast.success(
            `모든 방문자에게 ${isSiteTheme(saved.theme) ? SITE_THEME_LABEL[saved.theme] : saved.theme} 테마를 적용했습니다.`
          ),
      }
    );

  return (
    <Stack vertical>
      <Stack vertical gap={0}>
        <Title level={4}>테마 설정</Title>
        <Text>
          고른 테마는 로그인하지 않은 사람을 포함해 모든 방문자에게 보입니다.
          이미 열어 둔 화면은 다시 돌아오거나 새로 고칠 때 바뀝니다.
        </Text>
      </Stack>
      {update.error != null && <Alert title={getErrorMessage(update.error)} />}
      {setting.isPending && <Spin />}
      {setting.error != null && (
        <>
          <Alert title={getErrorMessage(setting.error)} />
          <Button
            loading={setting.isFetching}
            css={styles.retry}
            onClick={() => setting.refetch()}
          >
            다시 불러오기
          </Button>
        </>
      )}
      {setting.data && (
        <ul css={styles.grid}>
          {Object.values(SiteThemeType).map((theme) => (
            <ThemeCard
              key={theme}
              theme={theme}
              active={setting.data.theme === theme}
              loading={update.isPending && update.variables.theme === theme}
              disabled={update.isPending}
              onApply={() => apply(theme)}
            />
          ))}
        </ul>
      )}
    </Stack>
  );
}
