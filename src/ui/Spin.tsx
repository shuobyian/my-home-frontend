import { ReactNode, useEffect, useState } from "react";
import { CoinIcon } from "./icons";
import { styles } from "./Spin.styles";

// 글자 크기만 한 회전 표시(버튼 로딩 등에 쓴다). 읽을 내용이 없어 스크린 리더에서는 숨긴다.
export function Spinner({ className }: { className?: string }) {
  return <span css={styles.spinner} className={className} aria-hidden='true' />;
}

// 화면에 나타난 뒤 지난 초. 백그라운드 탭에서 타이머가 늦게 돌아도 맞도록 시작 시각과의 차이로 센다.
function useElapsedSeconds() {
  const [start] = useState(Date.now);
  const [now, setNow] = useState(start);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return Math.floor((now - start) / 1000);
}

// 첫 조회가 보통 끝나는 시간(초). EXP 게이지가 이 시간에 맞춰 찬다
const EXPECTED_SECONDS = 30;

// 통통 튀며 도는 금화와 EXP 게이지. 첫 조회가 30초 가까이 걸리는 경우가 있어(서버가 쉬다가 깨어나는 시간) 오류로 오해하지 않도록
// 안내와 지난 시간을 늘 함께 보여 준다. 지난 시간은 매초 바뀌므로 스크린 리더에서는 숨긴다.
function Indicator() {
  const seconds = useElapsedSeconds();
  // 실제 진행률이 아니라 지난 시간이므로, 다 찬 것처럼 보이지 않게 끝을 남긴다
  const progress = Math.min(seconds / EXPECTED_SECONDS, 0.95);
  return (
    <>
      <span css={styles.coin} aria-hidden='true'>
        <span css={styles.coinFace}>
          <CoinIcon />
        </span>
      </span>
      <span className='ui-sr-only'>불러오는 중</span>
      <span css={styles.note}>
        <span>처음 조회할 때는 30초 정도 걸릴 수 있습니다.</span>
        <span css={styles.exp} aria-hidden='true'>
          <span css={styles.expLabel}>EXP</span>
          <span css={styles.gauge}>
            <span
              css={styles.gaugeFill}
              style={{ transform: `scaleX(${progress})` }}
            />
          </span>
          <span css={styles.elapsed}>{seconds}초 경과</span>
        </span>
      </span>
    </>
  );
}

interface SpinProps {
  // children과 함께 쓸 때만 의미가 있다(단독으로 쓰면 항상 보인다)
  spinning?: boolean;
  children?: ReactNode;
  className?: string;
}

// 단독: 가운데에 큰 회전 표시. children과 함께: 불러오는 동안 내용을 흐리게 하고 그 위에 회전 표시를 띄운다.
export function Spin({ spinning = true, children, className }: SpinProps) {
  if (children === undefined) {
    return (
      <div role='status' css={styles.standalone} className={className}>
        <Indicator />
      </div>
    );
  }

  return (
    <div
      css={styles.container}
      className={className}
      aria-busy={spinning || undefined}
    >
      <div css={spinning && styles.dimmed}>{children}</div>
      {spinning && (
        <div role='status' css={styles.overlay}>
          <span css={styles.floating}>
            <Indicator />
          </span>
        </div>
      )}
    </div>
  );
}
