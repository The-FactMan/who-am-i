"use client";

import { useState, useSyncExternalStore } from "react";
import { formatSharedPercents } from "@/lib/shared-percents";
import { useMyResult } from "./use-my-result";

type ShareStatus = "idle" | "copied" | "copyFailed" | "shareFailed";

const buttonClassName =
  "min-h-15 flex-1 cursor-pointer rounded-2xl border-2 border-(--type-accent) px-3 text-center text-lg font-bold text-(--type-accent) hover:opacity-80";

const noSubscribe = () => () => {};

/** 링크 복사 버튼과, 휴대폰·태블릿에서만 보이는 공유 창 버튼 */
export function ShareButtons({ type, title }: { type: string; title: string }) {
  const [status, setStatus] = useState<ShareStatus>("idle");
  const myResult = useMyResult(type);
  // PC에서는 숨긴다. Windows 공유 창 안의 링크 복사 버튼이 동작하지 않는 경우가 있었다.
  // 주로 손가락으로 누르는 기기(pointer: coarse)를 휴대폰·태블릿으로 본다.
  const canShare = useSyncExternalStore(
    noSubscribe,
    () =>
      typeof navigator.share === "function" &&
      window.matchMedia("(pointer: coarse)").matches,
    () => false,
  );

  /** 내 결과면 비율을 담고, 남의 결과면 받은 링크를 그대로 전한다. */
  function shareUrl() {
    if (!myResult) return window.location.href;
    const { origin, pathname } = window.location;
    return origin + pathname + formatSharedPercents(myResult.axisResults);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl());
      setStatus("copied");
    } catch {
      setStatus("copyFailed");
    }
  }

  // 공유 창이 응답하지 않는 기기가 있어, 기다리는 동안에도 버튼을 잠그지 않는다.
  async function handleShare() {
    setStatus("idle");
    try {
      await navigator.share({ title, url: shareUrl() });
    } catch (error) {
      // 사용자가 공유 창을 그냥 닫은 경우는 실패가 아니다.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("shareFailed");
    }
  }

  return (
    <>
      <div className="mt-10 flex gap-2">
        <button type="button" onClick={handleCopy} className={buttonClassName}>
          링크 복사
        </button>
        {canShare && (
          <button type="button" onClick={handleShare} className={buttonClassName}>
            공유하기
          </button>
        )}
      </div>
      {myResult && (
        <p className="mt-2 text-center text-sm text-muted">링크에 성향 비율도 함께 담겨요.</p>
      )}
      <div role="status" className="text-center leading-relaxed">
        {status === "copied" && (
          <p className="mt-3">링크를 복사했어요. 원하는 곳에 붙여 넣어 주세요.</p>
        )}
        {status === "shareFailed" && (
          <p className="mt-3">공유 창을 열지 못했어요. 링크 복사를 눌러 주세요.</p>
        )}
        {status === "copyFailed" && (
          <p className="mt-3">
            링크를 복사하지 못했어요. 아래 주소를 직접 복사해 주세요.
            <span className="mt-1 block font-bold break-all select-all">{shareUrl()}</span>
          </p>
        )}
      </div>
    </>
  );
}
