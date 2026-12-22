import { AdUnit, isAdEnabled } from "@/app/AdUnit";
import { AppHeader } from "@/app/AppHeader";
import { AppNav } from "@/app/AppNav";
import { RouteErrorBoundary } from "@/app/RouteErrorBoundary";
import { ScrollTopButton } from "@/app/ScrollTopButton";
import { useAnchorAdOffset } from "@/app/useAnchorAdOffset";
import { useScrollToTop } from "@/app/useScrollToTop";
import { Ground } from "@/components/theme/Ground";
import { Scenery } from "@/components/theme/Scenery";
import { useSyncMeQuery } from "@/queries/auth";
import { useCurrentUser } from "@/state/auth";
import { Spin, Text, useMediaQuery, useTheme } from "@/ui";
import { Suspense } from "react";
import { Outlet, useLocation } from "react-router";
import { SIDE_AD_QUERY, styles } from "./AppLayout.styles";

const BANNER_SLOT = import.meta.env.VITE_ADSENSE_SLOT;
const SIDE_SLOT = import.meta.env.VITE_ADSENSE_SIDE_SLOT;

// 공통 레이아웃. 메뉴·헤더·footer는 오류 화면에 가려지지 않도록 ErrorBoundary 밖에 둔다.
// 목록이 길어 쪽을 나누지 않으므로 어느 화면에서나 '맨 위로' 버튼을 쓸 수 있게 한다.
export function AppLayout() {
  const user = useCurrentUser();
  const maple = useTheme() === "MAPLESTORY";
  // 관리자가 닉네임 인증을 처리하면 메뉴·화면 제한에 반영되도록 내 정보를 다시 받는다
  useSyncMeQuery(user?.id);
  const { pathname } = useLocation();
  // 앵커 광고가 뜨면 떠 있는 메뉴·버튼을 그만큼 비켜 세운다
  useAnchorAdOffset();
  useScrollToTop();
  // 본문 옆에 160px을 내줘도 표가 좁아지지 않는 넓은 화면에서만 왼쪽 세로 광고를 둔다
  const showSideAd = useMediaQuery(SIDE_AD_QUERY) && isAdEnabled(SIDE_SLOT);

  return (
    <div css={styles.viewport}>
      <div css={styles.layout}>
        <a href='#main-content' css={styles.skipLink}>
          본문으로 건너뛰기
        </a>
        <Scenery />
        <AppNav />
        <div css={styles.body}>
          {/* 화면을 옮겨도 그대로 둔다. 새로 받으면 그때마다 본문이 광고 폭만큼 옆으로 밀린다 */}
          {showSideAd && <AdUnit slot={SIDE_SLOT} variant='side' />}
          <div
            css={[
              styles.content,
              showSideAd && styles.besideAd,
              user?.isAdmin && styles.adminSpace,
            ]}
          >
            <AppHeader />
            <main id='main-content' tabIndex={-1} css={styles.main}>
              <RouteErrorBoundary>
                {/* 지연 로딩하는 화면(관리)의 코드를 받는 동안 표시. 받기 실패 시 ErrorBoundary가 새로고침을 안내한다 */}
                <Suspense fallback={<Spin />}>
                  <Outlet />
                </Suspense>
              </RouteErrorBoundary>
            </main>
            {/* 화면을 옮길 때마다 새 광고를 받도록 경로를 key로 준다 */}
            <AdUnit key={pathname} slot={BANNER_SLOT} variant='banner' />
            <footer css={styles.footer}>
              <div css={[styles.sign, maple ? styles.signpost : styles.plaque]}>
                <Text css={styles.maker}>제작자: 설흰</Text>
                {/* 서체 배포처가 권장하는 출처 표기 */}
                {maple && (
                  <Text>
                    이 페이지에는 메이플스토리가 제공한 메이플스토리 서체가
                    적용되어 있습니다.
                  </Text>
                )}
              </div>
            </footer>
          </div>
        </div>
        <div css={styles.ground}>
          <Ground />
        </div>
        <ScrollTopButton />
      </div>
    </div>
  );
}
