import { getMaterialImageUrl } from "@/lib/image";
import { styles } from "./MapleScenery.styles";
import { Terrain } from "./Terrain";

function Cloud() {
  return (
    <svg viewBox='0 0 200 90' width='100%' focusable='false'>
      <path
        d='M34 82a26 26 0 0 1-3-52 24 24 0 0 1 35-10 38 38 0 0 1 68 4 28 28 0 0 1 36 18 21 21 0 0 1-2 40z'
        fill='#c9ebfb'
      />
      <path
        d='M36 72a22 22 0 0 1-3-42 24 24 0 0 1 34-9 37 37 0 0 1 66 4 27 27 0 0 1 35 17 17 17 0 0 1-3 30z'
        fill='#fff'
      />
    </svg>
  );
}

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d='M-6 0c2-12 2-22 1-34h10c-1 12-1 22 1 34z' fill='#8d5a34' />
      <path d='M1 0c1-12 1-22 0-34h4c-1 12-1 22 1 34z' fill='#744625' />
      <path
        d='M0-92c15 0 25 10 26 22 11 4 15 15 9 25-5 9-15 12-24 9-7 5-17 5-23 0-10 3-20-1-24-10-4-10 1-20 11-24 1-12 10-22 25-22z'
        fill='#4fa653'
      />
      <path
        d='M-2-92c13 0 22 8 23 19 8 4 10 13 5 20-5 6-13 8-19 5-6 4-13 4-18 0-9 2-17-1-20-9-3-9 1-17 10-20 1-9 8-15 19-15z'
        fill='#6fc265'
      />
      <path
        d='M-16-70c2-8 8-13 16-14'
        fill='none'
        stroke='#a5e08c'
        strokeWidth='4'
        strokeLinecap='round'
      />
    </g>
  );
}

function Toadstool({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d='M-7 0c-2-8-1-14 1-20H6c2 6 3 12 1 20z' fill='#fff1d6' />
      <path d='M1 0c1-8 1-14 0-20h5c2 6 3 12 1 20z' fill='#ead2a8' />
      <path
        d='M-22-16c0-16 10-25 22-25s22 9 22 25c0 5-44 5-44 0z'
        fill='#d9483f'
      />
      <path
        d='M-18-18c0-13 8-20 18-20 4 0 7 1 10 3-12 0-20 7-21 18z'
        fill='#f0705f'
      />
      <circle cx='-8' cy='-26' r='4.5' fill='#fff' />
      <circle cx='7' cy='-31' r='3.5' fill='#fff' />
      <circle cx='12' cy='-20' r='4' fill='#fff' />
    </g>
  );
}

// 발판 사이를 잇는 나무 사다리
function Ladder({ x, y, height }: { x: number; y: number; height: number }) {
  const rungs = Array.from({ length: Math.floor(height / 11) }, (_, i) => i);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap='round'>
      {rungs.map((i) => (
        <path
          key={i}
          d={`M2 ${i * 11 + 7}h16`}
          stroke='#e0a765'
          strokeWidth='4'
        />
      ))}
      <path
        d={`M2 0v${height}M18 0v${height}`}
        stroke='#8d5a34'
        strokeWidth='4'
      />
    </g>
  );
}

const FENCE = [214, 228, 242, 256];

