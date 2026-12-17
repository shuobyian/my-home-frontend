import { ROUTES } from "@/app/routes";
import {
  BackpackIcon,
  BoxIcon,
  FlagIcon,
  HistoryIcon,
  HomeIcon,
  ListTreeIcon,
  PaletteIcon,
  SlidersIcon,
  SpreadsheetIcon,
  TrendingUpIcon,
  UserCheckIcon,
  WalnutIcon,
  WarningIcon,
} from "@/ui";
import { ReactNode } from "react";

export interface MenuItem {
  label: string;
  to: string;
  icon: ReactNode;
  // 아이콘 칸의 바탕색. 없으면 칸 없이 아이콘만 보인다
  color?: string;
  // 하위 경로(/manage/product 등)에서는 활성으로 보지 않을 때만 true.
  // 그 밖에는 하위 경로(/free/result 등)에서도 활성으로 본다.
  end?: boolean;
}

// 누구나 쓰는 메뉴. 장바구니는 메뉴가 아니라 홈·시세 조작 모드 화면의 버튼(CartButton)으로 연다.
export const USER_MENU: readonly MenuItem[] = [
  {
    label: "홈",
    to: ROUTES.HOME,
    icon: <HomeIcon />,
    color: "var(--ui-color-menu-home)",
    end: true,
  },
  {
    label: "호두작",
    to: ROUTES.WALNUT,
    icon: <WalnutIcon />,
    color: "var(--ui-color-menu-walnut)",
  },
  {
    label: "시세 조작 모드",
    to: ROUTES.FREE,
    icon: <SlidersIcon />,
    color: "var(--ui-color-menu-free)",
  },
  {
    label: "레시피 트리",
    to: ROUTES.RECIPE_TREE,
    icon: <ListTreeIcon />,
    color: "var(--ui-color-menu-tree)",
  },
];

// 닉네임 인증을 받은 회원에게만 보이는 메뉴(누구나 쓰는 메뉴 바로 아래).
// 화면은 RequireVerified가 로그인하지 않았으면 로그인으로 보내고, 인증 전이면 프로필로 안내한다.
export const MEMBER_MENU: readonly MenuItem[] = [
  {
    label: "보유 재료",
    to: ROUTES.INVENTORY,
    icon: <BackpackIcon />,
    color: "var(--ui-color-menu-inventory)",
  },
  // 회원은 자기 제보만, 관리자는 모든 제보를 본다
  {
    label: "제보 게시판",
    to: ROUTES.REPORT,
    icon: <FlagIcon />,
    color: "var(--ui-color-menu-report)",
  },
];

// 관리자 메뉴는 한 묶음으로 보이도록 모두 같은 색을 쓴다
const ADMIN_COLOR = "var(--ui-color-menu-admin)";

// 관리자에게만 보이는 메뉴. 화면은 RequireAdmin이 한 번 더 막는다.
export const ADMIN_MENU: readonly MenuItem[] = [
  {
    label: "Raw 엑셀 데이터",
    to: ROUTES.MANAGE,
    icon: <SpreadsheetIcon />,
    color: ADMIN_COLOR,
    end: true,
  },
  {
    label: "물품 리스트",
    to: ROUTES.MANAGE_PRODUCT,
    icon: <BoxIcon />,
    color: ADMIN_COLOR,
  },
  {
    label: "기초 재료 관리",
    to: ROUTES.MANAGE_BASIC_MATERIAL,
    icon: <TrendingUpIcon />,
    color: ADMIN_COLOR,
  },
  {
    label: "데이터 점검",
    to: ROUTES.MANAGE_CHECK,
    icon: <WarningIcon />,
    color: ADMIN_COLOR,
  },
  {
    label: "회원 인증",
    to: ROUTES.MANAGE_MEMBER,
    icon: <UserCheckIcon />,
    color: ADMIN_COLOR,
  },
  {
    label: "활동 로그",
    to: ROUTES.MANAGE_LOG,
    icon: <HistoryIcon />,
    color: ADMIN_COLOR,
  },
  {
    label: "테마 설정",
    to: ROUTES.MANAGE_THEME,
    icon: <PaletteIcon />,
    color: ADMIN_COLOR,
  },
];
