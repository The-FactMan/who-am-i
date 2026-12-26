"use client";

import Link from "next/link";
import { questions } from "@/data/mbti/questions";
import { useSavedAnswers } from "@/lib/saved-answers";
import { RestartLink } from "./restart-link";

const primaryClassName =
  "mt-7 block rounded-full bg-ink px-6 py-4 text-center font-display text-xl text-white hover:opacity-90";

export function StartLinks() {
  const answeredCount = useSavedAnswers()?.length ?? 0;
  const isInProgress = answeredCount > 0 && answeredCount < questions.length;

  if (!isInProgress) {
    return <RestartLink className={primaryClassName}>검사 시작하기</RestartLink>;
  }

  return (
    <>
      <Link href="/tests/mbti/play" className={primaryClassName}>
        이어서 하기 ({answeredCount + 1}번째 질문부터)
      </Link>
      <RestartLink className="mt-2 block rounded-full px-6 py-3 text-center font-display text-lg underline underline-offset-4">
        처음부터 하기
      </RestartLink>
    </>
  );
}
