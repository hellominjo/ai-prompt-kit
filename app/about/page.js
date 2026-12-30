import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { STUDIO_URL } from "@/lib/site";

export const metadata = {
  title: "서비스 소개",
  description: "ChatGPT, Claude, Gemini에 바로 붙여넣을 수 있는 프롬프트를 만들어 주는 AI 프롬프트 가이드북",
  alternates: { canonical: "/about" },
  openGraph: { type: "website", title: "서비스 소개 | PROMKIT", description: 'ChatGPT, Claude, Gemini에 바로 붙여넣을 수 있는 프롬프트를 만들어 주는 AI 프롬프트 가이드북', url: "/about" },
};

export default function AboutPage() {
  return (
    <article className="guide">
      <header className="guide-head">
        <h1>ABOUT PROMKIT</h1>
        <p class="pt-3">PROMKIT은 상황별 옵션을 고르고 한 줄만 적으면 ChatGPT, Claude, Gemini에 바로 붙여넣을 수 있는 프롬프트를 만들어 주는 <b>AI 프롬프트 가이드북</b>이에요. </p>
      </header>

      <section className="guide-section">
        <p>
          AI는 질문을 잘할수록 좋은 답을 합니다. 하지만, 매번 역할, 맥락, 형식을 갖춘 프롬프트를 처음부터 쓰기는 번거롭죠.<br />
          PROMKIT은 자주 쓰는 상황을 옵션으로 정리해, 몇 번의 선택만으로 잘 짜인 프롬프트를 완성할 수 있게 도와줍니다.
        </p>
      </section>

      <section className="guide-section">
        <h2>이렇게 쓸 수 있어요</h2>
        <ul>
          <li><strong>작업 고르기</strong> : 이미지, 글쓰기, 업무, 학습, 일상, 콘텐츠 중 지금 필요한 작업을 골라요.</li>
          <li><strong>옵션과 한 줄 요청</strong> : 스타일, 목적, 분량 같은 옵션을 고르고 원하는 내용을 한 줄로 적어요.</li>
          <li><strong>AI로 다듬기</strong> <small>(선택)</small> : Claude, ChatGPT, Gemini 중 하나로 프롬프트를 더 자세하게 다듬을 수 있어요.</li>
          <li><strong>복사해서 붙여넣기</strong> : 완성된 프롬프트를 복사하거나 원하는 AI에서 바로 열어요.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h2>대상 서비스</h2>
        <ul>
          {CATEGORIES.filter((c) => c.href).map((c) => (
            <li key={c.id}>
              <Link href={c.href}>{c.name}</Link> : {c.desc}
            </li>
          ))}
        </ul>
        <p>
          프롬프트를 더 잘 쓰는 방법이 궁금하다면 <Link href="/guide">프롬프트 작성 가이드</Link>를 참고 하세요.
        </p>
      </section>

      <section className="guide-section">
        <h2>만든 곳</h2>
        <p>
          PROMKIT은 <a href={STUDIO_URL} target="_blank" rel="noopener">ZEROFOUND STUDIO</a>가 만들고 운영해요.
        </p>
      </section>
    </article>
  );
}
