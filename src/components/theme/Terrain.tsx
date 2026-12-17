import { useId } from "react";

interface TerrainProps {
  // 발판을 놓을 자리와 크기. 주지 않으면 그리는 칸을 가득 채운다
  x?: number;
  y?: number;
  width?: number | string;
  height?: number | string;
  radius?: number;
}

// 풀이 늘어진 흙 발판(횡스크롤 게임의 지형). svg 안에 쓴다. 96px 너비의 무늬가 옆으로 이어진다.
export function Terrain({
  x = 0,
  y = 0,
  width = "100%",
  height = "100%",
  radius = 0,
}: TerrainProps) {
  const patternId = useId();
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        {/* 세로로는 되풀이되지 않도록 무늬를 넉넉히 길게 둔다 */}
        <pattern
          id={patternId}
          width='96'
          height='600'
          patternUnits='userSpaceOnUse'
        >
          <path d='M0 0h96v600H0z' fill='#b5763f' />
          <path d='M0 58h96v542H0z' fill='#a0652f' />
          <path d='M0 58q12-9 24 0t24 0 24 0 24 0v8H0z' fill='#b5763f' />
          <path
            d='M14 34h13a5 5 0 0 1 0 10H14a5 5 0 0 1 0-10zM60 42h18a5 5 0 0 1 0 10H60a5 5 0 0 1 0-10z'
            fill='#cd9058'
          />
          <path
            d='M40 78h16a5 5 0 0 1 0 10H40a5 5 0 0 1 0-10zM80 94h10a4 4 0 0 1 0 8H80a4 4 0 0 1 0-8zM8 100h14a5 5 0 0 1 0 10H8a5 5 0 0 1 0-10z'
            fill='#8a5426'
          />
          <path
            d='M0 0h96v19q-6 12-12 0-6 8-12 0-6 14-12 0-6 8-12 0-6 13-12 0-6 8-12 0-6 14-12 0-6 8-12 0z'
            fill='#4c9a35'
          />
          <path
            d='M0 0h96v14q-6 12-12 0-6 8-12 0-6 14-12 0-6 8-12 0-6 13-12 0-6 8-12 0-6 14-12 0-6 8-12 0z'
            fill='#7ccb4c'
          />
          <path d='M0 0h96v6H0z' fill='#b4ec7c' />
        </pattern>
      </defs>
      <rect
        width={width}
        height={height}
        rx={radius}
        fill={`url(#${patternId})`}
      />
    </g>
  );
}
