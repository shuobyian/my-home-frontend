import { getMaterialImageUrl } from "@/lib/image";
import { useId } from "react";
import { styles } from "./MyHomeFloor.styles";

// 놀러와 마이홈 테마의 화면 맨 아래 바닥: 걸레받이와 나무 마루, 그 위에 놓인 재료 바구니와 라벤더 화분.
// 바구니와 화분에 담긴 것은 게임 재료 그림을 그대로 쓴다.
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
        viewBox='0 0 110 96'
        css={[styles.prop, styles.basket]}
        focusable='false'
      >
        <image
          href={getMaterialImageUrl("양배추")}
          x='10'
          y='14'
          width='42'
          height='42'
        />
        <image
          href={getMaterialImageUrl("당근")}
          x='36'
          y='4'
          width='40'
          height='40'
        />
        <image
          href={getMaterialImageUrl("딸기")}
          x='60'
          y='18'
          width='38'
          height='38'
        />
        <path
          d='M10 46h90l-9 42a6 6 0 0 1-6 5H25a6 6 0 0 1-6-5z'
          fill='#c98f5c'
        />
        <path
          d='M20 56h70M22 66h66M24 76h62M26 86h58'
          stroke='#a56d42'
          strokeWidth='3'
          strokeDasharray='9 5'
        />
        <path d='M5 42h100v10H5z' fill='#a56d42' />
        <path
          d='M8 44h94'
          stroke='#dfae7c'
          strokeWidth='3'
          strokeDasharray='8 5'
        />
      </svg>
      <svg
        viewBox='0 0 80 110'
        css={[styles.prop, styles.plant]}
        focusable='false'
      >
        <image
          href={getMaterialImageUrl("라벤더")}
          x='6'
          y='0'
          width='68'
          height='68'
        />
        <path
          d='M16 62h48l-6 40a6 6 0 0 1-6 5H28a6 6 0 0 1-6-5z'
          fill='#fffaf0'
        />
        <path d='M50 62h14l-6 40a6 6 0 0 1-6 5h-7z' fill='#e2eef1' />
        <path d='M11 56h58v11H11z' fill='#86b3c6' />
        <path
          d='M19 82q21 8 42 0'
          fill='none'
          stroke='#86b3c6'
          strokeWidth='3'
        />
      </svg>
    </div>
  );
}
