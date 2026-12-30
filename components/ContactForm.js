"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

const TYPES = ["서비스 문의", "오류 제보", "프롬프트 추가 요청", "제휴 문의", "개인정보 관련 요청"];

// 보내기를 누르면 제목·유형·내용을 채운 메일 작성 창(메일 앱)을 열어요. 서버로는 아무것도 보내지 않아요
export default function ContactForm() {
  const [title, setTitle] = useState("");
  const [type, setType] = useState(TYPES[0]);
  const [body, setBody] = useState("");

  function submit(e) {
    e.preventDefault();
    const subject = `[PROMKIT ${type}] ${title.trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.trim())}`;
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="contact-field">
        <label htmlFor="contact-title">제목</label>
        <input
          id="contact-title"
          className="contact-input"
          type="text"
          required
          maxLength={100}
          placeholder="제목을 입력해 주세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="contact-field">
        <label htmlFor="contact-type">유형</label>
        <div className="select-wrap">
          <select id="contact-type" className="contact-input" value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-body">내용</label>
        <textarea
          id="contact-body"
          className="contact-input"
          required
          rows={9}
          placeholder="문의하실 내용을 자세히 적어 주세요"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      </div>

      <div className="contact-actions">
        <button type="submit" className="contact-submit" disabled={!CONTACT_EMAIL}>보내기</button>
        <small>
          {CONTACT_EMAIL
            ? "보내기를 누르면 작성한 내용이 담긴 메일 작성 창이 열려요."
            : "문의 메일 주소를 준비하고 있어요. 잠시 후 다시 이용해 주세요."}
        </small>
      </div>
    </form>
  );
}
