import { useState } from "react";

// 그림 주소와 실패 처리. 처음 실패하면 주소 뒤에 값을 붙여 한 번 더 받아 오고, 또 실패해야 실패로 본다.
// 그림 경로는 응답을 하루 동안 캐시해서, 사진을 올리기 전에 받은 404까지 브라우저에 남는다.
// 그래서 새로 올린 사진이 안 보이는 일이 없도록 캐시를 피해 다시 확인한다.
// 주소(src)가 바뀌면 처음부터 다시 불러온다
export function useImageSrc(src: string) {
  const [state, setState] = useState<{
    src: string;
    retry: number;
    failed: boolean;
  }>();
  const current = state?.src === src ? state : undefined;

  const onError = () => {
    setState(
      current
        ? { ...current, failed: true }
        : { src, retry: Date.now(), failed: false }
    );
  };

  return {
    src: current ? `${src}?retry=${current.retry}` : src,
    failed: current?.failed ?? false,
    onError,
  };
}
