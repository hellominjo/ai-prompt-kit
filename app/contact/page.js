import ContactForm from "@/components/ContactForm";

const DESC = "궁금한 점이나 추가했으면 하는 프롬프트, 잘못된 설명이 있다면 언제든 알려 주세요.";

export const metadata = {
  title: "문의하기",
  description: DESC,
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", title: "문의하기 | PROMKIT", description: DESC, url: "/contact" },
};

export default function ContactPage() {
  return (
    <article className="guide">
      <header className="guide-head">
        <h1>문의하기</h1>
        <p>{DESC}</p>
      </header>
      <ContactForm />
    </article>
  );
}
