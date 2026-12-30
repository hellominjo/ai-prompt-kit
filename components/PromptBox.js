"use client";

import { useEffect, useRef, useState } from "react";

export default function PromptBox({ text, badge, loading, onReset }) {
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);
  const textRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // 버튼 문구와 토스트를 함께 보여주고, 잠시 뒤 둘 다 원래대로 돌려요
  function notify(message, ok = false) {
    setToast(message);
    setCopied(ok);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setToast("");
      setCopied(false);
    }, 2400);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      notify("프롬프트를 복사했어요.", true);
    } catch {
      // 복사가 막힌 환경이면 텍스트를 선택해 줘요
      const range = document.createRange();
      range.selectNodeContents(textRef.current);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      notify("복사가 막혀 있어요. 선택된 텍스트를 Ctrl+C로 복사해 주세요.");
    }
  }

  return (
    <>
      <section className="output" aria-live="polite" aria-busy={loading}>
        <div className="output-head">
          <span>{badge}</span>
          <em>{text.length}자</em>
        </div>
        <p ref={textRef} className={loading ? "prompt loading" : "prompt"}>{text}</p>
        {onReset && (
          <button type="button" className="link-btn" onClick={onReset}>
            기본 프롬프트로 되돌리기
          </button>
        )}
      </section>

      <button type="button" className="copy" onClick={copy} disabled={loading}>
        {copied ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <rect x="8" y="8" width="12" height="12" rx="3" />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </svg>
        )}
        {copied ? "복사가 완료되었습니다" : "완성된 프롬프트 복사하기"}
      </button>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}