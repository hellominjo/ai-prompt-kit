import Link from "next/link";
import { STUDIO_URL } from "@/lib/site";

const LINKS = [
  { label: "서비스 소개", href: "/about" },
  { label: "개인정보처리방침", href: "/privacy" },
  { label: "문의", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <a href={STUDIO_URL} target="_blank" rel="noopener">ZEROFOUND STUDIO</a>
          {/* <small>완성된 프롬프트를 ChatGPT, Gemini 같은 AI에 붙여넣어 사용하세요.</small> */}
        </div>
        <div className="footer-side">
          <ul className="footer-links">
            {LINKS.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
          <small>© {new Date().getFullYear()} ZEROFOUND. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
