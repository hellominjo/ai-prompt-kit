import Link from "next/link";
import { CONTACT_EMAIL, STUDIO_URL } from "@/lib/site";

// ⚠️ 운영자가 정해야 하는 값이에요. 공개 전에 꼭 채워 주세요
const EFFECTIVE_DATE = "2026년 11월 4일";
const RETENTION = "[보유 기간 확인 필요]"; // 예: "수집일로부터 1년" — 실제 삭제 주기와 같아야 해요

const DESC = "PROMKIT이 어떤 정보를 왜 수집하고 어떻게 보관하는지 안내해요.";

export const metadata = {
  title: "개인정보처리방침",
  description: DESC,
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", title: "개인정보처리방침 | PROMKIT", description: DESC, url: "/privacy" },
};

export default function PrivacyPage() {
  const contact = CONTACT_EMAIL ? (
    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
  ) : (
    <Link href="/contact">문의 페이지</Link>
  );

  return (
    <article className="guide">
      <header className="guide-head">
        <span className="eyebrow">시행일 {EFFECTIVE_DATE}</span>
        <h1>개인정보처리방침</h1>
        <p>
          ZEROFOUND STUDIO(이하 &quot;운영자&quot;)는 PROMKIT 서비스를 이용하는 분의 개인정보를 소중히 다루며, 관련 법령에 따라 아래와 같이 처리해요.
        </p>
      </header>

      <section className="guide-section">
        <h2>1. 수집하는 정보</h2>
        <p>회원가입 없이 이용할 수 있으며, 옵션을 고르고 프롬프트를 복사하는 기능만 쓸 때는 정보를 저장하지 않아요.</p>
        <p>&quot;AI로 다듬기&quot;를 이용할 때만 아래 정보가 저장돼요.</p>
        <ul>
          <li>접속 IP 주소를 복원할 수 없게 변환(SHA-256 해시)한 값 — 원래 IP 주소는 저장하지 않아요</li>
          <li>선택한 AI 종류와 옵션 값</li>
          <li>직접 입력한 요청 문장</li>
          <li>AI가 만든 프롬프트 결과</li>
          <li>요청 시각</li>
        </ul>
        <p>요청 문장에는 이름, 연락처 같은 개인정보를 적지 말아 주세요.</p>
      </section>

      <section className="guide-section">
        <h2>2. 이용 목적</h2>
        <ul>
          <li>한 사람당 하루 이용 횟수를 제한해 서비스를 안정적으로 운영하고 부정 이용을 막기 위해</li>
          <li>오류를 확인하고 프롬프트 품질을 개선하기 위해</li>
        </ul>
      </section>

      <section className="guide-section">
        <h2>3. 보유 기간과 파기</h2>
        <p>저장된 정보는 {RETENTION} 동안 보관하고, 기간이 지나면 지체 없이 복구할 수 없는 방법으로 삭제해요.</p>
      </section>

      <section className="guide-section">
        <h2>4. 처리 위탁과 국외 이전</h2>
        <p>서비스 제공을 위해 아래 업체에 정보 처리를 맡기고 있어요.</p>
        <ul>
          <li>Supabase: 위 1번 정보의 저장</li>
          <li>Anthropic(Claude), OpenAI(ChatGPT), Google(Gemini): &quot;AI로 다듬기&quot; 때 선택한 AI에 옵션 값과 요청 문장을 보내 결과를 받아요</li>
          <li>Baze(api.baze.co): 위 AI 요청을 전달하는 게이트웨이</li>
        </ul>
        <p>이 업체들은 해외에 서버를 두고 있어, 위 정보가 요청 시점에 네트워크를 통해 국외로 전송될 수 있어요.</p>
      </section>

      <section className="guide-section">
        <h2>5. 쿠키와 브라우저 저장소</h2>
        <p>
          쿠키나 방문 분석 도구는 사용하지 않아요. 새 버전이 배포됐을 때 화면을 한 번 새로 불러오기 위해, 브라우저 세션 저장소(sessionStorage)에
          작업 이름(예: writing)을 잠시 저장할 수 있으며 이는 개인을 알아볼 수 있는 정보가 아니에요.
        </p>
      </section>

      <section className="guide-section">
        <h2>6. 이용자의 권리</h2>
        <p>
          언제든지 개인정보의 열람, 정정, 삭제, 처리 정지를 요청할 수 있어요. 다만 IP 주소를 변환한 값만 저장하기 때문에,
          요청하실 때 이용한 날짜와 대략적인 시각, 입력한 요청 문장을 함께 알려 주셔야 해당 기록을 찾을 수 있어요.
        </p>
      </section>

      <section className="guide-section">
        <h2>7. 안전성 확보 조치</h2>
        <ul>
          <li>IP 주소는 복원할 수 없는 값으로 변환해 저장해요.</li>
          <li>데이터베이스 접근 키는 서버에서만 사용하고, 외부에서 직접 접근할 수 없도록 접근 권한을 제한해요.</li>
          <li>모든 통신은 암호화된 연결(HTTPS)로 이뤄져요.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h2>8. 개인정보 보호 담당</h2>
        <p>
          운영: <a href={STUDIO_URL} target="_blank" rel="noopener">ZEROFOUND STUDIO</a>
          <br />
          연락처: {contact}
        </p>
      </section>

      <section className="guide-section">
        <h2>9. 방침의 변경</h2>
        <p>이 방침이 바뀌면 시행일과 함께 이 페이지에 알려 드려요.</p>
      </section>
    </article>
  );
}
