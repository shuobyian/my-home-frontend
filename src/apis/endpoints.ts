// API 엔드포인트 경로 (baseURL은 apis/client.ts)
export const ENDPOINTS = {
  PRODUCT: "/product",
  PRODUCT_ALL: "/product/all",
  PRODUCT_CRAFTABLE: "/product/craftable",
  RESULT: "/result",
  CALCULATOR: "/result/calculator",
  BASIC_MATERIAL: "/basic-material",
  CATALOG_CHECK: "/catalog/check",
  EXPERIENCE: "/experience",
  WALNUT: "/experience/walnut",
  AUTH_SIGNUP: "/auth/signup",
  AUTH_LOGIN: "/auth/login",
  AUTH_LOGOUT: "/auth/logout",
  AUTH_ME: "/auth/me",
  // 회원 목록과 닉네임 인증(관리자). /auth/users/<id>, /auth/users/<id>/photo
  AUTH_USERS: "/auth/users",
  INVENTORY: "/inventory",
  REPORT: "/report",
  LOG: "/log",
  SITE_SETTING: "/site-setting",
} as const;
