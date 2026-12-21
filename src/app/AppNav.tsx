import { COMPACT_NAV_QUERY, styles } from "@/app/AppNav.styles";
import { ADMIN_MENU, MEMBER_MENU, MenuItem, USER_MENU } from "@/app/menus";
import { ROUTES } from "@/app/routes";
import { Avatar } from "@/components/common/Avatar";
import { isVerified } from "@/domain/auth";
import { useLogoutMutation, usePendingMemberCountQuery } from "@/queries/auth";
import { useCurrentUser } from "@/state/auth";
import {
  CloseIcon,
  LoginIcon,
  LogoutIcon,
  useMediaQuery,
  WrenchIcon,
} from "@/ui";
import type { SerializedStyles } from "@emotion/react";
import { ReactNode, useEffect, useId, useRef, useState } from "react";
import {
  createPath,
  Link,
  matchPath,
  useLocation,
  useNavigate,
} from "react-router";

interface ItemContentProps {
  icon: ReactNode;
  // 아이콘 칸의 바탕색(MenuItem.color)
  color?: string;
  label: string;
  // 이름이 보이는 너비. 기본은 1024px 이상(styles.label)
  labelCss?: SerializedStyles;
  // 아이콘 위에 숫자 뱃지로 보일 건수(0이거나 없으면 안 보인다)와 스크린 리더용 설명
  badge?: { count: number; label: string };
}

// 아이콘과 이름. 이름은 보이지 않는 너비에서도 스크린 리더에는 읽힌다.
function ItemContent({
  icon,
  color,
  label,
  labelCss = styles.label,
  badge,
}: ItemContentProps) {
  const showBadge = badge !== undefined && badge.count > 0;
  return (
    <>
      <span
        css={[styles.icon, color !== undefined && styles.tile]}
        style={color === undefined ? undefined : { backgroundColor: color }}
      >
        {icon}
        {showBadge && (
          <span aria-hidden='true' css={styles.badge}>
            {badge.count > 99 ? "99+" : badge.count}
          </span>
        )}
      </span>
      <span css={labelCss}>{label}</span>
      {/* 숫자만 보이므로 스크린 리더에는 무엇의 건수인지 함께 읽힌다 */}
      {showBadge && (
        <span css={styles.hiddenLabel}>
          {` (${badge.label} ${badge.count}건)`}
        </span>
      )}
    </>
  );
}

interface MenuLinkProps {
  item: MenuItem;
  labelCss?: SerializedStyles;
  // 이름 말풍선 자리(styles.tipMain·tipAdmin). 없으면 브라우저 기본 title로 알린다(계정 메뉴)
  tipCss?: SerializedStyles;
  badge?: ItemContentProps["badge"];
  onClick?: () => void;
}

function MenuLink({ item, labelCss, tipCss, badge, onClick }: MenuLinkProps) {
  const { pathname } = useLocation();
  // 라우터와 같은 규칙(끝 슬래시 허용, 대소문자 무시)으로 현재 메뉴인지 본다.
  // NavLink는 /manage/를 /manage와 같은 주소로 보지 않아 쓰지 않는다.
  const current =
    matchPath({ path: item.to, end: item.end ?? false }, pathname) !== null;

  return (
    <li css={styles.entry}>
      <Link
        to={item.to}
        aria-current={current ? "page" : undefined}
        // 아이콘만 보이는 너비에서 마우스를 올리면 이름 말풍선을 띄운다
        data-tip={tipCss && item.label}
        title={tipCss ? undefined : item.label}
        css={[styles.item, tipCss && styles.tip, tipCss]}
        onClick={onClick}
      >
        <ItemContent
          icon={item.icon}
          color={item.color}
          label={item.label}
          labelCss={labelCss}
          badge={badge}
        />
      </Link>
    </li>
  );
}

// 관리자에게만 보이는 메뉴(ADMIN_MENU). 자리와 모양은 AppNav.styles의 adminNav.
// 768px 미만에서는 버튼으로 연다. 메뉴를 고르거나, 바깥을 누르거나, Esc를 누르면 닫힌다.
// 768px 이상에서는 버튼이 숨고 메뉴가 늘 보인다.
// 닉네임 인증 대기 회원이 있으면 회원 인증 메뉴에, 접힌 768px 미만에서는 여는 버튼에도 수를 뱃지로 보인다.
function AdminNav() {
  const [open, setOpen] = useState(false);
  const pending = usePendingMemberCountQuery();
  const pendingBadge = { count: pending.data ?? 0, label: "인증 대기" };
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && navRef.current?.contains(target)) return;
      setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <nav ref={navRef} aria-label='관리자 메뉴' css={styles.adminNav}>
      <button
        ref={toggleRef}
        type='button'
        aria-expanded={open}
        aria-controls={listId}
        data-tip='관리자 메뉴'
        css={[styles.adminToggle, styles.tip, styles.tipToggle]}
        onClick={() => setOpen(!open)}
      >
        <ItemContent
          icon={open ? <CloseIcon /> : <WrenchIcon />}
          label='관리자 메뉴'
          labelCss={styles.hiddenLabel}
          badge={open ? undefined : pendingBadge}
        />
      </button>
      <ul
        id={listId}
        data-open={open || undefined}
        css={[styles.list, styles.adminList]}
      >
        {ADMIN_MENU.map((item) => (
          <MenuLink
            key={item.to}
            item={item}
            labelCss={styles.adminLabel}
            tipCss={styles.tipAdmin}
            badge={item.to === ROUTES.MANAGE_MEMBER ? pendingBadge : undefined}
            onClick={() => setOpen(false)}
          />
        ))}
      </ul>
    </nav>
  );
}

