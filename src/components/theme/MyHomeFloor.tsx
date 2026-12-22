import { useId } from "react";
import { styles } from "./MyHomeFloor.styles";

// 놀러와 마이홈 테마의 화면 맨 아래 바닥: 걸레받이와 나무 마루, 그 위에 놓인 꽃바구니와 튤립 화분.
// 꽃잎 다섯 장의 작은 꽃. 벽지 꽃무늬와 같은 모양이다
function Blossom({
  x,
  y,
  size = 1,
  petal,
}: {
  x: number;
  y: number;
  size?: number;
  petal: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g fill={petal}>
        <circle cy='-6' r='5' />
        <circle cx='5.7' cy='-1.9' r='5' />
        <circle cx='3.5' cy='4.9' r='5' />
        <circle cx='-3.5' cy='4.9' r='5' />
        <circle cx='-5.7' cy='-1.9' r='5' />
      </g>
      <circle r='3.6' fill='#f3c75f' />
    </g>
  );
}

// 튤립 한 송이. (x, y)는 꽃송이의 가운데다
function Tulip({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path
        d='M-10-9q5 1 6 5 1-6 4-9 3 3 4 9 1-4 6-5 3 20-10 20T-10-9z'
        fill='#ec94a4'
      />
      <path d='M0-13q-9 14 0 24 9-10 0-24z' fill='#f7bac3' />
    </g>
  );
}

export function MyHomeFloor() {
  const id = useId();
  return (
    <div css={styles.floor} aria-hidden='true'>
      <svg width='100%' height='100%' focusable='false'>
        <defs>
          <pattern
            id={id}
            width='240'
            height='56'
            patternUnits='userSpaceOnUse'
            y='18'
          >
            <path d='M0 0h240v56H0z' fill='#cf9f6f' />
            <path
              d='M0 0h96v14H0zM150 14h90v14h-90zM40 28h110v14H40zM170 42h70v14h-70z'
              fill='#d9ac7d'
            />
            <path
              d='M0 14h240M0 28h240M0 42h240M0 56h240'
              stroke='#a9774c'
              strokeWidth='2'
            />
            <path
              d='M96 0v14M214 0v14M150 14v14M60 14v14M40 28v14M150 28v14M170 42v14M84 42v14'
              stroke='#a9774c'
              strokeWidth='2'
            />
          </pattern>
        </defs>
        <rect y='18' width='100%' height='100%' fill={`url(#${id})`} />
        <rect y='18' width='100%' height='7' fill='#593a2c' fillOpacity='.16' />
        <rect width='100%' height='18' fill='#fffaf0' />
        <rect width='100%' height='3' fill='#e6d1b6' />
        <rect y='15' width='100%' height='3' fill='#8f6750' />
      </svg>
      <svg
        viewBox='0 0 110 100'
        css={[styles.prop, styles.basket]}
        focusable='false'
      >
        <ellipse cx='55' cy='96' rx='42' ry='4' fill='#593a2c' opacity='.2' />
        <path
          d='M15 54C15-8 95-8 95 54'
          fill='none'
          stroke='#a56d42'
          strokeWidth='7'
        />
        <path
          d='M15 54C15-8 95-8 95 54'
          fill='none'
          stroke='#dfae7c'
          strokeWidth='3'
          strokeDasharray='6 5'
        />
        <path
          d='M22 52Q8 44 10 32q14 2 18 18zM88 52q14-8 12-20-14 2-18 18zM42 34Q36 22 42 14q9 7 7 20zM68 34q6-12 0-20-9 7-7 20z'
          fill='#7fa860'
        />
        <path d='M24 54q0-22 31-24 31 2 31 24z' fill='#5f8a4a' />
        <Blossom x={32} y={42} size={1.15} petal='#f4a9b5' />
        <Blossom x={78} y={42} size={1.15} petal='#f4a9b5' />
        <Blossom x={55} y={31} size={1.2} petal='#fffaf0' />
        <Blossom x={44} y={48} size={0.9} petal='#b9a3dc' />
        <Blossom x={66} y={48} size={0.9} petal='#a9d0e2' />
        <path d='M13 56h84l-8 34q-1 6-8 6H29q-7 0-8-6z' fill='#cf9763' />
        <path
          d='M17 66h76M19 76h72M22 86h66'
          stroke='#a56d42'
          strokeWidth='3'
          strokeDasharray='9 5'
        />
        <path
          d='M12 56h86v4q-7 13-14.3 0-7 13-14.3 0-7 13-14.4 0-7 13-14.3 0-7 13-14.3 0-7 13-14.4 0z'
          fill='#fffaf0'
        />
        <rect x='8' y='51' width='94' height='9' rx='4.5' fill='#a56d42' />
        <path
          d='M14 55.5h82'
          stroke='#dfae7c'
          strokeWidth='3'
          strokeDasharray='8 5'
        />
        <path
          d='M53 70l-9 17 7-2 4 5 1-19zM57 70l9 17-7-2-4 5-1-19z'
          fill='#86b3c6'
        />
        <path
          d='M55 68q-9-11-17-6-4 6 0 12 8 5 17-6zM55 68q9-11 17-6 4 6 0 12-8 5-17-6z'
          fill='#a9d0e2'
        />
        <circle cx='55' cy='68' r='4.5' fill='#86b3c6' />
      </svg>
      <svg
        viewBox='0 0 80 110'
        css={[styles.prop, styles.plant]}
        focusable='false'
      >
        <ellipse cx='40' cy='106' rx='24' ry='4' fill='#593a2c' opacity='.2' />
        <path
          d='M40 64V22M36 64Q34 46 20 36M44 64q2-18 16-28'
          fill='none'
          stroke='#5f8a4a'
          strokeWidth='3.5'
          strokeLinecap='round'
        />
        <path
          d='M36 66Q14 66 8 46q20 0 28 20zM44 66q22 0 28-20-20 0-28 20z'
          fill='#7fa860'
        />
        <path
          d='M39 66Q26 54 30 40q12 8 9 26zM41 66q13-12 9-26-12 8-9 26z'
          fill='#93bb72'
        />
        <Tulip x={18} y={30} turn={-18} />
        <Tulip x={62} y={30} turn={18} />
        <Tulip x={40} y={16} />
        <path d='M17 66h46l-6 35q-1 6-7 6H30q-6 0-7-6z' fill='#fffaf0' />
        <path d='M52 66h11l-6 35q-1 6-7 6h-4q4-18 6-41z' fill='#e2eef1' />
        <rect x='12' y='59' width='56' height='11' rx='4' fill='#86b3c6' />
        <path d='M40 95q-13-8-9-14 5-5 9 1 4-6 9-1 4 6-9 14z' fill='#f4a9b5' />
      </svg>
    </div>
  );
}
