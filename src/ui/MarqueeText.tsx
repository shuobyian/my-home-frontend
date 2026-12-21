import { css, keyframes } from "@emotion/react";
import {
  CSSProperties,
  ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

// 넘친 만큼 왼쪽으로 갔다가 되돌아온다. 양 끝에서 잠깐 멈춰 처음과 끝을 읽을 수 있게 한다
const slide = keyframes`
  0%, 15% {
    transform: translateX(0);
  }
  85%, 100% {
    transform: translateX(var(--marquee-shift));
  }
`;

// 1초에 흘러가는 거리(px). 넘친 길이가 길어도 읽을 수 있는 빠르기로 맞춘다
const SPEED = 40;
const MIN_DURATION = 4;

const styles = {
  frame: css`
    display: block;
    overflow: hidden;
    white-space: nowrap;
  `,
  text: css`
    display: inline-block;
  `,
  moving: css`
    animation: ${slide} var(--marquee-duration) ease-in-out infinite alternate;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `,
  // 움직임을 줄인 환경에서는 흘리지 않고 말줄임으로 자른다
  still: css`
    @media (prefers-reduced-motion: reduce) {
      text-overflow: ellipsis;
    }
  `,
};

// 한 줄로 보여 주고, 칸보다 길면 글자가 옆으로 흘러가며 끝까지 보인다.
// 칸 폭이나 글자가 바뀌면 넘친 길이를 다시 잰다
export function MarqueeText({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [overflow, setOverflow] = useState(0);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const text = textRef.current;
    if (!frame || !text) return;
    const measure = () =>
      setOverflow(Math.max(0, Math.ceil(text.scrollWidth - frame.clientWidth)));
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(text);
    return () => observer.disconnect();
  }, [children]);

  const moving = overflow > 0;
  const style = moving
    ? ({
        "--marquee-shift": `-${overflow}px`,
        "--marquee-duration": `${Math.max(MIN_DURATION, overflow / SPEED)}s`,
      } as CSSProperties)
    : undefined;

  return (
    <span ref={frameRef} css={[styles.frame, moving && styles.still]}>
      <span
        ref={textRef}
        css={[styles.text, moving && styles.moving]}
        style={style}
      >
        {children}
      </span>
    </span>
  );
}
