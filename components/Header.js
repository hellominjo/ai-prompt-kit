"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/app/_assets/logo.png";

const ICON_PROPS = {
  width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
};

// 펼친 책: 프롬프트 작성 가이드
const BookIcon = () => (
  <svg {...ICON_PROPS}>
    <path d="M12 7v14" />
    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
  </svg>
);

// 물음표 원: 사이트 이용 가이드
const HelpIcon = () => (
  <svg {...ICON_PROPS}>
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
);

const NAV = [
  { href: "/guide", label: "프롬프트 가이드", Icon: BookIcon },
  { href: "/about", label: "사이트 이용 가이드", Icon: HelpIcon },
];

// 홈은 정확히 같을 때만, 나머지는 하위 주소(/guide/…)까지 현재 메뉴로 표시해요
const isCurrent = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="topbar">
      <div className="wrap">
        <Link href="/" className="logo">
          <Image src={logo} alt="프롬프트 레시피" className="logo-img" loading="eager" />
           <small>AI 프롬프트 레시피북</small>
        </Link>
        <nav className="nav" aria-label="주요 메뉴">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-icon"
              aria-label={item.label}
              title={item.label}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
            >
              <item.Icon />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}