// 메이플스토리 테마의 화면 맨 위 배경: 하늘, 흘러가는 구름, 언덕, 발판 위의 집과 별 열매 나무. 모두 장식이라 스크린 리더에서는 숨긴다.
// 별 열매는 게임 재료 그림을 그대로 쓴다.
export function MapleScenery() {
  return (
    <div css={styles.scenery} aria-hidden='true'>
      <div css={styles.cloudLeft}>
        <Cloud />
      </div>
      <div css={styles.cloudCenter}>
        <Cloud />
      </div>
      <div css={styles.cloudRight}>
        <Cloud />
      </div>

      <svg
        viewBox='0 0 1440 150'
        preserveAspectRatio='none'
        css={styles.hills}
        focusable='false'
      >
        <path
          d='M0 62C140 18 300 10 470 44s330 34 500 2 330-34 470 6v98H0z'
          fill='#b9e6a0'
        />
        <path
          d='M0 96c180-42 360-40 560-14s380 22 560-10 230-18 320 2v76H0z'
          fill='#a0d97f'
        />
        <path
          d='M0 124c220-24 420-22 700-8s520 8 740-10v44H0z'
          fill='var(--ui-color-bg-layout)'
        />
      </svg>

      <svg viewBox='0 0 330 176' css={styles.village} focusable='false'>
        {/* 왼쪽 아래로 이어지는 낮은 발판. 말풍선 옆에 자리가 있는 넓은 화면에서만 보인다 */}
        <g css={styles.steps}>
          <Ladder x={-24} y={132} height={44} />
          <Toadstool x={-118} y={122} />
          <Toadstool x={-84} y={122} scale={0.62} />
          <Terrain x={-146} y={120} width={88} height={30} radius={9} />
          <Terrain x={-246} y={146} width={64} height={28} radius={9} />
        </g>
        <Terrain x={8} y={138} width={316} height={34} radius={10} />
        <Tree x={44} y={140} />
        <Tree x={290} y={136} scale={1.15} />

        <g>
          <circle cx='186' cy='26' r='7' fill='#fff' css={styles.smoke} />
          <circle
            cx='186'
            cy='26'
            r='7'
            fill='#fff'
            css={[styles.smoke, styles.smokeLate]}
          />
          <path d='M177 34h18v34h-18z' fill='#c9785a' />
          <path d='M174 30h24v8h-24z' fill='#a95c42' />

          <path
            d='M98 74h102v60a6 6 0 0 1-6 6h-90a6 6 0 0 1-6-6z'
            fill='#fff1d6'
          />
          <path d='M98 74h102v14H98z' fill='#edd5ae' />
          <path
            d='M145 22a8 8 0 0 1 8 0l60 46a7 7 0 0 1-4 13H89a7 7 0 0 1-4-13z'
            fill='#8446c0'
          />
          <path
            d='M145 22a8 8 0 0 1 8 0l8 6-58 45a8 8 0 0 1-5 2H87a7 7 0 0 1-2-7z'
            fill='#a36be0'
          />
          <circle cx='149' cy='54' r='10' fill='#fff1d6' />
          <circle cx='149' cy='54' r='6.5' fill='#8fdcff' />

          <path d='M136 140v-28a13 13 0 0 1 26 0v28z' fill='#a5663a' />
          <path d='M140 140v-27a9 9 0 0 1 18 0v27z' fill='#c4844f' />
          <circle cx='154' cy='122' r='2' fill='#ffd23f' />

          <rect x='106' y='98' width='22' height='22' rx='5' fill='#a5663a' />
          <rect x='109' y='101' width='16' height='16' rx='3' fill='#ffe68f' />
          <path d='M117 101v16M109 109h16' stroke='#a5663a' strokeWidth='2' />
          <rect x='170' y='98' width='22' height='22' rx='5' fill='#a5663a' />
          <rect x='173' y='101' width='16' height='16' rx='3' fill='#ffe68f' />
          <path d='M181 101v16M173 109h16' stroke='#a5663a' strokeWidth='2' />
        </g>

        <path d='M206 122h62M206 131h62' stroke='#fff' strokeWidth='4' />
        {FENCE.map((x) => (
          <path
            key={x}
            d={`M${x} 142v-22l4-5 4 5v22z`}
            fill='#fff'
            stroke='#dfe9e4'
          />
        ))}

        <image
          href={getMaterialImageUrl("노란 별 열매")}
          x='18'
          y='70'
          width='28'
          height='28'
          css={styles.fruit}
        />
        <image
          href={getMaterialImageUrl("빨간 별 열매")}
          x='48'
          y='82'
          width='26'
          height='26'
          css={[styles.fruit, styles.fruitLate]}
        />
        <image
          href={getMaterialImageUrl("파란 별 열매")}
          x='286'
          y='62'
          width='28'
          height='28'
          css={[styles.fruit, styles.fruitLate]}
        />
      </svg>
    </div>
  );
}
