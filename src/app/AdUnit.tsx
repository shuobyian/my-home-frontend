import { useEffect, useRef } from "react";
import { styles } from "./AdUnit.styles";

// index.html의 adsbygoogle.js 주소에 넣은 게시자 ID와 같은 값
export const ADSENSE_CLIENT = "ca-pub-3816519726758204";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

// 광고를 그릴 수 있는지. 광고 단위 ID가 없거나 운영 빌드가 아니면(개발 서버에서 내 클릭이 무효 트래픽으로 잡히지 않게) 그리지 않는다
export function isAdEnabled(slot: string | undefined): slot is string {
  return import.meta.env.PROD && Boolean(slot);
}

type AdUnitProps = {
  // AdSense 광고 단위 ID(data-ad-slot)
  slot: string | undefined;
  // banner: 본문 아래 반응형 배너, side: 본문 왼쪽 고정 160×600 세로 광고
  variant: "banner" | "side";
};

// AdSense 수동 광고 단위. 그릴 수 없으면(isAdEnabled) 아무것도 그리지 않는다.
// 화면을 옮길 때 새 광고를 받으려면 부모가 key로 다시 마운트한다.
export function AdUnit({ slot, variant }: AdUnitProps) {
  const enabled = isAdEnabled(slot);
  // StrictMode에서 effect가 두 번 돌아도 같은 <ins>에 한 번만 요청한다(두 번 넣으면 AdSense가 오류를 낸다)
  const requestedRef = useRef(false);

  useEffect(() => {
    if (!enabled || requestedRef.current) return;
    requestedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // 광고 차단기 등으로 스크립트가 막혀도 화면은 그대로 쓸 수 있어야 한다
    }
  }, [enabled]);

  if (!enabled) return null;

  const side = variant === "side";
  return (
    <aside css={side ? styles.side : styles.banner} aria-label='광고'>
      <ins
        css={side ? styles.sideIns : styles.bannerIns}
        className='adsbygoogle'
        data-testid='adsense-unit'
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        {...(side
          ? {}
          : {
              "data-ad-format": "auto",
              "data-full-width-responsive": "true",
            })}
      />
    </aside>
  );
}
