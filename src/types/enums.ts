// 서버와 주고받는 enum 값. 값 객체(XxxType)와 유니온 타입(Xxx)을 구분해 정의한다.

export const ToolType = {
  WOOD: "WOOD",
  FIRE_PIT: "FIRE_PIT",
  SEWING_MACHINE: "SEWING_MACHINE",
  LEATHER: "LEATHER",
  BRAZIER: "BRAZIER",
  POTTERY_WHEEL: "POTTERY_WHEEL",
  ALCHEMY_KETTLE: "ALCHEMY_KETTLE",
  MIMI: "MIMI",
  ROBIN: "ROBIN",
} as const;
export type Tool = (typeof ToolType)[keyof typeof ToolType];

export const CategoryType = {
  NORMAL: "NORMAL",
  EVENT: "EVENT",
} as const;
export type Category = (typeof CategoryType)[keyof typeof CategoryType];

// 제작비 단위. 젬 제작비는 골드 합계(필요 금액)에 더하지 않는다
export const CraftingCurrencyType = {
  GOLD: "GOLD",
  GEM: "GEM",
} as const;
export type CraftingCurrency =
  (typeof CraftingCurrencyType)[keyof typeof CraftingCurrencyType];

// 기초 재료(시세)를 얻는 곳으로 나눈 분류. 보여 주는 순서대로 적는다.
// 값과 순서는 서버(my-home-backend apps/basic_materials/models.py BasicMaterialGroup)와 같아야 한다(이름은 domain/labels.ts)
export const BasicMaterialGroupType = {
  CROP: "CROP",
  TREE_FRUIT: "TREE_FRUIT",
  TIMBER: "TIMBER",
  LIVESTOCK: "LIVESTOCK",
  ROBIN_SHOP: "ROBIN_SHOP",
  SEAFOOD: "SEAFOOD",
  SEA_GATHERING: "SEA_GATHERING",
  MINERAL: "MINERAL",
  GEM: "GEM",
  BUSH_GATHERING: "BUSH_GATHERING",
  STAR_FRUIT: "STAR_FRUIT",
  STARLIGHT: "STARLIGHT",
  BADGE: "BADGE",
  EVENT: "EVENT",
  ETC: "ETC",
} as const;
export type BasicMaterialGroup =
  (typeof BasicMaterialGroupType)[keyof typeof BasicMaterialGroupType];

// 제보 게시판. 값은 서버(my-home-backend apps/reports/models.py)와 같아야 한다(이름은 domain/labels.ts)
export const ReportKindType = {
  DATA: "DATA",
  BUG: "BUG",
} as const;
export type ReportKind = (typeof ReportKindType)[keyof typeof ReportKindType];

export const ReportStatusType = {
  OPEN: "OPEN",
  RESOLVED: "RESOLVED",
  REJECTED: "REJECTED",
} as const;
export type ReportStatus =
  (typeof ReportStatusType)[keyof typeof ReportStatusType];

// 바꿀 값이 가리키는 데이터. 대상마다 바꿀 수 있는 값은 domain/report.ts에 있다
export const ChangeTargetType = {
  EXPERIENCE: "EXPERIENCE",
  // 서버가 예전에 MARKET으로 저장한 값은 apis/report.ts에서 이 값으로 바꿔 받는다
  BASIC_MATERIAL: "BASIC_MATERIAL",
  PRODUCT: "PRODUCT",
  MATERIAL: "MATERIAL",
} as const;
export type ChangeTarget =
  (typeof ChangeTargetType)[keyof typeof ChangeTargetType];

// 활동 로그 종류. 값은 서버(my-home-backend apps/logs/models.py Action)와 같아야 한다
export const ActivityActionType = {
  SIGNUP: "SIGNUP",
  LOGIN: "LOGIN",
  LOGIN_FAILED: "LOGIN_FAILED",
  LOGOUT: "LOGOUT",
  PROFILE_UPDATE: "PROFILE_UPDATE",
  NICKNAME_PHOTO: "NICKNAME_PHOTO",
  NICKNAME_REVIEW: "NICKNAME_REVIEW",
  PASSWORD_CHANGE: "PASSWORD_CHANGE",
  WITHDRAW: "WITHDRAW",
  REPORT_CREATE: "REPORT_CREATE",
  REPORT_UPDATE: "REPORT_UPDATE",
  REPORT_DELETE: "REPORT_DELETE",
  REPORT_ANSWER: "REPORT_ANSWER",
} as const;
export type ActivityAction =
  (typeof ActivityActionType)[keyof typeof ActivityActionType];

// 닉네임 인증 상태. 값은 서버(my-home-backend apps/accounts/models.py Verification)와 같아야 한다.
// 승인(APPROVED)된 회원과 관리자만 회원 기능(보유 재료·제보 게시판)을 쓴다.
export const VerificationType = {
  NONE: "NONE",
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
} as const;
export type Verification =
  (typeof VerificationType)[keyof typeof VerificationType];

// 사이트 전체 테마. 값은 서버(my-home-backend apps/site_settings/models.py Theme)와 같아야 하고,
// 테마의 색·글꼴은 ui/tokens.ts의 themes에 같은 이름으로 있다(이름은 domain/labels.ts)
export const SiteThemeType = {
  MYHOME: "MYHOME",
  MAPLESTORY: "MAPLESTORY",
} as const;
export type SiteTheme = (typeof SiteThemeType)[keyof typeof SiteThemeType];
