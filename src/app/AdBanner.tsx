import { useEffect, useRef } from "react";
import { styles } from "./AdBanner.styles";

// index.html의 adsbygoogle.js 주소에 넣은 게시자 ID와 같은 값
export const ADSENSE_CLIENT = "ca-pub-3816519726758204";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

// AdSense 수동 광고 단위(반응형 디스플레이 광고).
// 광고 단위 ID(VITE_ADSENSE_SLOT)가 없거나 운영 빌드가 아니면 아무것도 그리지 않는다.
// 화면을 옮길 때 새 광고를 받으려면 부모가 key로 다시 마운트한다.
export function AdBanner() {
  const slot = import.meta.env.VITE_ADSENSE_SLOT;
  const enabled = import.meta.env.PROD && Boolean(slot);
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

  return (
    <aside css={styles.container} aria-label='광고'>
      <ins
        css={styles.ins}
        className='adsbygoogle'
        data-testid='adsense-unit'
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format='auto'
        data-full-width-responsive='true'
      />
    </aside>
  );
}
