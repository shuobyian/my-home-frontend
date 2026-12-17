import { useId } from "react";
import { styles } from "./MyHomeScenery.styles";

// 숲의 침엽수. 햇빛을 받는 왼쪽이 밝다
const PINE =
  "M0-100c5 11 12 19 20 25-5 2-9 2-12 1 4 12 12 21 22 26-6 3-12 3-16 2 5 12 14 21 26 25-11 6-25 8-40 8s-29-2-40-8c12-4 21-13 26-25-4 1-10 1-16-2 10-5 18-14 22-26-3 1-7 1-12-1 8-6 15-14 20-25z";
const PINE_LIGHT =
  "M0-100c1 11-3 24-9 31-3 1-7 1-11-1 8-6 15-18 20-30zM-8-74c1 13-5 24-13 30-3 0-6 0-9-2 10-5 18-14 22-28zM-14-46c0 14-9 24-19 28-3-1-5-2-7-3 12-4 21-12 26-25z";

interface PineProps {
  x: number;
  y: number;
  scale: number;
  color: string;
  light: string;
}

function Pine({ x, y, scale, color, light }: PineProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d='M-4 0v-16h8V0z' fill='#7a5643' />
      <path d={PINE} fill={color} />
      <path d={PINE_LIGHT} fill={light} />
    </g>
  );
}

function Sparkle({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size})`}
      d='M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10z'
    />
  );
}

function Mushroom({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d='M-5 0c-2-8-1-13 0-18H6c1 5 2 10 0 18z' fill='#fff3dc' />
      <path d='M1 0c1-7 1-12 0-18h5c1 5 2 10 0 18z' fill='#e8d0ab' />
      <path
        d='M-19-15c0-14 8-22 19-22s19 8 19 22c0 4-38 4-38 0z'
        fill='#e2744d'
      />
      <path
        d='M-15-17c0-11 6-17 15-17 3 0 6 1 8 2-10 0-16 6-17 15z'
        fill='#f29a6d'
      />
      <circle cx='-5' cy='-25' r='3' fill='#fff3dc' />
      <circle cx='7' cy='-28' r='2.4' fill='#fff3dc' />
      <circle cx='11' cy='-19' r='2.8' fill='#fff3dc' />
    </g>
  );
}

// 하늘에 떠다니는 열기구
function Balloon() {
  return (
    <svg viewBox='0 0 80 120' css={styles.balloon} focusable='false'>
      <path d='M26 74l8 22M54 74l-8 22' stroke='#8a6450' strokeWidth='2' />
      <path
        d='M40 4c22 0 36 15 36 35 0 17-14 29-24 39H28C18 68 4 56 4 39 4 19 18 4 40 4z'
        fill='#ffb7bc'
      />
      <path
        d='M40 4c10 0 17 15 17 35 0 17-5 29-9 39H32c-4-10-9-22-9-39C23 19 30 4 40 4z'
        fill='#fff3dc'
      />
      <path
        d='M40 4c4 0 7 15 7 35 0 17-2 29-4 39h-6c-2-10-4-22-4-39 0-20 3-35 7-35z'
        fill='#ffb7bc'
      />
      <path
        d='M8 25c5-12 16-20 30-21-11 4-18 11-21 22z'
        fill='#fff'
        fillOpacity='.55'
      />
      <path d='M27 74h26v6H27z' fill='#cf5f76' />
      <path
        d='M31 95h18l-2 17a3 3 0 0 1-3 2h-8a3 3 0 0 1-3-2z'
        fill='#b98355'
      />
      <path d='M30 93h20v5H30z' fill='#8a5a3a' />
      <path d='M34 103h12M34 108h11' stroke='#95653f' strokeWidth='1.5' />
    </svg>
  );
}

// 처마 아래 벽에 늘어뜨린 리본 장식. 160px 너비의 무늬가 옆으로 이어진다
function Garland({ id }: { id: string }) {
  return (
    <svg css={styles.garland} focusable='false'>
      <defs>
        <pattern id={id} width='160' height='44' patternUnits='userSpaceOnUse'>
          <path
            d='M0 4q80 46 160 0'
            fill='none'
            stroke='#6f9fb8'
            strokeOpacity='.35'
            strokeWidth='6'
            transform='translate(0 2)'
          />
          <path
            d='M0 4q80 46 160 0'
            fill='none'
            stroke='#9cc5d8'
            strokeWidth='6'
          />
          <path
            d='M0 2q80 46 160 0'
            fill='none'
            stroke='#cfe5ee'
            strokeWidth='1.6'
          />
          {[0, 160].map((x) => (
            <g key={x} transform={`translate(${x} 7)`}>
              <path
                d='M-2 2l-9 22 7-3 3 6 3-25zM2 2l9 22-7-3-3 6-3-25z'
                fill='#86b3c6'
              />
              <path
                d='M0 0c-8-9-18-9-18-1s10 9 18 1c8 8 18 7 18-1S8-9 0 0z'
                fill='#a9cfe0'
              />
              <circle r='4' fill='#7aa9be' />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width='100%' height='44' fill={`url(#${id})`} />
    </svg>
  );
}

