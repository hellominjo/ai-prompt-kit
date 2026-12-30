export const SITE_URL = "https://promkit.zerofound.io";
export const STUDIO_URL = "https://zerofound.studio";

// 문의·개인정보 담당 연락처. 비워 두면 문의 페이지가 STUDIO_URL로 안내해요
export const CONTACT_EMAIL = "";

// 검색엔진 색인은 실제 서비스에서만 허용해요
// Vercel 미리보기 배포(VERCEL_ENV=preview)나 개발 서버는 noindex + robots.txt 전체 차단
export const INDEXABLE = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";
