/// <reference types="vite/client" />

interface ImportMetaEnv {
  // API 서버 주소(.env.development / .env.production)
  readonly VITE_API_BASE_URL: string;
  // 본문 아래 배너 광고 단위 ID(.env.production). 비어 있으면 광고를 그리지 않는다
  readonly VITE_ADSENSE_SLOT?: string;
  // 왼쪽 세로 광고 단위 ID(.env.production). 비어 있으면 그리지 않는다
  readonly VITE_ADSENSE_SIDE_SLOT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