// 놀러와 마이홈 테마의 화면 맨 위 배경: 햇살 드는 침엽수 숲과 나의 공방 지붕.
// 지붕 처마 아래부터는 공방 안이라, 본문은 벽지(--ui-wallpaper)를 바른 방처럼 보인다.
// 모두 장식이라 스크린 리더에서는 숨긴다.
export function MyHomeScenery() {
  const id = useId();
  return (
    <div css={styles.scenery} aria-hidden='true'>
      <div css={styles.sky}>
        <svg css={styles.forest} focusable='false'>
          <defs>
            {/* 무늬를 보이는 높이(130px)보다 길게 두어 아래쪽 줄이 위에 비치지 않게 한다 */}
            <pattern
              id={`${id}far`}
              width='520'
              height='160'
              patternUnits='userSpaceOnUse'
            >
              {[
                [44, 0.82],
                [118, 1.08],
                [186, 0.72],
                [262, 0.98],
                [338, 0.78],
                [404, 1.12],
                [470, 0.8],
              ].map(([x, scale]) => (
                <Pine
                  key={x}
                  x={x}
                  y={130}
                  scale={scale}
                  color='#9fcbb9'
                  light='#b7dac6'
                />
              ))}
            </pattern>
            <pattern
              id={`${id}near`}
              width='680'
              height='160'
              patternUnits='userSpaceOnUse'
            >
              {[
                [52, 0.86],
                [112, 0.6],
                [250, 0.74],
                [330, 0.98],
                [392, 0.62],
                [548, 0.9],
                [618, 0.66],
              ].map(([x, scale]) => (
                <Pine
                  key={x}
                  x={x}
                  y={130}
                  scale={scale}
                  color='#5f9a63'
                  light='#a5cc73'
                />
              ))}
            </pattern>
          </defs>
          <rect width='100%' height='130' fill={`url(#${id}far)`} />
          <rect width='100%' height='130' fill={`url(#${id}near)`} />
        </svg>
        <Balloon />
        <svg
          viewBox='0 0 120 60'
          css={styles.sparkles}
          focusable='false'
          fill='#fff'
        >
          <g css={styles.twinkle}>
            <Sparkle x={16} y={18} size={0.9} />
            <Sparkle x={96} y={40} size={0.6} />
          </g>
          <g css={[styles.twinkle, styles.twinkleLate]}>
            <Sparkle x={58} y={12} size={0.55} />
            <Sparkle x={42} y={46} size={0.45} />
          </g>
        </svg>
      </div>

      {/* 지붕 위로 솟은 다락방과 큰 나무 */}
      <svg viewBox='0 0 300 180' css={styles.attic} focusable='false'>
        <path
          d='M214 180c8-34 8-66 2-100h36c-6 34-4 66 10 100z'
          fill='#8a6450'
        />
        <path d='M214 180c8-34 8-66 2-100h12c5 34 4 66-2 100z' fill='#a67c62' />
        <path
          d='M232 2c22-4 40 8 44 26 17 5 24 22 17 37-5 13-18 20-32 18-11 11-31 12-43 2-17 5-34-5-37-20-4-16 5-30 19-34 3-16 15-27 32-29z'
          fill='#5f9a4f'
        />
        <path
          d='M228 4c19-3 32 7 35 22 14 4 19 16 14 28-5 11-16 16-28 13-10 8-26 8-35-1-13 4-26-4-28-16-2-12 6-23 17-26 2-11 12-18 25-20z'
          fill='#86b956'
        />
        <path
          d='M222 8c14-3 25 4 27 14 10 3 13 12 9 20-5 8-13 10-21 7-8 5-18 4-24-3-10 1-17-6-17-14 0-9 6-14 13-15 1-5 6-8 13-9z'
          fill='#b4d470'
        />

        <g>
          <circle cx='42' cy='66' r='7' fill='#fff' css={styles.smoke} />
          <circle
            cx='42'
            cy='66'
            r='7'
            fill='#fff'
            css={[styles.smoke, styles.smokeLate]}
          />
          <path d='M31 78h22v102H31z' fill='#c58a72' />
          <path d='M45 78h8v102h-8z' fill='#ab7059' />
          <path
            d='M34 96h8M44 108h7M33 120h8M43 134h8'
            stroke='#e3b39c'
            strokeWidth='4'
            strokeLinecap='round'
          />
          <path d='M27 72h30v9H27z' fill='#8a5240' />
        </g>

        <path d='M74 180v-64l52-50 52 50v64z' fill='#fff3dc' />
        <path d='M74 180v-64l14-13v77z' fill='#f1dcb8' />
        <path
          d='M82 116v64M170 116v64M82 120h88'
          stroke='#8a5a44'
          strokeWidth='6'
        />
        <path
          d='M60 122l66-64 66 64'
          fill='none'
          stroke='#8d4a3f'
          strokeWidth='17'
          strokeLinejoin='round'
          strokeLinecap='round'
        />
        <path
          d='M60 119l66-64 66 64'
          fill='none'
          stroke='#c9705f'
          strokeWidth='11'
          strokeLinejoin='round'
          strokeLinecap='round'
        />
        <path
          d='M60 116l66-64 66 64'
          fill='none'
          stroke='#e39a85'
          strokeWidth='2.5'
          strokeLinejoin='round'
          strokeLinecap='round'
        />
        <circle cx='126' cy='97' r='9' fill='#8a5a44' />
        <circle cx='126' cy='97' r='5.5' fill='#bfe4ef' />

        <path d='M100 180v-26a26 26 0 0 1 52 0v26z' fill='#6c4a39' />
        <path d='M106 180v-26a20 20 0 0 1 40 0v26z' fill='#ffeaa8' />
        <path
          d='M106 180v-26a20 20 0 0 1 8-16c2 14 0 30-5 42z'
          fill='#fff'
          fillOpacity='.8'
        />
        <path
          d='M146 180v-26a20 20 0 0 0-8-16c-2 14 0 30 5 42z'
          fill='#fff'
          fillOpacity='.8'
        />
        <path d='M126 134v46M106 157h40' stroke='#6c4a39' strokeWidth='3.5' />
        <path d='M94 168h64v12H94z' fill='#a3694c' />
        <g fill='#6fa653'>
          <circle cx='102' cy='166' r='7' />
          <circle cx='118' cy='164' r='7' />
          <circle cx='134' cy='164' r='7' />
          <circle cx='150' cy='166' r='7' />
        </g>
        <g fill='#ffa9b4'>
          <circle cx='101' cy='162' r='4.5' />
          <circle cx='133' cy='160' r='4.5' />
        </g>
        <g fill='#fff'>
          <circle cx='117' cy='160' r='4.5' />
          <circle cx='150' cy='162' r='4.5' />
        </g>
        <Mushroom x={206} y={180} scale={0.9} />
        <Mushroom x={228} y={180} scale={0.6} />
      </svg>

      {/* 기와와 처마. 36px 너비의 무늬가 옆으로 이어진다 */}
      <svg css={styles.roof} focusable='false'>
        <defs>
          <pattern
            id={`${id}roof`}
            width='72'
            height='46'
            patternUnits='userSpaceOnUse'
          >
            <path d='M0 0h72v46H0z' fill='#7d4339' />
            <path
              d='M-18 18h36v10a18 15 0 0 1-36 0zM18 18h36v10a18 15 0 0 1-36 0zM54 18h36v10a18 15 0 0 1-36 0z'
              fill='#b75f52'
            />
            <path
              d='M-14 20h28v5h-28zM22 20h28v5H22zM58 20h28v5H58z'
              fill='#cb7767'
            />
            <path
              d='M0-4h36v10a18 15 0 0 1-36 0zM36-4h36v10a18 15 0 0 1-36 0z'
              fill='#c56d5e'
            />
            <path d='M4 0h28v4H4zM40 0h28v4H40z' fill='#dd8f7c' />
          </pattern>
        </defs>
        <rect width='100%' height='46' fill={`url(#${id}roof)`} />
        <rect y='42' width='100%' height='14' fill='#6c4a39' />
        <rect y='42' width='100%' height='4' fill='#8f6750' />
        <rect y='56' width='100%' height='6' fill='#3d261c' fillOpacity='.14' />
      </svg>
      <Garland id={`${id}garland`} />
    </div>
  );
}
