import { ROUTES } from "@/app/routes";
import { isVerified, verificationNotice } from "@/domain/auth";
import { useCurrentUser } from "@/state/auth";
import {
  createPath,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router";
import { Button, Result } from "@/ui";

// 회원 기능(보유 재료·제보 게시판) 게이트. 닉네임 인증을 받은 회원과 관리자만 화면을 그려,
// 인증 전에는 회원 API를 요청하지 않는다. 실제 보호는 서버가 한다(인증 전 회원은 403).
export function RequireVerified() {
  const user = useCurrentUser();
  const location = useLocation();
  const navigate = useNavigate();

  // 로그인하면 이 화면으로 돌아온다
  if (!user) {
    return (
      <Navigate
        to={ROUTES.LOGIN}
        state={{ from: createPath(location) }}
        replace
      />
    );
  }
  if (!isVerified(user)) {
    return (
      <Result
        status='warning'
        title='닉네임 인증을 받은 회원만 쓸 수 있습니다.'
        description={verificationNotice(user)}
        actions={
          <Button variant='primary' onClick={() => navigate(ROUTES.PROFILE)}>
            프로필로
          </Button>
        }
      />
    );
  }
  return <Outlet />;
}
