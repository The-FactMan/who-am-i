"use client";

import { useState } from "react";

type ShareStatus = "idle" | "sharing" | "copied" | "failed";

/** 기본 공유 창을 띄우고, 띄울 수 없으면 링크를 복사한다. */
export function ShareButton({ title }: { title: string }) {
  const [status, setStatus] = useState<ShareStatus>("idle");

  async function handleShare() {
    const { href } = window.location;
    setStatus("sharing");

    if (navigator.share) {
      try {
        await navigator.share({ title, url: href });
        setStatus("idle");
        return;
      } catch (error) {
        // 사용자가 공유 창을 그냥 닫은 경우. 그 밖의 실패는 아래에서 링크를 복사한다.
        if (error instanceof DOMException && error.name === "AbortError") {
          setStatus("idle");
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(href);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        disabled={status === "sharing"}
        onClick={handleShare}
        className="mt-10 block w-full cursor-pointer rounded-2xl border-2 border-(--type-accent) px-6 py-4 text-center text-lg font-bold text-(--type-accent) hover:opacity-80"
      >
        결과 공유하기
      </button>
      <div role="status" className="text-center leading-relaxed">
        {status === "copied" && (
          <p className="mt-3">링크를 복사했어요. 원하는 곳에 붙여 넣어 주세요.</p>
        )}
        {status === "failed" && (
          <p className="mt-3">
            링크를 복사하지 못했어요. 아래 주소를 직접 복사해 주세요.
            <span className="mt-1 block font-bold break-all select-all">
              {window.location.href}
            </span>
          </p>
        )}
      </div>
    </>
  );
}
