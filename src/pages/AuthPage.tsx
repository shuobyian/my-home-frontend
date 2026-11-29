import { ROUTES } from "@/app/routes";
import { AuthForm, AuthMode } from "@/components/auth/AuthForm";
import { Panel } from "@/components/common/Panel";
import { useLoginMutation, useSignupMutation } from "@/queries/auth";
import { useCurrentUser } from "@/state/auth";
import { Link, Navigate, useLocation } from "react-router";
import { Paragraph, Title, useToast } from "@/ui";
import { styles } from "./AuthPage.styles";

const TEXT = {
  login: {
    title: "로그인",
    switchPrompt: "계정이 없으신가요?",
    switchLabel: "회원가입",
    switchTo: ROUTES.SIGNUP,
  },
  signup: {
    title: "회원가입",
    switchPrompt: "이미 계정이 있으신가요?",
    switchLabel: "로그인",
    switchTo: ROUTES.LOGIN,
  },
};

// 로그인 전에 보던 화면. 관리 화면 게이트·헤더가 state.from(주소)과 state.fromState(그 화면의 state)로 넘긴다.
// 앱 안의 경로만 받는다.
function returnTo(state: unknown) {
  const { from, fromState } = (state ?? {}) as {
    from?: unknown;
    fromState?: unknown;
  };
  return typeof from === "string" &&
    from.startsWith("/") &&
    !from.startsWith("//")
    ? { path: from, state: fromState }
    : { path: ROUTES.HOME };
}

// 로그인·회원가입 화면. 로그인되면(이미 로그인돼 있어도) 보던 화면으로 돌아간다.
// 두 경로가 같은 AuthPage를 다시 쓰므로, mode가 바뀌면 새로 그려 입력과 지난 서버 오류를 지운다.
export function AuthPage({ mode }: { mode: AuthMode }) {
  return <AuthScreen key={mode} mode={mode} />;
}

function AuthScreen({ mode }: { mode: AuthMode }) {
  const user = useCurrentUser();
  const { state } = useLocation();
  const login = useLoginMutation();
  const signup = useSignupMutation();
  const toast = useToast();
  const text = TEXT[mode];

  if (user) {
    const back = returnTo(state);
    return <Navigate to={back.path} state={back.state} replace />;
  }

  return (
    <div css={styles.screen}>
      <Panel
        style={{ width: "100%", maxWidth: 400, padding: "var(--ui-space-6)" }}
      >
        <Title level={3}>{text.title}</Title>
        {mode === "login" ? (
          <AuthForm
            mode='login'
            loading={login.isPending}
            error={login.error}
            onSubmit={(credentials) => login.mutate(credentials)}
          />
        ) : (
          <AuthForm
            mode='signup'
            loading={signup.isPending}
            error={signup.error}
            // 가입하면 이 화면이 바로 닫혀 mutate의 onSuccess가 불리지 않으므로 mutateAsync로 알린다.
            // 실패는 signup.error로 폼에 보여 준다.
            onSubmit={(input) =>
              signup.mutateAsync(input).then(
                () =>
                  toast.success(
                    "가입했습니다. 관리자가 닉네임 인증 사진을 확인하면 보유 재료·제보 게시판을 쓸 수 있습니다."
                  ),
                () => {}
              )
            }
          />
        )}
        <Paragraph style={{ margin: "var(--ui-space-4) 0 0" }}>
          {text.switchPrompt}{" "}
          {/* 돌아갈 화면(state)을 다른 쪽 화면으로 넘어가도 유지한다 */}
          <Link to={text.switchTo} state={state} replace>
            {text.switchLabel}
          </Link>
        </Paragraph>
      </Panel>
    </div>
  );
}
