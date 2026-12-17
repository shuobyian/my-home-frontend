// 라우트 경로. navigate·Link에는 이 절대 경로만 쓴다.
export const ROUTES = {
  HOME: "/",
  WALNUT: "/walnut",
  EXPERIENCE: "/experience",
  FREE: "/free",
  RECIPE_TREE: "/recipe-tree",
  FREE_RESULT: "/free/result",
  FREE_CALCULATION: "/free/calculation",
  CALCULATION: "/calculation",
  INVENTORY: "/inventory",
  PROFILE: "/profile",
  REPORT: "/report",
  REPORT_NEW: "/report/new",
  // generatePath로 id를 채운다
  REPORT_DETAIL: "/report/:id",
  REPORT_EDIT: "/report/:id/edit",
  LOGIN: "/login",
  SIGNUP: "/signup",
  MANAGE: "/manage",
  MANAGE_PRODUCT: "/manage/product",
  MANAGE_BASIC_MATERIAL: "/manage/basic-material",
  // 이전 주소. 즐겨찾기 등으로 들어오면 새 주소로 넘긴다
  LEGACY_MANAGE_BASIC_MATERIAL: "/manage/market",
  MANAGE_CHECK: "/manage/check",
  MANAGE_LOG: "/manage/log",
  MANAGE_MEMBER: "/manage/member",
  MANAGE_THEME: "/manage/theme",
} as const;