// 계정 메뉴 칸들. 로그인했으면 프로필·로그아웃, 아니면 로그인.
// 로그인·회원가입 화면에서 비로그인이면 아무것도 없다(그 화면이 곧 로그인 폼).
function AccountItems() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useCurrentUser();
  const logout = useLogoutMutation();
  // 로그인·회원가입 화면에서는 로그인 메뉴를 감춘다(그 화면이 곧 로그인 폼)
  const onAuthPage = [ROUTES.LOGIN, ROUTES.SIGNUP].some((path) =>
    matchPath(path, location.pathname)
  );

  return (
    <>
      {user ? (
        <>
          {/* 로그인한 회원은 게임 닉네임으로 보여 주고, 누르면 프로필(닉네임 수정)로 간다 */}
          <MenuLink
            item={{
              label: user.nickname,
              to: ROUTES.PROFILE,
              icon: <Avatar name={user.nickname} size={24} />,
            }}
          />
          <li css={styles.entry}>
            <button
              type='button'
              aria-busy={logout.isPending || undefined}
              title={`${user.nickname} 로그아웃`}
              css={styles.item}
              onClick={() => {
                if (!logout.isPending) logout.mutate();
              }}
            >
              <ItemContent
                icon={<LogoutIcon />}
                label='로그아웃'
                labelCss={styles.hiddenLabel}
              />
            </button>
          </li>
        </>
      ) : (
        !onAuthPage && (
          <li css={styles.entry}>
            <button
              type='button'
              title='로그인'
              css={styles.item}
              // 로그인하면 지금 화면으로 돌아온다(화면의 state도 함께. 예: 시세 조작 모드 결과).
              // ponytail: 히스토리에는 지금 화면이 한 번 더 쌓인다(로그인 화면 자리를 지금 화면으로 바꾸므로).
              // 뒤로 가기 한 번이 헛도는 게 문제가 되면 로그인 뒤 navigate(-1)로 돌아가게 바꾼다.
              onClick={() =>
                navigate(ROUTES.LOGIN, {
                  state: {
                    from: createPath(location),
                    fromState: location.state,
                  },
                })
              }
            >
              <ItemContent
                icon={<LoginIcon />}
                color='var(--ui-color-primary)'
                label='로그인'
              />
            </button>
          </li>
        )
      )}
    </>
  );
}

// 계정 메뉴를 보여 줄 칸이 있는지(AccountItems가 무언가를 그리는지)
function useHasAccountItems() {
  const { pathname } = useLocation();
  const user = useCurrentUser();
  return (
    user !== null ||
    ![ROUTES.LOGIN, ROUTES.SIGNUP].some((path) => matchPath(path, pathname))
  );
}

// 768px 미만에서 헤더 오른쪽에 두는 계정 메뉴. 아래 메뉴 막대가 좁은 화면에서 넘치지 않도록 계정 칸을 이리로 옮긴다.
// 768px 이상에서는 AppNav 막대 안에 있으므로 그리지 않는다.
export function HeaderAccountNav() {
  const compact = useMediaQuery(COMPACT_NAV_QUERY);
  const hasItems = useHasAccountItems();
  if (!compact || !hasItems) return null;

  return (
    <nav aria-label='계정 메뉴'>
      <ul css={[styles.list, styles.accountList]}>
        <AccountItems />
      </ul>
    </nav>
  );
}

// 모든 화면 공통 메뉴. 둥근 막대로, 768px 미만은 화면 아래, 이상은 위 가운데에 뜬다(모양은 AppNav.styles).
// 누구나 쓰는 메뉴(USER_MENU)와 계정(프로필·로그인·로그아웃)을 구분선으로 나눈다.
// 768px 미만에서는 계정 칸을 헤더(HeaderAccountNav)로 옮겨 막대에는 화면 메뉴만 둔다.
// 닉네임 인증을 받은 회원의 메뉴(MEMBER_MENU)는 누구나 쓰는 메뉴에 이어 붙인다.
// 인증 전 회원은 비로그인과 같은 메뉴에 프로필(인증 상태·사진 제출)만 더 보인다.
// 관리자에게만 보이는 메뉴는 따로 떠 있는 AdminNav가 맡는다.
export function AppNav() {
  const user = useCurrentUser();
  const compact = useMediaQuery(COMPACT_NAV_QUERY);
  const hasAccountItems = useHasAccountItems();
  const showAccount = !compact && hasAccountItems;

  return (
    <>
      <nav
        aria-label='주 메뉴'
        css={[styles.nav, user?.isAdmin && styles.navBesideAdmin]}
      >
        <ul css={styles.list}>
          {USER_MENU.map((item) => (
            <MenuLink key={item.to} item={item} tipCss={styles.tipMain} />
          ))}
          {isVerified(user) &&
            MEMBER_MENU.map((item) => (
              <MenuLink key={item.to} item={item} tipCss={styles.tipMain} />
            ))}

          {showAccount && (
            <>
              <li aria-hidden='true' css={styles.divider} />
              <AccountItems />
            </>
          )}
        </ul>
      </nav>

      {user?.isAdmin && <AdminNav />}
    </>
  );
}
