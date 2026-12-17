import { HeaderAccountNav } from "@/app/AppNav";
import { ROUTES } from "@/app/routes";
import { Title } from "@/ui";
import { Link } from "react-router";
import { styles } from "./AppHeader.styles";

// 모든 화면 공통 헤더. 캐릭터 로고와 제목을 누르면 홈으로 간다. 메뉴는 AppNav가 맡는다.
// 설명은 캐릭터가 말하는 말풍선으로 보여 준다.
// 768px 미만에서는 오른쪽에 계정 메뉴(프로필·로그아웃 또는 로그인)를 둔다.
export function AppHeader() {
  return (
    <header css={styles.header}>
      <Link
        to={ROUTES.HOME}
        css={styles.homeLink}
        aria-label='놀러와 마이홈 제작 계산기'
      >
        <img
          src={`${import.meta.env.BASE_URL}myhome.png`}
          alt=''
          width={80}
          height={80}
          css={styles.mark}
        />
        <div>
          <span css={styles.game}>놀러와 마이홈</span>
          <Title level={1} css={styles.title}>
            제작 계산기
          </Title>
        </div>
      </Link>
      <HeaderAccountNav />
      <span css={styles.lineBreak} />
      <p css={styles.description}>필요한 재료부터 제작 비용까지 한눈에.</p>
    </header>
  );
}
